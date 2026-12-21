/**
 * Route table, copy and structured data for the server-rendered pages
 * (service landing pages, blog, contact). Shared by the server (which renders
 * the HTML and head tags) and the client (which hydrates it), so both always
 * agree on what a page says.
 *
 * Nothing here invents clinic facts: every page is assembled from the live
 * service catalog, FAQ list, team data and clinic details the site already
 * shows. The only new copy is page titles, descriptions and H1s.
 */

import { CLINIC_INFO } from '../data/clinicData';
import { STATIC_FAQS } from '../data/staticFaqs';
import type { DentalService, FAQ, Doctor, ConsultantDoctor } from '../types';

export const SITE_URL = 'https://vihanadental.in';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/vihana_exterior_sign_1784919394277.jpg`;
/** Stable @id so page-level schema can point back at the clinic entity. */
export const CLINIC_ID = `${SITE_URL}/#clinic`;

export interface BlogPostLite {
  id: string;
  slug: string;
  title: string;
  content: string;
  author: string;
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
}

/** Everything a page needs to render, serialised into the HTML for hydration. */
export interface PageData {
  path: string;
  services: DentalService[];
  faqs: FAQ[];
  doctors: Doctor[];
  consultants: ConsultantDoctor[];
  posts: BlogPostLite[];
  post?: BlogPostLite;
}

export interface ServicePageDef {
  kind: 'service';
  path: string;
  /** Service ids from the live catalog that this page covers. */
  serviceIds: string[];
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  /** Short label for nav/footer/"related" links. */
  navLabel: string;
  /** How the treatment is named inside FAQ questions ("Invisalign", "dental implants"). */
  shortName: string;
  /** Existing site FAQs (matched by question text) reused verbatim. */
  faqMatch: RegExp[];
  /** Team members shown on the page, by id (lead doctors or consultants). */
  specialistIds: string[];
  /** Existing gallery photos shown on the page. */
  photos: { src: string; alt: string; caption: string }[];
  /** Overrides for pages that cover several catalog services (schema.org name / serviceType). */
  schemaName?: string;
  schemaServiceType?: string;
  /** Extra explanatory sections rendered after the treatment detail. */
  sections?: { heading: string; paragraphs: string[] }[];
}

/** Path of the dental tourism page; its FAQ and schema differ from a single treatment's. */
export const DENTAL_TOURISM_PATH = '/dental-tourism-coimbatore';

