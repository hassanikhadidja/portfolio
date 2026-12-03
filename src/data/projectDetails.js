import { projects } from './content';

/** Rich copy + assets; merged with `projects` row when slug matches. */
const PROJECT_DETAILS = {
  racelia: {
    heroTitle: 'RACÈLIA',
    heroDesc: `Full e-commerce website

Luxury storefront for RACÈLIA, an Algerian women’s bag brand. Chanel inspired look, multi brand catalog, cart, checkout, accounts, and a full admin dashboard.`,
    client: 'RACÈLIA',
    serviceProvided: 'E-Commerce Design & Development',
    mockupTicker: 'LUXURY · MULTI-BRAND · ADMIN · CART · CHECKOUT',
    liveUrl: 'https://racelia-f-bnhu.vercel.app/',
    codeUrl: 'https://github.com/hassanikhadidja/racelia-F',
    heroFrameImage:
      'https://res.cloudinary.com/dbtkfjrvd/image/upload/v1792760077/Sans_titre_15_rybse7.png',
    mockupBrandWord: 'RACÈLIA',
    goalImage:
      'https://res.cloudinary.com/dbtkfjrvd/image/upload/v1792760424/Sans_titre_16_ddq8lu.png',
    goalText: [
      'Custom e-commerce for RACÈLIA, built for bags and ready to grow into a multi brand marketplace.',
      'Elegant shopping flow to browse collections, order online, and track deliveries.',
      'Admin dashboard to manage brands, products, stock, orders, and customers.',
      'Built from scratch and ready to welcome new brands.',
    ],
    processVideo:
      'https://res.cloudinary.com/dbtkfjrvd/video/upload/v1792760760/download_l5u1l6.mp4',
    processVideoAmbient: true,
    processText: [
      'Designed and built the storefront from scratch with collections, filters, wishlist, cart, accounts, and wholesale.',
      'Shipped a full admin for brands, stock, orders, customers, deliveries, promotions, FAQ, returns, and analytics.',
      'Added transactional emails plus brand visuals, banners, and marketing assets.',
    ],
    resultVideo:
      'https://res.cloudinary.com/dbtkfjrvd/video/upload/v1792760970/download_1_zgjflc.mp4',
    resultVideoAmbient: true,
    resultText: [
      'Live mobile first store covering discovery, checkout, tracking, and automated confirmations.',
      'Client runs brands, stock, orders, and support from the admin without developer help.',
      'Scalable base for RACÈLIA as a multi brand marketplace in Algeria.',
    ],
    showEcommerceDemo: false,
  },
  wellnest: {
    heroTitle: 'WELLNEST · بيت العافية',
    heroDesc: `Wellness and nutrition platform

Custom bilingual platform for WELLNEST. Personalized questionnaire, life stage programs, shop, recipes, and articles in French and Arabic.`,
    client: 'WELLNEST',
    serviceProvided: 'Website Design & Development',
    mockupTicker: 'FR/AR · QUESTIONNAIRE · PROGRAMS · SHOP · WHATSAPP',
    liveUrl: 'https://wellnest-3jg3.vercel.app/',
    codeUrl: 'https://github.com/hassanikhadidja/wellnest',
    heroFrameImage:
      'https://res.cloudinary.com/tui0hpy4/image/upload/v1792763142/Sans_titre_1_qwkumb.jpg',
    mockupBrandWord: 'WELLNEST',
    goalImage:
      'https://res.cloudinary.com/tui0hpy4/image/upload/v1792763294/Sans_titre_bfxug7.jpg',
    goalText: [
      'Warm wellness platform for Algerian families from birth to adolescence.',
      'Questionnaire that delivers analysis, a tailored program, and a shopping list.',
      'Programs by life stage, e-book shop, recipes, articles, accounts, booking, and newsletter.',
      'Fully bilingual FR/AR experience built from scratch.',
    ],
    processVideo:
      'https://res.cloudinary.com/tui0hpy4/video/upload/v1792763439/download_2_jkprpp.mp4',
    processVideoAmbient: true,
    processText: [
      'Built a responsive FR/AR site with a nutrition questionnaire and generated plans.',
      'Added programs, shop, recipes, articles, newsletter, accounts, search, booking, and WhatsApp.',
      'Created identity, logos, illustrations, and layouts for a calm professional feel.',
    ],
    resultVideo:
      'https://res.cloudinary.com/tui0hpy4/video/upload/v1792763710/download_3_hwnvop.mp4',
    resultVideoAmbient: true,
    resultText: [
      'Live mobile platform from questionnaire to program and shopping list.',
      'Families get clear guidance, content, booking, and WhatsApp contact in two languages.',
      'Stronger digital presence for WELLNEST across Algeria.',
    ],
    showEcommerceDemo: false,
  },
  ajbloks: {
    heroTitle: 'AJ BLOKS',
    heroDesc: `Full e-commerce website

Custom store for AJ BLOKS with 50+ toys, accounts, cart, loyalty, wholesale, FAQ, blog, and a full admin dashboard.`,
    client: 'AJ BLOKS',
    serviceProvided: 'E-Commerce Design & Development',
    mockupTicker: '50+ TOYS · ADMIN · LOYALTY · WHOLESALE · EMAIL',
    liveUrl: 'https://ajbloks-frontend-3xpe.vercel.app/',
    codeUrl: 'https://github.com/hassanikhadidja/ajbloks-frontend',
    heroFrameImage:
      'https://res.cloudinary.com/dbtkfjrvd/image/upload/v1784940769/og-image_mndyvf.png',
    mockupBrandWord: 'AJ BLOKS',
    goalImage:
      'https://res.cloudinary.com/dbtkfjrvd/image/upload/v1784942193/Design_sans_titre_-_2026-07-25T021600.616_ksji9n.png',
    goalText: [
      'Fun family friendly store for an Algerian toy brand with 50+ products.',
      'Accounts, online orders, tracking, loyalty, promotions, and wholesale.',
      'Private admin for products, stock, orders, customers, and support.',
      'Built from scratch without Shopify.',
    ],
    processVideo:
      'https://res.cloudinary.com/dbtkfjrvd/video/upload/v1784943268/download_2_sruuvj.mp4',
    processVideoAmbient: true,
    processText: [
      'Designed a playful storefront with 20+ pages, filters, cart, loyalty, and wholesale.',
      'Built a 10 module admin with analytics and transactional emails.',
      'Created visual identity, banners, and marketing assets.',
    ],
    resultVideo:
      'https://res.cloudinary.com/dbtkfjrvd/video/upload/v1784943724/download_3_k1umpq.mp4',
    resultVideoAmbient: true,
    resultText: [
      'Live mobile store for discovery, checkout, tracking, and confirmations.',
      'Team manages catalog, orders, loyalty, and support from the admin alone.',
      'Scalable setup that supports AJ BLOKS growth in Algeria.',
    ],
    showEcommerceDemo: false,
  },
  'badee-beauty': {
    heroTitle: 'BADEE Beauty',
    heroDesc: `Full e-commerce website

Custom beauty store with catalog, accounts, admin, blog, and automated emails, built from scratch.`,
    client: 'BADEE Beauty',
    serviceProvided: 'E-Commerce Design & Development',
    mockupTicker: '64+ PRODUCTS · ADMIN · BLOG · EMAILJS · COD',
    liveUrl: 'https://badee-beauty-frontend.vercel.app/',
    codeUrl: 'https://github.com/hassanikhadidja/BADEE-BEAUTY-FRONTEND',
    heroFrameImage:
      'https://res.cloudinary.com/dbtkfjrvd/image/upload/v1778715273/Design_sans_titre_19_y1fvkv.png',
    mockupBrandWord: 'BADEE',
    goalImage:
      'https://res.cloudinary.com/dbtkfjrvd/image/upload/v1778715397/Design_sans_titre_20_s0gp8p.png',
    goalText: [
      'Online store for BADEE Beauty with 64+ skincare, makeup, and hair products.',
      'Accounts, order management, and a private admin without Shopify.',
      'Natural, luxurious look made for Algerian women.',
    ],
    processVideo:
      'https://res.cloudinary.com/dbtkfjrvd/video/upload/v1778715993/Design_sans_titre_6_yrzexq.mp4',
    processVideoAmbient: true,
    processText: [
      'Built the storefront with filters, wishlist, cart, and a pink black brand system.',
      'Shipped admin for products, orders, blog, banners, users, and live stats.',
      'Connected EmailJS confirmations and AI generated visual assets.',
    ],
    resultVideo:
      'https://res.cloudinary.com/dbtkfjrvd/video/upload/v1778716683/Design_sans_titre_7_zdl6ic.mp4',
    resultVideoAmbient: true,
    resultText: [
      'Live mobile shop from browse to COD checkout and email confirmation.',
      'Client runs the store alone from the admin panel.',
      'Real users, real orders, and a stronger digital beauty brand.',
    ],
    showEcommerceDemo: false,
  },
  'bel-nco': {
    heroTitle: 'BEL*NCO',
    heroGradient: 'linear-gradient(145deg, #252320 0%, #3a3632 50%, #181716 100%)',
    heroDesc: `Landing page and order system

Arabic first landing for an Algerian skincare duo with automated order capture.`,
    client: 'BEL*NCO',
    serviceProvided: 'Landing Page Design & Development',
    mockupTicker: 'RTL · ARABIC · GOOGLE SHEETS · MOBILE FIRST',
    liveUrl: 'https://friendly-cassata-700933.netlify.app/',
    codeUrl: 'https://github.com/hassanikhadidja/landing-page-blenco',
    heroFrameImage:
      'https://res.cloudinary.com/dbtkfjrvd/image/upload/v1778710739/Design_sans_titre_16_kzdgz0.png',
    mockupBrandWord: 'BEL*NCO',
    goalImage:
      'https://res.cloudinary.com/dbtkfjrvd/image/upload/v1778710876/Design_sans_titre_18_klwdft.png',
    goalText: [
      'High converting Arabic landing page for the Double Cleansing Ritual.',
      'Orders collected through a simple form into a spreadsheet.',
      'Premium look with a fast mobile first checkout path.',
    ],
    processVideo:
      'https://res.cloudinary.com/dbtkfjrvd/video/upload/v1778711007/Design_sans_titre_4_x9x7ad.mp4',
    processVideoAmbient: true,
    processText: [
      'Crafted a bilingual RTL layout with warm neutrals and bold type.',
      'Mapped hero, product story, and a short order form.',
      'Connected Google Sheets so every order lands with a timestamp.',
    ],
    resultVideo:
      'https://res.cloudinary.com/dbtkfjrvd/video/upload/v1778711024/Design_sans_titre_5_ihplss.mp4',
    resultVideoAmbient: true,
    resultText: [
      'Live mobile landing with an order pipeline in Google Sheets.',
      'Brand prestige kept while orders take under 60 seconds.',
    ],
    showEcommerceDemo: false,
  },
  'digital-wedding-invitation-templates': {
    heroTitle: 'Digital Wedding Invitation Templates',
    heroDesc:
      'Interactive mobile wedding invitation with intro, program, RSVP, maps, gifts, and optional guest management.',
    client: 'Private clients',
    serviceProvided: 'Website Design & Development',
    mockupTicker: 'RSVP · MAPS · GIFTS · FR/EN · TEMPLATE',
    liveUrl: 'https://wedding-card-demo2-o6bz.vercel.app/page1.html',
    codeUrl: 'https://github.com/hassanikhadidja/wedding-card-demo2',
    heroFrameImage:
      'https://res.cloudinary.com/dbtkfjrvd/image/upload/v1778697569/Ajouter_un_titre_tupasa.png',
    mockupBrandWord: 'Alex & Diane',
    goalVideo: 'https://res.cloudinary.com/dbtkfjrvd/video/upload/v1778718942/Design_sans_titre_8_tbgqy1.mp4',
    goalVideoAmbient: true,
    goalText: [
      'Replace paper invites with a premium digital card guests love to open.',
      'One shared link for story, program, venue, dress code, gifts, and RSVP.',
      'Sellable template with Sheets RSVP or a full guest dashboard.',
    ],
    processImage:
      'https://res.cloudinary.com/dbtkfjrvd/image/upload/v1778719951/Design_sans_titre_22_grzurn.png',
    processText: [
      'Designed a scroll mobile UI with wax seal intro, botanicals, and calligraphy.',
      'Added timeline, maps, calendar, FR/EN toggle, and gift module.',
      'Built Sheets RSVP and premium guest dashboard delivery tiers.',
    ],
    resultVideo: 'https://res.cloudinary.com/dbtkfjrvd/video/upload/v1778720314/Design_sans_titre_9_ujjfri.mp4',
    resultVideoAmbient: true,
    resultText: [
      'Shareable live invitation that feels handcrafted and works like an app.',
      'Guests RSVP, check the schedule, get directions, and send gifts on one page.',
    ],
    showEcommerceDemo: false,
  },
  'florea-paris-florist': {
    heroTitle: 'Floréa',
    heroDesc: `Florist e-commerce website

Elegant Paris florist store with carousel, filterable catalog, cart, and VISA checkout. Mobile first.`,
    client: 'Floréa',
    serviceProvided: 'E-Commerce Design & Development',
    mockupTicker: 'NEXT.JS · CART · VISA · SSG · MOBILE FIRST',
    liveUrl: 'https://florea-six.vercel.app/',
    coverImage:
      'https://res.cloudinary.com/dbtkfjrvd/video/upload/so_1,w_1200,f_jpg,q_auto/v1779926887/Design_sans_titre_11_u1pm7i.jpg',
    coverVideo:
      'https://res.cloudinary.com/dbtkfjrvd/video/upload/v1779926887/Design_sans_titre_11_u1pm7i.mp4',
    heroFrameVideo:
      'https://res.cloudinary.com/dbtkfjrvd/video/upload/v1779926887/Design_sans_titre_11_u1pm7i.mp4',
    mockupBrandWord: 'Floréa',
    goalVideo:
      'https://res.cloudinary.com/dbtkfjrvd/video/upload/v1779927247/Design_sans_titre_12_iogynz.mp4',
    goalVideoAmbient: true,
    goalText: [
      'Turn a Paris florist brochure into a real sales funnel on one link.',
      'Show identity, offers, catalog, delivery, and contact on mobile first.',
      'Support cart, VISA or cash, and cart persistence between visits.',
    ],
    processVideo:
      'https://res.cloudinary.com/dbtkfjrvd/video/upload/v1779927641/Design_sans_titre_13_cvtwcb.mp4',
    processVideoAmbient: true,
    processText: [
      'Designed a floral Next.js UI with carousel, tabbed catalog, and product pages.',
      'Built slide out cart with localStorage and a VISA or cash checkout.',
      'Structured routes and SSG bouquet pages from a single product data file.',
    ],
    resultVideo:
      'https://res.cloudinary.com/dbtkfjrvd/video/upload/v1779927837/Design_sans_titre_14_jsds3q.mp4',
    resultVideoAmbient: true,
    resultText: [
      'Live responsive florist store for browse, cart, and checkout in the browser.',
      'Fast to deploy and ready for a real payment provider later.',
      'Elegant template that works for daily Paris orders.',
    ],
    showEcommerceDemo: false,
  },
};

