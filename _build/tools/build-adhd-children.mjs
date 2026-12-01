// Usage: node _build/tools/build-adhd-children.mjs
// Builds src/data/pages/therapy-services__adhd-therapy-children.json from the reviewed document
// (_build/source-data/reviewed-docs/adhd-therapy-children.txt), following the PDF's heading hierarchy:
//   "# id | Heading"         section heading (the PDF's large capitals, e.g. OUR APPROACH)     -> h2
//   "## [id |] Heading"      sub-heading (the PDF's second level)                              -> h3 (large)
//   "### [id |] Heading"     minor heading (e.g. Clinically informed support)                  -> h3 (small)
//   "#### Title" + one line  box (the PDF's bold item headings)                                -> card
//   "- item", "**paragraph", "[toc]", "[photo key]" (photo beside the heading(s) above it and the text
//   that follows, up to the next heading or boxes), "[contact id] text" (centred contact line + button)
// The hero, related topics and closing call to action are kept from the current page.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SRC = join(root, '_build/source-data/reviewed-docs/adhd-therapy-children.txt');
const OUT = join(root, 'src/data/pages/therapy-services__adhd-therapy-children.json');
const WP = '/images/wp';
const ST = '/images/stock';
const PHOTOS = {
  understanding: [`${ST}/pexels-7352869.webp`, 'A boy concentrating on his homework at home'],
  'our-approach': [`${WP}/2026/03/vitaly-gariev-U8A4mHyO5HM-unsplash.webp`, 'A teenager talking with a practitioner in a calm counselling room'],
  'how-we-help': [`${WP}/2025/12/pexels-tima-miroshnichenko-5336930.webp`, 'Parents and their daughter meeting with a practitioner'],
  'for-parents': [`${WP}/2026/02/22810.webp`, 'A practitioner talking warmly with a young girl'],
  'practical-strategies': [`${WP}/2026/04/birlesim-ozel-egitim-rehabilitasyon-merkezi-sjSOXEV_kmY-unsplash.webp`, 'Adults supporting a child with an activity at a learning table'],
  'family-support': [`${WP}/2026/02/getty-images-NCXprZ_kcWQ-unsplash.webp`, 'A family relaxing together on the couch at home'],
  'supporting-parents': [`${ST}/pexels-5303547.webp`, 'A mother working through schoolwork with her young son at a desk'],
  'accessing-support': [`${ST}/pexels-8653978.webp`, 'A practitioner spending time with children during a play-based session'],
};

