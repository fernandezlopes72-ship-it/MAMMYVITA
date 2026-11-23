import React, { useState } from 'react';
import { Eye, EyeOff, LayoutList, Palette, Sparkles } from 'lucide-react';
import {
  BACKGROUND_THEMES,
  BackgroundThemeId,
  SITE_THEMES,
  ThemeId,
} from '../config/themes';
import { FunnelView } from './Header';

export type PreviewMode = 'open' | 'funnel';

interface ThemeSwitcherProps {
  activeTheme: ThemeId;
  activeBgTheme: BackgroundThemeId;
  previewMode: PreviewMode;
  currentView: FunnelView;
  onSelectTheme: (themeId: ThemeId) => void;
  onSelectBgTheme: (bgId: BackgroundThemeId) => void;
  onChangePreviewMode: (mode: PreviewMode) => void;
  onJumpToView: (target: FunnelView) => void;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  activeTheme,
  activeBgTheme,
  previewMode,
  currentView,
  onSelectTheme,
  onSelectBgTheme,
  onChangePreviewMode,
  onJumpToView,
}) => {
  const [collapsed, setCollapsed] = useState(false);

  const currentTheme = SITE_THEMES.find((t) => t.id === activeTheme) ?? SITE_THEMES[0];
  const currentBg =
    BACKGROUND_THEMES.find((b) => b.id === activeBgTheme) ?? BACKGROUND_THEMES[0];

  if (collapsed) {
    return (
      <div className="relative z-10 border-b border-[var(--mv-ink)]/10 bg-[var(--mv-surface)]/85 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <span className="text-xs font-medium text-[var(--mv-ink)]">
            Visual:{' '}
            <strong className="text-[var(--mv-ink-strong)]">
              Opção {currentTheme.number} ({currentTheme.name})
            </strong>{' '}
            · Fundo:{' '}
            <strong className="text-[var(--mv-ink-strong)]">
              Tema {currentBg.letter}
            </strong>{' '}
            · Modo:{' '}
            <strong className="text-[var(--mv-ink-strong)]">
              {previewMode === 'open' ? 'Página aberta' : 'Funil'}
            </strong>
          </span>
          <button
            type="button"
            onClick={() => setCollapsed(false)}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold text-[var(--mv-cta)] transition-colors hover:bg-[var(--mv-tint)]/50 whitespace-nowrap shrink-0"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Mostrar painel de opções</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <section
      aria-label="Seletor de cores, fontes, fundo animado e modo de visualização"
      className="relative z-10 border-b border-[var(--mv-ink)]/12 bg-[var(--mv-surface)]/90 backdrop-blur-sm"
    >
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Row 1: Colors & Fonts */}
        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--mv-ink-strong)] sm:text-sm">
              <Palette className="h-4 w-4 text-[var(--mv-cta)]" aria-hidden="true" />
              <span>1. Escolha as cores e fontes neutras:</span>
            </div>

            <button
              type="button"
              onClick={() => setCollapsed(true)}
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-[var(--mv-ink)] transition-colors hover:bg-[var(--mv-card)] hover:text-[var(--mv-ink-strong)] whitespace-nowrap shrink-0"
            >
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Minimizar barra</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {SITE_THEMES.map((theme) => {
              const isActive = theme.id === activeTheme;

              return (
                <button
                  key={theme.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelectTheme(theme.id)}
                  className={`flex flex-col justify-between rounded-2xl border p-2.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-cta)] ${
                    isActive
                      ? 'border-[var(--mv-cta)] bg-[var(--mv-card)] shadow-sm ring-1 ring-[var(--mv-cta)]/25'
                      : 'border-[var(--mv-ink)]/14 bg-[var(--mv-card)]/75 hover:border-[var(--mv-accent)] hover:bg-[var(--mv-card)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--mv-ink-strong)]">
                      Opção {theme.number} · {theme.name}
                    </span>
                    <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
                      {theme.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="h-3 w-3 rounded-full border border-black/15"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="mt-1 text-[11px] font-medium text-[var(--mv-cta)]">
                    {theme.fontsLabel}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 2: Animated Background Theme */}
        <div className="border-t border-[var(--mv-ink)]/10 pt-3">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[var(--mv-ink-strong)] sm:text-sm">
            <Sparkles className="h-4 w-4 text-[var(--mv-cta)]" aria-hidden="true" />
            <span>2. Escolha o tema animado de fundo:</span>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {BACKGROUND_THEMES.map((bg) => {
              const isActive = bg.id === activeBgTheme;

              return (
                <button
                  key={bg.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelectBgTheme(bg.id)}
                  className={`flex flex-col justify-between rounded-2xl border p-2.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mv-cta)] ${
                    isActive
                      ? 'border-[var(--mv-cta)] bg-[var(--mv-card)] shadow-sm ring-1 ring-[var(--mv-cta)]/25'
                      : 'border-[var(--mv-ink)]/14 bg-[var(--mv-card)]/75 hover:border-[var(--mv-accent)] hover:bg-[var(--mv-card)]'
                  }`}
                >
                  <span className="text-xs font-bold text-[var(--mv-ink-strong)]">
                    Tema {bg.letter} · {bg.name}
                  </span>
                  <span className="mt-1 text-[11px] leading-snug text-[var(--mv-ink)]">
                    {bg.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 3: Open View vs Step-by-Step Funnel + Quick Jump */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--mv-ink)]/10 pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--mv-ink-strong)]">
              <LayoutList className="h-4 w-4 text-[var(--mv-cta)]" aria-hidden="true" />
              <span>Visualização:</span>
            </span>

            <div className="inline-flex rounded-xl border border-[var(--mv-ink)]/15 bg-[var(--mv-card)] p-0.5">
              <button
                type="button"
                onClick={() => onChangePreviewMode('open')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  previewMode === 'open'
                    ? 'bg-[var(--mv-cta)] text-white'
                    : 'text-[var(--mv-ink)] hover:text-[var(--mv-ink-strong)]'
                }`}
              >
                Site todo aberto (rolagem)
              </button>
              <button
                type="button"
                onClick={() => onChangePreviewMode('funnel')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  previewMode === 'funnel'
                    ? 'bg-[var(--mv-cta)] text-white'
                    : 'text-[var(--mv-ink)] hover:text-[var(--mv-ink-strong)]'
                }`}
              >
                Funil etapa por etapa
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="mr-1 font-medium text-[var(--mv-ink)]">Ir para:</span>
            {(
              [
                { id: 'welcome', label: 'Início' },
                { id: 'quiz', label: 'Quiz' },
                { id: 'result', label: 'Resultado' },
                { id: 'offer', label: 'Oferta e Final' },
              ] as const
            ).map((step) => {
              const isCurrent = previewMode === 'funnel' && currentView === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => onJumpToView(step.id)}
                  className={`rounded-lg border px-2.5 py-1 font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isCurrent
                      ? 'border-[var(--mv-cta)] bg-[var(--mv-cta)] text-white'
                      : 'border-[var(--mv-ink)]/15 bg-[var(--mv-card)] text-[var(--mv-ink-strong)] hover:border-[var(--mv-accent)]'
                  }`}
                >
                  {step.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