export const SERVICE_PAGES: ServicePageDef[] = [
  {
    kind: 'service',
    path: '/orthodontist-coimbatore',
    serviceIds: ['invisalign-aligners', 'damon-braces', 'ceramic-braces', 'metal-braces', 'normal-braces'],
    title: 'Orthodontist in Coimbatore (Kalapatti) | Braces & Invisalign | Vihana Dental Care',
    description:
      'Specialist orthodontist in Kalapatti, Coimbatore: Dr. N. Sanchana, MDS (Orthodontics & Dentofacial Orthopedics). Invisalign, clear aligners, metal, ceramic and Damon braces for children, teens and adults.',
    h1: 'Orthodontist in Coimbatore (Kalapatti): Braces & Clear Aligners',
    eyebrow: 'Orthodontics · Braces · Clear Aligners',
    navLabel: 'Orthodontist & Orthodontic Treatment',
    shortName: 'orthodontic treatment',
    schemaName: 'Orthodontic treatment (braces and clear aligners)',
    schemaServiceType: 'Orthodontic treatment',
    faqMatch: [],
    specialistIds: ['doc-1'],
    photos: [
      { src: '/images/dr_sanchana_consultation_1784919412452.jpg', alt: 'Dr. N. Sanchana, orthodontist, at her consultation desk at Vihana Dental Care in Kalapatti', caption: 'Dr. N. Sanchana, MDS (Orthodontics), at the consultation desk' },
      { src: '/images/invisalign_aligners_boxes_1784919447537.jpg', alt: 'Invisalign aligner boxes at the Vihana Dental Care aligner suite in Kalapatti', caption: 'Invisalign clear aligner suite' }
    ],
    sections: [
      {
        heading: 'Orthodontic care led by a specialist orthodontist',
        paragraphs: [
          'Orthodontics is the branch of dentistry that straightens teeth and corrects the bite and jaw alignment. Vihana Dental Care in Kalapatti, Coimbatore is led by Dr. N. Sanchana, who holds an MDS in Orthodontics & Dentofacial Orthopedics, has more than 8 years of clinical experience, and is Invisalign qualified and Brava Lingual Braces certified.',
          'The same orthodontist examines you, plans the treatment and follows your progress, so the plan you are shown at the first visit is the one you are treated on.'
        ]
      },
      {
        heading: 'Braces or clear aligners: which is right for you?',
        paragraphs: [
          'Clear aligners such as Invisalign are nearly invisible, removable trays that you change through a planned series. They suit many adults and teenagers who want a discreet option and can wear them consistently. Fixed braces (metal, ceramic or Damon) stay on the teeth throughout treatment and are often recommended for more complex tooth movements and for younger children who may not wear removable trays reliably.',
          'Neither is better for everyone. The choice depends on your teeth, your bite, your age and your lifestyle, which is why the first step is an orthodontic examination, not a sales conversation.'
        ]
      },
      {
        heading: 'What your first orthodontic consultation includes',
        paragraphs: [
          'You are examined, your concerns and goals are discussed, and the orthodontist explains whether braces, aligners or no treatment is the right option. For aligner cases a 3D digital scan and a treatment simulation show the planned result before you start. You also receive a cost estimate for the recommended treatment, so you know the commitment before you decide.'
        ]
      },
      {
        heading: 'Orthodontic treatment for children, teenagers and adults',
        paragraphs: [
          'Children are often first checked for orthodontic needs around the age of 7, because some jaw and bite problems are easier to guide while the child is still growing. Teenagers make up many braces and aligner patients. Adults can have orthodontic treatment at any age, provided their teeth and gums are healthy.'
        ]
      }
    ]
  },
  {
    kind: 'service',
    path: '/invisalign-coimbatore',
    serviceIds: ['invisalign-aligners'],
    title: 'Invisalign in Coimbatore | Clear Aligners by an Orthodontist | Vihana Dental Care',
    description:
      'Invisalign and clear aligners at Vihana Dental Care, Kalapatti, Coimbatore, with Dr. N. Sanchana, MDS (Orthodontics). See the process, pricing and book an appointment.',
    h1: 'Invisalign & Clear Aligners in Coimbatore (Kalapatti)',
    eyebrow: 'Orthodontics · Clear Aligners',
    navLabel: 'Invisalign & Clear Aligners',
    shortName: 'Invisalign',
    faqMatch: [/invisalign/i],
    specialistIds: ['doc-1'],
    photos: [
      { src: '/images/invisalign_aligners_boxes_1784919447537.jpg', alt: 'Invisalign aligner boxes at the Vihana Dental Care aligner suite in Kalapatti', caption: 'Invisalign & Invisalign First Clear Aligners Suite' },
      { src: '/images/dr_sanchana_consultation_1784919412452.jpg', alt: 'Dr. N. Sanchana at her consultation desk at Vihana Dental Care', caption: 'Dr. N. Sanchana Consultation Desk & Invisalign Suite' }
    ]
  },
  {
    kind: 'service',
    path: '/dental-implants-coimbatore',
    serviceIds: ['dental-implants'],
    title: 'Dental Implants in Coimbatore (Kalapatti) | Vihana Dental Care',
    description:
      'Dental implants and full mouth rehab at Vihana Dental Care, Kalapatti, Coimbatore: computer-guided keyhole placement with 3D CBCT planning. See the steps and book a consultation.',
    h1: 'Dental Implants in Coimbatore (Kalapatti)',
    eyebrow: 'Implants · Full Mouth Rehab',
    navLabel: 'Dental Implants',
    shortName: 'dental implants',
    // The existing implant-cost FAQ quotes a different price from the service
    // card, so it is deliberately not repeated here — see CONTENT_REVIEW.md.
    faqMatch: [],
    specialistIds: ['consultant-saraaj-bhuvan'],
    photos: []
  },
  {
    kind: 'service',
    path: '/root-canal-treatment-coimbatore',
    serviceIds: ['laser-root-canal'],
    title: 'Root Canal Treatment in Coimbatore (Kalapatti) | Vihana Dental Care',
    description:
      'Laser and microscopic root canal treatment at Vihana Dental Care, Kalapatti, Coimbatore. See how the procedure works, the price range and book an appointment.',
    h1: 'Root Canal Treatment in Coimbatore (Kalapatti)',
    eyebrow: 'Endodontics · Root Canal',
    navLabel: 'Root Canal Treatment',
    shortName: 'root canal treatment',
    faqMatch: [/root canal/i],
    specialistIds: ['consultant-kavimalar'],
    photos: [
      { src: '/images/root_canal_cap_transformation_1784919469961.jpg', alt: 'Root canal with cap, before and after, at Vihana Dental Care', caption: 'Root Canal with Cap - Before & After Transformation' }
    ]
  },
  {
    kind: 'service',
    path: '/braces-coimbatore',
    serviceIds: ['metal-braces', 'ceramic-braces', 'damon-braces', 'normal-braces'],
    title: 'Braces in Coimbatore | Metal, Ceramic & Damon Braces | Vihana Dental Care',
    description:
      'Metal, ceramic and Damon braces at Vihana Dental Care, Kalapatti, Coimbatore. Compare the options, see the price ranges and book an orthodontic consultation.',
    h1: 'Braces in Coimbatore: Metal, Ceramic & Damon Braces',
    eyebrow: 'Orthodontics · Braces',
    navLabel: 'Braces (Metal, Ceramic, Damon)',
    shortName: 'braces',
    faqMatch: [],
    specialistIds: ['doc-1'],
    photos: []
  },
  {
    kind: 'service',
    path: '/teeth-whitening-coimbatore',
    serviceIds: ['teeth-whitening'],
    title: 'Teeth Whitening in Coimbatore (Kalapatti) | Vihana Dental Care',
    description:
      'Advanced laser teeth whitening at Vihana Dental Care, Kalapatti, Coimbatore. See the steps, the price range and book an appointment.',
    h1: 'Teeth Whitening in Coimbatore (Kalapatti)',
    eyebrow: 'Cosmetic Dentistry · Whitening',
    navLabel: 'Teeth Whitening',
    shortName: 'teeth whitening',
    faqMatch: [/whitening/i],
    specialistIds: [],
    photos: []
  },
  {
    kind: 'service',
    path: '/kids-dentist-coimbatore',
    serviceIds: ['pediatric-dentistry'],
    title: 'Kids Dentist in Coimbatore (Kalapatti) | Vihana Dental Care',
    description:
      'Pediatric and kids dental care at Vihana Dental Care, Kalapatti, Coimbatore. See what the visit includes, the price range and book an appointment for your child.',
    h1: 'Kids Dentist in Coimbatore (Kalapatti)',
    eyebrow: 'Pediatric Dentistry',
    navLabel: 'Kids Dentist',
    shortName: 'kids dental care',
    faqMatch: [],
    specialistIds: ['consultant-sandhiya'],
    photos: []
  },
  {
    kind: 'service',
    path: DENTAL_TOURISM_PATH,
    serviceIds: ['dental-tourism'],
    title: 'Dental Tourism in Coimbatore, India | Vihana Dental Care',
    description:
      'Travelling to Coimbatore for dental treatment? Start with an online consultation and a cost estimate, then get treated at Vihana Dental Care, Kalapatti, near Coimbatore airport.',
    h1: 'Dental Tourism in Coimbatore, India',
    eyebrow: 'Dental Tourism · Medical Travel',
    navLabel: 'Dental Tourism',
    shortName: 'dental tourism',
    faqMatch: [],
    specialistIds: ['doc-1'],
    photos: [
      { src: '/images/vihana_operatory_1784918541912.jpg', alt: 'Treatment room at Vihana Dental Care in Kalapatti, Coimbatore', caption: 'Treatment room at the clinic' }
    ],
    sections: [
      {
        heading: 'Planning dental treatment in Coimbatore from abroad or another city',
        paragraphs: [
          'Patients travel to Coimbatore from other Indian cities and from overseas for dental work such as implants, crowns, root canal treatment and clear aligners. At Vihana Dental Care, planning starts with an online video consultation: you describe the problem and share any recent X-rays, the team explains your options, and you receive a cost estimate before you book travel.',
          'Treatment then takes place at our clinic in Kalapatti. Where the treatment allows, visits are planned around the dates you are in Coimbatore. Some treatments, such as dental implants, need healing time between stages, so the consultation also covers how many visits, and how many trips, your plan is likely to need.'
        ]
      },
      {
        heading: 'Dental care alongside medical travel to Coimbatore',
        paragraphs: [
          'Coimbatore is one of South India’s established destinations for medical travel, with patients coming to the city’s hospitals from across India and abroad. If you are already in Coimbatore for medical treatment, or accompanying a family member, you can plan dental treatment during the same stay instead of making a separate trip.',
          'Tell us about any ongoing medical treatment, medicines or planned surgery when you consult, so dental work can be timed safely around it.'
        ]
      },
      {
        heading: 'Getting to the clinic',
        paragraphs: [
          `Vihana Dental Care is in Kalapatti, about 7 km from Coimbatore International Airport (CJB), at ${addressText()}. ${hoursText()}.`
        ]
      }
    ]
  }
];

