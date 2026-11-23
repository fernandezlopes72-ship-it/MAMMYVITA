import React, { useState } from 'react';
import { ArrowRight, BookOpen, Utensils } from 'lucide-react';
import { motion } from 'motion/react';

interface QuizWelcomeProps {
  onStartQuiz: () => void;
}

const HERO_IMAGE_SRC = '/src/assets/images/regenerated_image_1794978034660.png';

export const QuizWelcome: React.FC<QuizWelcomeProps> = ({ onStartQuiz }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left copy & primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-center lg:col-span-7"
        >
          <p className="mb-3 text-sm font-medium text-[var(--mv-cta)]">
            Avaliação rápida · MamyVitta
          </p>

          <h1 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-[var(--mv-ink-strong)] sm:text-4xl lg:text-5xl">
            Qual é o perfil alimentar do seu bebê?
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--mv-ink)] sm:text-lg">
            Descubra como tornar a alimentação do seu pequeno mais prática, variada e organizada de
            acordo com cada fase.
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--mv-ink)]/90 sm:text-base">
            Responda algumas perguntas rápidas e descubra quais ideias podem ajudar na sua rotina.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onStartQuiz}
              className="group inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-2xl bg-[var(--mv-cta)] px-8 py-4 text-base font-semibold tracking-wide text-white shadow-md transition-all duration-200 hover:bg-[var(--mv-cta-hover)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-cta)] sm:w-auto whitespace-nowrap shrink-0"
            >
              <span>COMEÇAR AGORA</span>
              <ArrowRight
                className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[var(--mv-ink)]/80 sm:text-sm">
            <span>7 perguntas objetivas</span>
            <span aria-hidden="true">·</span>
            <span>Resultado imediato</span>
            <span aria-hidden="true">·</span>
            <span>Material de apoio organizado por fases</span>
          </div>
        </motion.div>

        {/* Right visual editorial card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative h-full overflow-hidden rounded-3xl border border-[var(--mv-accent)]/40 bg-[var(--mv-surface)] shadow-sm">
            {!imageError ? (
              <img
                src={HERO_IMAGE_SRC}
                alt="Tigelas delicadas com purês naturais de vegetais, abacate e frutas preparadas para a introdução alimentar do bebê"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="aspect-[4/3] w-full object-cover lg:h-full lg:aspect-auto"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[var(--mv-tint)]/60 via-[var(--mv-surface)] to-[var(--mv-sage)]/30 p-8 text-center lg:h-full">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--mv-card)] text-[var(--mv-cta)] shadow-sm">
                  <Utensils className="h-8 w-8" aria-hidden="true" />
                </div>
                <p className="font-display text-lg font-semibold text-[var(--mv-ink-strong)]">
                  Introdução Alimentar MamyVitta
                </p>
                <p className="mt-1 text-sm text-[var(--mv-ink)]">
                  Ideias práticas e organizadas por idade
                </p>
              </div>
            )}

            <div className="border-t border-[var(--mv-ink)]/10 bg-[var(--mv-card)]/95 p-5">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--mv-tint)]/75 text-[var(--mv-cta)]">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--mv-ink-strong)]">
                    Diagnóstico da sua rotina alimentar
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--mv-ink)]">
                    Ao final, você descobre seu perfil predominante e conhece um guia prático de
                    consulta para o dia a dia.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
