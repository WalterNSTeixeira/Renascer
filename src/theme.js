export const colors = {
  bg: '#0d0f14',
  surface: '#13161e',
  surface2: '#1a1e28',
  border: '#252a38',
  accent: '#c8a96e',
  accent2: '#7eb8a4',
  danger: '#c96e6e',
  text: '#e8e0d0',
  text2: '#8a8a99',
  text3: '#4a4a5a',
};

export const PHASES = [
  {
    id: 0,
    label: 'Dia 0',
    name: 'Dia da Despedida',
    desc: 'O último dia antes da jornada. Uma despedida consciente.',
    duration: 1,
    question: 'Você está pronto para começar amanhã?',
    alertType: 'warning',
    alertMsg: 'Este é seu último dia livre. Amanhã a jornada começa de verdade.',
  },
  {
    id: 1,
    label: 'Fase 1 — Dias 1 a 15',
    name: 'Transição Suave',
    desc: 'Conteúdo sugestivo ainda tolerado, mas pornografia já está proibida.',
    duration: 15,
    question: 'Você evitou pornografia hoje?',
    alertType: 'warning',
    alertMsg: 'Atenção: conteúdo visual sugestivo ainda é tolerado, mas pornografia é proibida.',
  },
  {
    id: 2,
    label: 'Fase 2 — Dias 16 a 30',
    name: 'Corte Visual Total',
    desc: 'Todo estímulo visual sensual está cortado. Nada de conteúdo sugestivo.',
    duration: 15,
    question: 'Você eliminou todos os estímulos visuais hoje?',
    alertType: 'info',
    alertMsg: 'Nesta fase: zero conteúdo visual de qualquer natureza sensual.',
  },
  {
    id: 3,
    label: 'Fase 3 — Dias 31 a 60',
    name: 'Moderação Consciente',
    desc: 'Masturbação permitida no máximo 1 vez por dia. Sem exceções.',
    duration: 30,
    question: 'Você respeitou o limite de 1 vez hoje?',
    alertType: 'info',
    alertMsg: 'Regra: máximo 1 vez ao dia. 2 vezes = falha.',
  },
  {
    id: 4,
    label: 'Fase 4 — Dias 61 a 90',
    name: 'Alternância',
    desc: 'Dia sim, dia não. Construindo controle e disciplina real.',
    duration: 30,
    question: 'Você respeitou a alternância hoje?',
    alertType: 'info',
    alertMsg: null, // dynamic
  },
];

export const TOTAL_DAYS = 61;
