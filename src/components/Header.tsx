import React from 'react';

export type FunnelView = 'welcome' | 'quiz' | 'result' | 'offer' | 'confirmed';

interface HeaderProps {
  currentView: FunnelView;
  onGoHome: () => void;
  onGoToOfferAction?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onGoHome,
  onGoToOfferAction,
}) => {
  const isOffer = currentView === 'offer';

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--mv-ink)]/10 bg-[var(--mv-bg)]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-display text-xl font-semibold tracking-tight text-[var(--mv-ink-strong)] transition-colors hover:text-[var(--mv-cta)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mv-cta)] whitespace-nowrap shrink-0 sm:text-2xl"
          aria-label="Voltar para a página inicial da MamyVitta"
        >
          MamyVitta
        </button>

        {/* Zone 2: Concise navigation links on the offer view */}
        {isOffer ? (
          <nav
            aria-label="Navegação da oferta"
            className="hidden items-center gap-6 text-sm font-medium text-[var(--mv-ink)] md:flex"
          >
            <a
              href="#apresentacao"
              className="transition-colors hover:text-[var(--mv-ink-strong)] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Benefícios
            </a>
            <a
              href="#identificacao"
              className="transition-colors hover:text-[var(--mv-ink-strong)] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Para quem é
            </a>
            <a
              href="#conteudo"
              className="transition-colors hover:text-[var(--mv-ink-strong)] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              O que recebe
            </a>
            <a
              href="#duvidas"
              className="transition-colors hover:text-[var(--mv-ink-strong)] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Dúvidas
            </a>
          </nav>
        ) : (
          <div className="hidden text-xs font-medium text-[var(--mv-ink)]/80 sm:block whitespace-nowrap shrink-0">
            Guia de Introdução Alimentar
          </div>
        )}

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          {isOffer ? (
            <button
              type="button"
              onClick={onGoToOfferAction}
              className="rounded-xl bg-[var(--mv-cta)] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[var(--mv-cta-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-cta)] whitespace-nowrap shrink-0 sm:text-sm"
            >
              Garantir acesso
            </button>
          ) : currentView !== 'welcome' ? (
            <button
              type="button"
              onClick={onGoHome}
              className="text-xs font-medium text-[var(--mv-ink)] underline-offset-4 transition-colors hover:text-[var(--mv-ink-strong)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-cta)] whitespace-nowrap shrink-0 sm:text-sm"
            >
              Refazer quiz
            </button>
          ) : (
            <span className="text-xs font-medium text-[var(--mv-ink)]/75 whitespace-nowrap shrink-0">
              7 perguntas · 1 min
            </span>
          )}
        </div>
      </div>
    </header>
  );
};
