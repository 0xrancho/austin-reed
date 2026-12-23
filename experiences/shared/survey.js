// The "Draw the survey" sequence: a scrubbable plat drawing.
// Everything on the sheet is a pure function of progress t (0..1), so the
// same code plays the animation and lets the visitor drag it back and forth.

const DURATION = 48000; // ms for one full play-through

export const chapters = [
  { at: 0, name: 'The prairie', title: 'Twenty acres', emphasis: 'of prairie',
    text: 'April 1829: commissioners fix the county seat in section 15, township 16 north, range 2 east. On June 1 the county court orders its surveyor to lay off a town there.' },
  { at: .09, name: 'Stake and chain', title: 'Stake', emphasis: 'and chain',
    text: 'A surveyor’s chain is sixty-six feet of iron links. Twenty acres, if laid out square, runs a little over fourteen chains to a side.' },
  { at: .24, name: 'Pencil sketch', title: 'After the form', emphasis: 'of Shelbyville',
    text: 'The order named a pattern to follow. Two main streets cross in the middle of the town, one running east and west, one north and south.' },
  { at: .38, name: 'Ink the streets', title: 'Four streets', emphasis: 'for a boundary',
    text: 'Prairie Street on the north, Water on the east, Wood on the south and Church on the west.' },
  { at: .54, name: 'Public square', title: 'A square', emphasis: 'left open',
    text: 'Where the two Main streets meet, the plat keeps a public square. The county’s first courthouse was a log building; it still stands, moved to Fairview Park.' },
  { at: .62, name: 'Lots', title: 'Lots', emphasis: 'for sale',
    text: 'The first lots ran east and west. On July 10, 1829 the county sold them on twelve months’ credit. The lot lines and numbers drawn here are illustrative.' },
  { at: .8, name: 'Wash and title', title: 'Returned', emphasis: 'for $24',
    text: 'The finished plat was due to a commissioner by July 1. The court allowed Benjamin R. Austin twenty-four dollars for laying out the town.' }
];

// Period pictures that pass over the desk while the plat is drawn.
const slides = [
  { s: .015, e: .1, kind: 'page', src: '../shared/assets/period/smith-1876-p23-order-crop.jpg',
    alt: 'Printed page quoting the order that Benjamin R. Austin, County Surveyor, lay off the town of Decatur.',
    caption: 'The order of June 1, 1829, as printed in 1876', grade: 'Proven',
    credit: 'Smith, History of Macon County (1876), p. 23' },
  { s: .15, e: .235, kind: 'case', src: '../shared/assets/evidence/cous-h-fg30831392-wa-austin-portrait-age68.jpg',
    alt: 'Half-tone portrait of an elderly bearded man, captioned W. A. Austin at the age of 68.',
    caption: 'His brother William, about 1874. A 1910 sketch says he helped; the court orders name only Benjamin.', grade: 'Weak',
    credit: 'Portrait from a Find a Grave memorial; attribution likely' },
  { s: .55, e: .635, kind: 'print', src: '../shared/assets/period/first-courthouse-habs-1935.jpg',
    alt: 'Photograph of a two-storey hewn-log building with a man standing in front of it.',
    caption: 'Macon County’s first courthouse, photographed in 1935 after its move to Fairview Park',
    credit: 'Historic American Buildings Survey, Library of Congress' },
  { s: .67, e: .79, kind: 'print', src: '../shared/assets/period/decatur-1869-birdseye-detail.jpg',
    alt: 'Detail of a lithographed bird’s-eye view of Decatur showing streets, houses and business blocks.',
    caption: 'The same streets forty years on: Decatur in 1869 (detail)',
    credit: 'A. Ruger, bird’s-eye view, Library of Congress' },
  { s: .8, e: .858, kind: 'page', src: '../shared/assets/period/macon-1880-p51-paid-crop.jpg',
    alt: 'Printed paragraph headed Amount paid county surveyor for laying off Decatur.',
    caption: '“Allowed the sum of twenty-four dollars”', grade: 'Proven',
    credit: 'History of Macon County (1880), p. 51' }
];