const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const BTN = 'inline-flex items-center justify-center min-h-12 px-7 rounded whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300';
const CONTACT_BTN = `<a class="${BTN} btn-black-yellow " href="/contact">Contact Us</a>`;
const CHEVRON_DOWN = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="toc-chevron" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>';
const P = (t, extra = '') => `<p class="max-w-3xl text-[17px] leading-[1.75] text-ink/90 mb-5${extra}">${esc(t)}</p>`;
// Lists read as a checklist: a yellow tick per item, hairline rows (no bullets).
const ICON = (paths, cls = 'info-icon') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true">${paths}</svg>`;
const CHECK = ICON('<path d="M20 6 9 17l-5-5"></path>', 'check-icon');
const UL = (items) => `<ul class="checklist">${items.map((i) => `<li><span class="check-mark">${CHECK}</span><span>${esc(i)}</span></li>`).join('')}</ul>`;
// Box groups: each group's information gets a layout that suits it (no boxes):
//   features - services MBP provides: line icon, title and text, open three-column grid
//   areas    - areas of everyday life: one panel divided into quadrants
//   steps    - numbered family-support goals: large serif numerals
//   options  - treatment options: a two-column list (option | what it involves)
const FEATURE_ICONS = {
  'Clinically Informed Intake': '<rect width="8" height="4" x="8" y="2" rx="1"></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><path d="M12 11h4"></path><path d="M12 16h4"></path><path d="M8 11h.01"></path><path d="M8 16h.01"></path>',
  'Family-Focused Coordination': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
  'Age-Appropriate Care': '<path d="M7 20h10"></path><path d="M10 20c5.5-2.5.8-6.4 3-10"></path><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"></path><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"></path>',
  'Practical Strategies and Therapeutic Support': '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path>',
  'Coordinated Support': '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>',
  'Flexible Access': '<rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M16 2v4"></path><path d="M8 2v4"></path><path d="M3 10h18"></path><path d="m9 16 2 2 4-4"></path>',
};
const CARD_STYLE = { 'how-we-help': 'features', 'how-adhd-affects-everyday-life': 'areas', 'family-support': 'steps', 'treatment-options': 'options' };
// Treatment options grouped by who provides them (psychological / at school / medical): the
// psychological group runs across the top, school and medical sit side by side beneath it.
const TX_GROUPS = [
  { key: 'psych', label: 'Psychological support', icon: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>', titles: ['Psychological therapy', 'Behavioural support and parent guidance', 'Family support'] },
  { key: 'school', label: 'At school', icon: '<path d="M12 7v14"></path><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"></path>', titles: ['Educational and school-based support'] },
  { key: 'medical', label: 'Medical', icon: '<path d="M11 2v2"></path><path d="M5 2v2"></path><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"></path><path d="M8 15a6 6 0 0 0 12 0v-3"></path><circle cx="20" cy="10" r="2"></circle>', titles: ['Medical assessment and medication management'] },
];
function TREATMENT_GROUPS(cards) {
  const byTitle = new Map(cards.map((c) => [c.title, c]));
  const placed = TX_GROUPS.flatMap((g) => g.titles);
  for (const c of cards) if (!placed.includes(c.title)) throw new Error(`treatment option not grouped: ${c.title}`);
  return `<div class="tx-groups">${TX_GROUPS.map((g) => `<div class="tx-group tx-group-${g.key}"><p class="tx-group-head"><span class="tx-group-icon">${ICON(g.icon)}</span>${esc(g.label)}</p><ul class="tx-list">${g.titles.map((t) => { const c = byTitle.get(t); if (!c) throw new Error(`missing treatment option: ${t}`); return `<li><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></li>`; }).join('')}</ul></div>`).join('')}</div>`;
}
const NOTE = (label, text) => `<aside class="tx-note"><p class="tx-note-label">${esc(label)}</p><p>${esc(text)}</p></aside>`;
// Areas of everyday life: four columns (two on tablets), each with a coloured top rule, an icon and
// its title, in the same style as the grouped treatment options.
const AREA_STYLE = {
  'Attention and Concentration': ['#2E6F7A', '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>'],
  'Organisation and Executive Functioning': ['#E0B800', '<path d="m3 17 2 2 4-4"></path><path d="m3 7 2 2 4-4"></path><path d="M13 6h8"></path><path d="M13 12h8"></path><path d="M13 18h8"></path>'],
  'Activity Levels and Restlessness': ['#689F9A', '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"></path>'],
  'Impulsivity and Emotional Regulation': ['#004C54', '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>'],
};
function LIFE_AREAS(cards) {
  return `<div class="life-areas">${cards.map((c) => { const [colour, icon] = AREA_STYLE[c.title] ?? ['#2E6F7A', '']; return `<div class="life-area" style="--g:${colour}">${icon ? `<span class="tx-group-icon">${ICON(icon)}</span>` : ''}<h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`; }).join('')}</div>`;
}
function CARDS(cards, sectionId) {
  const style = CARD_STYLE[sectionId];
  if (style === 'features') return `<div class="info-features">${cards.map((c) => `<div class="info-feature">${FEATURE_ICONS[c.title] ? `<span class="info-icon-wrap">${ICON(FEATURE_ICONS[c.title])}</span>` : ''}<h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`).join('')}</div>`;
  if (style === 'areas') return LIFE_AREAS(cards);
  if (style === 'steps') return `<ol class="info-steps">${cards.map((c, n) => { const m = /^(\d+)\.\s*(.*)$/.exec(c.title); return `<li class="info-step"><span class="info-step-num" aria-hidden="true">${String(m ? m[1] : n + 1).padStart(2, '0')}</span><div><h3>${esc(m ? m[2] : c.title)}</h3><p>${esc(c.text)}</p></div></li>`; }).join('')}</ol>`;
  if (style === 'options') return TREATMENT_GROUPS(cards);
  return `<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 my-8 support-cards">${cards.map((c) => `<div class="bg-white/70 rounded border border-lilac p-6"><span class="block h-2.5 w-2.5 rounded-full bg-ocean mb-4" aria-hidden="true"></span><h3 class="text-xl font-semibold mb-2">${esc(c.title)}</h3><p class="text-[15px] leading-relaxed text-ink/85">${esc(c.text)}</p></div>`).join('')}</div>`;
}
const H2 = (t) => `<div class="mb-10 max-w-3xl"><h2 class="text-3xl md:text-4xl font-semibold">${esc(t)}</h2><div class="h-[3px] w-14 bg-sun mt-5" aria-hidden="true"></div></div>`;
const idAttr = (id) => (id ? ` id="${id}"` : '');
const SUB = (t, id, first) => `<h3${idAttr(id)} class="svc-sub font-semibold ${first ? '' : 'mt-8 '}mb-3">${esc(t)}</h3>`;
const MINOR = (t, id) => `<h3${idAttr(id)} class="svc-minor font-semibold mt-8 mb-3">${esc(t)}</h3>`;
// "On This Page": an optional, collapsed control under the first heading; opening it (yellow) reveals the
// numbered list of sections.
const LIST_ICON = ICON('<path d="M3 5h.01"></path><path d="M3 12h.01"></path><path d="M3 19h.01"></path><path d="M8 5h13"></path><path d="M8 12h13"></path><path d="M8 19h13"></path>', 'toc-icon');
const TOC = (sections) => `<nav class="toc toc-optional" aria-labelledby="toc-title"><button type="button" class="toc-toggle" data-toc-toggle aria-expanded="false" aria-controls="toc-list">${LIST_ICON}<span id="toc-title" class="toc-title">On This Page</span><span class="toc-count"><span class="toc-show">Show all ${sections.length} sections</span><span class="toc-hide">Hide</span></span><span class="toc-chev-wrap">${CHEVRON_DOWN}</span></button><div class="toc-panel"><ol id="toc-list" class="toc-list">${sections.map((s, n) => `<li><a class="toc-link" href="#${s.id}"><span class="toc-num" aria-hidden="true">${String(n + 1).padStart(2, '0')}</span><span>${esc(s.heading)}</span></a></li>`).join('')}</ol></div></nav>`;
const IMG = ([src, alt]) => `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" class="photo-fill-img w-full object-cover rounded-lg border border-lilac"/>`;
const CONTACT = (id, text) => `<div${idAttr(id)} class="mx-auto max-w-3xl text-center mt-10"><p class="text-[17px] leading-[1.75] text-ink/90 mb-5">${esc(text)}</p><div class="mt-6 flex flex-wrap justify-center gap-3">${CONTACT_BTN}</div></div>`;
const splitId = (s) => { const m = /^([a-z0-9-]+) \| (.+)$/.exec(s); return m ? [m[1], m[2]] : [null, s]; };

// ---------------------------------------------------------------- parse into sections of items
const meta = {};
const sections = [];
for (const raw of readFileSync(SRC, 'utf8').split(/\r?\n/)) {
  const l = raw.trim();
  if (!l) continue;
  const m = /^@([a-z-]+)\s+(.*)$/.exec(l);
  if (m) { meta[m[1]] = m[2]; continue; }
  if (l.startsWith('# ')) { const [id, heading] = splitId(l.slice(2)); sections.push({ id, heading, items: [] }); continue; }
  sections.at(-1).items.push(l);
}

// ---------------------------------------------------------------- render
const usedPhotos = new Set();
function renderSection(s) {
  const out = [];
  const items = s.items;
  let pendingHead = [H2(s.heading)]; // headings not yet written (a photo marker pulls them beside the photo)
  const flushHead = () => { out.push(...pendingHead); pendingHead = []; };
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    if (it.startsWith('## ')) {
      const [id, t] = splitId(it.slice(3));
      const first = pendingHead.length > 0;
      if (!items[i + 1]?.startsWith('[photo')) flushHead();
      pendingHead.push(SUB(t, id, first));
      if (!items[i + 1]?.startsWith('[photo')) flushHead();
      continue;
    }
    if (it.startsWith('[photo ')) {
      const key = it.slice(7, -1);
      const photo = PHOTOS[key];
      if (!photo) throw new Error(`unknown photo ${key}`);
      usedPhotos.add(key);
      // text beside the photo: following paragraphs, lists and minor headings up to the next sub-heading,
      // boxes, contents or contact block
      const lead = [];
      while (i + 1 < items.length && !/^(## |#### |\[contact|\[photo)/.test(items[i + 1])) {
        const nx = items[++i];
        if (nx === '[toc]') lead.push(TOC(sections)); else if (nx.startsWith('- ')) { const list = [nx.slice(2)]; while (items[i + 1]?.startsWith('- ')) list.push(items[++i].slice(2)); lead.push(UL(list)); } else if (nx.startsWith('### ')) { const [id, t] = splitId(nx.slice(4)); lead.push(MINOR(t, id)); } else if (nx.startsWith('**')) lead.push(P(nx.slice(2), ' font-semibold')); else lead.push(P(nx));
      }
      out.push(`<div class="grid gap-10 photo-fill"><div class="min-w-0 photo-fill-text">${pendingHead.join('')}${lead.join('')}</div>${IMG(photo)}</div>`);
      pendingHead = [];
      continue;
    }
    // contents placed before the section heading (still pending) sit above it
    if (it === '[toc]') { out.push(TOC(sections)); continue; }
    flushHead();
    if (it.startsWith('[note ')) { const m = /^\[note ([^\]]+)\] (.+)$/.exec(it); out.push(NOTE(m[1], m[2])); continue; }
    if (it.startsWith('[contact ')) { const m = /^\[contact ([a-z0-9-]+)\] (.+)$/.exec(it); out.push(CONTACT(m[1], m[2])); continue; }
    if (it.startsWith('### ')) { const [id, t] = splitId(it.slice(4)); out.push(MINOR(t, id)); continue; }
    if (it.startsWith('#### ')) {
      const cards = [];
      while (items[i]?.startsWith('#### ')) { cards.push({ title: items[i].slice(5), text: items[i + 1] }); i += 2; }
      i--;
      out.push(CARDS(cards, s.id));
      continue;
    }
    if (it.startsWith('- ')) { const list = []; while (items[i]?.startsWith('- ')) list.push(items[i++].slice(2)); i--; out.push(UL(list)); continue; }
    if (it.startsWith('**')) { out.push(P(it.slice(2), ' font-semibold')); continue; }
    out.push(P(it));
  }
  flushHead();
  return out.join('');
}

const current = JSON.parse(readFileSync(OUT, 'utf8'));
const hero = current.html.slice(0, current.html.indexOf('</section>') + 10);
// Hero "See Practitioners" button in brand sage (was a white outline).
const heroBtn = hero.replace(/border border-white\/70 text-white hover:bg-white\/10 (" href="\/practitioners">See Practitioners)/, 'btn-sage $1');
const tail = current.html.slice(current.html.indexOf('<div data-mbp="related"></div>'));
const body = sections.map((s, n) => `<section id="${s.id}" class="${n % 2 ? 'bg-soft' : 'bg-white'} "><div class="mx-auto max-w-7xl px-5 py-14 md:py-20 ">${renderSection(s)}</div></section>`).join('');
for (const k of Object.keys(PHOTOS)) if (!usedPhotos.has(k)) throw new Error(`photo ${k} not placed`);
writeFileSync(OUT, JSON.stringify({ generated: false, title: meta['meta-title'], description: current.description, html: heroBtn + body + tail }, null, 2));
console.log('sections', sections.length, 'photos', usedPhotos.size);
