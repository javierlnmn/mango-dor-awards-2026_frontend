export type NavRequirement = 'staff';

export interface NavItem {
  href: string;
  label: string;
  requirements?: NavRequirement[];
}

export const NAV_ITEMS: NavItem[] = [
  { href: '/', label: 'Inicio' },
  { href: '/voting', label: 'Votación' },
  { href: '/results', label: 'Resultados' },
  { href: '/backoffice', label: 'Gestión', requirements: ['staff'] },
];
