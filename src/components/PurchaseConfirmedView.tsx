import React from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { funnelConfig } from '../config/funnelConfig';

interface PurchaseConfirmedViewProps {
  transactionId: string;
  onBackToSite: () => void;
}

export const PurchaseConfirmedView: React.FC<PurchaseConfirmedViewProps> = ({
  transactionId,
  onBackToSite,
}) => {
  return (
    <section className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="rounded-3xl border border-[var(--mv-sage)]/60 bg-[var(--mv-card)] p-6 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--mv-sage)]/25 text-[var(--mv-sage-deep)]">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>

        <h1 className="mt-5 font-display text-2xl font-semibold text-[var(--mv-ink-strong)] sm:text-3xl">
          Compra confirmada!
        </h1>

        <p className="mt-3 text-base leading-relaxed text-[var(--mv-ink)]">
          O acesso ao eBook digital <strong>{funnelConfig.productName}</strong> será disponibilizado
          conforme as instruções enviadas pela plataforma de pagamento para o seu e-mail.
        </p>

        <div className="mt-6 rounded-2xl bg-[var(--mv-surface)] p-4 text-xs text-[var(--mv-ink)] sm:text-sm">
          Referência da confirmação:{' '}
          <span className="font-mono font-semibold text-[var(--mv-ink-strong)]">
            {transactionId}
          </span>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[var(--mv-ink)]/20 bg-[var(--mv-card)] px-5 py-3 text-sm font-semibold text-[var(--mv-ink-strong)] transition-colors hover:bg-[var(--mv-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-cta)] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Voltar para a página inicial</span>
          </button>
        </div>
      </div>
    </section>
  );
};