const f = n => Number(n.toFixed(2));
const span = (s, e) => `data-s="${s.toFixed(4)}" data-e="${e.toFixed(4)}"`;
const draw = (d, s, e, cls = 'sv-ink') => `<path class="${cls}" data-k="draw" pathLength="1" d="${d}" ${span(s, e)}/>`;
const fade = (inner, s, e, cls = '', out = null) =>
  `<g class="${cls}" data-k="fade" ${span(s, e)}${out ? ` data-o="${out[0]},${out[1]}" data-min="${out[2] ?? 0}"` : ''}>${inner}</g>`;

// --- geometry of the sheet (viewBox 0 0 1000 1100) -------------------------
const L = 190, R = 810, T = 260, B = 880;        // town boundary, 620 square
const SW = 26, MW = 30;                           // boundary street / main street widths
const CX = 500, CY = 570;
const blockSize = (R - L - 2 * SW - MW) / 2;      // 269
const lot = blockSize / 4;                        // 67.25
const half = MW / 2 + lot;                        // half-width of the public square
const SQ = { l: CX - half, r: CX + half, t: CY - half, b: CY + half };

function blocks() {
  // Each block: outer corner (ox, oy) and direction toward the centre (dx, dy).
  return [
    { name: 'nw', ox: L + SW, oy: T + SW, dx: 1, dy: 1 },
    { name: 'ne', ox: R - SW, oy: T + SW, dx: -1, dy: 1 },
    { name: 'sw', ox: L + SW, oy: B - SW, dx: 1, dy: -1 },
    { name: 'se', ox: R - SW, oy: B - SW, dx: -1, dy: -1 }
  ].map(b => {
    const ix = b.ox + b.dx * blockSize, iy = b.oy + b.dy * blockSize; // inner corner
    const nx = ix - b.dx * lot, ny = iy - b.dy * lot;                 // notch for the square
    const outline = `M${f(b.ox)} ${f(b.oy)}H${f(ix)}V${f(ny)}H${f(nx)}V${f(iy)}H${f(b.ox)}Z`;
    const mid = b.ox + b.dx * blockSize / 2;
    const lines = [`M${f(mid)} ${f(b.oy)}V${f(iy)}`];
    for (let k = 1; k <= 3; k++) {
      const y = b.oy + b.dy * lot * k;
      lines.push(`M${f(b.ox)} ${f(y)}H${f(k === 3 ? nx : ix)}`);
    }
    const lots = [];
    for (let row = 0; row < 4; row++) for (let col = 0; col < 2; col++) {
      const x0 = b.ox + b.dx * (blockSize / 2) * col, y0 = b.oy + b.dy * lot * row;
      let w = blockSize / 2;
      if (row === 3 && col === 1) w -= lot; // the lot shortened by the square
      lots.push({ x: x0 + b.dx * w / 2, y: y0 + b.dy * lot / 2 });
    }
    lots.sort((p, q) => p.y - q.y || p.x - q.x); // number in reading order
    return { ...b, outline, lines, lots };
  });
}

function ticks(x1, y1, x2, y2, s, e, count = 14) {
  const out = [];
  const len = Math.hypot(x2 - x1, y2 - y1), step = 620 / Math.SQRT2 / 10 / 1; // one chain at this scale
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len;
  for (let i = 1; i <= count; i++) {
    const d = i * step; if (d > len) break;
    const px = x1 + ux * d, py = y1 + uy * d, at = s + (e - s) * d / len;
    const long = i % 5 === 0 ? 9 : 5;
    out.push(`<path class="sv-pencil" data-k="fade" ${span(at, at + .006)} d="M${f(px - uy * long)} ${f(py + ux * long)}L${f(px + uy * 2)} ${f(py - ux * 2)}"/>`);
  }
  return out.join('');
}

