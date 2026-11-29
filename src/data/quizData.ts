export type ProfileId = 'descoberta' | 'sem_tempo' | 'variedade' | 'organizacao';

export interface ProfileWeights {
  descoberta: number;
  sem_tempo: number;
  variedade: number;
  organizacao: number;
}

export interface QuizOption {
  id: string;
  label: string;
  weights: ProfileWeights;
  painTag?: string;
}

export interface QuizQuestion {
  id: string;
  number: number;
  question: string;
  helperText?: string;
  options: QuizOption[];
}

export interface ProfileDefinition {
  id: ProfileId;
  title: string;
  subtitleLabel: string;
  message: string;
  focusHighlight: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  benefits: string[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    number: 1,
    question: 'Qual a idade do seu bebê?',
    helperText: 'Essa informação ajuda a identificar o momento atual da rotina familiar.',
    options: [
      {
        id: 'q1_under_6',
        label: 'Ainda não completou 6 meses.',
        weights: { descoberta: 5, sem_tempo: 0, variedade: 0, organizacao: 2 },
      },
      {
        id: 'q1_6_7',
        label: 'Entre 6 e 7 meses.',
        weights: { descoberta: 3, sem_tempo: 1, variedade: 1, organizacao: 2 },
      },
      {
        id: 'q1_8_9',
        label: 'Entre 8 e 9 meses.',
        weights: { descoberta: 0, sem_tempo: 1, variedade: 3, organizacao: 2 },
      },
      {
        id: 'q1_10_11',
        label: 'Entre 10 e 11 meses.',
        weights: { descoberta: 0, sem_tempo: 2, variedade: 3, organizacao: 2 },
      },
      {
        id: 'q1_12_plus',
        label: '12 meses ou mais.',
        weights: { descoberta: 0, sem_tempo: 2, variedade: 4, organizacao: 1 },
      },
    ],
  },
  {
    id: 'q2',
    number: 2,
    question: 'Como está a alimentação do seu bebê?',
    options: [
      {
        id: 'q2_starting',
        label: 'Estamos começando a introdução alimentar.',
        weights: { descoberta: 4, sem_tempo: 0, variedade: 1, organizacao: 2 },
      },
      {
        id: 'q2_trying',
        label: 'Já experimenta alguns alimentos.',
        weights: { descoberta: 1, sem_tempo: 1, variedade: 2, organizacao: 2 },
      },
      {
        id: 'q2_difficulty',
        label: 'Tem dificuldade para aceitar novos alimentos.',
        weights: { descoberta: 1, sem_tempo: 1, variedade: 4, organizacao: 1 },
      },
      {
        id: 'q2_repeating',
        label: 'Costuma repetir sempre as mesmas refeições.',
        weights: { descoberta: 0, sem_tempo: 2, variedade: 5, organizacao: 1 },
        painTag: 'repeticao',
      },
      {
        id: 'q2_preparing',
        label: 'Estou me preparando para iniciar.',
        weights: { descoberta: 5, sem_tempo: 0, variedade: 0, organizacao: 3 },
      },
    ],
  },
  {
    id: 'q3',
    number: 3,
    question: 'Qual é sua maior dificuldade?',
    options: [
      {
        id: 'q3_no_ideas',
        label: 'Falta de ideias para preparar as refeições.',
        weights: { descoberta: 1, sem_tempo: 2, variedade: 4, organizacao: 2 },
        painTag: 'falta_ideias',
      },
      {
        id: 'q3_variety',
        label: 'Dificuldade para variar o cardápio.',
        weights: { descoberta: 0, sem_tempo: 1, variedade: 5, organizacao: 2 },
        painTag: 'variar_cardapio',
      },
      {
        id: 'q3_age_recipes',
        label: 'Não sei quais receitas são adequadas para cada idade.',
        weights: { descoberta: 3, sem_tempo: 0, variedade: 1, organizacao: 5 },
        painTag: 'organizacao_idade',
      },
      {
        id: 'q3_time',
        label: 'Tenho pouco tempo para cozinhar.',
        weights: { descoberta: 0, sem_tempo: 6, variedade: 1, organizacao: 1 },
        painTag: 'pouco_tempo',
      },
      {
        id: 'q3_rejects',
        label: 'Meu bebê rejeita alguns alimentos.',
        weights: { descoberta: 1, sem_tempo: 1, variedade: 4, organizacao: 2 },
        painTag: 'novas_opcoes',
      },
    ],
  },
  {
    id: 'q4',
    number: 4,
    question: 'Quanto tempo você tem disponível para preparar as refeições?',
    options: [
      {
        id: 'q4_under_10',
        label: 'Até 10 minutos.',
        weights: { descoberta: 0, sem_tempo: 5, variedade: 1, organizacao: 1 },
      },
      {
        id: 'q4_10_20',
        label: 'Entre 10 e 20 minutos.',
        weights: { descoberta: 0, sem_tempo: 4, variedade: 2, organizacao: 2 },
      },
      {
        id: 'q4_20_40',
        label: 'Entre 20 e 40 minutos.',
        weights: { descoberta: 1, sem_tempo: 1, variedade: 3, organizacao: 2 },
      },
      {
        id: 'q4_over_40',
        label: 'Mais de 40 minutos.',
        weights: { descoberta: 2, sem_tempo: 0, variedade: 3, organizacao: 2 },
      },
      {
        id: 'q4_meal_prep',
        label: 'Prefiro preparar tudo antecipadamente.',
        weights: { descoberta: 1, sem_tempo: 2, variedade: 1, organizacao: 5 },
      },
    ],
  },
  {
    id: 'q5',
    number: 5,
    question: 'Como você se sente em relação à alimentação do seu bebê?',
    options: [
      {
        id: 'q5_confident',
        label: 'Tenho bastante segurança.',
        weights: { descoberta: 0, sem_tempo: 2, variedade: 3, organizacao: 2 },
      },
      {
        id: 'q5_some_doubts',
        label: 'Tenho algumas dúvidas.',
        weights: { descoberta: 3, sem_tempo: 1, variedade: 2, organizacao: 2 },
      },
      {
        id: 'q5_combinations',
        label: 'Fico insegura sobre combinações e preparações.',
        weights: { descoberta: 3, sem_tempo: 1, variedade: 2, organizacao: 3 },
      },
      {
        id: 'q5_inadequate',
        label: 'Tenho receio de oferecer alimentos inadequados.',
        weights: { descoberta: 4, sem_tempo: 0, variedade: 1, organizacao: 4 },
      },
      {
        id: 'q5_guidance',
        label: 'Gostaria de ter mais orientação e organização.',
        weights: { descoberta: 2, sem_tempo: 1, variedade: 1, organizacao: 5 },
      },
    ],
  },
  {
    id: 'q6',
    number: 6,
    question: 'Com que frequência você tem dificuldade para decidir o que preparar?',
    options: [
      {
        id: 'q6_daily',
        label: 'Todos os dias.',
        weights: { descoberta: 1, sem_tempo: 3, variedade: 4, organizacao: 2 },
      },
      {
        id: 'q6_weekly',
        label: 'Várias vezes na semana.',
        weights: { descoberta: 1, sem_tempo: 2, variedade: 3, organizacao: 2 },
      },
      {
        id: 'q6_weekends',
        label: 'Principalmente nos finais de semana.',
        weights: { descoberta: 0, sem_tempo: 2, variedade: 2, organizacao: 2 },
      },
      {
        id: 'q6_rarely',
        label: 'Raramente.',
        weights: { descoberta: 1, sem_tempo: 1, variedade: 2, organizacao: 2 },
      },
      {
        id: 'q6_preparing',
        label: 'Ainda estou me preparando.',
        weights: { descoberta: 5, sem_tempo: 0, variedade: 0, organizacao: 3 },
      },
    ],
  },
  {
    id: 'q7',
    number: 7,
    question: 'O que mais ajudaria na sua rotina?',
    options: [
      {
        id: 'q7_daily_ideas',
        label: 'Ter ideias diferentes para todos os dias.',
        weights: { descoberta: 1, sem_tempo: 1, variedade: 5, organizacao: 1 },
      },
      {
        id: 'q7_quick',
        label: 'Encontrar receitas rápidas e práticas.',
        weights: { descoberta: 0, sem_tempo: 6, variedade: 1, organizacao: 1 },
      },
      {
        id: 'q7_by_age',
        label: 'Ter receitas organizadas por idade.',
        weights: { descoberta: 2, sem_tempo: 0, variedade: 1, organizacao: 5 },
      },
      {
        id: 'q7_sweet_savory',
        label: 'Ter opções doces e salgadas.',
        weights: { descoberta: 1, sem_tempo: 1, variedade: 4, organizacao: 2 },
      },
      {
        id: 'q7_reference_guide',
        label: 'Ter um material de consulta para organizar as refeições.',
        weights: { descoberta: 2, sem_tempo: 1, variedade: 1, organizacao: 5 },
      },
    ],
  },
];

