// Usage: node _build/tools/build-adhd-layout.mjs [slug ...]
// Builds Therapy Services pages in the design of the ADHD Therapy - Children & Adolescents page, from
// _build/source-data/reviewed-docs/<slug>.txt, with each page's photos (and any layout overrides) in
// _build/source-data/reviewed-docs/adhd-layout-pages.mjs. Generalises build-adhd-children.mjs: run with
// "adhd-therapy-children" it writes the same page as that script.
//
// Source markup (one block per line):
//   "@meta-title ...", "@meta-description ..."   page metadata
//   "# id | Heading"          section heading (h2)
//   "## [id |] Heading"       sub-heading (h3, large)
//   "### [id |] Heading"      minor heading (h3, small)
//   "#### Title" + one line   box; a run of boxes gets the section's layout (see LAYOUTS)
//   "[layout name]"           the layout for this section's boxes: features | areas | steps | options
//   "- item"                  list item ("**lead** rest" bolds the lead); items start with a capital
//   "[list style]"            how the next list is shown (see UL)
//   "**paragraph"             bold paragraph
//   "[toc]"                   "On This Page" contents
//   "[photo key]"             photo beside the heading(s) above it and the text that follows, up to the
//                             next sub-heading, boxes, contact block or photo
//   "[note Label] text"       highlighted aside
//   "[contact id] text"       centred contact line + Contact Us button
//   "[crisis] text"           crisis notice (site crisis style)
//   "[references]"            the following "- " lines are the page's references (own section)
// Dashes are not used on the site: they become commas or colons (same rule as doc2svc.mjs).
// The hero, related topics and closing call to action are kept from the current page; pages in the
// original site's format (or with `standardHero`) get the standard hero, and the standard tail if they lack one.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const srcDir = join(root, '_build/source-data/reviewed-docs');
const pagesDir = join(root, 'src/data/pages');
const { LAYOUT_PAGES } = await import(pathToFileURL(join(srcDir, 'adhd-layout-pages.mjs')).href);
const { primaryCategory } = await import(pathToFileURL(join(root, 'src/data/therapyMenu.js')).href);
// The ADHD page's hero and closing tail: the template for pages still in the original site's format
// (hero without breadcrumb, no related-topics marker).
const ADHD = JSON.parse(readFileSync(join(pagesDir, 'therapy-services__adhd-therapy-children.json'), 'utf8')).html;
const ADHD_HERO = ADHD.slice(0, ADHD.indexOf('</section>') + 10);
const ADHD_TAIL = ADHD.slice(ADHD.indexOf('<div data-mbp="related"></div>'));

const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
// Inline text: escaped, "**bold**" spans, the practice phone number and "online contact form" linked.
function inline(text) {
  let h = esc(text);
  h = h.replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-ink">$1</strong>');
  h = h.replace(/\(07\) 3185 0040/g, '<a class="text-ocean underline underline-offset-4 font-medium" href="tel:0731850040">(07) 3185 0040</a>');
  h = h.replace(/Practitioner Page/g, '<a class="text-ocean underline underline-offset-4 font-medium" href="/practitioners">Practitioner Page</a>');
  h = h.replace(/online contact form/g, '<a class="text-ocean underline underline-offset-4 font-medium" href="/contact">online contact form</a>');
  return h;
}
function dashes(s) {
  s = s.replace(/\s*(?:--|—)\s*/g, '--');
  s = s.replace(/--([^.?!]*?)--/g, (m, aside) => `, ${aside}, `);
  s = s.replace(/--(?=(it|this|that|they|you|we|there|these|those|he|she|i|and it|which is)\b)/gi, ': ');
  s = s.replace(/--/g, ', ');
  return s.replace(/ ,/g, ',').replace(/,\s*,/g, ',').replace(/\s{2,}/g, ' ');
}