function sheet() {
  const bl = blocks();
  const over = 20;
  const sides = [
    [L, B + over, L, T - over, .135, .16], [L - over, T, R + over, T, .16, .185],
    [R, T - over, R, B + over, .185, .21], [R + over, B, L - over, B, .21, .235]
  ];
  const pencil = [
    fade(`<circle cx="${L}" cy="${B}" r="7" class="sv-pencil"/><path class="sv-pencil" d="M${L - 13} ${B}h26M${L} ${B - 13}v26"/>
      <text class="sv-note" x="${L - 18}" y="${B + 34}" text-anchor="end">Stake</text>`, .12, .135),
    ...sides.map(([x1, y1, x2, y2, s, e]) => draw(`M${x1} ${y1}L${x2} ${y2}`, s, e, 'sv-pencil')),
    ticks(L, B, L, T, .137, .16), ticks(L, T, R, T, .162, .185), ticks(R, T, R, B, .187, .21), ticks(R, B, L, B, .212, .235),
    fade(`<text class="sv-note" transform="translate(${L - 46} ${CY + 150}) rotate(-90)" text-anchor="middle">14 ch. 14 l.</text>`, .158, .172),
    fade(`<text class="sv-note" x="${CX + 190}" y="${T - 44}" text-anchor="middle">14 ch. 14 l.</text>`, .183, .197, '', [.8, .86]),
    fade(`<text class="sv-note sv-note-big" x="${CX}" y="${CY - 120}" text-anchor="middle">20 acres</text>`, .215, .24, '', [.6, .66]),
    draw(`M${L} ${B}L${R} ${T}`, .24, .258, 'sv-pencil sv-dash'), draw(`M${L} ${T}L${R} ${B}`, .258, .276, 'sv-pencil sv-dash'),
    fade(`<circle cx="${CX}" cy="${CY}" r="5" class="sv-pencil"/><circle cx="${CX}" cy="${CY}" r="1.4" fill="#5f574c"/>`, .276, .286),
    draw(`M${L - over} ${CY}H${R + over}`, .286, .31, 'sv-pencil'), draw(`M${CX} ${B + over}V${T - over}`, .31, .334, 'sv-pencil'),
    draw(`M${f(SQ.l)} ${f(SQ.t)}H${f(SQ.r)}V${f(SQ.b)}H${f(SQ.l)}Z`, .334, .362, 'sv-pencil'),
    fade(`<text class="sv-note" x="${L}" y="${T - 44}">“after the form of Shelbyville”</text>`, .345, .375, '', [.8, .86])
  ].join('');

  const ink = [
    draw(`M${L} ${T}H${R}V${B}H${L}Z`, .38, .425, 'sv-ink sv-ink-heavy'),
    ...bl.map((b, i) => draw(b.outline, .425 + i * .02, .45 + i * .02)),
    fade(`<text class="sv-street" x="${CX}" y="${T - 14}" text-anchor="middle">PRAIRIE  STREET</text>`, .43, .455),
    fade(`<text class="sv-street" transform="translate(${R + 22} ${CY}) rotate(90)" text-anchor="middle">WATER  STREET</text>`, .45, .475),
    fade(`<text class="sv-street" x="${CX}" y="${B + 28}" text-anchor="middle">WOOD  STREET</text>`, .47, .495),
    fade(`<text class="sv-street" transform="translate(${L - 14} ${CY}) rotate(-90)" text-anchor="middle">CHURCH  STREET</text>`, .49, .515),
    fade(`<text class="sv-street sv-street-small" x="${(L + SW + SQ.l) / 2}" y="${CY + 5}" text-anchor="middle">Main Street</text>
      <text class="sv-street sv-street-small" x="${(R - SW + SQ.r) / 2}" y="${CY + 5}" text-anchor="middle">Main Street</text>`, .505, .53),
    fade(`<text class="sv-street sv-street-small" transform="translate(${CX + 5} ${(T + SW + SQ.t) / 2}) rotate(-90)" text-anchor="middle">North Main</text>`, .52, .545),
    draw(`M${f(SQ.l + 7)} ${f(SQ.t + 7)}H${f(SQ.r - 7)}V${f(SQ.b - 7)}H${f(SQ.l + 7)}Z`, .545, .58, 'sv-ink sv-ink-fine'),
    draw(`M${f(SQ.l + 12)} ${f(SQ.t + 12)}H${f(SQ.r - 12)}V${f(SQ.b - 12)}H${f(SQ.l + 12)}Z`, .565, .595, 'sv-ink sv-ink-fine'),
    fade(`<text class="sv-script sv-square-label" x="${CX}" y="${CY - 6}" text-anchor="middle">Public</text>
      <text class="sv-script sv-square-label" x="${CX}" y="${CY + 26}" text-anchor="middle">Square</text>`, .585, .615),
    ...bl.flatMap((b, i) => b.lines.map((d, j) => draw(d, .62 + (i * 4 + j) * .0075, .635 + (i * 4 + j) * .0075, 'sv-ink sv-ink-fine'))),
    ...bl.flatMap((b, i) => b.lots.map((p, j) => {
      const n = i * 8 + j + 1, at = .665 + (n - 1) * .004;
      return `<text class="sv-lot" data-k="fade" ${span(at, at + .012)} x="${f(p.x)}" y="${f(p.y + 7)}" text-anchor="middle">${n}</text>`;
    }))
  ].join('');

  const tints = { nw: '#d49a8c', ne: '#e0c16f', sw: '#9db888', se: '#93b1bb' };
  const wash = [
    ...bl.map((b, i) => `<path data-k="fade" ${span(.8 + i * .018, .83 + i * .018)} d="${b.outline}" fill="${tints[b.name]}"/>`),
    `<path data-k="fade" ${span(.862, .89)} d="M${f(SQ.l)} ${f(SQ.t)}H${f(SQ.r)}V${f(SQ.b)}H${f(SQ.l)}Z" fill="#86a874"/>`,
    `<path data-k="fade" ${span(.872, .9)} d="M${L - 7} ${T - 7}H${R + 7}V${B + 7}H${L - 7}Z" fill="none" stroke="#c9837a" stroke-width="11"/>`
  ].join('');

  const finish = [
    `<g clip-path="url(#sv-clip-title)"><text class="sv-script sv-title" x="${CX}" y="140" text-anchor="middle">Decatur</text></g>`,
    draw(`M330 164q85 22 170 2t170-2`, .915, .932, 'sv-ink sv-ink-fine'),
    fade(`<text class="sv-street sv-sub" x="${CX}" y="212" text-anchor="middle">THE  COUNTY  SEAT  OF  MACON  COUNTY,  ILLINOIS</text>`, .915, .94),
    // north arrow
    draw(`M98 440V310`, .9, .915, 'sv-ink'), draw(`M98 304l-11 32q11-9 22 0Z`, .912, .925, 'sv-ink'),
    fade(`<text class="sv-script" x="98" y="292" text-anchor="middle" style="font-size:36px">N</text><path class="sv-ink sv-ink-fine" d="M82 386h32"/>`, .92, .935),
    // scale of chains
    fade(`<path class="sv-ink sv-ink-fine" d="M${L} 1000h219.2M${L} 993v14M${f(L + 43.84)} 996v8M${f(L + 87.68)} 996v8M${f(L + 131.5)} 996v8M${f(L + 175.4)} 996v8M${f(L + 219.2)} 993v14"/>
      <text class="sv-note sv-note-ink" x="${L}" y="1030">Scale of chains</text><text class="sv-note sv-note-ink" x="${f(L + 219.2)}" y="1030" text-anchor="middle">5</text>`, .925, .945),
    `<g clip-path="url(#sv-clip-c1)"><text class="sv-script sv-cert" x="${R}" y="958" text-anchor="end">Laid off by Benj. R. Austin, County Surveyor</text></g>`,
    `<g clip-path="url(#sv-clip-c2)"><text class="sv-script sv-cert" x="${R}" y="1034" text-anchor="end">June 1829 · allowed $24</text></g>`
  ].join('');

  return `<svg class="survey-sheet" viewBox="0 0 1000 1100" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="sv-paper" cx=".46" cy=".4" r=".8"><stop stop-color="#efe4c8"/><stop offset=".62" stop-color="#e6d7b4"/><stop offset="1" stop-color="#cdb98f"/></radialGradient>
      <filter id="sv-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="7"/>
        <feColorMatrix values="0 0 0 0 .36  0 0 0 0 .27  0 0 0 0 .15  0 0 0 .55 -.16"/></filter>
      <filter id="sv-blot" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".006" numOctaves="2" seed="11"/>
        <feColorMatrix values="0 0 0 0 .45  0 0 0 0 .32  0 0 0 0 .16  0 0 0 1.5 -.78"/></filter>
      <filter id="sv-hand" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="4" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" xChannelSelector="R" yChannelSelector="G"/></filter>
      <filter id="sv-bleed" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency=".014" numOctaves="3" seed="21" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="13" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="1.1"/></filter>
      <clipPath id="sv-clip-title"><rect data-k="wipe" ${span(.86, .915)} data-w="460" x="270" y="40" width="0" height="140"/></clipPath>
      <clipPath id="sv-clip-c1"><rect data-k="wipe" ${span(.935, .967)} data-w="610" x="${R - 600}" y="924" width="0" height="46"/></clipPath>
      <clipPath id="sv-clip-c2"><rect data-k="wipe" ${span(.962, .99)} data-w="310" x="${R - 300}" y="1002" width="0" height="46"/></clipPath>
    </defs>
    <path class="sv-paper" d="M14 22 986 12 992 1084 8 1090Z" fill="url(#sv-paper)"/>
    <path d="M14 22 986 12 992 1084 8 1090Z" filter="url(#sv-blot)" opacity=".2"/>
    <path d="M14 22 986 12 992 1084 8 1090Z" filter="url(#sv-grain)" opacity=".55"/>
    <path d="M500 14V1088M10 556H990" stroke="#a48e63" stroke-width="1.2" opacity=".28"/>
    <path d="M36 44H964V1062H36Z" fill="none" stroke="#7b6746" stroke-width="1" opacity=".42"/>
    <g class="sv-wash" filter="url(#sv-bleed)">${wash}</g>
    <g class="sv-layer-pencil" filter="url(#sv-hand)" data-k="dim" ${span(.8, .9)} data-min=".32">${pencil}</g>
    <g class="sv-layer-ink" filter="url(#sv-hand)">${ink}</g>
    <g class="sv-layer-finish">${finish}</g>
    <g class="sv-nib" style="visibility:hidden"><circle r="9" fill="#e2bc79" opacity=".28"/><circle r="3.2" fill="#2b2017"/><path d="M0 0l15-26" stroke="#2b2017" stroke-width="2.6" stroke-linecap="round"/><path d="M15-26l9-16" stroke="#8a6a3c" stroke-width="4" stroke-linecap="round"/></g>
  </svg>`;
}

