// Therapy Services pages built from the reviewed source documents by _build/tools/build-service-pages.mjs.
// slug -> { photos: { sectionIdOrPrefix: [src, alt, objectPosition?] }, hero?: { src, alt } }
// `hero` is the photo beside the page title (copied to src/data/generatedHeroImages.json and to
// MIGRATED in build-topics.mjs). Pages without `hero` keep their existing one.
// Section photos follow the ADHD page arrangement: beside the text they relate to. No photo is used on
// more than one Therapy Services page. /images/stock = Pexels (free licence), /images/wp = site photos.
// Source documents (Google Docs "reviewed by Mary", exported to PDF) -> <slug>.svc via _build/tools/doc2svc.mjs.
const WP = '/images/wp';
const ST = '/images/stock';

export const PAGES = {
  // ---------------------------------------------------------------- existing pages, rebuilt from the documents
  'adult-therapy': { photos: {} /* built in the ADHD design: adhd-layout-pages.mjs */ },
  burnout: { photos: {} /* built in the ADHD design: adhd-layout-pages.mjs */ },
  'child-anxiety': { photos: {} /* built in the ADHD design: adhd-layout-pages.mjs */ },
  'adolescent-anxiety-depression': { photos: {} /* built in the ADHD design: adhd-layout-pages.mjs */ },
  'child-self-esteem': { photos: {} /* built in the ADHD design: adhd-layout-pages.mjs */ },
  bullying: { photos: {} /* built in the ADHD design: adhd-layout-pages.mjs */ },
  'child-adolescent-trauma': { photos: {} /* built in the ADHD design: adhd-layout-pages.mjs */ },
  'oppositional-defiant-disorder': { photos: {} /* built in the ADHD design: adhd-layout-pages.mjs */ },
  'emotional-regulation': { photos: {} /* built in the ADHD design: adhd-layout-pages.mjs */ },
  'conflict-management': { photos: {} /* built in the ADHD design: adhd-layout-pages.mjs */ },
  'managing-stress': { photos: {} /* built in the ADHD design: adhd-layout-pages.mjs */ },
  trauma: { photos: {} /* built in the ADHD design: adhd-layout-pages.mjs */ },
  diabetes: { photos: {
    'why-the-mental-load': [`${ST}/pexels-17947739.webp`, 'A person checking their glucose monitor reading on a phone app'],
    'compassionate-evidence-based': [`${WP}/2026/06/pexels-karola-g-6255607.webp`, 'Two women talking in a calm counselling room'],
    'practical-everyday-steps': [`${WP}/2026/06/getty-images-M3fkj_5o0eg-unsplash.webp`, "A woman in a telehealth appointment on her laptop"],
  } },

  // ---------------------------------------------------------------- pages that had no content
  ptsd: {
    hero: { src: `${ST}/pexels-8560691.webp`, alt: 'A man talking with a psychologist about a difficult experience' },
    photos: {} /* built in the ADHD design: adhd-layout-pages.mjs */,
  },
  'adhd-therapy-assessment': {
    hero: { src: `${ST}/pexels-7693194.webp`, alt: 'A woman at her laptop surrounded by notes, feeling overloaded' },
    photos: {} /* built in the ADHD design: adhd-layout-pages.mjs */,
  },
  'pregnancy-birth-trauma': {
    hero: { src: `${ST}/pexels-7282773.webp`, alt: 'A mother holding her newborn baby close' },
    photos: {} /* built in the ADHD design: adhd-layout-pages.mjs */,
  },
  'grief-loss': {
    hero: { src: `${ST}/pexels-8871437.webp`, alt: 'An older woman looking at a framed photograph' },
    photos: {} /* built in the ADHD design: adhd-layout-pages.mjs */,
  },
  'ptsd-teenage': {
    hero: { src: `${ST}/pexels-4100421.webp`, alt: 'A teenage boy talking with a counsellor' },
    photos: {} /* built in the ADHD design: adhd-layout-pages.mjs */,
  },
  'emotional-dysregulation': {
    hero: { src: `${ST}/pexels-6624327.webp`, alt: 'A young boy overwhelmed by frustration' },
    photos: {} /* built in the ADHD design: adhd-layout-pages.mjs */,
  },
  'grief-loss-children': {
    hero: { src: `${ST}/pexels-7302870.webp`, alt: 'A young child hugging his mother for comfort' },
    photos: {} /* built in the ADHD design: adhd-layout-pages.mjs */,
  },
  parkinsons: {
    hero: { src: `${ST}/pexels-5790835.webp`, alt: 'An older couple sharing an affectionate moment' },
    photos: {
      'why-mood-and-anxiety': [`${ST}/pexels-8441852.webp`, 'Two people holding hands in support'],
      'navigating-changing-roles': [`${ST}/pexels-14866317.webp`, 'An older couple walking together, one using a walking aid', '50% 40%'],
    'what-could-change': [`${ST}/pexels-8480423.webp`, "An older man sitting by a window at home"],
  },
  },
};