const BTN = 'inline-flex items-center justify-center min-h-12 px-7 rounded whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300';
const CONTACT_BTN = `<a class="${BTN} btn-black-yellow " href="/contact">Contact Us</a>`;
const CHEVRON_DOWN = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="toc-chevron" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>';
const P = (t, extra = '') => `<p class="max-w-3xl text-[17px] leading-[1.75] text-ink/90 mb-5${extra}">${inline(t)}</p>`;
const CRISIS = (t) => `<p class="max-w-3xl text-[17px] leading-[1.75] text-ink/90 mb-5"><span class="crisis-note">${inline(t)}</span></p>`;
const ICON = (paths, cls = 'info-icon') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true">${paths}</svg>`;
const CHECK = ICON('<path d="M20 6 9 17l-5-5"></path>', 'check-icon');
// Checklists: yellow tick per item. Long lists that run full width (not beside a photo) use two columns.
// Items start with a capital, as on the ADHD page (the documents write them in lower case, continuing
// the lead-in sentence).
const cap = (s) => s.replace(/^(\*\*)?([a-z])/, (m, b, c) => (b ?? '') + c.toUpperCase());
// Lists: "[list style]" on the line before a list picks how it is shown, so a page does not repeat one
// look. check (default): yellow ticks | tiles: separate cards (signs) | arrows: rows with an arrow
// (reasons) | dash: short yellow dashes (effects) | focus: numbered tiles | outcomes: upward-trend icons |
// steps: "**lead** rest" items as numbered steps (lead = title).
const LIST_ICONS = {
  arrows: '<path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>',
  outcomes: '<path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path>',
};
function UL(items, wide = false, style = 'check') {
  if (style === 'steps') {
    const cards = items.map((i) => {
      const m = /^\*\*(.+?)\*\*\s*(.*)$/.exec(i);
      if (!m) throw new Error(`steps list item without a bold lead: ${i}`);
      let text = m[2].replace(/^[,:;]\s*/, '');
      if (/^\(.*\)$/.test(text)) text = text.slice(1, -1);
      text = cap(text);
      if (!/[.!?"]$/.test(text)) text += '.';
      return { title: cap(m[1]), text };
    });
    return CARDS(cards, 'steps');
  }
  const two = wide && items.length >= 6 ? ' list-2' : '';
  if (style === 'check') return `<ul class="checklist${wide && items.length >= 6 ? ' checklist-2' : ''}">${items.map((i) => `<li><span class="check-mark">${CHECK}</span><span>${inline(cap(i))}</span></li>`).join('')}</ul>`;
  if (style === 'focus') return `<ol class="list-focus">${items.map((i, n) => `<li><span class="list-focus-num" aria-hidden="true">${String(n + 1).padStart(2, '0')}</span><span>${inline(cap(i))}</span></li>`).join('')}</ol>`;
  const icon = LIST_ICONS[style];
  return `<ul class="list-${style}${two}">${items.map((i) => `<li>${icon ? `<span class="list-icon">${ICON(icon)}</span>` : ''}<span>${inline(cap(i))}</span></li>`).join('')}</ul>`;
}

// ---------------------------------------------------------------- icons (lucide paths)
const I = {
  clipboard: '<rect width="8" height="4" x="8" y="2" rx="1"></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><path d="M12 11h4"></path><path d="M12 16h4"></path><path d="M8 11h.01"></path><path d="M8 16h.01"></path>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
  sprout: '<path d="M7 20h10"></path><path d="M10 20c5.5-2.5.8-6.4 3-10"></path><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"></path><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"></path>',
  bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>',
  calendar: '<rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M16 2v4"></path><path d="M8 2v4"></path><path d="M3 10h18"></path><path d="m9 16 2 2 4-4"></path>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="m9 15 2 2 4-4"></path>',
  handshake: '<path d="m11 17 2 2a1 1 0 1 0 3-3"></path><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"></path><path d="m21 3 1 11h-2"></path><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"></path><path d="M3 4h8"></path>',
  target: '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>',
  listChecks: '<path d="m3 17 2 2 4-4"></path><path d="m3 7 2 2 4-4"></path><path d="M13 6h8"></path><path d="M13 12h8"></path><path d="M13 18h8"></path>',
  pulse: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"></path>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>',
  book: '<path d="M12 7v14"></path><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"></path>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>',
  user: '<circle cx="12" cy="8" r="5"></circle><path d="M20 21a8 8 0 0 0-16 0"></path>',
  message: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>',
  scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path><path d="M7 21h10"></path><path d="M12 3v18"></path><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"></path>',
  home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>',
  compass: '<path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"></path><circle cx="12" cy="12" r="10"></circle>',
  help: '<circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><path d="M12 17h.01"></path>',
  briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect width="20" height="14" x="2" y="6" rx="2"></rect>',
  battery: '<rect width="16" height="10" x="2" y="7" rx="2" ry="2"></rect><path d="M22 11v2"></path><path d="M6 11v2"></path>',
  sun: '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path>',
  stethoscope: '<path d="M11 2v2"></path><path d="M5 2v2"></path><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"></path><path d="M8 15a6 6 0 0 0 12 0v-3"></path><circle cx="20" cy="10" r="2"></circle>',
};
// First keyword match wins (titles are matched case-insensitively).
const pickIcon = (title, rules) => rules.find(([re]) => re.test(title))?.[1] ?? null;
const FEATURE_RULES = [
  [/intake/i, I.clipboard], [/matching|age-appropriate care/i, I.sprout], [/family-focused/i, I.users],
  [/strateg/i, I.bulb], [/assessment|reporting/i, I.listChecks], [/coordinat|follow-up|ongoing support/i, I.link], [/referral/i, I.file], [/flexible/i, I.calendar],
  [/triage/i, I.clipboard], [/scheduling|priority access/i, I.calendar], [/practitioner support/i, I.user],
  [/safety|discreet|records|confidential|boundaries/i, I.shield], [/communication|liaison/i, I.message], [/accounts/i, I.file],
];
// The first four rules give the ADHD page its icons; the rest cover the other pages' areas.
const AREA_RULES = [
  [/attention|concentration/i, I.target], [/organisation|executive/i, I.listChecks], [/restless|activity levels/i, I.pulse],
  [/impulsiv|angry|anger|irritab/i, I.zap], [/school|learning|willingness to try/i, I.book], [/sleep/i, I.moon],
  [/sensory/i, I.zap], [/workplace|\bwork\b/i, I.briefcase], [/friend|social|peer|relationship|trust/i, I.users], [/safety|security|hypervigilance|boundar/i, I.shield],
  [/self-esteem|self-worth|identity|self-doubt|self-understanding|self-beliefs/i, I.user], [/argument|defian/i, I.message],
  [/accountab|blame/i, I.scale], [/independence/i, I.compass], [/focus|decision|memory|thinking|cognitive|brain fog/i, I.target],
  [/routines|transitions|habits/i, I.home], [/questions|guilt|meaning/i, I.help], [/energy|depletion|stress recovery|burnout/i, I.battery],
  [/enjoyment|balance/i, I.sun], [/medical|future planning/i, I.stethoscope], [/anniversar|milestone/i, I.calendar], [/emotion|frustration|mood|resilien|cynicism/i, I.heart], [/physical|comfort|body/i, I.pulse], [/stress|anxiety|dissociation/i, I.heart],
];
// ADHD areas keep their exact colours; other pages cycle through the same four.
const AREA_COLOURS = ['#2E6F7A', '#E0B800', '#689F9A', '#004C54'];
const ADHD_AREA_COLOURS = { 'Attention and Concentration': '#2E6F7A', 'Organisation and Executive Functioning': '#E0B800', 'Activity Levels and Restlessness': '#689F9A', 'Impulsivity and Emotional Regulation': '#004C54' };

// Support options grouped by who provides them: psychological (top), at school and medical side by side.
const TX_GROUPS = [
  { key: 'psych', label: 'Psychological support', icon: I.message },
  { key: 'practical', label: 'Everyday support', icon: I.calendar, match: /lifestyle|routine|workplace|boundary|stabilisation/i },
  { key: 'relationships', label: 'Relationships', icon: I.users, match: /couples|relationship|relational|partner/i },
  { key: 'school', label: 'At school', icon: I.book, match: /school|educational/i },
  { key: 'medical', label: 'Medical', icon: I.stethoscope, match: /medical|\bgp\b|paediatric/i },
];
function TREATMENT_GROUPS(cards) {
  // Most specific first: medical, school, relationships, everyday support; anything else is psychological.
  const byKey = Object.fromEntries(TX_GROUPS.map((g) => [g.key, g]));
  const groupOf = (c) => ['medical', 'school', 'relationships', 'practical'].map((k) => byKey[k]).find((g) => g.match.test(c.title)) ?? TX_GROUPS[0];
  return `<div class="tx-groups">${TX_GROUPS.map((g) => {
    const mine = cards.filter((c) => groupOf(c) === g);
    if (!mine.length) return '';
    return `<div class="tx-group tx-group-${g.key}"><p class="tx-group-head"><span class="tx-group-icon">${ICON(g.icon)}</span>${esc(g.label)}</p><ul class="tx-list">${mine.map((c) => `<li><h3>${esc(c.title)}</h3><p>${inline(c.text)}</p></li>`).join('')}</ul></div>`;
  }).join('')}</div>`;
}
const NOTE = (label, text) => `<aside class="tx-note"><p class="tx-note-label">${esc(label)}</p><p>${inline(text)}</p></aside>`;
function LIFE_AREAS(cards) {
  return `<div class="life-areas${cards.length === 5 ? ' life-areas-5' : ''}">${cards.map((c, n) => {
    const colour = ADHD_AREA_COLOURS[c.title] ?? AREA_COLOURS[n % AREA_COLOURS.length];
    const icon = pickIcon(c.title, AREA_RULES);
    return `<div class="life-area" style="--g:${colour}">${icon ? `<span class="tx-group-icon">${ICON(icon)}</span>` : ''}<h3>${esc(c.title)}</h3><p>${inline(c.text)}</p></div>`;
  }).join('')}</div>`;
}
function CARDS(cards, style) {
  if (style === 'features') return `<div class="info-features">${cards.map((c) => { const icon = pickIcon(c.title, FEATURE_RULES); return `<div class="info-feature">${icon ? `<span class="info-icon-wrap">${ICON(icon)}</span>` : ''}<h3>${esc(c.title)}</h3><p>${inline(c.text)}</p></div>`; }).join('')}</div>`;
  if (style === 'areas') return LIFE_AREAS(cards);
  if (style === 'steps') return `<ol class="info-steps">${cards.map((c, n) => { const m = /^(\d+)\.\s*(.*)$/.exec(c.title); return `<li class="info-step"><span class="info-step-num" aria-hidden="true">${String(m ? m[1] : n + 1).padStart(2, '0')}</span><div><h3>${esc(m ? m[2] : c.title)}</h3><p>${inline(c.text)}</p></div></li>`; }).join('')}</ol>`;
  if (style === 'options') return TREATMENT_GROUPS(cards);
  return `<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 my-8 support-cards">${cards.map((c) => `<div class="bg-white/70 rounded border border-lilac p-6"><span class="block h-2.5 w-2.5 rounded-full bg-ocean mb-4" aria-hidden="true"></span><h3 class="text-xl font-semibold mb-2">${esc(c.title)}</h3><p class="text-[15px] leading-relaxed text-ink/85">${inline(c.text)}</p></div>`).join('')}</div>`;
}
const H2 = (t) => `<div class="mb-10 max-w-3xl"><h2 class="text-3xl md:text-4xl font-semibold">${esc(t)}</h2><div class="h-[3px] w-14 bg-sun mt-5" aria-hidden="true"></div></div>`;
const idAttr = (id) => (id ? ` id="${id}"` : '');
const SUB = (t, id, first) => `<h3${idAttr(id)} class="svc-sub font-semibold ${first ? '' : 'mt-8 '}mb-3">${esc(t)}</h3>`;
const MINOR = (t, id) => `<h3${idAttr(id)} class="svc-minor font-semibold mt-8 mb-3">${esc(t)}</h3>`;
const LIST_ICON = ICON('<path d="M3 5h.01"></path><path d="M3 12h.01"></path><path d="M3 19h.01"></path><path d="M8 5h13"></path><path d="M8 12h13"></path><path d="M8 19h13"></path>', 'toc-icon');
const TOC = (sections) => `<nav class="toc toc-optional" aria-labelledby="toc-title"><button type="button" class="toc-toggle" data-toc-toggle aria-expanded="false" aria-controls="toc-list">${LIST_ICON}<span id="toc-title" class="toc-title">On This Page</span><span class="toc-count"><span class="toc-show">Show all ${sections.length} sections</span><span class="toc-hide">Hide</span></span><span class="toc-chev-wrap">${CHEVRON_DOWN}</span></button><div class="toc-panel"><ol id="toc-list" class="toc-list">${sections.map((s, n) => `<li><a class="toc-link" href="#${s.id}"><span class="toc-num" aria-hidden="true">${String(n + 1).padStart(2, '0')}</span><span>${esc(s.heading)}</span></a></li>`).join('')}</ol></div></nav>`;
const IMG = ([src, alt, pos]) => `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" class="photo-fill-img w-full object-cover rounded-lg border border-lilac"${pos ? ` style="object-position:${pos}"` : ''}/>`;
const CONTACT = (id, text) => `<div${idAttr(id)} class="mx-auto max-w-3xl text-center mt-10"><p class="text-[17px] leading-[1.75] text-ink/90 mb-5">${inline(text)}</p><div class="mt-6 flex flex-wrap justify-center gap-3">${CONTACT_BTN}</div></div>`;
const splitId = (s) => { const m = /^([a-z0-9-]+) \| (.+)$/.exec(s); return m ? [m[1], m[2]] : [null, s]; };

// ---------------------------------------------------------------- parse
function parse(text) {
  const meta = {};
  const sections = [];
  const refs = [];
  let inRefs = false;
  for (const raw of text.split(/\r?\n/)) {
    const l = dashes(raw.trim()).trim();
    if (!l) continue;
    const m = /^@([a-z-]+)\s+(.*)$/.exec(l);
    if (m) { meta[m[1]] = m[2]; continue; }
    if (l === '[references]') { inRefs = true; continue; }
    if (inRefs) { refs.push(l.replace(/^- /, '')); continue; }
    if (l.startsWith('# ')) { const [id, heading] = splitId(l.slice(2)); sections.push({ id, heading, items: [] }); continue; }
    const lay = /^\[layout ([a-z]+)\]$/.exec(l);
    if (lay) { sections.at(-1).layout = lay[1]; continue; }
    sections.at(-1).items.push(l);
  }
  return { meta, sections, refs };
}

// ---------------------------------------------------------------- render
function renderSection(s, sections, photos, usedPhotos) {
  const out = [];
  const items = s.items;
  let pendingHead = [H2(s.heading)];
  let listStyle = 'check';
  const takeStyle = () => { const st = listStyle; listStyle = 'check'; return st; };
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
      const photo = photos[key];
      if (!photo) throw new Error(`unknown photo ${key}`);
      usedPhotos.add(key);
      const lead = [];
      while (i + 1 < items.length && !/^(## |#### |\[contact|\[photo)/.test(items[i + 1])) {
        const nx = items[++i];
        if (nx === '[toc]') lead.push(TOC(sections));
        else if (nx.startsWith('[list ')) listStyle = nx.slice(6, -1);
        else if (nx.startsWith('- ')) { const list = [nx.slice(2)]; while (items[i + 1]?.startsWith('- ')) list.push(items[++i].slice(2)); lead.push(UL(list, false, takeStyle())); }
        else if (nx.startsWith('### ')) { const [id, t] = splitId(nx.slice(4)); lead.push(MINOR(t, id)); }
        else if (nx.startsWith('[note ')) { const m = /^\[note ([^\]]+)\] (.+)$/.exec(nx); lead.push(NOTE(m[1], m[2])); }
        else if (nx.startsWith('[crisis] ')) lead.push(CRISIS(nx.slice(9)));
        else if (nx.startsWith('**')) lead.push(P(nx.slice(2), ' font-semibold'));
        else lead.push(P(nx));
      }
      out.push(`<div class="grid gap-10 photo-fill"><div class="min-w-0 photo-fill-text">${pendingHead.join('')}${lead.join('')}</div>${IMG(photo)}</div>`);
      pendingHead = [];
      continue;
    }
    if (it.startsWith('[list ')) { listStyle = it.slice(6, -1); continue; }
    if (it === '[toc]') { out.push(TOC(sections)); continue; }
    flushHead();
    if (it.startsWith('[note ')) { const m = /^\[note ([^\]]+)\] (.+)$/.exec(it); out.push(NOTE(m[1], m[2])); continue; }
    if (it.startsWith('[contact ')) { const m = /^\[contact ([a-z0-9-]+)\] (.+)$/.exec(it); out.push(CONTACT(m[1], m[2])); continue; }
    if (it.startsWith('[crisis] ')) { out.push(CRISIS(it.slice(9))); continue; }
    if (it.startsWith('### ')) { const [id, t] = splitId(it.slice(4)); out.push(MINOR(t, id)); continue; }
    if (it.startsWith('#### ')) {
      const cards = [];
      while (items[i]?.startsWith('#### ')) { cards.push({ title: items[i].slice(5), text: items[i + 1] }); i += 2; }
      i--;
      out.push(CARDS(cards, s.layout));
      continue;
    }
    if (it.startsWith('- ')) { const list = []; while (items[i]?.startsWith('- ')) list.push(items[i++].slice(2)); i--; out.push(UL(list, true, takeStyle())); continue; }
    if (it.startsWith('**')) { out.push(P(it.slice(2), ' font-semibold')); continue; }
    out.push(P(it));
  }
  flushHead();
  return out.join('');
}