const esc = value => String(value ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

export function surveyStage() {
  return `<div class="survey-stage">
    <div class="survey-paper">${sheet()}</div>
    ${slides.map((s, i) => `<figure class="survey-slide survey-slide-${s.kind}" data-slide="${i}" aria-hidden="true">
      <div class="survey-slide-mat"><img src="${s.src}" alt="${esc(s.alt)}" loading="eager" decoding="async"></div>
      <figcaption><span>${esc(s.caption)}</span>${s.grade ? `<span class="grade" data-grade="${s.grade}">${s.grade}</span>` : ''}<small>${esc(s.credit)}</small></figcaption>
    </figure>`).join('')}
  </div>`;
}

export function surveyTransport() {
  return `<div class="survey-transport" role="group" aria-label="Survey drawing controls">
    <button type="button" class="survey-play" data-survey="toggle" aria-label="Pause the drawing"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="survey-icon-pause" d="M7 5h3.4v14H7zM13.6 5H17v14h-3.4z"/><path class="survey-icon-play" d="M8 5l11 7-11 7z"/></svg></button>
    <div class="survey-track">
      <input type="range" class="survey-range" min="0" max="1000" step="1" value="0" aria-label="Survey drawing progress">
      <ol class="survey-chapters">${chapters.map((c, i) => `<li style="--at:${c.at}"><button type="button" data-survey="chapter" data-index="${i}"><span class="survey-chapter-mark" aria-hidden="true"></span><span class="survey-chapter-name">${esc(c.name)}</span></button></li>`).join('')}</ol>
    </div>
    <p class="survey-now"><span class="survey-now-step"></span><span class="survey-hint" hidden>Drag the bar to redraw the survey</span></p>
  </div>`;
}

const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const out = x => 1 - Math.pow(1 - x, 2);

export function mountSurvey(view, { autoplay = false, reducedMotion = false, onChapter = () => {}, onDone = () => {} } = {}) {
  const stage = view.querySelector('.survey-stage');
  const camera = view.querySelector('.world-map-camera');
  const paper = view.querySelector('.survey-paper');
  const range = view.querySelector('.survey-range');
  const toggle = view.querySelector('.survey-play');
  const now = view.querySelector('.survey-now-step');
  const hint = view.querySelector('.survey-hint');
  const nib = view.querySelector('.sv-nib');
  const parts = [...stage.querySelectorAll('[data-k]')].map(el => ({
    el, kind: el.dataset.k, s: Number(el.dataset.s), e: Number(el.dataset.e),
    o: el.dataset.o ? el.dataset.o.split(',').map(Number) : null, min: Number(el.dataset.min ?? 0), w: Number(el.dataset.w ?? 0),
    length: null
  }));
  const figures = [...stage.querySelectorAll('.survey-slide')];
  let t = 0, playing = false, raf = 0, last = 0, chapter = -1, finished = false, destroyed = false;

  function apply() {
    let head = null;
    for (const p of parts) {
      const x = clamp((t - p.s) / (p.e - p.s));
      if (p.kind === 'draw') {
        p.el.style.visibility = x <= 0 ? 'hidden' : 'visible';
        p.el.style.strokeDasharray = '1';
        p.el.style.strokeDashoffset = String(1 - x);
        if (x > 0 && x < 1) head = { p, x };
      } else if (p.kind === 'fade') {
        let a = out(x);
        if (p.o) a *= 1 - (1 - p.min) * clamp((t - p.o[0]) / (p.o[1] - p.o[0]));
        p.el.style.opacity = a.toFixed(3);
      } else if (p.kind === 'dim') {
        p.el.style.opacity = (1 - (1 - p.min) * x).toFixed(3);
      } else if (p.kind === 'wipe') {
        p.el.setAttribute('width', (p.w * x).toFixed(1));
      }
    }
    if (head && !reducedMotion) {
      head.p.length ??= head.p.el.getTotalLength();
      const pt = head.p.el.getPointAtLength(head.p.length * head.x);
      nib.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
      nib.style.visibility = 'visible';
    } else nib.style.visibility = 'hidden';

    // camera: fall toward the stake, then let the paper land on the desk
    const zoom = ease(clamp(t / .1));
    if (camera) {
      camera.style.transform = `scale(${(1 + 3.4 * zoom).toFixed(3)})`;
      camera.style.opacity = (1 - .78 * ease(clamp((t - .06) / .07))).toFixed(3);
    }
    const land = ease(clamp((t - .082) / .04));
    paper.style.opacity = land.toFixed(3);
    paper.style.transform = `rotate(-1.1deg) scale(${(.9 + .1 * land).toFixed(3)})`;

    for (const fig of figures) {
      const s = slides[Number(fig.dataset.slide)];
      const a = Math.min(clamp((t - s.s) / .014), clamp((s.e - t) / .014));
      fig.style.opacity = a.toFixed(3);
      fig.style.visibility = a <= 0 ? 'hidden' : 'visible';
      fig.style.setProperty('--drift', ((t - s.s) / (s.e - s.s)).toFixed(3));
    }

    const value = Math.round(t * 1000);
    if (Number(range.value) !== value) range.value = String(value);
    range.style.setProperty('--p', (t * 100).toFixed(2) + '%');
    let index = 0;
    chapters.forEach((c, i) => { if (t >= c.at - 1e-6) index = i; });
    if (index !== chapter) {
      chapter = index;
      now.textContent = `${index + 1} of ${chapters.length} · ${chapters[index].name}`;
      range.setAttribute('aria-valuetext', `${chapters[index].name}, step ${index + 1} of ${chapters.length}`);
      view.querySelectorAll('.survey-chapters button').forEach((b, i) => i === index ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
      onChapter(index, chapters[index]);
    }
  }

  function setPlaying(value) {
    playing = value;
    view.dataset.surveyPlaying = String(value);
    toggle.setAttribute('aria-label', value ? 'Pause the drawing' : t >= 1 ? 'Replay the drawing' : 'Play the drawing');
    cancelAnimationFrame(raf);
    if (value) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }

  function finish() {
    setPlaying(false);
    if (!finished) { finished = true; view.dataset.surveyPhase = 'done'; hint.hidden = false; onDone(); }
  }

  function frame(time) {
    if (destroyed || !playing) return;
    t = clamp(t + Math.min(time - last, 120) / DURATION); last = time; // a stalled or background tab resumes where it stopped
    apply();
    if (t >= 1) finish(); else raf = requestAnimationFrame(frame);
  }

  function seek(value, { keepPlaying = false } = {}) {
    t = clamp(value);
    if (!keepPlaying) setPlaying(false);
    apply();
    if (t >= 1) finish();
  }

  range.addEventListener('input', () => { hint.hidden = true; seek(Number(range.value) / 1000); });
  toggle.addEventListener('click', () => {
    if (playing) return setPlaying(false);
    if (t >= 1) t = 0;
    if (reducedMotion) { // step chapter by chapter instead of running a continuous animation
      const next = chapters.find(c => c.at > t + 1e-6);
      return seek(next ? next.at : 1);
    }
    setPlaying(true);
  });
  view.querySelectorAll('[data-survey="chapter"]').forEach(b => b.addEventListener('click', () => {
    const i = Number(b.dataset.index);
    // land where the chapter's drawing is complete, so a tap always shows something
    seek(i === chapters.length - 1 ? 1 : chapters[i + 1].at - .002);
  }));
  const onVisibility = () => { if (document.hidden && playing) setPlaying(false); };
  document.addEventListener('visibilitychange', onVisibility);

  view.dataset.surveyPhase = autoplay ? 'playing' : 'done';
  if (autoplay) { t = 0; apply(); setPlaying(true); }
  else { t = 1; finished = true; apply(); setPlaying(false); }

  return {
    replay() { finished = false; hint.hidden = true; view.dataset.surveyPhase = 'playing'; chapter = -1; t = 0; apply(); if (reducedMotion) seek(chapters[1].at - .002); else setPlaying(true); },
    skip() { seek(1); },
    destroy() { destroyed = true; cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', onVisibility); }
  };
}
