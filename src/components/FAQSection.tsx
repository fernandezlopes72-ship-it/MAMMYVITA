import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Como recebo o material?',
    answer:
      'O acesso é digital e será disponibilizado após a confirmação da compra, conforme as condições da plataforma de pagamento.',
  },
  {
    id: 'faq-2',
    question: 'O material é físico?',
    answer: 'Não. Trata-se de um eBook digital.',
  },
  {
    id: 'faq-3',
    question: 'Posso acessar pelo celular?',
    answer: 'Sim, desde que o dispositivo seja compatível com o formato disponibilizado.',
  },
  {
    id: 'faq-4',
    question: 'O material possui receitas doces e salgadas?',
    answer: 'Sim, a proposta do material inclui opções doces e salgadas.',
  },
  {
    id: 'faq-5',
    question: 'O material substitui a orientação de um profissional?',
    answer:
      'Não. O conteúdo é informativo e não substitui a orientação individualizada de pediatra ou nutricionista.',
  },
];

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="duvidas" className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-8 text-center sm:mb-10">
        <p className="text-xs font-semibold tracking-wide text-[var(--mv-sage-deep)] sm:text-sm">
          Esclarecimentos
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-[var(--mv-ink-strong)] sm:text-3xl">
          Perguntas Frequentes
        </h2>
      </div>

      <div className="divide-y divide-[var(--mv-ink)]/12 rounded-3xl border border-[#EAE2D0] bg-white px-5 shadow-xs sm:px-8">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          const panelId = `${item.id}-panel`;
          const buttonId = `${item.id}-button`;

          return (
            <div key={item.id} className="py-1">
              <h3 className="font-sans">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold text-[var(--mv-ink-strong)] transition-colors hover:text-[var(--mv-sage-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-accent)] sm:text-lg"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[var(--mv-ink)] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[var(--mv-sage-deep)]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!isOpen}
                className="pb-5 pr-8 text-sm leading-relaxed text-[var(--mv-ink)] sm:text-base"
              >
                {item.answer}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