export const BLOG_INDEX = {
  path: '/blog',
  title: 'Dental Blog | Vihana Dental Care, Kalapatti, Coimbatore',
  description:
    'Tips, treatment explainers and updates written by Dr. N. Sanchana and the Vihana Dental Care team in Kalapatti, Coimbatore.',
  h1: 'Dental Health, Explained.'
};

export const CONTACT_PAGE = {
  path: '/contact',
  title: 'Contact & Location | Vihana Dental Care, Kalapatti, Coimbatore',
  description:
    'Visit Vihana Dental Care at No 77, Post Office Street, Kalapatti, Coimbatore 641048. Call, get directions, send an enquiry or book an appointment.',
  h1: 'Contact Vihana Dental Care in Kalapatti, Coimbatore'
};

export type ResolvedPage =
  | { kind: 'service'; def: ServicePageDef }
  | { kind: 'blog-index' }
  | { kind: 'blog-post'; slug: string }
  | { kind: 'contact' };

/** Maps a URL path to the page it should render, or null if it isn't one of ours. */
export function resolvePage(pathname: string): ResolvedPage | null {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const service = SERVICE_PAGES.find((p) => p.path === clean);
  if (service) return { kind: 'service', def: service };
  if (clean === BLOG_INDEX.path) return { kind: 'blog-index' };
  if (clean === CONTACT_PAGE.path) return { kind: 'contact' };
  const post = /^\/blog\/([^/]+)$/.exec(clean);
  if (post) return { kind: 'blog-post', slug: decodeURIComponent(post[1]) };
  return null;
}

