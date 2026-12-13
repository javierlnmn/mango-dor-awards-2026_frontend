import { type IconType } from 'react-icons';
import {
  FaBroadcastTower,
  FaGlassCheers,
  FaListUl,
  FaTrophy,
  FaUserCircle,
  FaVoteYea,
} from 'react-icons/fa';

export interface GuideTopic {
  icon: IconType;
  label: string;
  title: string;
  body: string;
}

export const PROGRAM_GUIDE: GuideTopic[] = [
  {
    icon: FaBroadcastTower,
    label: 'Qué es',
    title: 'Una gala de premios muy en serio',
    body: 'Los Mango D\'Or Awards son unos premios anuales que celebran los momentos, manías y hazañas más memorables del año. Nada de Óscars ni Grammys — aquí se premia la vida real, tal cual es: absurda, dramática y perfectamente digna de un trofeo.',
  },
  {
    icon: FaListUl,
    label: 'Categorías',
    title: 'Ocho categorías, cero piedad',
    body: 'Cada categoría reconoce un tipo de comportamiento inconfundible: el meme del año, el drama que nadie pidió, el look que rompió internet. Si existe, probablemente ya tiene su propio premio.',
  },
  {
    icon: FaVoteYea,
    label: 'Votación',
    title: 'El público decide, los números no mienten',
    body: 'El presentador abre cada categoría en directo. Repartes 4, 2 y 1 puntos entre los nominados y ves crecer los votos al momento, sin saber quién va ganando hasta la revelación.',
  },
  {
    icon: FaGlassCheers,
    label: 'La gala',
    title: 'Una noche, un ganador por categoría',
    body: 'Toda la votación ocurre durante la gala, categoría a categoría. Cada ganador se revela en directo. Trofeos, algún discurso improvisado y, seguramente, alguna sorpresa incómoda garantizada.',
  },
];

export interface NavChannel {
  icon: IconType;
  title: string;
  description: string;
  to: string;
}

export const NAV_CHANNELS: NavChannel[] = [
  {
    icon: FaVoteYea,
    title: 'Votación',
    description:
      'La gala en directo. Cada categoría se abre, se vota y se revela en el momento.',
    to: '/voting',
  },
  {
    icon: FaUserCircle,
    title: 'Acceso',
    description:
      'Entra con tu cuenta de invitado para poder votar durante la gala.',
    to: '/access',
  },
];

export interface VotingStep {
  title: string;
  description: string;
  icon: IconType;
}

export const VOTING_STEPS: VotingStep[] = [
  {
    title: 'Cuenta requerida',
    description: 'Regístrate o inicia sesión para poder participar.',
    icon: FaUserCircle,
  },
  {
    title: 'Sintonizar la gala',
    description: 'Entra en la votación y espera a que se abra la primera categoría.',
    icon: FaBroadcastTower,
  },
  {
    title: 'Repartir los votos',
    description: 'Reparte 4, 2 y 1 puntos entre tus nominados favoritos.',
    icon: FaVoteYea,
  },
  {
    title: 'La revelación',
    description: 'Al cerrar cada categoría, se desvela quién se lleva el trofeo.',
    icon: FaTrophy,
  },
];

export interface HeroStat {
  value: string;
  label: string;
}

export const CHYRON_MESSAGES = [
  'Ocho categorías',
  'Votación en directo',
  'Categorías secretas hasta la gala',
  'Sin jurados',
  'Solo invitados',
  'Ganadores revelados al momento',
];

export const FINISHED_CHYRON_MESSAGES = [
  'Gala finalizada',
  'Ganadores revelados',
  'Gracias por votar',
  'Hasta la próxima edición',
];

export const LIVE_CHYRON_MESSAGES = [
  'Gala en directo',
  'Vota ahora',
  'Categorías reveladas una a una',
  'Solo invitados',
  'Ganadores revelados al momento',
];

export const HERO_STATS: HeroStat[] = [
  { value: '08', label: 'Categorías' },
  { value: '∞', label: 'Egos en juego' },
  { value: '01', label: 'Noche decisiva' },
];