export const PROFILES: Record<ProfileId, ProfileDefinition> = {
  descoberta: {
    id: 'descoberta',
    title: 'Mãe em fase de descoberta',
    subtitleLabel: 'Fase de Descoberta e Planejamento',
    message:
      'Você está em uma fase de descobertas! Ter informações organizadas e ideias de preparações pode ajudar a tornar esse momento mais tranquilo e planejado.',
    focusHighlight: 'Mais tranquilidade para pesquisar, planejar e consultar ideias com calma.',
    accentBg: 'bg-[#F8DDE3]/60',
    accentBorder: 'border-[#E99BAF]',
    accentText: 'text-[#8E3750]',
    benefits: [
      'Visão clara de ideias separadas por faixa etária para consultar no momento certo.',
      'Preparações simples e organizadas para evitar dúvidas de última hora na cozinha.',
      'Acesso rápido no celular para planejar com antecedência junto à rotina da família.',
    ],
  },
  sem_tempo: {
    id: 'sem_tempo',
    title: 'Mãe sem tempo',
    subtitleLabel: 'Praticidade na Rotina Corrida',
    message:
      'Sua rotina é cheia de compromissos e você precisa de praticidade. Ter diferentes ideias de receitas reunidas em um só lugar pode facilitar o planejamento das refeições.',
    focusHighlight: 'Menos tempo decidindo o que fazer e mais agilidade no dia a dia.',
    accentBg: 'bg-[#FFF7EF]',
    accentBorder: 'border-[#E99BAF]',
    accentText: 'text-[#715B52]',
    benefits: [
      'Mais de 500 ideias reunidas em um único eBook digital para consulta imediata.',
      'Opções doces e salgadas para resolver lanches e refeições sem perder tempo pesquisando.',
      'Consulta direta pelo celular sempre que precisar pensar rápido no cardápio.',
    ],
  },
  variedade: {
    id: 'variedade',
    title: 'Mãe em busca de variedade',
    subtitleLabel: 'Diversificação do Cardápio',
    message:
      'Você quer fugir da repetição e oferecer mais variedade nas refeições. Ter opções diferentes de preparações pode ajudar a renovar suas ideias para o cardápio.',
    focusHighlight: 'Novas combinações para sair da mesmice e variar as preparações da semana.',
    accentBg: 'bg-[#F8DDE3]/45',
    accentBorder: 'border-[#E99BAF]',
    accentText: 'text-[#8E3750]',
    benefits: [
      'Centenas de combinações entre preparações doces e salgadas para alternar no dia a dia.',
      'Novas formas de apresentar ingredientes conhecidos para fugir da repetição.',
      'Ideias variadas organizadas para inspirar o cardápio de toda a semana.',
    ],
  },
  organizacao: {
    id: 'organizacao',
    title: 'Mãe que busca organização',
    subtitleLabel: 'Planejamento por Fases',
    message:
      'Você valoriza organização e gosta de ter tudo à mão. Um material com receitas organizadas por fases pode facilitar suas consultas e seu planejamento.',
    focusHighlight: 'Tudo estruturado por fases em um único material de apoio.',
    accentBg: 'bg-[#A9BFA7]/25',
    accentBorder: 'border-[#A9BFA7]',
    accentText: 'text-[#455A43]',
    benefits: [
      'Receitas estruturadas por faixa etária para localizar ideias conforme cada etapa.',
      'Divisão prática entre opções doces e salgadas para montar o planejamento semanal.',
      'Material digital leve e organizado para consultar sempre que precisar.',
    ],
  },
};