function baseFromProject(p) {
  return {
    slug: p.slug,
    heroTitle: p.title,
    heroDesc: `${p.description} We aligned structure, visuals, and performance so the experience feels intentional on every device.`,
    client: 'Brand partner',
    serviceProvided:
      p.category === 'E-Commerce'
        ? 'E-Commerce Design & Development'
        : p.category === 'Branding'
          ? 'Branding & Digital'
          : 'Website Design & Development',
    mockupTicker: `${String(p.category).toUpperCase()} · ${p.year}`,
    heroFrameImage: null,
    heroGradient: p.color,
    mockupBrandWord: p.title.split(/\s+/)[0],
    goalText: [
      'Ship a fast experience that matches the brand and stays easy to maintain.',
      'Clear hierarchy, trustworthy messaging, and simple flows.',
    ],
    processText: [
      'Discovery and information architecture into UI design and build.',
      'Iterative QA on type, spacing, and interactions until it felt cohesive.',
    ],
    resultText: [
      'Polished digital presence ready for real visitors.',
      'Structure that scales as content grows.',
    ],
    showEcommerceDemo: p.category === 'E-Commerce',
  };
}

function orphanDefaults(slug) {
  return {
    slug,
    heroTitle: slug,
    heroDesc: '',
    client: '',
    serviceProvided: 'Website Design & Development',
    mockupTicker: 'CASE STUDY',
    heroFrameImage: null,
    heroGradient: 'linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%)',
    mockupBrandWord: slug,
    goalText: '',
    processText: '',
    resultText: '',
    showEcommerceDemo: false,
  };
}

