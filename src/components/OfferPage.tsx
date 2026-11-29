import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Lock,
  ShieldCheck,
  Smartphone,
  Utensils,
} from 'lucide-react';
import { motion } from 'motion/react';
import { buildCheckoutUrl, funnelConfig, isCheckoutConfigured } from '../config/funnelConfig';
import { QuizEvaluation } from '../data/quizData';
import { trackInitiateCheckout } from '../utils/tracking';
import { EbookMockup } from './EbookMockup';
import { FAQSection } from './FAQSection';
import { MaterialBonusGrid } from './MaterialBonusGrid';

interface OfferPageProps {
  evaluation: QuizEvaluation | null;
}

const KITCHEN_PREP_IMAGE = '/src/assets/images/regenerated_image_1794977865492.png';

const MATERIAL_BENEFITS = [
  {
    number: '01',
    title: 'Mais de 500 ideias de receitas',
    description:
      'Um acervo amplo para consultar no café da manhã, almoço, lanches e jantar sem ficar sem opções.',
  },
  {
    number: '02',
    title: 'Opções doces e salgadas',
    description:
      'Sugestões equilibradas entre preparações salgadas para as refeições principais e opções doces naturais.',
  },
  {
    number: '03',
    title: 'Receitas organizadas por faixa etária',
    description:
      'Separação pensada por fases para facilitar a busca de ideias conforme o momento do bebê.',
  },
  {
    number: '04',
    title: 'Ideias práticas para diversificar as refeições',
    description:
      'Combinações simples com ingredientes do dia a dia para variar o cardápio com menos esforço.',
  },
  {
    number: '05',
    title: 'Material digital para consultar quando precisar',
    description:
      'Formato leve para abrir no celular, tablet ou computador direto na cozinha, sempre que surgir dúvida.',
  },
];

const IDENTIFICATION_SITUATIONS = [
  {
    tag: 'falta_ideias',
    text: 'Não sabe o que preparar para o bebê.',
  },
  {
    tag: 'repeticao',
    text: 'Sente que está repetindo sempre as mesmas receitas.',
  },
  {
    tag: 'variar_cardapio',
    text: 'Procura ideias diferentes para variar o cardápio.',
  },
  {
    tag: 'pouco_tempo',
    text: 'Precisa de opções práticas para a rotina.',
  },
  {
    tag: 'organizacao_idade',
    text: 'Gostaria de ter tudo organizado em um único material.',
  },
];

