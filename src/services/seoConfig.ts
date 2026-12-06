/**
 * SEO & Structured Data Configuration for New Fitems Studio
 */

export type PageId = 'home' | 'concept' | 'services' | 'stories' | 'pricing' | 'contact';

export interface PageSEO {
  path: string;
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
  schema: object;
}

export const BASE_URL = 'https://newfitems.com';

const DEFAULT_SEO: PageSEO = {
  path: '/',
  title: 'New Fitems – Studio za telesne transformacije | Nova Pazova',
  description:
    'Transformacija tela za ljude koji nemaju vremena. Kratki treninzi snage, vođena ishrana i redovno merenje u New Fitems studiju u Novoj Pazovi.',
  keywords:
    'New Fitems Nova Pazova, transformacija tela, trening snage, vođena ishrana, vakum trake, EMS trening, EMS Sculpt, madero roler',
  ogImage: `${BASE_URL}/images/hero-trener-klijentkinja.jpg`,
  schema: {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${BASE_URL}/#webpage`,
    url: `${BASE_URL}/`,
    name: 'New Fitems – Studio za telesne transformacije',
    description:
      'Kratki treninzi snage, vođena ishrana i redovno merenje u New Fitems studiju u Novoj Pazovi.',
    inLanguage: 'sr',
  },
};

export const PAGE_SEO_DATA: Record<PageId, PageSEO> = {
  home: DEFAULT_SEO,
  concept: { ...DEFAULT_SEO, path: '/koncept' },
  services: { ...DEFAULT_SEO, path: '/usluge' },
  stories: { ...DEFAULT_SEO, path: '/iskustva' },
  pricing: { ...DEFAULT_SEO, path: '/cenovnik' },
  contact: { ...DEFAULT_SEO, path: '/kontakt' },
};

export const ROUTE_TO_PAGE: Record<string, PageId> = {
  '/': 'home',
  '/pocetna': 'home',
  '/home': 'home',
  '/koncept': 'home',
  '/metod': 'home',
  '/usluge': 'home',
  '/alati': 'home',
  '/iskustva': 'home',
  '/rezultati': 'home',
  '/cenovnik': 'home',
  '/programi': 'home',
  '/tim': 'home',
  '/kontakt': 'home',
};

export const PAGE_TO_ROUTE: Record<PageId, string> = {
  home: '/',
  concept: '/koncept',
  services: '/usluge',
  stories: '/iskustva',
  pricing: '/cenovnik',
  contact: '/kontakt',
};

export function updateDocumentSEO(pageId: PageId): void {
  const seo = PAGE_SEO_DATA[pageId] || PAGE_SEO_DATA.home;
  document.title = seo.title;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', seo.description);
  }
}
