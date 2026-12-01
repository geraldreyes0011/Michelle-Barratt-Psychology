// Section photos for Therapy Services pages (ADHD page layout: photo beside the section's text).
// Pages built from the reviewed documents (_build/tools/build-service-pages.mjs) set their photos in
// _build/source-data/reviewed-docs/pages.mjs instead.
// slug -> [[section heading as it appears in the page HTML, image path, alt text, options?]]
// options.n: which occurrence of a repeated heading; options.pos: CSS object-position for the crop.
// Images are stored locally: /images/wp (site photography) and /images/stock (Pexels, free licence).
const WP = '/images/wp';
const ST = '/images/stock';

export const servicePhotos = {
  'child-adolescent-therapy': [
    ['Supporting Children, Teenagers, and Families', `${ST}/pexels-7447264.webp`, 'A psychologist talking with a young girl on a couch'],
    ['Understanding the Teenage Years', `${ST}/pexels-6957233.webp`, 'A mother and teenage daughter talking over breakfast'],
    ['Understanding Toddler Behaviour and Tantrums', `${ST}/pexels-7220922.webp`, 'Parents sitting on the floor playing with their toddler'],
    ['ADHD Therapy', `${ST}/pexels-8798898.webp`, "A parent helping a boy with his schoolwork"],
    ['Child Anxiety', `${ST}/pexels-31663884.webp`, "A young child crying outdoors", { pos: '50% 40%' }],
    ['Teenage Anxiety and Depression', `${ST}/pexels-7247520.webp`, "A teenage boy sitting on his bed, deep in thought"],
    ['Bullying', `${WP}/2026/01/1244.webp`, "A teenage girl looking stressed at school"],
    ['Child Depression', `${ST}/pexels-7176030.webp`, "A young person talking with a psychologist"],
    ['Setting Boundaries for Your Teenager', `${ST}/pexels-7055095.webp`, "A mother and daughter talking together at home", { pos: '50% 35%' }],
    ['Surviving Your Teenager', `${ST}/pexels-4100486.webp`, "A teenager in a counselling session"],
    ['Toddler Tantrums', `${ST}/pexels-10498068.webp`, "A toddler in the middle of a tantrum with a parent nearby", { pos: '50% 35%' }],
  ],
  'christian-counselling': [
    ['What is Christian Counselling?', `${WP}/2026/07/curated-lifestyle-cuGX7yND9L0-unsplash.webp`, 'People reading the Bible together around a table'],
    ['Christian Therapy for Individuals', `${ST}/pexels-8815328.webp`, 'Two people holding hands in prayer'],
  ],
  'christian-couples-therapy': [
    ['Christian Couples Therapy', `${ST}/pexels-24822630.webp`, "A married couple's hands resting together on a Bible", { pos: '50% 65%' }],
  ],
  'fees-funding-referrals': [
    // The page's existing photo, moved beside the Medicare section.
    ['Mental Health Care Plan (MHCP) via a GP', `${WP}/2026/05/bpd-therapy-nMKIafJb.webp`, 'A calm, welcoming counselling room'],
  ],
  interventions: [
    ['Child &amp; Adolescent Therapy', `${WP}/2026/09/early-relationship-counselling-featured.webp`, 'A therapist using small figures and blocks with clients during a session'],
    ['Understanding Psychodynamic Therapy', `${ST}/pexels-7176033.webp`, 'A client lying on a couch while a therapist takes notes'],
    ['Mindfulness', `${ST}/pexels-6944385.webp`, "A woman practising mindfulness meditation at home"],
    ['Cognitive Behavioural Therapy (CBT)', `${ST}/pexels-7014321.webp`, "A woman writing in a journal"],
    ['Dialectical Behaviour Therapy (DBT)', `${ST}/pexels-6173722.webp`, "A woman practising a calming breathing exercise", { pos: '50% 40%' }],
    ['Understanding EMDR Therapy:', `${ST}/pexels-5699434.webp`, "A client talking with a psychologist"],
    ['Family Therapy', `${ST}/pexels-4173139.webp`, "A family walking together in an autumn park"],
  ],
  'personality-disorders': [
    ['What does personality disorder therapy involve?', `${ST}/pexels-9064691.webp`, 'A psychologist with a clipboard listening to a client'],
    ['Supporting a Loved One Living with a Personality Disorder', `${ST}/pexels-8550086.webp`, 'A mother sitting with her upset adult son'],
  ],
  'psychodynamic-therapy': [
    ['What Psychodynamic Therapy Is and How It Works', `${WP}/2026/01/bipolar-disorder-treatment.webp`, 'A therapist talking with a client lying on a couch'],
    ['When Psychodynamic Therapy May Be Especially Helpful', `${WP}/2026/09/managing-trauma-triggers-during-featured.webp`, 'A psychologist and client talking in a bright Brisbane therapy room'],
  ],
  assessments: [
    ['1. Unlocking Insights: The Power of Psychological Assessments', `${ST}/pexels-5699456.webp`, 'A psychologist completing notes on a clipboard'],
    ['5. What Is the Standard Structure of Assessment Appointments When Being Administered?', `${ST}/pexels-5699418.webp`, "A psychologist taking notes during an appointment"],
  ],
  cbt: [['Cognitive Behavioural Therapy (CBT)', `${ST}/pexels-7176026.webp`, 'A psychologist taking notes during a session with a client']],
  dbt: [['Dialectical Behaviour Therapy (DBT)', `${ST}/pexels-5711177.webp`, 'Group members supporting one another during a skills group']],
  emdr: [['Understanding EMDR Therapy:', `${WP}/2025/11/curated-lifestyle-wUys-HwvCWk-unsplash-1.webp`, 'A woman reflecting quietly']],
  ndis: [['National Disability Insurance Scheme (NDIS)', `${ST}/pexels-8415495.webp`, 'A young man in a wheelchair with his support person']],
  workcover: [['WorkCover QLD', `${ST}/pexels-8961551.webp`, 'A worker helping an injured colleague on a building site']],
};