export const OfferPage: React.FC<OfferPageProps> = ({ evaluation }) => {
  const [prepImageError, setPrepImageError] = useState(false);
  const [checkoutNoticeVisible, setCheckoutNoticeVisible] = useState(false);

  const checkoutConfigured = isCheckoutConfigured();
  const checkoutHref = buildCheckoutUrl(evaluation?.profile.id);

  const handleCheckoutClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    trackInitiateCheckout(evaluation?.profile.id);

    if (!checkoutConfigured) {
      e.preventDefault();
      setCheckoutNoticeVisible(true);
    }
  };

  const scrollToOffer = () => {
    const target = document.getElementById('oferta-ebook');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="pb-6">
      {/* SEÇÃO 1 – HEADLINE */}
      <section className="border-b border-[var(--mv-ink)]/10 bg-gradient-to-b from-[var(--mv-surface)]/75 to-transparent">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              {evaluation && (
                <p className="mb-3 text-sm font-medium text-[var(--mv-sage-deep)]">
                  Recomendado para o perfil: {evaluation.profile.title}
                </p>
              )}

              <h1 className="font-display text-3xl font-semibold leading-[1.14] tracking-tight text-[var(--mv-ink-strong)] sm:text-4xl lg:text-[46px]">
                Chega de ficar sem ideias na hora de preparar as refeições do seu bebê!
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--mv-ink)] sm:text-lg">
                Tenha acesso a mais de 500 ideias de receitas para consultar e organizar a
                alimentação do seu pequeno em diferentes fases.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[var(--mv-ink-strong)]/85">
                <span>eBook {funnelConfig.productName}</span>
                <span aria-hidden="true">·</span>
                <span>Acesso digital</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums font-semibold text-[var(--mv-sage-deep)]">
                  {funnelConfig.priceFormatted}
                </span>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={scrollToOffer}
                  className="group inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-2xl bg-[var(--mv-cta)] px-8 py-4 text-base font-bold text-white shadow-[0_10px_24px_-6px_rgba(216,87,18,0.45)] transition-all duration-150 hover:bg-[var(--mv-cta-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-cta)] sm:w-auto"
                >
                  <span>CONHECER A OFERTA COMPLETA</span>
                  <ArrowRight
                    className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </motion.button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <EbookMockup />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 2 – APRESENTAÇÃO DO MATERIAL */}
      <section
        id="apresentacao"
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-3xl border border-[var(--mv-ink)]/12 bg-[var(--mv-surface)]">
              {!prepImageError ? (
                <img
                  src={KITCHEN_PREP_IMAGE}
                  alt="Organização de potinhos de vidro com preparações variadas de legumes e frutas para refeições infantis"
                  referrerPolicy="no-referrer"
                  onError={() => setPrepImageError(true)}
                  className="aspect-[4/3] w-full object-cover lg:h-full lg:aspect-auto"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[var(--mv-tint)]/55 via-[var(--mv-surface)] to-[var(--mv-sage)]/30 p-8 text-center lg:h-full">
                  <Utensils className="mb-3 h-10 w-10 text-[var(--mv-cta)]" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-[var(--mv-ink-strong)]">
                    {funnelConfig.productName}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[var(--mv-sage-deep)] sm:text-sm">
              Apresentação do material
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold leading-tight text-[var(--mv-ink-strong)] sm:text-3xl">
              Tudo organizado para facilitar sua rotina!
            </h2>

            <div className="mt-7 divide-y divide-[var(--mv-ink)]/10 border-t border-b border-[var(--mv-ink)]/10">
              {MATERIAL_BENEFITS.map((item) => (
                <div key={item.number} className="flex items-start gap-4 py-4">
                  <span className="font-display text-base font-semibold text-[var(--mv-sage-deep)] tabular-nums">
                    {item.number}.
                  </span>
                  <div>
                    <h3 className="font-sans text-base font-semibold text-[var(--mv-ink-strong)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--mv-ink)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 3 – IDENTIFICAÇÃO */}
      <section
        id="identificacao"
        className="border-y border-[var(--mv-ink)]/10 bg-[var(--mv-surface)]/85 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wide text-[var(--mv-sage-deep)] sm:text-sm">
              Rotina real
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[var(--mv-ink-strong)] sm:text-3xl">
              Você também passa por alguma dessas situações?
            </h2>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {IDENTIFICATION_SITUATIONS.map((situation, index) => {
              const isMatchedFromQuiz = evaluation?.matchedPainTags.includes(situation.tag);

              return (
                <div
                  key={situation.tag}
                  className={`flex items-start gap-3.5 rounded-2xl border p-5 transition-colors ${
                    isMatchedFromQuiz
                      ? 'border-[var(--mv-accent)] bg-[var(--mv-tint)]'
                      : 'border-[#EAE2D0] bg-white'
                  } ${index === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
                >
                  <span
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--mv-tint)] text-[var(--mv-sage-deep)]"
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>
                  <div>
                    <p className="text-sm font-medium leading-relaxed text-[var(--mv-ink-strong)] sm:text-base">
                      {situation.text}
                    </p>
                    {isMatchedFromQuiz && (
                      <p className="mt-1.5 text-xs font-medium text-[var(--mv-sage-deep)]">
                        Identificado no seu quiz
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEÇÃO 4 – O QUE VOCÊ RECEBE */}
      <section id="conteudo" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-[var(--mv-ink)]/12 bg-[var(--mv-card)] p-6 shadow-sm sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <EbookMockup compact />
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[var(--mv-sage-deep)] sm:text-sm">
              O que você recebe
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[var(--mv-ink-strong)] sm:text-3xl">
              {funnelConfig.productName}
            </h2>

            <p className="mt-3 text-base leading-relaxed text-[var(--mv-ink)]">
              Um eBook digital criado como ferramenta prática de apoio e consulta para ajudar você
              a variar e organizar as refeições do bebê no dia a dia.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl bg-[var(--mv-surface)] p-4">
                <BookOpen
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--mv-sage-deep)]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[var(--mv-ink-strong)]">
                    500 ideias de receitas
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--mv-ink)]">
                    Preparações doces e salgadas para diferentes momentos do dia.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl bg-[var(--mv-surface)] p-4">
                <Calendar
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--mv-sage-deep)]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[var(--mv-ink-strong)]">
                    Organização por fases
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--mv-ink)]">
                    Divisão por faixa etária para facilitar a busca durante a semana.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl bg-[var(--mv-surface)] p-4">
                <Smartphone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--mv-sage-deep)]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[var(--mv-ink-strong)]">
                    Acesso digital imediato
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--mv-ink)]">
                    Disponibilizado após a confirmação da compra, conforme a plataforma de
                    pagamento.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl bg-[var(--mv-surface)] p-4">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--mv-sage-deep)]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[var(--mv-ink-strong)]">
                    Consulta prática
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--mv-ink)]">
                    Material de apoio para consultar no celular, tablet ou computador quando quiser.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[var(--mv-ink)]/90">
              Nota importante: o eBook atua como material informativo de apoio culinário e não
              substitui a orientação individualizada de pediatra ou nutricionista sobre o momento
              adequado e os alimentos indicados para cada bebê.
            </p>
          </div>
        </div>

        {/* Visual Showcase of the 4 Complementary Materials */}
        <div className="mt-10">
          <div className="mb-6 text-center">
            <p className="text-xs font-semibold tracking-wide text-[var(--mv-sage-deep)] sm:text-sm">
              Incluso no material completo
            </p>
            <h3 className="mt-1.5 font-display text-xl font-semibold text-[var(--mv-ink-strong)] sm:text-2xl">
              Conheça os materiais complementares que acompanham as 500 Receitas
            </h3>
          </div>

          <MaterialBonusGrid />
        </div>
      </section>

      {/* SEÇÃO 5 – OFERTA */}
      <section id="oferta-ebook" className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="rounded-[28px] border border-[#DFD8C5] bg-white p-6 text-center shadow-[0_14px_40px_-12px_rgba(62,43,33,0.10)] sm:p-12">
          <p className="text-xs font-semibold tracking-wide text-[var(--mv-sage-deep)] sm:text-sm">
            eBook Digital · {funnelConfig.productName}
          </p>

          <h2 className="mt-2 font-display text-2xl font-semibold text-[var(--mv-ink-strong)] sm:text-4xl">
            MATERIAL COMPLETO COM 4 BÔNUS INCLUSOS
          </h2>

          <ul className="mx-auto mt-7 grid max-w-2xl grid-cols-1 gap-2.5 text-left sm:grid-cols-2">
            {[
              '500 RECEITAS',
              'CARDÁPIOS',
              'PLANNERS',
              'GUIA ALIMENTAR',
              'TABELA DE ALIMENTOS',
            ].map((item, idx) => (
              <li
                key={item}
                className={`flex items-center gap-3 rounded-2xl border border-[var(--mv-ink)]/10 bg-[var(--mv-card)] px-4 py-3 text-sm font-semibold text-[var(--mv-ink-strong)] ${
                  idx === 4 ? 'sm:col-span-2 sm:mx-auto sm:w-1/2' : ''
                }`}
              >
                <span
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--mv-sage)]/35 text-[var(--mv-sage-deep)]"
                  aria-hidden="true"
                >
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 inline-flex flex-col items-center rounded-2xl border border-[var(--mv-ink)]/12 bg-[var(--mv-card)] px-8 py-5">
            <span className="text-xs font-medium text-[var(--mv-ink)]">
              Valor único do material completo
            </span>
            <span className="mt-1 font-display text-4xl font-bold tracking-tight text-[var(--mv-ink-strong)] tabular-nums sm:text-5xl">
              {funnelConfig.priceFormatted}
            </span>
          </div>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-[var(--mv-ink)] sm:text-base">
            Um investimento acessível para ter centenas de ideias de receitas reunidas em um único
            lugar.
          </p>

          <div className="mx-auto mt-8 max-w-md">
            {checkoutConfigured ? (
              <motion.a
                href={checkoutHref}
                whileTap={{ scale: 0.97 }}
                onClick={handleCheckoutClick}
                className="group inline-flex min-h-[58px] w-full items-center justify-center gap-3 rounded-2xl bg-[var(--mv-cta)] px-6 py-4 text-base font-bold tracking-wide text-white shadow-[0_10px_24px_-6px_rgba(216,87,18,0.45)] transition-all duration-150 hover:bg-[var(--mv-cta-hover)] hover:shadow-[0_12px_28px_-6px_rgba(191,72,9,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-cta)]"
              >
                <span>QUERO MINHAS 500 RECEITAS!</span>
                <ArrowRight
                  className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </motion.a>
            ) : (
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={handleCheckoutClick}
                className="group inline-flex min-h-[58px] w-full items-center justify-center gap-3 rounded-2xl bg-[var(--mv-cta)] px-6 py-4 text-base font-bold tracking-wide text-white shadow-[0_10px_24px_-6px_rgba(216,87,18,0.45)] transition-all duration-150 hover:bg-[var(--mv-cta-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-cta)]"
              >
                <span>QUERO MINHAS 500 RECEITAS!</span>
                <ArrowRight
                  className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </motion.button>
            )}

            {checkoutNoticeVisible && !checkoutConfigured && (
              <div
                role="status"
                className="mt-4 rounded-2xl border border-[var(--mv-accent)] bg-[var(--mv-card)] p-4 text-left text-xs leading-relaxed text-[var(--mv-ink-strong)] sm:text-sm"
              >
                <p className="font-semibold text-[var(--mv-cta)]">
                  Link de checkout ainda não configurado neste ambiente.
                </p>
                <p className="mt-1 text-[var(--mv-ink)]">
                  Para ativar o direcionamento real ao pagamento, defina a variável de ambiente{' '}
                  <code className="rounded bg-[var(--mv-surface)] px-1.5 py-0.5 font-mono text-xs text-[var(--mv-ink-strong)]">
                    VITE_CHECKOUT_URL
                  </code>{' '}
                  com o link da sua plataforma de checkout (Kiwify, Hotmart, Eduzz ou Stripe).
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-[var(--mv-ink)]">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-[var(--mv-sage-deep)]" aria-hidden="true" />
              Ambiente seguro na plataforma de pagamento
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--mv-sage-deep)]" aria-hidden="true" />
              Entrega digital após confirmação
            </span>
          </div>
        </div>
      </section>

      {/* SEÇÃO 6 – PERGUNTAS FREQUENTES */}
      <FAQSection />
    </div>
  );
};
