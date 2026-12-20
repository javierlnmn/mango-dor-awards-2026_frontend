export type NavRequirement = 'staff' | 'galaFinished';

export interface NavItem {
  href: string;
  label: string;
  requirements?: NavRequirement[];
}

export const NAV_ITEMS: NavItem[] = [
  { href: '/', label: 'Inicio' },
  { href: '/voting', label: 'Votación' },
  { href: '/results', label: 'Resultados', requirements: ['galaFinished'] },
  { href: '/backoffice', label: 'Gestión', requirements: ['staff'] },
];
