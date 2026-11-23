import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

interface MaterialItem {
  id: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
}

const COMPLEMENTARY_MATERIALS: MaterialItem[] = [
  {
    id: 'cardapios',
    title: 'CARDÁPIOS',
    subtitle: 'Cardápio semanal pronto para organizar as refeições do bebê.',
    imageSrc: '/assets/aistudio/CARDAPIOS_1cf6ea72.png',
    imageAlt: 'Capa do material digital Cardápio Semanal Pronto para Bebês',
  },
  {
    id: 'planners',
    title: 'PLANNERS',
    subtitle: 'Plano de refeições de 30 dias com sugestões para café, almoço e lanches.',
    imageSrc: '/assets/aistudio/PLANNERS_033cd571.png',
    imageAlt: 'Capa e páginas internas do Plano de Refeições Completo de 30 Dias',
  },
  {
    id: 'guias-alimentar',
    title: 'GUIAS ALIMENTAR',
    subtitle: 'Guia completo de apoio da amamentação à introdução alimentar.',
    imageSrc: '/assets/aistudio/GUIAS_ALIMENTAR_6bfc7d6f.png',
    imageAlt: 'Capa do material digital Guia Completo para Alimentação de Bebês',
  },
  {
    id: 'tabela-alimentos',
    title: 'TABELA DE ALIMENTOS',
    subtitle: 'Tabela ilustrada de alimentos por idade para consultas rápidas.',
    imageSrc: '/assets/aistudio/TABELA_DE_ALIMENTOS_cc9fc216.png',
    imageAlt: 'Capa do material digital Tabela de Alimentos por Idade',
  },
];

interface MaterialBonusGridProps {
  compact?: boolean;
}

export const MaterialBonusGrid: React.FC<MaterialBonusGridProps> = ({ compact = false }) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {COMPLEMENTARY_MATERIALS.map((item, idx) => {
        const hasError = Boolean(failedImages[item.id]);

        return (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col overflow-hidden rounded-2xl border border-[var(--mv-ink)]/12 bg-[var(--mv-card)] shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div
              className={`flex items-center justify-center bg-[var(--mv-surface)]/55 p-3 ${
                compact ? 'h-48 sm:h-52' : 'h-64 sm:h-72'
              }`}
            >
              {!hasError ? (
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => markFailed(item.id)}
                  className="h-full w-full object-contain drop-shadow-sm"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center rounded-xl bg-[var(--mv-tint)]/45 p-4 text-center">
                  <BookOpen className="mb-2 h-8 w-8 text-[var(--mv-cta)]" aria-hidden="true" />
                  <span className="text-xs font-bold text-[var(--mv-ink-strong)]">
                    {item.title}
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="font-sans text-sm font-bold tracking-wide text-[var(--mv-ink-strong)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--mv-ink)]">
                  {item.subtitle}
                </p>
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
};
