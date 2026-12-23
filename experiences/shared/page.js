// One standalone experience per page. This replaces the old four-lens shell: a page is
// fixed to one view, keeps its focus in the URL hash, and links out to the other pages
// and to the archive's own people pages.
import { records } from './data.js';

const pages = { place: 'decatur-survey', time: 'decatur-survey', kinship: 'double-cousins', legacy: 'lineage-of-service' };
const $ = id => document.getElementById(id);

export async function mountExperience({ lens, home, name, pinned = false }) {
  const scene = $('scene');
  const fromHash = () => { const id = decodeURIComponent(location.hash.slice(1)); return !pinned && records[id] ? id : home; };
  let state = { lens, id: fromHash(), year: null, flags: {} };
  state.year = records[state.id]?.year ?? 1829;
  const mod = await import(lens === 'place' ? './world.js' : './people.js');
  const render = lens === 'place' ? mod.renderWorld : mod.renderPeople;

  function update({ scroll = false } = {}) {
    const r = records[state.id];
    document.title = (state.id === home ? name : `${r.title} · ${name}`) + ' · Austin–Reed Family Archive';
    render(scene, { state: { ...state, flags: { ...state.flags } }, records, navigate, setFlag, openEvidence, openDetective });
    if (scroll) { window.scrollTo({ top: 0, behavior: 'instant' }); scene.focus({ preventScroll: true }); }
  }

  function navigate(target, id = state.id, year) {
    if (!records[id]) id = state.id;
    if (pages[target] !== pages[lens]) { // another experience: go to its page, keeping the same focus
      location.href = `../${pages[target]}/${id === 'survey' || pages[target] === 'decatur-survey' ? '' : '#' + id}`;
      return;
    }
    if (pinned) { if (id !== home) openEvidence(id); return; }
    if (target !== lens) { openEvidence(id); return; }
    state = { ...state, id, year: year !== undefined ? year : records[id].year ?? state.year };
    history.pushState(null, '', id === home ? location.pathname : '#' + id);
    update({ scroll: true });
  }

  function setFlag(key, value) { state = { ...state, flags: { ...state.flags, [key]: value } }; update(); if (key === 'surveyDrawn') scene.querySelector('.world-heading')?.focus({ preventScroll: true }); }
  function openDetective(anchor = 'opening') { location.href = `../lincoln-and-the-warnicks/#${anchor}`; }

  function el(tag, cls, text) { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function chip(g) { const c = el('span', 'grade', g || 'Note'); c.dataset.grade = g || 'Note'; return c; }

  function openEvidence(id = state.id) {
    const r = records[id]; if (!r) return;
    const dialog = $('evidence-dialog'), c = $('evidence-content'); c.replaceChildren();
    const h = el('h2', '', r.title); h.id = 'evidence-title';
    c.append(h, el('p', 'evidence-subtitle', r.subtitle), el('div', 'evidence-confidence', r.evidence), el('p', '', r.description));
    if (r.claims?.length) {
      const box = el('section', 'claims'), key = el('p', 'claims-key'), ul = el('ul');
      for (const [g, meaning] of [['Proven', 'a record read on the page'], ['Likely', 'good sources, not yet conclusive'], ['Tradition', 'family or later telling'], ['Weak', 'a single or doubtful source']]) { const k = el('span'); k.append(chip(g), ' ' + meaning); key.append(k); }
      for (const [text, g] of r.claims) { const li = el('li'); li.append(chip(g), el('span', '', text)); ul.append(li); }
      box.append(el('h3', '', 'What the records support'), key, ul); c.append(box);
    }
    if (r.image) {
      const f = el('figure', 'evidence-image' + (/portrait/.test(r.image) ? ' evidence-image-case' : ''));
      const a = el('a'); a.href = r.image; a.title = 'Open full-size source image';
      const img = el('img'); img.src = r.image; img.alt = r.imageCaption || 'Source image'; img.onerror = () => f.remove();
      a.append(img); f.append(a, el('figcaption', '', r.imageCaption || 'Archival source image')); c.append(f);
    }
    if (r.source) { const a = el('a', 'source-link', r.archiveId ? 'Open the full profile in the archive' : 'Read the underlying archive record'); a.href = r.source; c.append(a); }
    else c.append(el('p', 'evidence-subtitle', 'No digitized source is linked for this record yet.'));
    const kin = (r.related || []).map(k => records[k]).filter(t => t?.archiveId).slice(0, 24);
    if (kin.length) {
      const group = el('div', 'related-list'); group.append(el('p', '', 'Related people in the archive'));
      for (const t of kin) { const a = el('a', '', t.title); a.href = t.source; group.append(a); }
      c.append(group);
    }
    if (!dialog.open) dialog.showModal();
  }

  window.addEventListener('popstate', () => { const id = fromHash(); state = { ...state, id, year: records[id]?.year ?? state.year }; update({ scroll: true }); });
  for (const b of document.querySelectorAll('[data-close]')) b.onclick = () => $(b.dataset.close).close();
  for (const d of document.querySelectorAll('dialog')) d.addEventListener('click', e => { if (e.target === d) d.close(); });
  update();
}
