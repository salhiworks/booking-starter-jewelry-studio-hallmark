/** The page's sections, in order — the header, the phone menu and the footer all list these. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#bring', label: 'Bringing in' },
  { href: '#fees', label: 'Appointments & fees' },
  { href: '#made', label: 'Commissions' },
  { href: '#bench', label: 'The bench' },
  { href: '#questions', label: 'Questions', header: false },
  { href: '#visit', label: 'Visit' },
];
