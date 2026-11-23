import id from '../i18n/id.json';
import en from '../i18n/en.json';

export type Lang = 'id' | 'en';
export const langs: Lang[] = ['id', 'en'];
const dict: Record<Lang, any> = { id, en };

/** Translate a dotted key, falling back to Indonesian, then to the key itself. */
export function t(lang: Lang, key: string): string {
  const get = (obj: any) => key.split('.').reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), obj);
  return get(dict[lang]) ?? get(dict.id) ?? key;
}

/** Read `field_en` / `field_id` from a record, falling back to Indonesian. */
export function loc(obj: Record<string, any>, field: string, lang: Lang): string {
  return (lang === 'en' && obj[`${field}_en`]) || obj[`${field}_id`] || '';
}

export function hasEn(obj: Record<string, any>, field: string): boolean {
  return Boolean(obj[`${field}_en`]);
}

/** Build a localized URL: url('en', '/blog') -> '/en/blog', url('id', '/') -> '/'. */
export function url(lang: Lang, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'id') return clean;
  return clean === '/' ? '/en' : `/en${clean}`;
}

/** Strip the locale prefix from a pathname: '/en/blog/x' -> '/blog/x'. */
export function basePath(pathname: string): string {
  const p = pathname.replace(/\/+$/, '') || '/';
  if (p === '/en') return '/';
  return p.startsWith('/en/') ? p.slice(3) : p;
}

const locales: Record<Lang, string> = { id: 'id-ID', en: 'en-US' };

export function fmtDate(date: string | null, lang: Lang, style: 'day' | 'month' = 'day'): string {
  if (!date) return '';
  const d = new Date(date.replace(' ', 'T'));
  return d.toLocaleDateString(locales[lang], style === 'day'
    ? { day: '2-digit', month: 'short', year: 'numeric' }
    : { month: 'short', year: 'numeric' });
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}

export function readTime(html: string): number {
  return Math.max(1, Math.ceil(stripHtml(html).split(' ').length / 200));
}

export function excerpt(html: string, limit = 150): string {
  const text = stripHtml(html);
  return text.length > limit ? `${text.slice(0, limit).trimEnd()}...` : text;
}