export interface PhaseIllustration {
  src: string;
  alt: string;
}

export function getPhaseIllustration(q1OptionId?: string): PhaseIllustration {
  switch (q1OptionId) {
    case 'q1_8_9':
      return {
        src: '/assets/aistudio/mv-q-fase2-7-8m.png_4242ceda.jpeg',
        alt: 'Ilustração de bebê comendo com colherzinha na fase de 8 a 9 meses',
      };
    case 'q1_10_11':
      return {
        src: '/assets/aistudio/mv-q-fase3-9-11m.png_6bb8187a.jpeg',
        alt: 'Ilustração de bebê pegando alimentos em pedaços na fase de 10 a 11 meses',
      };
    case 'q1_12_plus':
      return {
        src: '/assets/aistudio/mv-q-fase4-12m.png_ac4700b2.jpeg',
        alt: 'Ilustração de bebê à mesa compartilhando refeição em família na fase de 12 meses ou mais',
      };
    case 'q1_under_6':
    case 'q1_6_7':
    default:
      return {
        src: '/assets/aistudio/mv-q-fase1-6m.png_39c07413.jpeg',
        alt: 'Ilustração de bebê experimentando as primeiras colheradas na fase inicial',
      };
  }
}

export interface QuizAnswers {
  [questionId: string]: string; // optionId
}

