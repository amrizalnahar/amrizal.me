export const navItems = [
  { key: 'home', path: '/' },
  { key: 'about', path: '/about' },
  { key: 'portfolio', path: '/portfolio' },
  { key: 'blog', path: '/blog' },
  { key: 'contact', path: '/contact' },
];

export const navClass = (isActive: boolean) =>
  `px-3 py-2 rounded-md text-sm font-medium ${isActive
    ? 'text-primary-600 bg-primary-600/5'
    : 'text-neutral-600 dark:text-neutral-300 hover:text-primary-600 hover:bg-primary-600/5 transition-colors'}`;

export const langBtnClass = (isActive: boolean) =>
  `px-2.5 py-1 rounded-full text-xs font-medium ${isActive
    ? 'bg-primary-600 text-white'
    : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors'}`;
