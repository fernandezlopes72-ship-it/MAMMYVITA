import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

interface EbookMockupProps {
  compact?: boolean;
}

const EBOOK_COVER_IMAGE = '/assets/aistudio/500_RECEITAS_e4ce84fe.png';

export const EbookMockup: React.FC<EbookMockupProps> = ({ compact = false }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative mx-auto flex w-full max-w-md items-center justify-center py-2">
      {/* Subtle warm radial backdrop */}
      <div
        aria-hidden="true"
        className="mv-ring-pulse absolute inset-4 rounded-full bg-gradient-to-tr from-[var(--mv-tint)]/75 via-[var(--mv-surface)] to-[var(--mv-sage)]/45 blur-2xl"
      />

      <motion.div
        whileHover={{ y: -4, rotate: -0.5 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="relative flex items-center justify-center"
      >
        <div
          className={`relative flex items-center justify-center ${
            compact ? 'h-[320px] w-[240px]' : 'h-[390px] w-[290px] sm:h-[440px] sm:w-[325px]'
          }`}
        >
          {!imageError ? (
            <img
              src={EBOOK_COVER_IMAGE}
              alt="Capa do eBook digital MamyVitta — 500 Receitas para Introdução Alimentar"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-contain drop-shadow-[0_20px_36px_rgba(45,35,32,0.22)]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-[var(--mv-ink)]/15 bg-[var(--mv-card)] p-6 text-center shadow-md">
              <BookOpen className="mb-3 h-10 w-10 text-[var(--mv-cta)]" aria-hidden="true" />
              <p className="font-display text-xl font-semibold text-[var(--mv-ink-strong)]">
                500 Receitas para Introdução Alimentar
              </p>
              <p className="mt-2 text-xs text-[var(--mv-ink)]">MamyVitta · Material Digital</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
