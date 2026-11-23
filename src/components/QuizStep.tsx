import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { QuizQuestion } from '../data/quizData';

interface QuizStepProps {
  question: QuizQuestion;
  totalQuestions: number;
  selectedOptionId?: string;
  onSelectOption: (optionId: string) => void;
  onBack: () => void;
  onContinue: () => void;
}

export const QuizStep: React.FC<QuizStepProps> = ({
  question,
  totalQuestions,
  selectedOptionId,
  onSelectOption,
  onBack,
  onContinue,
}) => {
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const onContinueRef = useRef(onContinue);
  onContinueRef.current = onContinue;
  const progressPercent = Math.round((question.number / totalQuestions) * 100);

  useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current !== null) {
        window.clearTimeout(autoAdvanceTimerRef.current);
      }
    };
  }, [question.id]);

  const handleOptionClick = (optionId: string) => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
    }

    onSelectOption(optionId);

    // Transição suave automática após confirmação visual da escolha
    autoAdvanceTimerRef.current = window.setTimeout(() => {
      onContinueRef.current();
    }, 260);
  };

  return (
    <section
      aria-label={`Pergunta ${question.number} de ${totalQuestions}`}
      className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-10"
    >
      {/* Top Quiz Controls + Progress */}
      <div className="mb-6 sm:mb-8">
        <div className="mb-3 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-sm font-medium text-[var(--mv-ink)] transition-colors hover:bg-[var(--mv-surface)] hover:text-[var(--mv-ink-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-cta)] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Voltar</span>
          </button>

          <span className="text-xs font-semibold text-[var(--mv-ink)] tabular-nums sm:text-sm">
            Pergunta {question.number} de {totalQuestions}
          </span>
        </div>

        {/* Progress Track */}
        <div
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Progresso do quiz: ${progressPercent}%`}
          className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--mv-tint)]/75"
        >
          <div
            className="h-full rounded-full bg-[var(--mv-accent)] transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Animated Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -14 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-[var(--mv-ink)]/12 bg-[var(--mv-card)] p-5 shadow-sm sm:p-8"
        >
          <h2 className="font-display text-2xl font-semibold leading-snug text-[var(--mv-ink-strong)] sm:text-3xl">
            {question.question}
          </h2>

          {question.helperText && (
            <p className="mt-2 text-sm leading-relaxed text-[var(--mv-ink)]/85">
              {question.helperText}
            </p>
          )}

          <div
            role="radiogroup"
            aria-label={question.question}
            className="mt-6 flex flex-col gap-3"
          >
            {question.options.map((option) => {
              const isSelected = selectedOptionId === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleOptionClick(option.id)}
                  className={`group flex min-h-[56px] w-full items-center justify-between gap-4 rounded-2xl border px-4 py-3.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-cta)] sm:px-5 sm:py-4 ${
                    isSelected
                      ? 'border-[var(--mv-cta)] bg-[var(--mv-tint)]/60 text-[var(--mv-ink-strong)] shadow-sm'
                      : 'border-[var(--mv-ink)]/15 bg-[var(--mv-surface)]/65 text-[var(--mv-ink-strong)] hover:border-[var(--mv-accent)] hover:bg-[var(--mv-tint)]/30'
                  }`}
                >
                  <span className="text-sm font-medium leading-snug sm:text-base">
                    {option.label}
                  </span>

                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isSelected
                        ? 'border-[var(--mv-cta)] bg-[var(--mv-cta)] text-white'
                        : 'border-[var(--mv-ink)]/25 bg-[var(--mv-card)] group-hover:border-[var(--mv-accent)]'
                    }`}
                    aria-hidden="true"
                  >
                    {isSelected && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                  </span>
                </button>
              );
            })}
          </div>

          {selectedOptionId && (
            <div className="mt-6 flex justify-end border-t border-[var(--mv-ink)]/10 pt-4">
              <button
                type="button"
                onClick={onContinue}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--mv-cta)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--mv-cta-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-cta)] whitespace-nowrap shrink-0"
              >
                <span>{question.number === totalQuestions ? 'Ver meu resultado' : 'Continuar'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
