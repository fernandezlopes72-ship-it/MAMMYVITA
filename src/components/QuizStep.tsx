import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getPhaseIllustration, QuizQuestion } from '../data/quizData';

interface QuizStepProps {
  question: QuizQuestion;
  totalQuestions: number;
  selectedOptionId?: string;
  babyAgeOptionId?: string;
  onSelectOption: (optionId: string) => void;
  onBack: () => void;
  onContinue: () => void;
}

export const QuizStep: React.FC<QuizStepProps> = ({
  question,
  totalQuestions,
  selectedOptionId,
  babyAgeOptionId,
  onSelectOption,
  onBack,
  onContinue,
}) => {
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const onContinueRef = useRef(onContinue);
  onContinueRef.current = onContinue;
  const progressPercent = Math.round((question.number / totalQuestions) * 100);
  const phaseIllustration = getPhaseIllustration(
    question.id === 'q1' ? selectedOptionId : babyAgeOptionId,
  );
  const [phaseImageError, setPhaseImageError] = useState(false);

  useEffect(() => {
    setPhaseImageError(false);
  }, [phaseIllustration.src]);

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
          className="h-3.5 w-full overflow-hidden rounded-full bg-[#E6EAD7] ring-1 ring-[#6E8C4A]/15"
        >
          <div
            className="h-full rounded-full bg-[var(--mv-accent)] transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Animated Question Card (pure smooth fade) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: 'easeInOut' }}
          className="rounded-[28px] border border-[#EAE2D0] bg-white p-5 shadow-[0_14px_38px_-12px_rgba(62,43,33,0.10)] sm:p-8"
        >
          {!phaseImageError && (
            <div className="mb-4 flex justify-center sm:mb-5">
              <div className="h-24 w-24 overflow-hidden rounded-2xl border border-[#EAE2D0] bg-[#FCF8EE] shadow-xs sm:h-28 sm:w-28">
                <img
                  src={phaseIllustration.src}
                  alt={phaseIllustration.alt}
                  onError={() => setPhaseImageError(true)}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          )}

          <h2 className="font-display text-2xl font-semibold leading-snug text-[var(--mv-ink-strong)] sm:text-3xl">
            {question.question}
          </h2>

          {question.helperText && (
            <p className="mt-2 text-sm leading-relaxed text-[var(--mv-ink)]">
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
                <motion.button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => handleOptionClick(option.id)}
                  className={`group flex min-h-[58px] w-full items-center justify-between gap-4 rounded-2xl px-4 py-3.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-accent)] sm:px-5 sm:py-4 ${
                    isSelected
                      ? 'border-2 border-[var(--mv-accent)] bg-[var(--mv-tint)] text-[var(--mv-ink-strong)] shadow-[0_4px_14px_-4px_rgba(110,140,74,0.28)]'
                      : 'border border-[#E7DFCD] bg-white text-[var(--mv-ink-strong)] shadow-[0_2px_10px_-3px_rgba(62,43,33,0.06)] hover:border-[#9EB482] hover:bg-[#FAFBF7]'
                  }`}
                >
                  <span className="text-sm font-medium leading-snug sm:text-base">
                    {option.label}
                  </span>

                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isSelected
                        ? 'border-[var(--mv-accent)] bg-[var(--mv-accent)] text-white'
                        : 'border-[#D5CCB9] bg-white group-hover:border-[var(--mv-accent)]'
                    }`}
                    aria-hidden="true"
                  >
                    {isSelected && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {selectedOptionId && (
            <div className="mt-6 flex justify-end border-t border-[#EAE2D0] pt-4">
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={onContinue}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[var(--mv-cta)] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_22px_-6px_rgba(216,87,18,0.45)] transition-all duration-150 hover:bg-[var(--mv-cta-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-cta)] sm:w-auto"
              >
                <span>{question.number === totalQuestions ? 'Ver meu resultado' : 'Continuar'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