export function getProjectDetail(slug) {
  const bespoke = PROJECT_DETAILS[slug];
  const project = projects.find((x) => x.slug === slug);
  if (!project && !bespoke) return null;

  const base = project ? baseFromProject(project) : orphanDefaults(slug);
  return { ...base, ...(bespoke || {}) };
}

/** Exterior card cover (grids, home, about). Detail page uses heroFrameImage / heroFrameVideo separately. */
export function getProjectCover(detail) {
  if (!detail) return { video: null, image: null };
  // Prefer static image on cards — cover videos often leave empty letterbox space in masonry layouts
  if (detail.coverImage) return { video: null, image: detail.coverImage };
  if (detail.heroFrameImage) return { video: null, image: detail.heroFrameImage };
  if (detail.coverVideo) return { video: detail.coverVideo, image: null };
  if (detail.heroFrameVideo) return { video: detail.heroFrameVideo, image: null };
  return { video: null, image: null };
}

/** Short label for card footer “Name — stack” (matches About showcase tone). */
const RELATED_STACK = {
  racelia: 'E-Commerce Design & Development',
  wellnest: 'Website Design & Development',
  ajbloks: 'Website Design & Development',
  'bel-nco': 'Landing page',
  'digital-wedding-invitation-templates': 'Website Design & Development',
  'badee-beauty': 'Website Design & Development',
  'florea-paris-florist': 'Website Design & Development',
};

/**
 * Cards shaped like About showcase: { slug, name, stack, image?, bg }
 */
export function getRelatedProjects(currentSlug, limit = 4) {
  const pool = [];
  const seen = new Set([currentSlug]);

  for (const p of projects) {
    if (seen.has(p.slug)) continue;
    seen.add(p.slug);
    const d = getProjectDetail(p.slug);
    const cover = getProjectCover(d);
    pool.push({
      slug: p.slug,
      name: p.title,
      stack: p.category,
      image: cover.image,
      video: cover.video,
      bg: p.color,
    });
  }

  for (const s of ['bel-nco', 'digital-wedding-invitation-templates', 'badee-beauty', 'florea-paris-florist']) {
    if (seen.has(s)) continue;
    const d = getProjectDetail(s);
    if (!d) continue;
    seen.add(s);
    const cover = getProjectCover(d);
    pool.push({
      slug: s,
      name: d.heroTitle || s,
      stack: RELATED_STACK[s] || d.serviceProvided?.split('·')[0]?.trim() || 'Project',
      image: cover.image,
      video: cover.video,
      bg: d.heroGradient || 'linear-gradient(160deg, #1a1a1a 0%, #141414 100%)',
    });
  }

  return pool.slice(0, limit);
}