/** The dedicated landing page for a service, if it has one. */
export function servicePagePath(serviceId: string): string | undefined {
  return SERVICE_PAGES.find((p) => p.serviceIds.includes(serviceId))?.path;
}

/** Every static path that should appear in the sitemap (blog posts are added dynamically). */
export const STATIC_SITEMAP_PATHS: { path: string; changefreq: string; priority: string }[] = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  ...SERVICE_PAGES.map((p) => ({ path: p.path, changefreq: 'monthly', priority: '0.8' })),
  { path: '/blog', changefreq: 'weekly', priority: '0.7' },
  { path: '/contact', changefreq: 'monthly', priority: '0.7' },
  { path: '/privacy-policy.html', changefreq: 'yearly', priority: '0.3' },
  { path: '/terms-of-service.html', changefreq: 'yearly', priority: '0.3' },
  { path: '/refund-cancellation-policy.html', changefreq: 'yearly', priority: '0.3' },
  { path: '/data-deletion.html', changefreq: 'yearly', priority: '0.3' }
];

export function buildSitemap(posts: { slug: string; updatedAt?: string }[]): string {
  const entry = (loc: string, changefreq: string, priority: string, lastmod?: string) =>
    `  <url>\n    <loc>${loc}</loc>\n${lastmod ? `    <lastmod>${lastmod.slice(0, 10)}</lastmod>\n` : ''}    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  const urls = [
    ...STATIC_SITEMAP_PATHS.map((u) => entry(`${SITE_URL}${u.path === '/' ? '/' : u.path}`, u.changefreq, u.priority)),
    ...posts.map((p) => entry(`${SITE_URL}/blog/${encodeURIComponent(p.slug)}`, 'monthly', '0.6', p.updatedAt))
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

// ---------------- Copy helpers ----------------

/** Service titles are doctor-editable; this repairs a known typo ("Dentisttry")
 *  at display time so it never reaches a heading or image alt text. */
export function fixCopy(text: string): string {
  return text.replace(/Dentisttry/g, 'Dentistry');
}

/** "₹45,000 - ₹3,50,000" -> { min: 45000, max: 350000 }, or null if it doesn't parse. */
export function parsePriceRange(range: string): { min: number; max: number } | null {
  const m = /₹\s*([\d,]+)\s*[-–]\s*₹\s*([\d,]+)/.exec(range);
  if (!m) return null;
  const min = Number(m[1].replace(/,/g, ''));
  const max = Number(m[2].replace(/,/g, ''));
  return Number.isFinite(min) && Number.isFinite(max) ? { min, max } : null;
}

export function pageServices(def: ServicePageDef, data: PageData): DentalService[] {
  return def.serviceIds
    .map((id) => data.services.find((s) => s.id === id))
    .filter((s): s is DentalService => Boolean(s));
}

export function pageSpecialists(def: ServicePageDef, data: PageData): (Doctor | ConsultantDoctor)[] {
  const all: (Doctor | ConsultantDoctor)[] = [...data.doctors, ...data.consultants];
  return def.specialistIds
    .map((id) => all.find((p) => p.id === id))
    .filter((p): p is Doctor | ConsultantDoctor => Boolean(p));
}

export function hoursText(): string {
  return `${CLINIC_INFO.workingHours.weekdays}; ${CLINIC_INFO.workingHours.sundays}`;
}

export function addressText(): string {
  return `${CLINIC_INFO.address}, ${CLINIC_INFO.city}, ${CLINIC_INFO.state} ${CLINIC_INFO.pincode}`;
}

/**
 * The FAQ shown on a service page. Both the visible list and the FAQPage
 * schema are built from this one function, so the markup can never describe a
 * question the page doesn't show. Answers are the site's existing FAQ answers
 * or restate the service data already on the page.
 */
export function buildServiceFaqs(def: ServicePageDef, data: PageData): { question: string; answer: string }[] {
  const services = pageServices(def, data);
  const primary = services[0];
  const out: { question: string; answer: string }[] = [];

  const known = data.faqs.length > 0 ? data.faqs : STATIC_FAQS;
  for (const re of def.faqMatch) {
    const hit = known.find((f) => re.test(f.question));
    if (hit) out.push({ question: hit.question, answer: hit.answer });
  }

  if (def.path === '/invisalign-coimbatore') {
    const doctor = data.doctors.find((d) => d.id === 'doc-1');
    if (doctor) {
      const invisalign = (doctor.externalTraining || []).find((t) => /invisalign/i.test(t));
      out.push({
        question: 'Who plans Invisalign treatment at Vihana Dental Care?',
        answer: `${doctor.name} (${doctor.qualification}) leads clear aligner treatment at Vihana Dental Care in Kalapatti, Coimbatore${invisalign ? ` and is listed as "${invisalign}"` : ''}.`
      });
    }
  }

  if (def.path === DENTAL_TOURISM_PATH) {
    // Built from the dental tourism service and the rest of the live catalog,
    // so the answers never quote a treatment or price the site doesn't list.
    const treatments = data.services.filter((s) => !['dental-tourism', 'family-dentistry'].includes(s.id));
    if (primary) {
      out.push({
        question: 'Can I consult Vihana Dental Care before travelling to Coimbatore?',
        answer: `Yes. ${fixCopy(primary.fullDescription)}`
      });
    }
    if (treatments.length > 0) {
      out.push({
        question: 'Which treatments can I plan as a visiting patient, and what do they cost?',
        answer: `Treatments and listed price ranges at Vihana Dental Care include: ${treatments
          .map((s) => `${fixCopy(s.title)} (${s.priceRange})`)
          .join('; ')}. Your own cost estimate is shared after the consultation.`
      });
    }
    out.push({
      question: 'How far is the clinic from Coimbatore airport?',
      answer: `Vihana Dental Care is in Kalapatti, about 7 km from Coimbatore International Airport (CJB). The address is ${addressText()}.`
    });
    out.push({
      question: 'I am in Coimbatore for medical treatment. Can I have dental work during the same trip?',
      answer:
        'Often, yes. Tell the team about your ongoing medical treatment, medicines and any planned surgery during the consultation, so your dental treatment can be planned and timed safely around it.'
    });
  } else if (primary && services.length === 1) {
    if (primary.procedures.length > 0) {
      out.push({
        question: `What does ${def.shortName} involve at Vihana Dental Care?`,
        answer: `The steps are: ${primary.procedures.map(fixCopy).join('; ')}.`
      });
    }
    out.push({
      question: `How much does ${def.shortName} cost at Vihana Dental Care?`,
      answer: `${def.shortName.charAt(0).toUpperCase()}${def.shortName.slice(1)} at Vihana Dental Care is listed at ${primary.priceRange}. A cost estimate for your recommended treatment is part of your consultation.`
    });
  } else if (def.path === '/orthodontist-coimbatore') {
    const doctor = data.doctors.find((d) => d.id === 'doc-1');
    if (doctor) {
      out.push({
        question: 'Who is the orthodontist at Vihana Dental Care?',
        answer: `${doctor.name} (${doctor.qualification}) is the lead orthodontist and founder of Vihana Dental Care in Kalapatti, Coimbatore, with ${doctor.experienceYears}+ years of clinical experience. ${(doctor.externalTraining || []).length > 0 ? `Training and certifications: ${(doctor.externalTraining || []).join(', ')}.` : ''}`.trim()
      });
    }
    out.push({
      question: 'Which orthodontic treatments does Vihana Dental Care offer in Coimbatore?',
      answer: `${services.map((s) => `${fixCopy(s.title)} (${s.priceRange})`).join('; ')}. The right option is decided after an orthodontic examination.`
    });
    out.push({
      question: 'Should I choose Invisalign clear aligners or braces?',
      answer:
        'It depends on your teeth, bite, age and lifestyle. Clear aligners are nearly invisible and removable, and suit patients who can wear them consistently. Fixed braces (metal, ceramic or Damon) stay on throughout treatment and are often preferred for more complex corrections and for younger children. The orthodontist recommends one after examining you.'
    });
    out.push({
      question: 'What is the right age to see an orthodontist?',
      answer:
        'Children are often first checked around the age of 7, so growth-related jaw and bite problems can be spotted early. Teenagers and adults can also have orthodontic treatment, provided their teeth and gums are healthy.'
    });
    out.push({
      question: 'How long does orthodontic treatment take?',
      answer:
        'The length of treatment depends on the case and the treatment chosen. Your orthodontist gives you an estimate for your own teeth after the examination and treatment plan.'
    });
    out.push({
      question: 'How much does orthodontic treatment cost in Coimbatore?',
      answer: `At Vihana Dental Care the listed ranges are: ${services.map((s) => `${fixCopy(s.title)} ${s.priceRange}`).join('; ')}. The cost for your case depends on its complexity, and you receive a cost estimate at your consultation.`
    });
  } else if (services.length > 1) {
    out.push({
      question: 'What types of braces does Vihana Dental Care offer?',
      answer: `${services.map((s) => `${fixCopy(s.title)} (${s.priceRange})`).join('; ')}.`
    });
    out.push({
      question: 'What does braces treatment involve?',
      answer: `The steps are: ${services[0].procedures.map(fixCopy).join('; ')}.`
    });
  }

  out.push({
    question: 'Where is Vihana Dental Care and what are the opening hours?',
    answer: `Vihana Dental Care is at ${addressText()}. ${hoursText()}.`
  });
  return out;
}

// ---------------- Structured data ----------------

function openingHoursSpec() {
  return [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '13:30'
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '17:00',
      closes: '20:30'
    },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '10:30', closes: '13:00' }
  ];
}

/** Dr. N. Sanchana, from the same facts the Team section shows. */
export function doctorPersonJsonLd() {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#dr-n-sanchana`,
    name: 'Dr. N. Sanchana, M.D.S.',
    jobTitle: 'Orthodontist and founder',
    description:
      'Lead orthodontist at Vihana Dental Care, Kalapatti, Coimbatore. MDS in Orthodontics & Dentofacial Orthopedics, 8+ years of clinical experience, Invisalign qualified and Brava Lingual Braces certified.',
    hasCredential: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'MDS, Orthodontics & Dentofacial Orthopedics' },
    knowsAbout: ['Orthodontics', 'Invisalign and clear aligners', 'Braces', 'Jaw and bite correction'],
    worksFor: { '@id': CLINIC_ID }
  };
}

