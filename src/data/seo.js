/**
 * Social / Open Graph defaults.
 * Set VITE_SITE_URL in .env to your live domain (no trailing slash).
 * Must match the URL people actually share — a dead custom domain breaks WhatsApp/Telegram/Messenger.
 */
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || 'https://portfolio-m38t.vercel.app'
).replace(/\/$/, '');

/** Exact 1200×630 JPEG — absolute URL required by Facebook / WhatsApp / Telegram / Instagram */
export const OG_IMAGE =
  'https://res.cloudinary.com/dbtkfjrvd/video/upload/so_0,w_1200,h_630,c_fill,q_auto:good,f_jpg/v1777759925/12665405_2088_720_60fps_ld3elk.jpg';

export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export const DEFAULT_SEO = {
  en: {
    title: 'Khadidja Hassani — Web Design & Development',
    description:
      'Khadidja Hassani builds fast, scalable websites and apps with React, Next.js, Node.js, and MongoDB for ambitious brands.',
    siteName: 'Khadidja Hassani',
  },
  fr: {
    title: 'Khadidja Hassani — Design & développement web',
    description:
      'Khadidja Hassani crée des sites et apps rapides et scalables avec React, Next.js, Node.js et MongoDB pour les marques ambitieuses.',
    siteName: 'Khadidja Hassani',
  },
};

export const ROUTE_SEO = {
  '/': {
    en: { title: 'Khadidja Hassani — Web Design & Development', description: DEFAULT_SEO.en.description },
    fr: { title: 'Khadidja Hassani — Design & développement web', description: DEFAULT_SEO.fr.description },
  },
  '/about': {
    en: {
      title: 'About — Khadidja Hassani',
      description: 'Background, process, and selected work from Khadidja Hassani.',
    },
    fr: {
      title: 'À propos — Khadidja Hassani',
      description: 'Parcours, process et travaux sélectionnés de Khadidja Hassani.',
    },
  },
  '/projects': {
    en: {
      title: 'Projects — Khadidja Hassani',
      description: 'Selected web design and development projects: e-commerce, landing pages, SaaS, and more.',
    },
    fr: {
      title: 'Projets — Khadidja Hassani',
      description: 'Projets web sélectionnés : e-commerce, landing pages, SaaS et plus encore.',
    },
  },
  '/services': {
    en: {
      title: 'Services — Khadidja Hassani',
      description: 'Web development packages: portfolios, business sites, SaaS, e-commerce, and SEO. Transparent pricing.',
    },
    fr: {
      title: 'Services — Khadidja Hassani',
      description: 'Packages de développement web : portfolios, sites pro, SaaS, e-commerce et SEO. Tarifs transparents.',
    },
  },
  '/contact': {
    en: {
      title: 'Contact — Khadidja Hassani',
      description: 'Start a project with Khadidja Hassani.',
    },
    fr: {
      title: 'Contact — Khadidja Hassani',
      description: 'Lancez un projet avec Khadidja Hassani.',
    },
  },
};

export function resolveSeo({ pathname, lang = 'en', projectTitle, projectDesc } = {}) {
  const locale = lang === 'fr' ? 'fr' : 'en';
  const defaults = DEFAULT_SEO[locale];
  const route = ROUTE_SEO[pathname]?.[locale];

  if (pathname?.startsWith('/projects/') && projectTitle) {
    return {
      title: `${projectTitle} — ${defaults.siteName}`,
      description: projectDesc || defaults.description,
      siteName: defaults.siteName,
    };
  }

  return {
    title: route?.title || defaults.title,
    description: route?.description || defaults.description,
    siteName: defaults.siteName,
  };
}
