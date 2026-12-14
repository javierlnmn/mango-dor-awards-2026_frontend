interface VotingGuideStep {
  title: string;
  description: string;
}

export const VOTING_GUIDE_TITLE = 'Cómo funciona la gala';

export const VOTING_GUIDE_STEPS: VotingGuideStep[] = [
  {
    title: 'En directo',
    description:
      'La votación es en tiempo real. El presentador guía la gala y abre cada categoría cuando toca.',
  },
  {
    title: 'Vota como quieras',
    description:
      'En cada categoría puedes dar 1, 2 o 3 votos de 4, 2 y 1 puntos, en cualquier combinación. Por ejemplo, solo 2 puntos, o 4 y 1.',
  },
  {
    title: 'Marcador anónimo',
    description:
      'Los puntos se actualizan en pantalla al momento, pero los votos y los nominados son anónimos.',
  },
  {
    title: 'El podio',
    description: 'Cuando todos hayan votado, se revela el podio.',
  },
];