/** The clinic's LocalBusiness entity. Deliberately has no aggregateRating or review markup. */
export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Dentist', 'LocalBusiness'],
    '@id': CLINIC_ID,
    name: CLINIC_INFO.name,
    description:
      'Dental clinic in Kalapatti, Coimbatore offering implants, Invisalign & clear aligners, root canal treatment, braces, cosmetic dentistry, pediatric dental care and dental tourism planning for visiting patients.',
    image: DEFAULT_OG_IMAGE,
    logo: `${SITE_URL}/images/vihana_dental_logo_1784918513788.jpg`,
    url: `${SITE_URL}/`,
    telephone: '+919894317823',
    address: {
      '@type': 'PostalAddress',
      streetAddress: CLINIC_INFO.address,
      addressLocality: CLINIC_INFO.city,
      addressRegion: CLINIC_INFO.state,
      postalCode: CLINIC_INFO.pincode,
      addressCountry: 'IN'
    },
    geo: { '@type': 'GeoCoordinates', latitude: CLINIC_INFO.location.lat, longitude: CLINIC_INFO.location.lng },
    openingHoursSpecification: openingHoursSpec(),
    hasMap: CLINIC_INFO.googleMapsUrl,
    medicalSpecialty: 'Dentistry',
    knowsAbout: ['Orthodontics', 'Invisalign and clear aligners', 'Braces', 'Dental implants', 'Root canal treatment', 'Pediatric dentistry', 'Dental tourism'],
    founder: doctorPersonJsonLd(),
    areaServed: ['Kalapatti', 'Saravanampatti', 'Peelamedu', 'Nehru Nagar', 'Coimbatore'].map((name) => ({
      '@type': 'Place',
      name: name === 'Coimbatore' ? 'Coimbatore, Tamil Nadu' : `${name}, Coimbatore`
    })),
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'appointments', telephone: '+919894317823', areaServed: 'IN' },
      { '@type': 'ContactPoint', contactType: 'WhatsApp enquiries', telephone: '+918668082140', areaServed: 'IN' }
    ],
    sameAs: [CLINIC_INFO.googleBusinessUrl, CLINIC_INFO.instagramUrl],
    // One entry per dedicated treatment page, so search engines can tie each
    // page to the clinic entity.
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Dental treatments at Vihana Dental Care',
      itemListElement: SERVICE_PAGES.map((p) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: p.navLabel, url: `${SITE_URL}${p.path}` }
      }))
    }
  };
}

