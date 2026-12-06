import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Footer } from './components/Footer';
import { FunnelView, Header } from './components/Header';
import { LegalDocType, LegalModal } from './components/LegalModal';
import { OfferPage } from './components/OfferPage';
import { PurchaseConfirmedView } from './components/PurchaseConfirmedView';
import { QuizResult } from './components/QuizResult';
import { QuizStep } from './components/QuizStep';
import { QuizWelcome } from './components/QuizWelcome';
import { PreviewMode, ThemeSwitcher } from './components/ThemeSwitcher';
import {
  BACKGROUND_THEMES,
  BackgroundThemeId,
  DEFAULT_BG_THEME_ID,
  DEFAULT_THEME_ID,
  SITE_THEMES,
  ThemeId,
} from './config/themes';
import { evaluateQuiz, QUIZ_QUESTIONS, QuizAnswers } from './data/quizData';
import {
  trackConfirmedPurchase,
  trackPageView,
  trackQuizComplete,
  trackQuizStart,
  trackViewContent,
} from './utils/tracking';

const SAMPLE_PREVIEW_ANSWERS: QuizAnswers = {
  q1: 'q1_6_7',
  q2: 'q2_starting',
  q3: 'q3_age_recipes',
  q4: 'q4_meal_prep',
  q5: 'q5_guidance',
  q6: 'q6_weekly',
  q7: 'q7_reference_guide',
};

function getUrlParams(): URLSearchParams | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search);
}

function getConfirmedTransactionId(): string | null {
  const params = getUrlParams();
  if (!params) return null;

  const confirmed =
    params.get('compra') === 'confirmada' || params.get('purchase_confirmed') === 'true';

  if (!confirmed) return null;

  return (
    params.get('tx') ||
    params.get('transaction_id') ||
    params.get('order_id') ||
    'confirmacao-plataforma'
  );
}

function isPreviewToolbarEnabled(): boolean {
  const params = getUrlParams();
  return params?.get('preview') === '1';
}

function getInitialTheme(): ThemeId {
  const params = getUrlParams();
  const paramTheme = params?.get('theme');
  if (paramTheme && SITE_THEMES.some((t) => t.id === paramTheme)) {
    return paramTheme as ThemeId;
  }
  return DEFAULT_THEME_ID;
}

function getInitialBgTheme(): BackgroundThemeId {
  const params = getUrlParams();
  const paramBg = params?.get('bg');
  if (paramBg && BACKGROUND_THEMES.some((b) => b.id === paramBg)) {
    return paramBg as BackgroundThemeId;
  }
  return DEFAULT_BG_THEME_ID;
}

function getInitialPreviewMode(confirmedTxId: string | null): PreviewMode {
  if (confirmedTxId) return 'funnel';
  const params = getUrlParams();
  if (params?.get('view') === 'tudo') return 'open';
  return 'funnel';
}

