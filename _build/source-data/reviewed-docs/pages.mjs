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
  'adult-therapy': { photos: {
    'why-worry': [`${WP}/2025/11/getty-images-9ro-xtoqygg-unsplash.webp`, 'A man sitting with his head in his hands, feeling overwhelmed'],
    'finding-the-right-practitioner': [`${WP}/2026/04/vitaly-gariev-lVEteug2d30-unsplash.webp`, 'A woman talking with a counsellor'],
    'practical-everyday-steps': [`${ST}/pexels-7606032.webp`, "A young woman writing in a journal at home"],
  } },
  burnout: { photos: {
    'how-chronic-exhaustion': [`${ST}/pexels-36713018.webp`, 'A tired young man at his desk, rubbing his eyes'],
    'why-pushing-harder': [`${WP}/2026/04/kateryna-hliznitsova-Z8JfO29qBYE-unsplash.webp`, 'An exhausted woman at her laptop beside a note reading "Resign"'],
    'practical-everyday-steps': [`${ST}/pexels-6802935.webp`, "A woman taking a quiet moment to meditate at home", '50% 40%'],
  } },
  'child-anxiety': { photos: {
    'anxiety-can-look-different': [`${ST}/pexels-7447257.webp`, 'A young girl covering her ears while sitting between her parents'],
    'supporting-your-child-through-anxiety': [`${ST}/pexels-7447266.webp`, 'A psychologist using happy and sad face cards with a young girl'],
    'helping-your-child-feel-more-confident': [`${ST}/pexels-8763224.webp`, "A father walking hand in hand with his two children"],
    'you-dont-have-to-wait-until': [`${ST}/pexels-6617507.webp`, "A mother listening to her young daughter in the kitchen"],
  } },
  'adolescent-anxiety-depression': { photos: {
    'helping-your-teenager-feel': [`${ST}/pexels-8550682.webp`, 'A father sitting beside his upset teenage son'],
    'finding-the-right-support': [`${WP}/2025/12/teenage-counselling-service.webp`, 'A teenage boy talking with a counsellor'],
    'you-may-be-looking-for-support': [`${ST}/pexels-6382483.webp`, "A young woman sitting alone, deep in thought"],
    'sometimes-its-more-complicated': [`${ST}/pexels-5430077.webp`, "A young woman looking out a rain-streaked window", '50% 18%'],
    'supporting-your-teenager-while-respecting': [`${ST}/pexels-7176132.webp`, "A teenager and parent meeting together with a psychologist"],
  } },
  'child-self-esteem': { photos: {
    'helping-your-child-develop-a-stronger': [`${ST}/pexels-8798725.webp`, 'A mother and son sharing a high five over homework'],
    'what-is-self-esteem': [`${ST}/pexels-7879444.webp`, "A mother kneeling to talk with her young son outdoors"],
    'small-everyday-experiences': [`${ST}/pexels-6182119.webp`, "A family sharing a relaxed picnic together"],
    'you-may-be-looking-for-support': [`${ST}/pexels-4474005.webp`, "A mother and daughter drawing together at home"],
    'building-confidence-through-small': [`${ST}/pexels-7005179.webp`, "A boy proudly holding up his drawing of a trophy with his mother", '50% 30%'],
  } },
  bullying: { photos: {
    'how-might-you-recognise': [`${ST}/pexels-6936470.webp`, 'A girl sitting alone in a classroom while classmates point at her'],
    'bullying-and-cyberbullying': [`${ST}/pexels-7929440.webp`, "A boy sitting alone in a school library while other children talk", '50% 70%'],
    'how-can-therapy-help': [`${ST}/pexels-4100661.webp`, "A teenage boy talking openly with a therapist"],
    'what-could-change': [`${ST}/pexels-8457625.webp`, "A group of children walking to school together"],
  } },
  'child-adolescent-trauma': { photos: {
    'trauma-can-look-different': [`${ST}/pexels-4934748.webp`, 'A father comforting his crying young son', '50% 40%'],
    'trauma-and-adolescence': [`${ST}/pexels-7247523.webp`, "A teenage boy sitting quietly on his bed"],
    'trauma-informed-support-for-families': [`${ST}/pexels-3038455.webp`, "Parents walking with their young child along a garden path", '50% 60%'],
  } },
  'oppositional-defiant-disorder': { photos: {
    'looking-beneath-defiant': [`${ST}/pexels-7078729.webp`, 'A mother talking calmly with her young son'],
    'the-ripple-effect': [`${ST}/pexels-4260102.webp`, 'A father talking with his son at home'],
  } },
  'emotional-regulation': { photos: {
    'why-strong-emotions': [`${WP}/2026/05/nappy-lNG3LCtYiJQ-unsplash.webp`, 'A counsellor talking with a client'],
    'practical-evidence-based-support': [`${WP}/2026/09/what-trauma-counselling-in-brisbane-featured.webp`, 'A psychologist working through cards with a client'],
    'practical-everyday-steps': [`${ST}/pexels-8716266.webp`, "A woman writing in her journal", '50% 22%'],
  } },
  'conflict-management': { photos: {
    'how-communication-habits': [`${WP}/2025/12/getty-images-HjsKw973XG0-unsplash-2.webp`, 'A couple talking through a disagreement with a counsellor'],
    'finding-the-right-support-pathway': [`${WP}/2026/01/getty-images-6ckWCKZNFTo-unsplash.webp`, 'A couple meeting with two counsellors'],
    'practical-communication-steps': [`${WP}/2025/11/getty-images-5Ppyww1NFgo-unsplash.webp`, "A couple talking with a counsellor"],
  } },
  'managing-stress': { photos: {
    'when-a-helpful-survival': [`${ST}/pexels-6615223.webp`, 'A man working late at his desk, looking exhausted'],
    'practical-evidence-based-support': [`${ST}/pexels-7699526.webp`, 'A psychologist taking notes while a client talks'],
    'what-could-change': [`${ST}/pexels-23496462.webp`, "A man talking with a counsellor"],
  } },
  trauma: { photos: {
    'how-the-nervous-system': [`${WP}/2026/03/dwayne-joe-Dpu7Le1kT3U-unsplash.webp`, 'A man covering his face with his hands'],
    'how-past-experiences': [`${WP}/2026/06/kateryna-hliznitsova-SO70tQmfKks-unsplash-2.webp`, 'Two people holding hands in support'],
    'what-could-change': [`${ST}/pexels-5336965.webp`, "A man listening to his psychologist during a session"],
  } },
  diabetes: { photos: {
    'why-the-mental-load': [`${ST}/pexels-17947739.webp`, 'A person checking their glucose monitor reading on a phone app'],
    'compassionate-evidence-based': [`${WP}/2026/06/pexels-karola-g-6255607.webp`, 'Two women talking in a calm counselling room'],
    'practical-everyday-steps': [`${WP}/2026/06/getty-images-M3fkj_5o0eg-unsplash.webp`, "A woman in a telehealth appointment on her laptop"],
  } },

  // ---------------------------------------------------------------- pages that had no content
  ptsd: {
    hero: { src: `${ST}/pexels-8560691.webp`, alt: 'A man talking with a psychologist about a difficult experience' },
    photos: {
      'why-the-threat-response': [`${ST}/pexels-32482920.webp`, 'A man by a window, deep in thought'],
      'navigating-connection': [`${ST}/pexels-8172572.webp`, 'A man standing alone at a window at home'],
    'what-could-change': [`${ST}/pexels-7468239.webp`, "An older veteran talking with a psychologist"],
  },
  },
  'adhd-therapy-assessment': {
    hero: { src: `${ST}/pexels-7693194.webp`, alt: 'A woman at her laptop surrounded by notes, feeling overloaded' },
    photos: {
      'moving-beyond-willpower': [`${ST}/pexels-12912123.webp`, 'A woman working at her laptop and notebook, looking stressed', '50% 30%'],
      'practical-everyday-strategies': [`${ST}/pexels-7581008.webp`, 'A man planning at his desk in front of a task board', '50% 40%'],
    'what-could-change': [`${ST}/pexels-7845066.webp`, "A person planning their week in a calendar"],
  },
  },
  'pregnancy-birth-trauma': {
    hero: { src: `${ST}/pexels-7282773.webp`, alt: 'A mother holding her newborn baby close' },
    photos: {
      'why-subjective-experience': [`${ST}/pexels-9841443.webp`, 'A new mother holding her baby, looking thoughtful'],
      'how-perinatal-trauma': [`${ST}/pexels-32447390.webp`, 'Parents holding their newborn together', '50% 35%'],
    'practical-grounding-steps': [`${ST}/pexels-17873690.webp`, "Parents holding their newborn baby together", '50% 35%'],
  },
  },
  'grief-loss': {
    hero: { src: `${ST}/pexels-8871437.webp`, alt: 'An older woman looking at a framed photograph' },
    photos: {
      'why-grief-moves': [`${ST}/pexels-15937479.webp`, 'Two people holding hands for comfort'],
      'navigating-loss-alongside': [`${ST}/pexels-8871551.webp`, 'An older couple looking at a framed photograph together'],
    'gentle-everyday-steps': [`${ST}/pexels-7260644.webp`, "An older woman writing in her journal"],
  },
  },
  'ptsd-teenage': {
    hero: { src: `${ST}/pexels-4100421.webp`, alt: 'A teenage boy talking with a counsellor' },
    photos: {
      'how-adolescent-brains': [`${ST}/pexels-6763595.webp`, 'A teenager in a hoodie sitting quietly at home'],
      'youth-friendly': [`${ST}/pexels-23496567.webp`, 'A teenager in a counselling session'],
    'practical-grounding-steps': [`${WP}/2026/10/recognising-ptsd-counselling-needs-featured.webp`, "A young person talking with a psychologist in a bright Brisbane counselling room"],
  },
  },
  'emotional-dysregulation': {
    hero: { src: `${ST}/pexels-6624327.webp`, alt: 'A young boy overwhelmed by frustration' },
    photos: {
      'what-can-contribute': [`${ST}/pexels-7820626.webp`, 'An upset young child holding an adult\'s hand'],
      'for-parents': [`${ST}/pexels-6624311.webp`, 'A mother comforting her son on the couch', '50% 35%'],
    },
  },
  'grief-loss-children': {
    hero: { src: `${ST}/pexels-7302870.webp`, alt: 'A young child hugging his mother for comfort' },
    photos: {
      'grief-doesnt-always': [`${ST}/pexels-6624439.webp`, 'A mother holding her child close', '50% 35%'],
      'how-can-therapy-help': [`${ST}/pexels-6134904.webp`, 'A mother comforting her teenage daughter', '50% 35%'],
    'supporting-children-after-the-death': [`${ST}/pexels-8317707.webp`, "Grandparents sitting close with their young granddaughter"],
  },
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
