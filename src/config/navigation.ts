export interface NavItem {
  href: string;
  label: string;
  isStaffOnly?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { href: '/', label: 'Inicio' },
  { href: '/voting', label: 'Votación' },
  { href: '/results', label: 'Resultados' },
  { href: '/backoffice', label: 'Gestión', isStaffOnly: true },
];
