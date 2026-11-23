import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ docType, onClose }) => {
  useEffect(() => {
    if (!docType) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [docType, onClose]);

  if (!docType) return null;

  const isPrivacy = docType === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[var(--mv-ink)]/15 bg-[var(--mv-card)] p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--mv-ink)]/10 pb-4">
          <h2
            id="legal-modal-title"
            className="font-display text-xl font-semibold text-[var(--mv-ink-strong)]"
          >
            {isPrivacy ? 'Política de Privacidade' : 'Termos de Uso'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[var(--mv-ink)] transition-colors hover:bg-[var(--mv-surface)] hover:text-[var(--mv-ink-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-cta)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--mv-ink)]">
          {isPrivacy ? (
            <>
              <p>
                A página MamyVitta respeita a sua privacidade. As respostas selecionadas durante o
                quiz interativo são processadas localmente no seu navegador para gerar a
                recomendação de perfil exibida na tela.
              </p>
              <p>
                Caso ferramentas de mensuração (como Meta Pixel ou Google Analytics 4) estejam
                configuradas pelo responsável da página, eventos técnicos de navegação e interação
                podem ser registrados de forma agregada para análise de desempenho do funil.
              </p>
              <p>
                O processamento de pagamento e a entrega do material digital são realizados
                diretamente pela plataforma de checkout configurada, sujeita às políticas próprias
                da respectiva operadora.
              </p>
            </>
          ) : (
            <>
              <p>
                O material digital <strong>500 Receitas para Introdução Alimentar</strong> da
                MamyVitta tem caráter estritamente informativo e prático, servindo como ferramenta
                de apoio e consulta de ideias de preparações para a rotina familiar.
              </p>
              <p>
                Este conteúdo não substitui, em nenhuma hipótese, a avaliação e o acompanhamento
                individualizado de pediatra, nutricionista ou outro profissional de saúde
                habilitado. Antes de introduzir novos alimentos, observe sempre a orientação
                profissional adequada à idade e às necessidades específicas do bebê.
              </p>
              <p>
                Por se tratar de um produto digital, o acesso é disponibilizado após a confirmação
                do pagamento pela plataforma responsável pela transação.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end border-t border-[var(--mv-ink)]/10 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[var(--mv-cta)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--mv-cta-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-cta)] whitespace-nowrap shrink-0"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
};
