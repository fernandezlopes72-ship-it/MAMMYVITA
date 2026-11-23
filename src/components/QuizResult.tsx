import React from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Check,
  Clock,
  Compass,
  HeartHandshake,
  Layers,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ProfileId, QuizEvaluation } from '../data/quizData';
import { MaterialBonusGrid } from './MaterialBonusGrid';

interface QuizResultProps {
  evaluation: QuizEvaluation;
  onGoToOffer: () => void;
}

const PROFILE_VISUALS: Record<
  ProfileId,
  {
    icon: React.ComponentType<{ className?: string }>;
    cardTint: string;
    iconWrapper: string;
    eyebrow: string;
  }
> = {
  descoberta: {
    icon: Compass,
    cardTint: 'bg-[var(--mv-tint)]/45 border-[var(--mv-accent)]/60',
    iconWrapper: 'bg-[var(--mv-card)] text-[var(--mv-cta)]',
    eyebrow: 'Planejamento & Primeiros Passos',
  },
  sem_tempo: {
    icon: Clock,
    cardTint: 'bg-[var(--mv-surface)] border-[var(--mv-accent)]/60',
    iconWrapper: 'bg-[var(--mv-tint)]/75 text-[var(--mv-ink-strong)]',
    eyebrow: 'Agilidade & Praticidade Diária',
  },
  variedade: {
    icon: Layers,
    cardTint: 'bg-[var(--mv-tint)]/35 border-[var(--mv-accent)]/70',
    iconWrapper: 'bg-[var(--mv-card)] text-[var(--mv-cta)]',
    eyebrow: 'Diversificação & Novas Ideias',
  },
  organizacao: {
    icon: CalendarCheck,
    cardTint: 'bg-[var(--mv-sage)]/25 border-[var(--mv-sage)]/75',
    iconWrapper: 'bg-[var(--mv-card)] text-[var(--mv-sage-deep)]',
    eyebrow: 'Estrutura & Organização por Fases',
  },
};

export const QuizResult: React.FC<QuizResultProps> = ({ evaluation, onGoToOffer }) => {
  const { profile, isUnderSixMonths, babyAgeLabel, mainDifficultyLabel, availableTimeLabel } =
    evaluation;
  const visual = PROFILE_VISUALS[profile.id];
  const ProfileIcon = visual.icon;

  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-6"
      >
        {/* Result Hero Card */}
        <div className={`rounded-3xl border p-6 shadow-sm sm:p-10 ${visual.cardTint}`}>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[var(--mv-cta)] sm:text-sm">
                {visual.eyebrow}
              </p>

              <h1 className="mt-2 font-display text-2xl font-semibold leading-tight text-[var(--mv-ink-strong)] sm:text-4xl">
                Descobrimos o que pode facilitar sua rotina!
              </h1>

              <p className="mt-3 text-lg font-semibold text-[var(--mv-ink-strong)] sm:text-xl">
                Seu perfil é: <span className="text-[var(--mv-cta)]">{profile.title}.</span>
              </p>
            </div>

            <div
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl shadow-sm ${visual.iconWrapper}`}
              aria-hidden="true"
            >
              <ProfileIcon className="h-7 w-7" />
            </div>
          </div>

          <p className="mt-5 text-base leading-relaxed text-[var(--mv-ink-strong)]/90 sm:text-lg">
            {profile.message}
          </p>

          {/* Careful note for babies under 6 months */}
          {isUnderSixMonths && (
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[var(--mv-sage)]/65 bg-[var(--mv-card)] p-4 sm:p-5">
              <HeartHandshake
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--mv-sage-deep)]"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-[var(--mv-ink-strong)]">
                <strong>Momento de preparação:</strong> como seu bebê ainda não completou 6 meses,
                este é o período ideal para ler, pesquisar e organizar ideias com calma, aguardando
                sempre a liberação e a orientação individual do pediatra antes de iniciar novos
                alimentos.
              </p>
            </div>
          )}
        </div>

        {/* Summary & Personalized Benefits */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Summary of Identified Difficulty */}
          <div className="rounded-3xl border border-[var(--mv-ink)]/12 bg-[var(--mv-card)] p-6 sm:p-7 md:col-span-5">
            <h2 className="font-display text-xl font-semibold text-[var(--mv-ink-strong)]">
              Resumo da sua rotina
            </h2>

            <dl className="mt-5 space-y-4 text-sm">
              <div className="border-b border-[var(--mv-ink)]/10 pb-3">
                <dt className="text-xs font-medium text-[var(--mv-ink)]/80">Fase informada</dt>
                <dd className="mt-1 font-semibold text-[var(--mv-ink-strong)]">{babyAgeLabel}</dd>
              </div>

              <div className="border-b border-[var(--mv-ink)]/10 pb-3">
                <dt className="text-xs font-medium text-[var(--mv-ink)]/80">
                  Principal dificuldade identificada
                </dt>
                <dd className="mt-1 font-semibold text-[var(--mv-ink-strong)]">
                  {mainDifficultyLabel}
                </dd>
              </div>

              {availableTimeLabel && (
                <div>
                  <dt className="text-xs font-medium text-[var(--mv-ink)]/80">
                    Tempo disponível na cozinha
                  </dt>
                  <dd className="mt-1 font-semibold text-[var(--mv-ink-strong)]">
                    {availableTimeLabel}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          {/* Benefits of Organized Material */}
          <div className="flex flex-col justify-between rounded-3xl border border-[var(--mv-ink)]/12 bg-[var(--mv-surface)]/85 p-6 sm:p-7 md:col-span-7">
            <div>
              <h2 className="font-display text-xl font-semibold text-[var(--mv-ink-strong)]">
                Como um material organizado pode ajudar você
              </h2>
              <p className="mt-2 text-sm text-[var(--mv-ink)]">{profile.focusHighlight}</p>

              <ul className="mt-5 space-y-3">
                {profile.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 text-sm text-[var(--mv-ink-strong)]"
                  >
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--mv-sage)]/35 text-[var(--mv-sage-deep)]"
                      aria-hidden="true"
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                    <span className="leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-4">
              <button
                type="button"
                onClick={onGoToOffer}
                className="group inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-2xl bg-[var(--mv-cta)] px-6 py-4 text-base font-semibold text-white shadow-md transition-all duration-200 hover:bg-[var(--mv-cta-hover)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-cta)] whitespace-nowrap shrink-0"
              >
                <BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>CONHECER O MATERIAL DE RECEITAS</span>
                <ArrowRight
                  className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Complete Material Package Specifications */}
        <div className="rounded-3xl border border-[var(--mv-accent)]/70 bg-[var(--mv-card)] p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-2 text-center sm:text-left">
            <h2 className="font-display text-xl font-semibold text-[var(--mv-ink-strong)] sm:text-2xl">
              APROVEITE SOMENTE HOJE COM MATERIAL COMPLETO!
            </h2>
            <p className="text-sm text-[var(--mv-ink)]">
              Além do e-book com 500 receitas você receberá de bônus os livros abaixo para apoiar
              o seu dia a dia:
            </p>
          </div>

          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              'CARDÁPIOS',
              'PLANNERS',
              'GUIAS ALIMENTAR',
              'TABELA DE ALIMENTOS',
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-[var(--mv-ink)]/10 bg-[var(--mv-surface)]/75 px-4 py-3.5 text-sm font-semibold text-[var(--mv-ink-strong)]"
              >
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--mv-sage)]/35 text-[var(--mv-sage-deep)]"
                  aria-hidden="true"
                >
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <MaterialBonusGrid compact />
          </div>
        </div>
      </motion.div>
    </section>
  );
};