export interface QuizEvaluation {
  profile: ProfileDefinition;
  scores: ProfileWeights;
  isUnderSixMonths: boolean;
  babyAgeOptionId: string;
  babyAgeLabel: string;
  mainDifficultyLabel: string;
  availableTimeLabel: string;
  matchedPainTags: string[];
}

export function evaluateQuiz(answers: QuizAnswers): QuizEvaluation {
  const scores: ProfileWeights = {
    descoberta: 0,
    sem_tempo: 0,
    variedade: 0,
    organizacao: 0,
  };

  const selectedOptions: Record<string, QuizOption | undefined> = {};
  const matchedPainTags: string[] = [];

  for (const question of QUIZ_QUESTIONS) {
    const selectedOptionId = answers[question.id];
    const option = question.options.find((opt) => opt.id === selectedOptionId);
    selectedOptions[question.id] = option;

    if (option) {
      scores.descoberta += option.weights.descoberta;
      scores.sem_tempo += option.weights.sem_tempo;
      scores.variedade += option.weights.variedade;
      scores.organizacao += option.weights.organizacao;

      if (option.painTag) {
        matchedPainTags.push(option.painTag);
      }
    }
  }

  const isUnderSixMonths = answers['q1'] === 'q1_under_6';

  // Se o bebê ainda não completou 6 meses e está se preparando, reforçamos o perfil de descoberta/planejamento
  if (isUnderSixMonths) {
    scores.descoberta += 3;
  }

  // Ordenação determinística sem aleatoriedade.
  // Em caso de empate exato, usa a prioridade das perguntas Q3 e Q7 e depois ordem fixa.
  const q3Option = selectedOptions['q3'];
  const q7Option = selectedOptions['q7'];

  const candidates: ProfileId[] = ['descoberta', 'sem_tempo', 'variedade', 'organizacao'];

  let winningProfileId: ProfileId = candidates[0];
  let highestScore = -1;

  for (const candidate of candidates) {
    const candidateScore = scores[candidate];
    if (candidateScore > highestScore) {
      highestScore = candidateScore;
      winningProfileId = candidate;
    } else if (candidateScore === highestScore) {
      const currentTieBreaker =
        (q3Option?.weights[winningProfileId] ?? 0) + (q7Option?.weights[winningProfileId] ?? 0);
      const candidateTieBreaker =
        (q3Option?.weights[candidate] ?? 0) + (q7Option?.weights[candidate] ?? 0);

      if (candidateTieBreaker > currentTieBreaker) {
        winningProfileId = candidate;
      }
    }
  }

  return {
    profile: PROFILES[winningProfileId],
    scores,
    isUnderSixMonths,
    babyAgeOptionId: answers['q1'] ?? 'q1_6_7',
    babyAgeLabel: selectedOptions['q1']?.label ?? '',
    mainDifficultyLabel: selectedOptions['q3']?.label ?? 'Organizar novas ideias para as refeições.',
    availableTimeLabel: selectedOptions['q4']?.label ?? '',
    matchedPainTags,
  };
}