/** Site-level entity for the home page. */
export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: CLINIC_INFO.name,
    url: `${SITE_URL}/`,
    inLanguage: 'en-IN',
    publisher: { '@id': CLINIC_ID }
  };
}

function clinicRef() {
  return { '@type': 'Dentist', '@id': CLINIC_ID, name: CLINIC_INFO.name, url: `${SITE_URL}/` };
}

function absolute(url: string): string {
  return /^https?:\/\//.test(url) ? url : `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path === '/' ? '/' : it.path}`
    }))
  };
}

function offerFor(service: DentalService) {
  const range = parsePriceRange(service.priceRange);
  if (!range) return undefined;
  return {
    '@type': 'Offer',
    priceCurrency: 'INR',
    priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'INR', minPrice: range.min, maxPrice: range.max }
  };
}

function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer }
    }))
  };
}

export interface PageMeta {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  jsonLd: object[];
}

export function buildPageMeta(page: ResolvedPage, data: PageData): PageMeta {
  if (page.kind === 'service') {
    const { def } = page;
    const services = pageServices(def, data);
    const faqs = buildServiceFaqs(def, data);
    const pageUrl = `${SITE_URL}${def.path}`;
    const first = services[0];
    const img = first && first.image && !first.image.startsWith('data:') ? absolute(first.image) : DEFAULT_OG_IMAGE;

    const service =
      services.length === 1
        ? {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: fixCopy(first.title),
            serviceType: fixCopy(first.title),
            description: fixCopy(first.shortDescription),
            url: pageUrl,
            provider: clinicRef(),
            areaServed: { '@type': 'City', name: 'Coimbatore' },
            ...(def.path === DENTAL_TOURISM_PATH
              ? {
                  audience: {
                    '@type': 'PeopleAudience',
                    audienceType: 'Patients travelling to Coimbatore for dental treatment from other cities and countries'
                  }
                }
              : {}),
            ...(offerFor(first) ? { offers: offerFor(first) } : {})
          }
        : {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: def.schemaName ?? 'Braces (Metal, Ceramic & Damon)',
            serviceType: def.schemaServiceType ?? 'Orthodontic braces',
            url: pageUrl,
            provider: clinicRef(),
            areaServed: { '@type': 'City', name: 'Coimbatore' },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: def.schemaName ? 'Orthodontic treatments at Vihana Dental Care' : 'Braces at Vihana Dental Care',
              itemListElement: services.map((s) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name: fixCopy(s.title), description: fixCopy(s.shortDescription) },
                ...(offerFor(s) ? { priceCurrency: 'INR', priceSpecification: offerFor(s)!.priceSpecification } : {})
              }))
            }
          };

    return {
      title: def.title,
      description: def.description,
      canonical: pageUrl,
      ogImage: img,
      jsonLd: [
        service,
        ...(def.path === '/orthodontist-coimbatore' ? [{ '@context': 'https://schema.org', ...doctorPersonJsonLd() }] : []),
        faqJsonLd(faqs),
        breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: def.navLabel, path: def.path }
        ])
      ]
    };
  }

  if (page.kind === 'blog-index') {
    return {
      title: BLOG_INDEX.title,
      description: BLOG_INDEX.description,
      canonical: `${SITE_URL}${BLOG_INDEX.path}`,
      ogImage: DEFAULT_OG_IMAGE,
      jsonLd: [breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: BLOG_INDEX.path }])]
    };
  }

  if (page.kind === 'blog-post' && data.post) {
    const post = data.post;
    const url = `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`;
    const text = post.content.replace(/\s+/g, ' ').trim();
    const description = text.length > 155 ? `${text.slice(0, 152).trimEnd()}...` : text;
    const image = post.imageUrl && !post.imageUrl.startsWith('data:') ? absolute(post.imageUrl) : DEFAULT_OG_IMAGE;
    return {
      title: `${post.title} | Vihana Dental Care`,
      description,
      canonical: url,
      ogImage: image,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          image,
          datePublished: post.createdAt,
          dateModified: post.updatedAt || post.createdAt,
          author: { '@type': 'Person', name: post.author },
          publisher: clinicRef(),
          mainEntityOfPage: { '@type': 'WebPage', '@id': url }
        },
        breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: BLOG_INDEX.path },
          { name: post.title, path: `/blog/${encodeURIComponent(post.slug)}` }
        ])
      ]
    };
  }

  // contact
  return {
    title: CONTACT_PAGE.title,
    description: CONTACT_PAGE.description,
    canonical: `${SITE_URL}${CONTACT_PAGE.path}`,
    ogImage: DEFAULT_OG_IMAGE,
    jsonLd: [
      localBusinessJsonLd(),
      breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Contact', path: CONTACT_PAGE.path }])
    ]
  };
}