export default function App() {
  const confirmedTxId = useMemo(() => getConfirmedTransactionId(), []);
  const showPreviewToolbar = useMemo(() => isPreviewToolbarEnabled() && !confirmedTxId, [confirmedTxId]);

  const [activeTheme, setActiveTheme] = useState<ThemeId>(() => getInitialTheme());
  const [activeBgTheme, setActiveBgTheme] = useState<BackgroundThemeId>(() =>
    getInitialBgTheme(),
  );
  const [previewMode, setPreviewMode] = useState<PreviewMode>(() =>
    getInitialPreviewMode(confirmedTxId),
  );

  const [view, setView] = useState<FunnelView>(() => {
    if (confirmedTxId) return 'confirmed';
    const params = getUrlParams();
    if (params?.get('view') === 'oferta') return 'offer';
    if (params?.get('view') === 'resultado') return 'result';
    return 'welcome';
  });

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const answersRef = useRef<QuizAnswers>({});
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = activeTheme;
  }, [activeTheme]);

  const evaluation = useMemo(() => {
    if (Object.keys(answers).length < QUIZ_QUESTIONS.length) {
      return null;
    }
    return evaluateQuiz(answers);
  }, [answers]);

  const previewEvaluation = useMemo(() => {
    return evaluation ?? evaluateQuiz(SAMPLE_PREVIEW_ANSWERS);
  }, [evaluation]);

  const isInitialMountRef = useRef(true);
  const hasTrackedViewContentRef = useRef(false);

  useEffect(() => {
    if (confirmedTxId) {
      trackConfirmedPurchase(confirmedTxId);
    }
  }, [confirmedTxId]);

  useEffect(() => {
    const isInitialMount = isInitialMountRef.current;
    isInitialMountRef.current = false;

    const triggerViewContentOnce = (profileId?: string) => {
      if (!hasTrackedViewContentRef.current) {
        hasTrackedViewContentRef.current = true;
        trackViewContent(profileId);
      }
    };

    if (previewMode === 'open') {
      triggerViewContentOnce(previewEvaluation.profile.id);
      return;
    }

    if (view === 'offer') {
      triggerViewContentOnce(evaluation?.profile.id);
      if (!isInitialMount) {
        trackPageView('/oferta', 'MamyVitta — 500 Receitas para Introdução Alimentar');
      }
    } else if (view === 'result') {
      triggerViewContentOnce(evaluation?.profile.id);
      if (!isInitialMount) {
        trackPageView('/resultado', 'MamyVitta — Seu Perfil Alimentar');
      }
    } else if (view === 'quiz') {
      if (!isInitialMount) {
        trackPageView(`/quiz/pergunta-${currentQuestionIndex + 1}`);
      }
    } else if (view === 'welcome') {
      if (!isInitialMount) {
        trackPageView('/');
      }
    }
  }, [previewMode, view, currentQuestionIndex, evaluation?.profile.id, previewEvaluation.profile.id]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToElement = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleStartQuiz = () => {
    trackQuizStart();
    setCurrentQuestionIndex(0);
    if (previewMode === 'open') {
      scrollToElement('secao-quiz');
      return;
    }
    setView('quiz');
    scrollToTop();
  };

  const handleSelectOption = (optionId: string) => {
    const question = QUIZ_QUESTIONS[currentQuestionIndex];
    const nextAnswers = {
      ...answersRef.current,
      [question.id]: optionId,
    };
    answersRef.current = nextAnswers;
    setAnswers(nextAnswers);
  };

  const handleQuizBack = () => {
    if (currentQuestionIndex === 0) {
      if (previewMode === 'open') {
        scrollToTop();
      } else {
        setView('welcome');
        scrollToTop();
      }
    } else {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleQuizContinue = () => {
    const isLastQuestion = currentQuestionIndex >= QUIZ_QUESTIONS.length - 1;

    if (!isLastQuestion) {
      setCurrentQuestionIndex((prev) => prev + 1);
      if (previewMode === 'funnel') {
        scrollToTop();
      }
      return;
    }

    const finalEvaluation = evaluateQuiz(answersRef.current);
    trackQuizComplete(finalEvaluation.profile.id, finalEvaluation.profile.title);

    if (previewMode === 'open') {
      scrollToElement('secao-resultado');
      return;
    }

    setView('result');
    scrollToTop();
  };

  const handleGoToOffer = () => {
    if (previewMode === 'open') {
      scrollToElement('secao-oferta');
      return;
    }
    setView('offer');
    scrollToTop();
  };

  const handleGoHome = () => {
    answersRef.current = {};
    setAnswers({});
    setCurrentQuestionIndex(0);
    setView('welcome');
    if (typeof window !== 'undefined' && window.location.search) {
      const cleanUrl = window.location.pathname;
      window.history.replaceState({}, '', cleanUrl);
    }
    scrollToTop();
  };

  const handleScrollToOfferCheckout = () => {
    scrollToElement('oferta-ebook');
  };

  const handleJumpToView = (target: FunnelView) => {
    if (previewMode === 'open') {
      const sectionMap: Record<FunnelView, string> = {
        welcome: 'secao-inicio',
        quiz: 'secao-quiz',
        result: 'secao-resultado',
        offer: 'secao-oferta',
        confirmed: 'secao-inicio',
      };
      scrollToElement(sectionMap[target]);
      return;
    }

    setView(target);
    scrollToTop();
  };

  const activeQuestion = QUIZ_QUESTIONS[currentQuestionIndex];
  const effectiveHeaderView: FunnelView =
    confirmedTxId ? 'confirmed' : previewMode === 'open' ? 'offer' : view;

  return (
    <div className="mv-canvas-bg relative flex min-h-screen flex-col overflow-x-hidden text-[var(--mv-ink)]">
      <AnimatedBackground theme={activeBgTheme} />

      <Header
        currentView={effectiveHeaderView}
        onGoHome={handleGoHome}
        onGoToOfferAction={handleScrollToOfferCheckout}
      />

      {showPreviewToolbar && (
        <ThemeSwitcher
          activeTheme={activeTheme}
          activeBgTheme={activeBgTheme}
          previewMode={previewMode}
          currentView={view}
          onSelectTheme={setActiveTheme}
          onSelectBgTheme={setActiveBgTheme}
          onChangePreviewMode={setPreviewMode}
          onJumpToView={handleJumpToView}
        />
      )}

      <main className="relative z-10 flex-1">
        {confirmedTxId ? (
          <PurchaseConfirmedView transactionId={confirmedTxId} onBackToSite={handleGoHome} />
        ) : previewMode === 'open' ? (
          <>
            <div id="secao-inicio">
              <QuizWelcome onStartQuiz={handleStartQuiz} />
            </div>

            <div
              id="secao-quiz"
              className="border-t border-[var(--mv-ink)]/10 bg-[var(--mv-surface)]/40 py-4"
            >
              {activeQuestion && (
                <QuizStep
                  question={activeQuestion}
                  totalQuestions={QUIZ_QUESTIONS.length}
                  selectedOptionId={answers[activeQuestion.id]}
                  babyAgeOptionId={answers['q1']}
                  onSelectOption={handleSelectOption}
                  onBack={handleQuizBack}
                  onContinue={handleQuizContinue}
                />
              )}
            </div>

            <div id="secao-resultado" className="border-t border-[var(--mv-ink)]/10">
              <QuizResult evaluation={previewEvaluation} onGoToOffer={handleGoToOffer} />
            </div>

            <div id="secao-oferta" className="border-t border-[var(--mv-ink)]/10">
              <OfferPage evaluation={previewEvaluation} />
            </div>
          </>
        ) : (
          <>
            {view === 'welcome' && <QuizWelcome onStartQuiz={handleStartQuiz} />}

            {view === 'quiz' && activeQuestion && (
              <QuizStep
                question={activeQuestion}
                totalQuestions={QUIZ_QUESTIONS.length}
                selectedOptionId={answers[activeQuestion.id]}
                babyAgeOptionId={answers['q1']}
                onSelectOption={handleSelectOption}
                onBack={handleQuizBack}
                onContinue={handleQuizContinue}
              />
            )}

            {view === 'result' && (
              <QuizResult evaluation={previewEvaluation} onGoToOffer={handleGoToOffer} />
            )}

            {view === 'offer' && <OfferPage evaluation={evaluation} />}
          </>
        )}
      </main>

      <div className="relative z-10">
        <Footer onOpenLegal={setLegalDoc} />
      </div>

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
