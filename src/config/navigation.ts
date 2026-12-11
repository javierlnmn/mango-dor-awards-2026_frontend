export interface NavItem {
  href: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { href: '/', label: 'Inicio' },
  { href: '/candidates', label: 'Candidatos' },
  { href: '/categories', label: 'Categorías' },
];
