import { records } from './data.js';
// Kinship pieces drawn from the whole archive: the field of double first cousins,
// the two Warnick sisters, and a person panel that works for anyone in the record set.

const esc = value => String(value ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
export const gradeChip = g => `<span class="grade" data-grade="${g || 'Note'}">${g || 'Note'}</span>`;
const profile = id => records[id]?.archiveId ? `../../people/${records[id].archiveId}.html` : null;
// A name set as a heading or a list entry links to that person's page in the archive;
// chips and marks refocus this page instead.
const go = (id, label, lens = 'kinship', cls = 'kin-chip') =>
  cls === 'kin-link' && profile(id)
    ? `<a class="kin-link" href="${profile(id)}">${label}</a>`
    : `<button type="button" class="${cls}" data-people-action="navigate" data-people-lens="${lens}" data-people-value="${esc(id)}">${label}</button>`;

const CORE = ['benjamin', 'margaret', 'william', 'eleanor'];

function seeded(seed) {
  let x = seed * 9301 + 49297;
  return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
}

// One hand-drawn mark per cousin. Stem height = years lived; two twined strands = two shared
// family lines; round bloom = daughter, diamond = son; one tick per child on record.
function mark(person, index, { selected, half }) {
  const rnd = seeded(index + 3);
  const years = person.born && person.died ? Math.max(0, person.died - person.born) : null;
  const h = years === null ? 34 : 14 + years * 1.02;
  const top = 150 - h, sway = (rnd() - .5) * 9, lean = (rnd() - .5) * 5;
  const a = `M32 150C${f(32 - 6 + lean)} ${f(150 - h * .33)} ${f(32 + 6 + sway)} ${f(150 - h * .66)} ${f(32 + sway)} ${f(top)}`;
  const b = `M32 150C${f(32 + 6 + lean)} ${f(150 - h * .33)} ${f(32 - 6 + sway)} ${f(150 - h * .66)} ${f(32 + sway)} ${f(top)}`;
  const cx = 32 + sway, cy = top - 7;
  const child = years !== null && years < 10;
  const r = child ? 4 : 7;
  const kids = person.children?.length ?? 0;
  const ticks = Array.from({ length: kids }, (_, i) => {
    const ang = -Math.PI / 2 + (i - (kids - 1) / 2) * (Math.PI * 1.5 / Math.max(kids, 6));
    const wob = 1 + (rnd() - .5) * .25;
    return `M${f(cx + Math.cos(ang) * (r + 3))} ${f(cy + Math.sin(ang) * (r + 3))}L${f(cx + Math.cos(ang) * (r + 10) * wob)} ${f(cy + Math.sin(ang) * (r + 10) * wob)}`;
  }).join('');
  const bloom = person.sex === 'F'
    ? `<circle cx="${f(cx)}" cy="${f(cy)}" r="${r}"/>`
    : `<path d="M${f(cx)} ${f(cy - r - 1)}l${r + 1} ${r + 1}-${r + 1} ${r + 1}-${r + 1}-${r + 1}Z"/>`;
  return `<svg class="kin-mark${child ? ' kin-mark-child' : ''}${years === null ? ' kin-mark-open' : ''}" viewBox="0 0 64 156" aria-hidden="true" focusable="false">
    <path class="kin-ground" d="M6 151q13-3 26-1t26-1"/>
    <path class="kin-strand kin-strand-a" d="${a}"/>
    ${half ? '' : `<path class="kin-strand kin-strand-b" d="${b}"/>`}
    <path class="kin-ticks" d="${ticks}"/>
    <g class="kin-bloom">${bloom}</g>
    ${child ? `<path class="kin-ticks" d="M${f(cx - 9)} ${f(cy + 15)}h7m-3.5-3.5v7"/>` : ''}
    ${years === null ? `<text x="${f(cx + 10)}" y="${f(cy + 4)}" class="kin-unknown">?</text>` : ''}
  </svg>`;
}
const f = n => Number(n.toFixed(1));

function cousin(records, id, index, focus, half = false) {
  const p = records[id];
  if (!p) return '';
  const first = p.title.replace(/ Austin$/, '').replace(/“[^”]+” ?/, '');
  const span = p.born && p.died ? `${p.born}–${p.died}` : p.born ? `b. ${p.born}` : '';
  const sr = `${p.title}, ${p.life ?? ''}${p.children?.length ? `, ${p.children.length} children on record` : ''}`;
  return `<li><button type="button" class="kin-cousin" data-people-action="navigate" data-people-lens="kinship" data-people-value="${esc(id)}"${focus === id ? ' aria-current="true"' : ''} aria-label="${esc(sr)}">
    ${mark(p, index, { selected: focus === id, half })}
    <span class="kin-cousin-name">${esc(first)}</span><span class="kin-cousin-years">${esc(span)}</span>
  </button></li>`;
}

export function cousinField(records, focus) {
  const left = records.margaret?.children ?? [], right = records.eleanor?.children ?? [], later = records.sarah?.children ?? [];
  const total = left.length + right.length;
  const words = { 20: 'Twenty' }[total] ?? String(total);
  return `<section class="kin-field" aria-labelledby="kin-field-title">
    <header class="kin-field-head">
      <p class="people-kicker">Two brothers · two sisters</p>
      <h2 id="kin-field-title">${words} children, <em>cousins twice over.</em></h2>
      <p>Every child of Benjamin and Margaret was a first cousin to every child of William and Eleanor through their fathers, and again through their mothers. Each mark is one child, drawn from the archive’s dates.</p>
      <ul class="kin-legend" aria-label="How to read the marks">
        <li><svg viewBox="0 0 30 30" aria-hidden="true"><path class="kin-strand kin-strand-a" d="M12 28C8 18 18 12 14 2"/><path class="kin-strand kin-strand-b" d="M16 28C20 18 10 12 14 2"/></svg>Height: years lived. Two strands: two shared family lines</li>
        <li><svg viewBox="0 0 30 30" aria-hidden="true"><g class="kin-bloom"><circle cx="9" cy="15" r="6"/><path d="M22 8l6 7-6 7-6-7Z"/></g></svg>Circle: daughter. Diamond: son</li>
        <li><svg viewBox="0 0 30 30" aria-hidden="true"><g class="kin-bloom"><circle cx="15" cy="18" r="6"/></g><path class="kin-ticks" d="M15 9V2M8 12 3 7M22 12l5-5"/></svg>One tick for each child on record</li>
        <li><svg viewBox="0 0 30 30" aria-hidden="true"><g class="kin-bloom kin-mark-child"><circle cx="15" cy="12" r="4"/></g><path class="kin-ticks" d="M11 24h8m-4-4v8"/></svg>Small hollow bloom: died in childhood</li>
      </ul>
    </header>
    <div class="kin-households">
      <div class="kin-house" style="--n:${left.length}">
        <h3>${go('benjamin', 'Benjamin R.', 'kinship', 'kin-link')} &amp; ${go('margaret', 'Margaret', 'kinship', 'kin-link')} <span>${left.length} children · 1826–1840</span></h3>
        <ol>${left.map((id, i) => cousin(records, id, i, focus)).join('')}</ol>
      </div>
      <div class="kin-house" style="--n:${right.length}">
        <h3>${go('william', 'William A.', 'kinship', 'kin-link')} &amp; ${go('eleanor', 'Eleanor', 'kinship', 'kin-link')} <span>${right.length} children · 1832–1853</span></h3>
        <ol>${right.map((id, i) => cousin(records, id, i + 20, focus)).join('')}</ol>
      </div>
    </div>
    ${later.length ? `<div class="kin-house kin-house-later" style="--n:${later.length}">
      <h3>${go('william', 'William A.', 'kinship', 'kin-link')} &amp; ${go('sarah', 'Sarah A.', 'kinship', 'kin-link')} <span>${later.length} children after 1858 · half-siblings to William’s twelve, with a single strand: not Warnick cousins</span></h3>
      <ol>${later.map((id, i) => cousin(records, id, i + 40, focus, true)).join('')}</ol>
    </div>` : ''}
    <p class="kin-field-note">Parent links follow the archive, which rates each one separately; open a child to see the grade. Lettecia, Mary, Louisa and Susan died as small children.</p>
  </section>`;
}

function pick(record, patterns) {
  const out = [];
  for (const pattern of patterns) {
    const hit = (record.claims ?? []).find(c => pattern.test(c[0]) && !out.includes(c));
    if (hit) out.push(hit);
  }
  return out;
}

function sisterCard(records, id, patterns, line) {
  const r = records[id];
  if (!r) return '';
  const kids = r.children ?? [];
  const dots = kids.map(k => {
    const c = records[k];
    const small = c?.born && c?.died && c.died - c.born < 10;
    return `<span class="kin-dot${small ? ' kin-dot-small' : ''}${c?.sex === 'F' ? ' kin-dot-f' : ''}" title="${esc(c?.title)}"></span>`;
  }).join('');
  return `<article class="kin-sister">
    <div class="kin-case" role="img" aria-label="An empty portrait case: no likeness of ${esc(r.title)} is known"><div class="kin-case-mat"><span>No portrait<br>is known</span></div></div>
    <div class="kin-sister-body">
      <h3>${go(id, esc(r.title), 'kinship', 'kin-link')}</h3>
      <p class="kin-sister-life">${esc(r.subtitle)}</p>
      <p class="kin-sister-line">${esc(line)}</p>
      <div class="kin-dots" aria-hidden="true">${dots}</div>
      <ul class="kin-claims">${pick(r, patterns).map(([text, g]) => `<li>${gradeChip(g)}<span>${esc(text)}</span></li>`).join('')}</ul>
      <div class="people-small-actions">
        <button type="button" class="people-text-action" data-people-action="evidence" data-people-value="${id}">All her records</button>
        ${go(id, 'Keep her in focus', 'kinship', 'people-text-action')}
      </div>
    </div>
  </article>`;
}

export function sisters(records) {
  return `<section class="kin-sisters" aria-labelledby="kin-sisters-title">
    <header><p class="people-kicker">The Warnick sisters</p>
      <h2 id="kin-sisters-title">Margaret and Eleanor, <em>in their own right.</em></h2>
      <p>The county histories give the offices to their father and their husbands. The sisters’ own lives have to be read out of marriage registers, census lines and the birth dates of twenty children.</p></header>
    <div class="kin-sister-pair">
      ${sisterCard(records, 'margaret', [/Married Benjamin/, /Born 22 Feb 1806/, /Named among Sheriff/, /Died 23 Jan 1843/],
        'Married about 1825, before there was a Macon County. Eight children in fourteen years.')}
      ${sisterCard(records, 'eleanor', [/certified by David Foster/, /"Elenor", 39/, /Birth 23 Jan 1810/, /still single in the deep-snow winter/, /daughter Lincoln came to see/],
        'Twelve children in twenty-one years. She died eleven days after the last was born.')}
    </div>
  </section>`;
}

// Walk up the tree to the nearest of the four founders, if this person descends from them.
function lineage(records, id) {
  const queue = [[id]], seen = new Set([id]);
  while (queue.length) {
    const path = queue.shift();
    const last = path[path.length - 1];
    if (CORE.includes(last) && path.length > 1) return path;
    for (const parent of records[last]?.parents ?? []) {
      if (!seen.has(parent) && records[parent]) { seen.add(parent); queue.push([...path, parent]); }
    }
  }
  return null;
}

export function personPanel(records, id) {
  const r = records[id];
  if (!r || r.kind !== 'person' || !r.claims) return '';
  const row = (label, ids) => ids?.length ? `<div class="kin-row"><dt>${label}</dt><dd>${ids.filter(k => records[k]).map(k => go(k, esc(records[k].title))).join('')}</dd></div>` : '';
  const line = CORE.includes(id) ? null : lineage(records, id);
  let chain = '';
  if (line) {
    const founder = line[line.length - 1];
    const partner = records[founder].spouses?.find(s => CORE.includes(s) && (records[line[line.length - 2]]?.parents ?? []).includes(s));
    const steps = line.slice(0, -1).map(k => go(k, esc(records[k].title)));
    steps.push(go(founder, esc(records[founder].title)) + (partner ? ` <span class="kin-amp">&amp;</span> ${go(partner, esc(records[partner].title))}` : ''));
    chain = `<div class="kin-row kin-line"><dt>Line to the two households</dt><dd>${steps.join('<span class="kin-arrow" aria-hidden="true">›</span>')}</dd></div>`;
  }
  const claims = r.claims.slice(0, 4);
  return `<section class="kin-person" aria-labelledby="kin-person-title">
    <div class="kin-person-id">
      <p class="people-kicker">In focus</p>
      <h2 id="kin-person-title">${go(id, esc(r.title), 'kinship', 'kin-link')}</h2>
      <p class="kin-person-life">${esc(r.dates || r.subtitle)}</p>
      ${r.role ? `<p class="kin-person-role">${esc(r.role.charAt(0).toUpperCase() + r.role.slice(1))}</p>` : ''}
      <div class="people-small-actions">
        ${go(id, 'In the line of service', 'legacy', 'people-text-action')}
        ${r.source ? `<a class="people-text-action" href="${esc(r.source)}" >Full profile in the archive</a>` : ''}
      </div>
    </div>
    <dl class="kin-relations">
      ${chain}${row('Parents', r.parents)}${row('Married', r.spouses)}${row(`Children on record (${r.children?.length ?? 0})`, r.children)}
      ${!line && !r.parents?.length && !r.spouses?.length && !r.children?.length ? '<p class="kin-none">No relatives are linked to this person in the archive yet.</p>' : ''}
    </dl>
    <div class="kin-person-claims">
      <h3>What the records support</h3>
      ${claims.length ? `<ul class="kin-claims">${claims.map(([text, g]) => `<li>${gradeChip(g)}<span>${esc(text)}</span></li>`).join('')}</ul>` : '<p class="kin-none">No graded claims yet.</p>'}
      <button type="button" class="people-text-action" data-people-action="evidence" data-people-value="${esc(id)}">${r.claims.length > 4 ? `All ${r.claims.length} claims and sources` : 'Open the record'}</button>
    </div>
  </section>`;
}

// Legacy: other people in the archive who belong on the same stretch of the service thread.
const threadKin = {
  survey: [['benjamin', /first treasurer/], ['benjamin', /Attested the 20 Jun 1829 bond/], ['c_williammason_austin_1873', /highway/i]],
  votes: [['william', /justice of the peace for many years/i], ['benjamin', /Justice of the peace/], ['william', /Grand juror/]],
  census1830: [['sheriff', /First sheriff/], ['sheriff', /Black Hawk/], ['benjamin', /grand-jury/]],
  edmiston: [['c_francis_stevens_1835', /Infantry/], ['r_andrewj', /Infantry|Civil War|private/i], ['howard', /Argonne/], ['c_joseph_austin_1893', /World War|army|served/i]],
  'benjamin-franklin': [['benjamin-franklin', /Farmers Fire/], ['william', /Forty-two years/], ['c_william_ogden_1869', /trustee/i]],
  howard: [['howard', /Chief clerk/], ['howard', /Pawnee Four/], ['florence', /Teacher and principal/], ['t_bettyruth', /Graphic artist/]],
  dean: [['dean', /Data Processing Management/], ['dean', /National Guard/], ['dean', /Central Management/]],
  museum: [['dean', /volunteer at the Abraham Lincoln/], ['wanda', /volunteered at the Abraham Lincoln/], ['dean', /West Side Christian/]]
};

export function threadCompany(records, stop) {
  const rows = (threadKin[stop] ?? []).map(([id, pattern]) => {
    const r = records[id];
    const claim = r?.claims?.find(c => pattern.test(c[0]));
    return claim ? `<li>${go(id, esc(r.title), 'legacy', 'kin-link')}${gradeChip(claim[1])}<span>${esc(claim[0])}</span></li>` : '';
  }).join('');
  return rows ? `<section class="kin-company" aria-label="Also in the record"><h2>Also in the record</h2><ul class="kin-claims">${rows}</ul></section>` : '';
}