function build(slug, cfg) {
  const { meta, sections, refs } = parse(readFileSync(join(srcDir, `${slug}.txt`), 'utf8'));
  for (const [id, layout] of Object.entries(cfg.layouts ?? {})) {
    const s = sections.find((x) => x.id === id);
    if (!s) throw new Error(`${slug}: layout for unknown section ${id}`);
    s.layout ??= layout;
  }
  const photos = cfg.photos ?? {};
  const usedPhotos = new Set();
  const outFile = join(pagesDir, `therapy-services__${slug}.json`);
  const current = JSON.parse(readFileSync(outFile, 'utf8'));
  let hero = current.html.slice(0, current.html.indexOf('</section>') + 10);
  if (cfg.standardHero || !hero.includes('aria-label="Breadcrumb"')) {
    // Original-format hero: rebuild it as the standard hero (breadcrumb, category, title, buttons).
    const category = primaryCategory(slug);
    if (!category) throw new Error(`${slug}: not in the Therapy Services menu`);
    hero = ADHD_HERO.replaceAll('ADHD Therapy - Children &amp; Adolescents', esc(meta.title)).replace('Children &amp; Adolescent Therapy</p>', `${esc(category.title)}</p>`);
  }
  // Hero "See Practitioners" button in brand sage (was a white outline), as on the ADHD page.
  const heroBtn = hero.replace(/border border-white\/70 text-white hover:bg-white\/10 (" href="\/practitioners">See Practitioners)/, 'btn-sage $1');
  const at = current.html.indexOf('<div data-mbp="related"></div>');
  const tail = at >= 0 ? current.html.slice(at) : ADHD_TAIL;
  const body = sections.map((s, n) => `<section id="${s.id}" class="${n % 2 ? 'bg-soft' : 'bg-white'} "><div class="mx-auto max-w-7xl px-5 py-14 md:py-20 ">${renderSection(s, sections, photos, usedPhotos)}</div></section>`).join('');
  for (const k of Object.keys(photos)) if (!usedPhotos.has(k)) throw new Error(`${slug}: photo ${k} not placed`);
  const refsHtml = refs.length
    ? `<section id="references" class="${sections.length % 2 ? 'bg-soft' : 'bg-white'} "><div class="mx-auto max-w-7xl px-5 py-12 md:py-14 "><p class="text-[12px] font-semibold uppercase tracking-[0.2em] mb-4 text-ocean">References</p><ul class="refs-list">${refs.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></div></section>`
    : '';
  const page = { generated: false, title: meta['meta-title'], description: meta['meta-description'] || current.description, html: heroBtn + body + refsHtml + tail };
  // The ADHD page's file has no trailing newline; keep each file's existing ending.
  writeFileSync(outFile, JSON.stringify(page, null, 2) + (readFileSync(outFile, 'utf8').endsWith('\n') ? '\n' : ''));
  return { sections: sections.length, photos: usedPhotos.size, refs: refs.length };
}

const only = process.argv.slice(2);
for (const [slug, cfg] of Object.entries(LAYOUT_PAGES)) {
  if (only.length && !only.includes(slug)) continue;
  const r = build(slug, cfg);
  console.log(`${slug.padEnd(32)} sections=${r.sections} photos=${r.photos} refs=${r.refs}`);
}
