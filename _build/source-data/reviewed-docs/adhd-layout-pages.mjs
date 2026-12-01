// Pages built in the ADHD Therapy - Children & Adolescents design by _build/tools/build-adhd-layout.mjs.
// slug -> { photos: { key: [src, alt, objectPosition?] }, layouts?: { sectionId: layout } }
// Source text: <slug>.txt in this folder. "[photo key]" in the text places a photo; "[layout name]" (or
// `layouts` here) sets how a section's boxes are shown. No photo is used on more than one page.
// /images/stock = Pexels (free licence), /images/wp = site photography.
const WP = '/images/wp';
const ST = '/images/stock';

export const LAYOUT_PAGES = {
  'adhd-therapy-children': {
    photos: {
      understanding: [`${ST}/pexels-7352869.webp`, 'A boy concentrating on his homework at home'],
      'our-approach': [`${WP}/2026/03/vitaly-gariev-U8A4mHyO5HM-unsplash.webp`, 'A teenager talking with a practitioner in a calm counselling room'],
      'how-we-help': [`${WP}/2025/12/pexels-tima-miroshnichenko-5336930.webp`, 'Parents and their daughter meeting with a practitioner'],
      'for-parents': [`${WP}/2026/02/22810.webp`, 'A practitioner talking warmly with a young girl'],
      'practical-strategies': [`${WP}/2026/04/birlesim-ozel-egitim-rehabilitasyon-merkezi-sjSOXEV_kmY-unsplash.webp`, 'Adults supporting a child with an activity at a learning table'],
      'family-support': [`${WP}/2026/02/getty-images-NCXprZ_kcWQ-unsplash.webp`, 'A family relaxing together on the couch at home'],
      'supporting-parents': [`${ST}/pexels-5303547.webp`, 'A mother working through schoolwork with her young son at a desk'],
      'accessing-support': [`${ST}/pexels-8653978.webp`, 'A practitioner spending time with children during a play-based session'],
    },
    layouts: { 'how-we-help': 'features', 'how-adhd-affects-everyday-life': 'areas', 'family-support': 'steps', 'treatment-options': 'options' },
  },
  'child-anxiety': {
    photos: {
      intro: [`${ST}/pexels-6624311.webp`, 'A mother holding her young child close on the couch'],
      understanding: [`${ST}/pexels-7447266.webp`, 'A psychologist using happy and sad face cards with a young girl'],
      family: [`${ST}/pexels-7447257.webp`, 'A young girl covering her ears while sitting between her parents'],
      'where-to-start': [`${ST}/pexels-4474005.webp`, 'A mother and her young daughter drawing together at home'],
    },
  },
  'oppositional-defiant-disorder': {
    photos: {
      intro: [`${ST}/pexels-4260102.webp`, 'A father talking firmly but calmly with his young son at home'],
      'where-to-start': [`${WP}/2026/08/getty-images-HjsKw973XG0-unsplash.webp`, 'Two parents meeting with a practitioner in a consulting room'],
    },
  },
  'child-self-esteem': {
    photos: {
      intro: [`${ST}/pexels-8798725.webp`, 'A mother and son sharing a high five over homework'],
      'where-to-start': [`${WP}/2025/11/getty-images-5Ppyww1NFgo-unsplash.webp`, 'Parents talking with a practitioner in a calm consulting room'],
    },
  },
  bullying: {
    photos: {
      intro: [`${ST}/pexels-6936470.webp`, 'A girl sitting alone in a classroom while classmates point at her'],
      understanding: [`${ST}/pexels-7929440.webp`, 'A boy with his head in his hands at a classroom table'],
    },
  },
  'emotional-dysregulation': {
    photos: {
      intro: [`${ST}/pexels-7820626.webp`, 'An upset young child holding an adult\'s hand'],
      family: [`${ST}/pexels-7078729.webp`, 'A mother talking calmly with her young son'],
    },
  },
  'grief-loss-children': {
    photos: {
      intro: [`${ST}/pexels-6624439.webp`, 'A mother holding her child close', '50% 35%'],
      family: [`${ST}/pexels-6134904.webp`, 'A mother comforting her teenage daughter', '50% 35%'],
    },
  },
  'child-adolescent-trauma': {
    photos: {
      intro: [`${ST}/pexels-4934748.webp`, 'A father comforting his crying young son', '50% 40%'],
      understanding: [`${ST}/pexels-7247523.webp`, 'A teenager sitting quietly on the edge of a bed'],
    },
  },
  'adolescent-anxiety-depression': {
    photos: {
      intro: [`${ST}/pexels-8550682.webp`, 'A father sitting beside his upset teenage son'],
      'where-to-start': [`${WP}/2025/12/teenage-counselling-service.webp`, 'A teenage boy talking with a counsellor'],
    },
  },
  // ---------------------------------------------------------------- Individual & Adult Therapy
  'adult-therapy': {
    photos: {
      intro: [`${WP}/2025/11/getty-images-9ro-xtoqygg-unsplash.webp`, 'A man sitting with his head in his hands, feeling overwhelmed'],
      'where-to-start': [`${WP}/2026/04/vitaly-gariev-lVEteug2d30-unsplash.webp`, 'A woman talking with a counsellor'],
    },
  },
  'adhd-therapy-assessment': {
    photos: {
      intro: [`${ST}/pexels-7581008.webp`, 'A man planning at his desk in front of a task board', '50% 40%'],
      understanding: [`${ST}/pexels-12912123.webp`, 'A woman working at her laptop and notebook, looking stressed', '50% 30%'],
    },
  },
  burnout: {
    photos: {
      intro: [`${ST}/pexels-36713018.webp`, 'A tired young man at his desk, rubbing his eyes'],
      understanding: [`${WP}/2026/04/kateryna-hliznitsova-Z8JfO29qBYE-unsplash.webp`, 'An exhausted woman at her laptop beside a note reading "Resign"'],
    },
  },
  'emotional-regulation': {
    photos: {
      intro: [`${WP}/2026/05/nappy-lNG3LCtYiJQ-unsplash.webp`, 'A counsellor talking with a client'],
      'where-to-start': [`${WP}/2026/09/what-trauma-counselling-in-brisbane-featured.webp`, 'A psychologist working through cards with a client'],
    },
  },
  'conflict-management': {
    photos: {
      intro: [`${WP}/2026/08/misunderstood-signals-in-couples-featured.webp`, 'A couple talking through a disagreement during an online session'],
      'where-to-start': [`${WP}/2026/01/getty-images-6ckWCKZNFTo-unsplash.webp`, 'A couple meeting with two counsellors'],
    },
  },
  'managing-stress': {
    photos: {
      intro: [`${ST}/pexels-6615223.webp`, 'A man working late at his desk, looking exhausted'],
      'where-to-start': [`${ST}/pexels-7699526.webp`, 'A psychologist taking notes while a client talks'],
    },
  },
  trauma: {
    photos: {
      intro: [`${WP}/2026/03/dwayne-joe-Dpu7Le1kT3U-unsplash.webp`, 'A man covering his face with his hands'],
      relationships: [`${WP}/2026/06/kateryna-hliznitsova-SO70tQmfKks-unsplash-2.webp`, 'Two people holding hands in support'],
      'where-to-start': [`${WP}/2026/10/recognising-ptsd-counselling-needs-featured.webp`, 'A woman talking with a psychologist in a calm, bright room'],
    },
  },
  // ---------------------------------------------------------------- Trauma & PTSD Therapy
  ptsd: {
    photos: {
      intro: [`${ST}/pexels-32482920.webp`, 'A man by a window, deep in thought'],
      relationships: [`${ST}/pexels-8172572.webp`, 'A man standing alone at a window at home'],
    },
  },
  'pregnancy-birth-trauma': {
    photos: {
      intro: [`${ST}/pexels-9841443.webp`, 'A new mother holding her baby, looking thoughtful'],
      relationships: [`${ST}/pexels-32447390.webp`, 'Parents holding their newborn together', '50% 35%'],
    },
  },
  'grief-loss': {
    photos: {
      intro: [`${ST}/pexels-15937479.webp`, 'Two people holding hands for comfort'],
      relationships: [`${ST}/pexels-8871551.webp`, 'An older couple looking at a framed photograph together'],
    },
  },
  'ptsd-teenage': {
    photos: {
      intro: [`${ST}/pexels-6763595.webp`, 'A teenager in a hoodie sitting quietly at home'],
      'where-to-start': [`${ST}/pexels-23496567.webp`, 'A teenager in a counselling session'],
    },
  },
  // ---------------------------------------------------------------- Complex Clinical Therapy
  'autism-therapy': {
    photos: {
      'where-to-start': [`${ST}/pexels-4100661.webp`, 'A teenage boy talking with a psychologist'],
    },
  },
  'bipolar-disorder': {
    photos: {
      relationships: [`${ST}/pexels-8056994.webp`, 'A father comforting his adult daughter'],
      'where-to-start': [`${WP}/2026/07/vitaly-gariev-SktdARcCuys-unsplash.webp`, 'A counsellor listening to a client during a session'],
    },
  },
  'eating-disorders': {
    photos: {
      intro: [`${WP}/2026/05/getty-images-KUYyJYtvy3s-unsplash.webp`, 'A young woman sitting alone at a table, deep in thought'],
      'where-to-start': [`${WP}/2026/08/early-clues-of-eating-disorders-in-brisbane-parents-overlook-featured.webp`, 'A counsellor and a young woman working through cards at a table'],
    },
  },
  'borderline-personality-disorder': {
    photos: {
      intro: [`${WP}/2025/12/kateryna-hliznitsova-ycIdYuLIPR4-unsplash-1.webp`, 'A woman talking openly in a counselling session'],
      'where-to-start': [`${WP}/2026/01/andrej-lisakov-XWqvdxnhhTE-unsplash.webp`, 'A psychologist and client talking in a relaxed therapy room'],
    },
  },
  'narcissistic-personality-disorder': {
    photos: {
      relationships: [`${ST}/pexels-8841346.webp`, 'A mother and her adult son talking'],
      'where-to-start': [`${WP}/2026/01/getty-images-69LeqK0j1UY-unsplash.webp`, 'Two clients talking with a psychologist'],
    },
  },
  // ---------------------------------------------------------------- Relationships & Family Therapy
  // Existing page content (no new documents), arranged in this design; standard hero replaces the old one.
  couples: {
    standardHero: true,
    photos: {
      intro: [`${WP}/2026/05/85658.webp`, 'A couple holding hands during a counselling session'],
      stronger: [`${WP}/2026/06/pexels-gustavo-fring-7447074.webp`, 'A young couple supporting each other during a therapy session'],
    },
  },
  'family-therapy': {
    standardHero: true,
    photos: {
      intro: [`${ST}/pexels-7447259.webp`, 'Parents and their daughter in a family therapy session'],
      'through-change': [`${WP}/2020/10/family-therapy-5.webp`, 'Three generations of a family sharing a meal outdoors'],
    },
  },
  'parenting-skills-therapy': {
    standardHero: true,
    photos: {
      intro: [`${ST}/pexels-31152789.webp`, 'Parents playing with their young children on the living room floor'],
      toolkit: [`${ST}/pexels-3819598.webp`, 'Parents sitting with their toddler at home'],
    },
  },
  'divorce-separation': {
    standardHero: true,
    photos: {
      intro: [`${WP}/2026/07/getty-images-mDmMlu8DL9E-unsplash.webp`, 'A couple sitting apart in a counselling session'],
      'children-first': [`${ST}/pexels-7447263.webp`, "A psychologist sharing a child's drawing with the child's parents"],
    },
  },
  'domestic-violence': {
    standardHero: true,
    photos: {
      intro: [`${WP}/2026/07/vitaly-gariev-udv5YRcNz7M-unsplash.webp`, 'A woman being supported by a counsellor'],
      children: [`${ST}/pexels-20030981.webp`, 'A school counsellor talking with a young girl'],
    },
  },
  'setting-boundaries-for-your-teenager': {
    standardHero: true,
    photos: { intro: [`${ST}/pexels-8550840.webp`, 'A mother and teenage son talking things through'] },
  },
  'surviving-your-teenager': {
    standardHero: true,
    photos: { intro: [`${ST}/pexels-8489049.webp`, 'A mother and teenage daughter having a conversation'] },
  },
};
