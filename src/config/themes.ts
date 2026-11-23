export type ThemeId = 'salvia' | 'mel' | 'terracota' | 'pistache';
export type BackgroundThemeId = 'frutinhas' | 'hortinha' | 'nuvens' | 'aquarela';

export interface SiteThemeOption {
  id: ThemeId;
  number: string;
  name: string;
  fontsLabel: string;
  vibe: string;
  swatches: [string, string, string, string];
}

export interface BackgroundThemeOption {
  id: BackgroundThemeId;
  letter: string;
  name: string;
  description: string;
}

export const SITE_THEMES: SiteThemeOption[] = [
  {
    id: 'salvia',
    number: '1',
    name: 'Sálvia & Aveia',
    fontsLabel: 'Fraunces + Plus Jakarta Sans',
    vibe: 'Verde botânico neutro, natural e sereno',
    swatches: ['#EAEFE6', '#CFE0C8', '#436B46', '#7FA078'],
  },
  {
    id: 'mel',
    number: '2',
    name: 'Mel & Linho',
    fontsLabel: 'Bricolage Grotesque + DM Sans',
    vibe: 'Dourado manteiga quente, solar e unissex',
    swatches: ['#F7EEDB', '#EED6AE', '#9C5C24', '#9FB389'],
  },
  {
    id: 'terracota',
    number: '3',
    name: 'Terracota & Eucalipto',
    fontsLabel: 'Lora + Plus Jakarta Sans',
    vibe: 'Tons terrosos de cozinha afetiva',
    swatches: ['#F5E9E0', '#E7CAB8', '#A44B32', '#8CA892'],
  },
  {
    id: 'pistache',
    number: '4',
    name: 'Pistache & Pinho',
    fontsLabel: 'Outfit + Manrope',
    vibe: 'Menta suave, limpa e contemporânea',
    swatches: ['#E5EFEA', '#C6DDD1', '#356859', '#6D9E8B'],
  },
];

export const BACKGROUND_THEMES: BackgroundThemeOption[] = [
  {
    id: 'frutinhas',
    letter: 'A',
    name: 'Frutinhas em Órbita',
    description: 'Anéis giratórios, medalhões e frutinhas em fluxo dinâmico',
  },
  {
    id: 'hortinha',
    letter: 'B',
    name: 'Botânica Cinética',
    description: 'Linhas orgânicas desenhadas e folhas em movimento contínuo',
  },
  {
    id: 'nuvens',
    letter: 'C',
    name: 'Constelação & Nuvens',
    description: 'Halos luminosos, estrelas cadentes e nuvens em camadas',
  },
  {
    id: 'aquarela',
    letter: 'D',
    name: 'Motion Ondas & Esferas',
    description: 'Ondas fluidas, órbitas geométricas e esferas translúcidas',
  },
];

export const DEFAULT_THEME_ID: ThemeId = 'salvia';
export const DEFAULT_BG_THEME_ID: BackgroundThemeId = 'aquarela';
