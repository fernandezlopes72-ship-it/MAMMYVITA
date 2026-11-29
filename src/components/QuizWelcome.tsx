import React, { useState } from 'react';
import { ArrowRight, BookOpen, Utensils } from 'lucide-react';
import { motion } from 'motion/react';

interface QuizWelcomeProps {
  onStartQuiz: () => void;
}

const HERO_IMAGE_SRC = '/assets/aistudio/mv-hero-bebe.png_dd43c4d1.jpeg';

export const QuizWelcome: React.FC<QuizWelcomeProps> = ({ onStartQuiz }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12">
        {/* Left copy & primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-6"
        >
          <p className="mb-2 text-xs font-semibold tracking-wide text-[var(--mv-sage-deep)] sm:mb-3 sm:text-sm">
            Avaliação rápida · MamyVitta
          </p>

          <h1 className="font-display text-[26px] font-semibold leading-[1.15] tracking-tight text-[var(--mv-ink-strong)] sm:text-4xl lg:text-[46px]">
            Qual é o perfil alimentar do seu bebê?
          </h1>

          <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[var(--mv-ink)] sm:mt-5 sm:text-lg">
            Descubra como tornar a alimentação do seu pequeno mais prática, variada e organizada de
            acordo com cada fase.
          </p>

          <p className="mt-2.5 max-w-xl text-xs leading-relaxed text-[var(--mv-ink)]/90 sm:mt-3 sm:text-base">
            Responda algumas perguntas rápidas e descubra quais ideias podem ajudar na sua rotina.
          </p>

          <div className="mt-6 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:items-center">
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={onStartQuiz}
              className="group inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-2xl bg-[var(--mv-cta)] px-8 py-4 text-base font-bold tracking-wide text-white shadow-[0_10px_24px_-6px_rgba(216,87,18,0.45)] transition-all duration-150 hover:bg-[var(--mv-cta-hover)] hover:shadow-[0_12px_28px_-6px_rgba(191,72,9,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-cta)] sm:w-auto"
            >
              <span>COMEÇAR AGORA</span>
              <ArrowRight
                className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </motion.button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[var(--mv-ink)]/85 sm:mt-6 sm:text-sm">
            <span>7 perguntas objetivas</span>
            <span aria-hidden="true">·</span>
            <span>Resultado imediato</span>
            <span aria-hidden="true">·</span>
            <span>Material de apoio organizado por fases</span>
          </div>
        </motion.div>

        {/* Right visual editorial card — featured above the fold with soft shadow behind */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 lg:order-2 lg:col-span-6"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[36px] bg-[var(--mv-sage)]/35 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-3xl border border-[#EAE2D0] bg-white shadow-[0_20px_48px_-14px_rgba(62,43,33,0.16)]">
              {!imageError ? (
                <img
                  src={HERO_IMAGE_SRC}
                  alt="Ilustração de bebê sorridente com potinhos de purês naturais, cenoura, brócolis, banana e abacate"
                  onError={() => setImageError(true)}
                  className="h-48 w-full bg-[#FCF8EE] object-cover object-[72%_45%] sm:h-72 lg:h-[340px]"
                />
              ) : (
                <div className="flex h-48 w-full flex-col items-center justify-center bg-[var(--mv-tint)]/45 p-8 text-center sm:h-72 lg:h-[340px]">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[var(--mv-sage-deep)] shadow-sm">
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

              <div className="border-t border-[#EAE2D0] bg-white p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--mv-tint)] text-[var(--mv-sage-deep)]">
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
          </div>
        </motion.div>
      </div>
    </section>
  );
};
