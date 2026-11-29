import React from 'react';
import { LegalDocType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (doc: Exclude<LegalDocType, null>) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  return (
    <footer className="border-t border-[#D8E1C8] bg-[#EEF3E3]/75 backdrop-blur-[2px]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[var(--mv-ink)]/10 pb-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-lg font-semibold text-[var(--mv-ink-strong)]">
              MamyVitta
            </p>
            <p className="mt-1 text-sm text-[var(--mv-ink)]">
              500 Receitas para Introdução Alimentar · Material Digital de Apoio
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[var(--mv-ink)]">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="underline-offset-4 transition-colors hover:text-[var(--mv-ink-strong)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-cta)] whitespace-nowrap shrink-0"
            >
              Política de Privacidade
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="underline-offset-4 transition-colors hover:text-[var(--mv-ink-strong)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-cta)] whitespace-nowrap shrink-0"
            >
              Termos de Uso
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-3 text-xs leading-relaxed text-[var(--mv-ink)]/85">
          <p>
            <strong>Aviso de conteúdo informativo:</strong> este material atua exclusivamente como
            ferramenta de apoio e consulta de ideias de receitas para o dia a dia. O conteúdo não
            promete resultados médicos ou nutricionais, não substitui a orientação individualizada
            de pediatra ou nutricionista e não incentiva a introdução alimentar antes do momento
            indicado por profissionais de saúde. Verifique sempre a adequação dos ingredientes às
            características individuais do seu bebê.
          </p>
          <p>© {new Date().getFullYear()} MamyVitta. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
