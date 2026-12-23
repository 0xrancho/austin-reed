import { cousinField, sisters, personPanel, threadCompany, gradeChip } from './kin.js';
const archive = '../../';
const fathers = 1;
const mothers = 2;

const kinNotes = {
  survey: 'Benjamin R. Austin’s 1829 survey anchors this view. The family diagram follows the two households into the years ahead.',
  decatur: 'Benjamin R. Austin laid out Decatur in 1829. His work on the town plat is one of the earliest records in the family atlas.',
  sangamon: 'The Sangamon River links places in the atlas. The two Austin–Warnick households are connected through the sibling lines shown here.',
  road: 'William A. Austin helped review a road past the Warnick house in 1831. The following January, he married Eleanor Warnick.',
  'warnick-home': 'Sheriff William Warnick was the father of Margaret and Eleanor. Both sisters went on to marry Austin brothers.',
  marriage: 'Eleanor Warnick married William A. Austin on January 5, 1832. Margaret Warnick and Benjamin R. Austin likely married around 1825.',
  benjamin: 'Benjamin R. Austin and his brother William A. Austin married sisters Margaret and Eleanor Warnick, respectively.',
  william: 'William A. “Squire” Austin and Eleanor Warnick were Benjamin Franklin’s parents. William married Sarah in 1858, after Eleanor died.',
  margaret: 'The elder sister. She married Benjamin about 1825 and bore eight children before she died in 1843, by a family record. Her sister Eleanor married Benjamin’s brother.',
  eleanor: 'The younger sister. She married William in January 1832, bore twelve children in twenty-one years and died in 1853, eleven days after the last was born.',
  votes: 'William A. Austin, clerk at the August 1830 election, married the sheriff’s daughter Eleanor seventeen months later.',
  census1830: 'Sheriff William Warnick, who certified the 1830 census, was father to Margaret and Eleanor and father-in-law to both Austin brothers.',
  sheriff: 'Sheriff William Warnick was the father of both Margaret and Eleanor Warnick.',
  edmiston: 'Edmiston M. Austin was the son of Benjamin R. Austin and Margaret Warnick.',
  'benjamin-franklin': 'Benjamin Franklin Austin was the son of William A. Austin and Eleanor Warnick.',
  howard: 'Howard Benjamin Austin was the son of Benjamin Franklin Austin, shown in the William and Eleanor household.',
  dean: 'Arthur Dean Austin was Howard Benjamin Austin’s son and Benjamin Franklin Austin’s grandson.',
  wanda: 'Wanda Jean Reed married Arthur Dean Austin in 1950. Dean was Howard’s son and Benjamin Franklin Austin’s grandson.',
  museum: 'Museum volunteers Dean and Wanda Austin connect this story to Benjamin Franklin’s branch. Dean was his grandson through Howard.',
  lincoln: 'Lincoln’s connection to the atlas follows local records and later museum service.',
  lawsuit: 'The suit supplies another record of Benjamin R. Austin, Edmiston’s father.',
  winter: 'The winter story supplies the local setting for this generation of the family atlas.',
  florence: 'Florence Marie White was a family historian.',
  sarah: 'Sarah married William A. Austin in 1858, after Eleanor Warnick died. Their five currently linked children were Kate, James M., Samuel H., Alvin W. (Wallace), and Mary Ellen.',
  joseph: 'The evidence points to Joseph Austin as the likely father of Benjamin R. and William A. Austin.',
  jenny: 'Jenny Alford is a possible mother of the Austin brothers. The surviving evidence is limited.',
  nancy: 'The records leave open which of the Warnick children were Nancy Griffin’s.',
};

const legacy = {
  survey: {
    time: 'Decatur · 1829',
    heading: 'Laying out <em>Decatur.</em>',
    detail: 'Benjamin R. Austin was paid $24 to lay out Decatur in 1829.',
    next: ['votes', 'See William record the votes', 1830],
    art: 'survey',
    caption: 'Survey compass',
    grade: 'Proven',
  },
  votes: {
    time: 'Ward’s precinct · 2 August 1830',
    heading: 'Writing down <em>the votes.</em>',
    detail: 'Men voted aloud. At Ward’s precinct, south of the river, William A. Austin was one of the two clerks who wrote each spoken vote on the tally sheet.',
    next: ['census1830', 'See the sheriff count the county', 1830],
    art: 'tally',
    caption: 'Tally sheet',
    grade: 'Likely',
  },
  census1830: {
    time: 'Macon County · 25 November 1830',
    heading: 'Counting <em>the county.</em>',
    detail: 'As assistant marshal, Sheriff William Warnick took the 1830 census and certified 1,122 people. His schedule counts Thomas Lincoln’s household, with Abraham as one of two men aged twenty to thirty.',
    next: ['edmiston', 'Follow Edmiston’s service', 1861],
    art: 'tally',
    caption: 'Tally sheet',
    grade: 'Proven',
  },
  sheriff: {
    time: 'First sheriff · 1829',
    heading: 'William <em>Warnick.</em>',
    detail: 'Macon County’s first sheriff. In 1830 he took the federal census as assistant marshal and signed for 1,122 people; in 1832 he captained a company of mounted rangers.',
    next: ['edmiston', 'Follow his grandson Edmiston', 1861],
    art: 'tally',
    caption: 'Tally sheet',
    grade: 'Proven',
  },
  margaret: {
    time: 'Blue Mound · about 1825',
    heading: 'Margaret <em>Warnick.</em>',
    detail: 'No office carries her name. Her work was a household of eight children, raised while Benjamin surveyed, kept the county’s money and sat as a justice. Her son Edmiston carried the line into the Civil War.',
    next: ['edmiston', 'Follow her son Edmiston', 1861],
    art: 'wheat',
    caption: 'Wheat and a ledger',
    grade: 'Likely',
  },
  eleanor: {
    time: 'Blue Mound · 1832–1853',
    heading: 'Eleanor <em>Warnick.</em>',
    detail: 'Twelve children in twenty-one years. Her son Benjamin Franklin sat as a justice of the peace; her grandson Howard became a chief clerk and the state’s poet laureate. The service thread runs through her.',
    next: ['benjamin-franklin', 'Follow her son Benjamin Franklin', 1900],
    art: 'wheat',
    caption: 'Wheat and a ledger',
    grade: 'Likely',
  },
  benjamin: {
    time: 'The surveyor · 1829',
    heading: 'Benjamin R. <em>Austin.</em>',
    detail: 'County surveyor and first county treasurer. He was paid $24 to lay out Decatur. A lawsuit gives another way to follow him through the records.',
    next: ['votes', 'See his brother record the votes', 1830],
    grade: 'Proven',
    art: 'survey',
    caption: 'Survey compass',
    detective: ['suit', 'Read the lawsuit story'],
  },
  william: {
    time: 'Macon County · 1831',
    heading: 'William A. “Squire” <em>Austin.</em>',
    detail: 'Election clerk in 1830, road reviewer in 1831, grand juror in 1832, and for many years a justice of the peace in Blue Mound township.',
    next: ['census1830', 'See the sheriff count the county', 1830],
    grade: 'Likely',
    art: 'quill',
    caption: 'Quill and paper',
  },
  edmiston: {
    time: 'Civil War service · 1861–64',
    heading: 'Edmiston M. <em>Austin.</em>',
    detail: 'Illinois muster records list him as a private in the 41st Illinois Infantry from 1861 to 1864.',
    next: ['benjamin-franklin', 'Follow his cousin Benjamin Franklin', 1900],
    art: 'dispatch',
    caption: 'Folded field dispatch',
    grade: 'Proven',
  },
  'benjamin-franklin': {
    time: 'Mosquito Township · Christian County',
    heading: 'Benjamin Franklin <em>Austin.</em>',
    detail: 'He farmed in Mosquito Township and was its justice of the peace for 30 years. His 1921 obituary in the Decatur Herald also says he helped organize the township’s farmers’ fire insurance company and gave it 25 years. The same obituary says he knew Lincoln and Douglas personally, a family memory, rated Likely.',
    next: ['howard', 'Follow his son Howard', 1936],
    art: 'wheat',
    caption: 'Wheat and a ledger',
    grade: 'Proven',
  },
  howard: {
    time: 'Illinois · 1936',
    heading: 'Howard Benjamin <em>Austin.</em>',
    detail: 'Chief clerk to the Sangamon County Clerk from late 1934. While a speaker talked, Howard wrote verses; when the speech ended, his quartet sang them back. On January 14, 1936, the governor designated him poet laureate, the first Illinois had.',
    grade: 'Proven',
    next: ['dean', 'Follow his son Dean', 1967],
    art: 'quill',
    caption: 'Quill and certificate',
  },
  dean: {
    time: 'Electric cooperatives · 1967',
    heading: 'Arthur Dean <em>Austin.</em>',
    detail: 'Howard’s son joined the Association of Illinois Electric Cooperatives in 1967. According to his obituary, he built its data-processing department.',
    next: ['wanda', 'Meet Wanda Jean Reed', 1950],
    art: 'keyboard',
    caption: 'Hands at a keyboard',
    grade: 'Likely',
  },
  wanda: {
    time: 'Austin and Reed',
    heading: 'Wanda Jean Reed <em>Austin.</em>',
    detail: 'Wanda married Arthur Dean Austin in 1950. They later volunteered at the Abraham Lincoln Presidential Museum in Springfield.',
    next: ['museum', 'Follow them to the museum'],
    art: 'museum',
    caption: 'Open museum doors',
    grade: 'Proven',
  },
  museum: {
    time: 'Springfield · Museum volunteers',
    heading: 'Welcoming <em>visitors.</em>',
    detail: 'Arthur Dean Austin and Wanda Jean Reed volunteered at the Abraham Lincoln Presidential Museum. The family account leaves their years of service undated.',
    next: ['survey', 'Return to the 1829 survey', 1829],
    art: 'museum',
    caption: 'Open museum doors',
    grade: 'Proven',
    detective: ['opening', 'Did Lincoln know the Austins?'],
  },
};

const stops = [
  ['survey', 'Surveying', '1829', 1829],
  ['votes', 'Recording votes', '1830', 1830],
  ['census1830', 'Counting the county', '1830', 1830],
  ['edmiston', 'Military service', '1861–64', 1861],
  ['benjamin-franklin', 'Justice of the peace', 'Mosquito Twp.', 1900],
  ['howard', 'Clerk & poet', '1934–36', 1936],
  ['dean', 'Computing', '1967', 1967],
  ['museum', 'Museum service', 'Dean & Wanda'],
];
const stopFor = { wanda: 'museum', benjamin: 'survey', william: 'votes', sheriff: 'census1830', margaret: 'survey', eleanor: 'votes', decatur: 'survey' };

function escapeHTML(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value ?? '').replace(/[&<>"']/g, character => entities[character]);
}

function button(label, action, value, options = {}) {
  const classes = options.className ?? 'people-text-action';
  const lens = options.lens ? ` data-people-lens="${options.lens}"` : '';
  const year = options.year ? ` data-people-year="${options.year}"` : '';
  const state = options.current ? ' aria-current="step"' : '';
  return `<button type="button" class="${classes}" data-people-action="${action}" data-people-value="${escapeHTML(value)}"${lens}${year}${state}>${label}</button>`;
}

function travel(label, lens, id, year, className, current = false) {
  return button(label, 'navigate', id, { lens, year, className, current });
}

function backdrop() {
  return `<svg class="people-backdrop" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <g class="people-topo">
      <path d="M-96 700C180 574 304 762 493 681S608 511 805 525 1000 443 1021 349 1201 235 1501 308"/>
      <path d="M-96 720C180 594 308 781 499 700S623 526 815 543 1024 463 1045 367 1209 258 1501 327"/>
      <path d="M-96 740C180 614 312 801 507 719S638 543 823 561 1048 483 1069 385 1217 283 1501 346"/>
      <path d="M-96 760C180 634 316 818 515 737S654 565 831 580 1070 506 1093 403 1240 304 1501 366"/>
      <path d="M-96 780C180 654 320 833 523 755S674 588 839 599 1096 529 1117 421 1255 326 1501 386"/>
      <path d="M912-60C891 15 953 68 1088 66S1201 122 1267 146 1396 118 1512 165"/>
      <path d="M934-60C911 10 973 53 1094 50S1216 103 1273 126 1405 97 1512 145"/>
      <path d="M954-60C934 6 996 36 1100 32S1230 84 1279 107 1414 76 1512 126"/>
      <path d="M974-60C956 4 1016 20 1105 15S1248 68 1286 88 1423 56 1512 106"/>
    </g>
    <g class="people-survey-marks">
      <path d="M513-25v812M1065-25v812M480 146h1000M485 555h1000" stroke-dasharray="2 8"/>
      <path d="M507 146h12m-6-6v12m546-6h12m-6-6v12M507 555h12m-6-6v12m546-6h12m-6-6v12"/>
    </g>
  </svg>`;
}

function weaveLines() {
  return `<svg class="people-weave-lines" viewBox="0 0 800 484" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path class="people-river-shade" d="M434-24C381 37 463 58 423 125S366 194 401 241 463 276 434 320 350 379 386 433 436 481 412 509"/>
    <path class="people-river" d="M434-24C381 37 463 58 423 125S366 194 401 241 463 276 434 320 350 379 386 433 436 481 412 509"/>
    <path class="people-river-contour" d="M446-24C391 41 476 58 436 125S380 194 415 239 477 275 447 323 363 379 400 432 450 482 426 509M420-24C368 37 450 58 410 125S354 195 389 242 450 276 420 318 337 379 372 435 421 481 398 509"/>
    <g class="people-weave-shared">
      <path d="M161 49v-13h478v13M120 433q41 22 82 0m396 0q41 22 82 0" />
      <path d="M394 35h12m-6-6v12M155 451h12m-6-6v12m472-6h12m-6-6v12"/>
    </g>
    <g class="people-father-path">
      <path class="people-thread-halo" d="M164 133C235 132 279 137 323 130Q400 118 479 130C521 137 565 132 636 133M128 134C45 176 12 303 128 374M672 134C755 176 788 303 672 374"/>
      <path d="M164 133C235 132 279 137 323 130Q400 118 479 130C521 137 565 132 636 133M128 134C45 176 12 303 128 374M672 134C755 176 788 303 672 374"/>
      <path d="m164 128 5 5-5 5-5-5zm472 0 5 5-5 5-5-5zM123 373l5-5 5 5-5 5zm544 0 5-5 5 5-5 5z"/>
    </g>
    <g class="people-mother-path">
      <path class="people-thread-halo" d="M164 259C232 260 280 254 324 260Q400 274 478 260C524 254 569 260 636 259M202 260C279 290 264 351 202 374M598 260C521 290 536 351 598 374"/>
      <path d="M164 259C232 260 280 254 324 260Q400 274 478 260C524 254 569 260 636 259M202 260C279 290 264 351 202 374M598 260C521 290 536 351 598 374" stroke-dasharray="4 4"/>
      <path d="m164 254 5 5-5 5-5-5zm472 0 5 5-5 5-5-5zM197 373l5-5 5 5-5 5zm396 0 5-5 5 5-5 5z"/>
    </g>
  </svg>`;
}

function kinName(id, name, line, side, row, focused) {
  const selected = focused === id ? ' people-name-selected' : '';
  return `<div class="people-name people-name-${side} people-name-${row}${selected}">
    ${button(name, 'evidence', id, { className: 'people-name-action' })}${line ? `<span>${line}</span>` : ''}
  </div>`;
}

function traceControl(bits) {
  if (bits === (fathers | mothers)) {
    return `<div class="people-actions">
      ${travel('Follow Edmiston', 'legacy', 'edmiston', 1861, 'people-primary')}
      ${travel('Follow Benjamin Franklin', 'legacy', 'benjamin-franklin', 1900, 'people-text-action')}
    </div><button type="button" class="people-text-action people-replay" data-people-action="trace" data-people-value="0">Replay the traces</button>`;
  }

  const first = bits === fathers ? mothers : fathers;
  const second = first === fathers ? mothers : fathers;
  const label = flag => flag === fathers ? 'Trace the fathers' : 'Trace the mothers';
  const primary = button(label(first), 'trace', bits | first, { className: 'people-primary' });

  return `<div class="people-actions">${primary}${bits ? '' : button(label(second), 'trace', second)}</div>`;
}

function household(records, mother, label, profile, count) {
  const wife = records[mother];
  const children = (wife?.children ?? []).map(id => {
    const child = records[id];
    return child ? `<li>${button(escapeHTML(child.title), 'evidence', id)}</li>` : '';
  }).join('');

  return `<details>
    <summary>${label}</summary>
    ${children ? `<ul class="people-child-list">${children}</ul>` : ''}
    <a href="${archive}people/${profile}.html" target="_blank" rel="noopener">See the ${count} names in the archive</a>
  </details>`;
}

function kinship(ctx) {
  const { id, year, flags = {} } = ctx.state;
  const bits = Number(flags.kinshipTrace ?? 0) & (fathers | mothers);
  const record = ctx.records[id];
  const linkBranch = ['howard', 'dean', 'wanda', 'museum'].includes(id);
  const context = kinNotes[id] ?? record?.description ?? record?.subtitle;
  const focusLabel = id === 'marriage' ? 'The January 1832 marriage' : record?.title;
  const findings = [
    bits & fathers ? '<p>Benjamin R. and William A. Austin were brothers.</p>' : '',
    bits & mothers ? '<p>Margaret and Eleanor Warnick were sisters.</p>' : '',
  ].join('');
  const heading = bits === (fathers | mothers) ? '<strong>Double first cousins</strong>' : '';
  const future = Number.isFinite(year) && year < 1840 ? 'The diagram also shows later-born sons.' : '';

  return `<section class="people-scene people-kin" aria-labelledby="people-title">
  ${backdrop()}
  <div class="people-reading">
    <p class="people-kicker">Austin and Warnick</p>
    <h1 id="people-title">How can two people be <em>cousins twice?</em></h1>
    <p class="people-intro">Edmiston and Benjamin Franklin Austin were born around 1840. Trace how their two families connect.</p>
    ${traceControl(bits)}
    ${findings ? `<div class="people-findings" role="status">${heading}${findings}</div>` : ''}
  </div>
  <div class="people-kin-graphic">
    <div class="people-diagram-label"><span>Two Austin–Warnick households</span>${future ? `<span>${future}</span>` : ''}</div>
    <div class="people-weave${bits & fathers ? ' people-fathers-on' : ''}${bits & mothers ? ' people-mothers-on' : ''}" role="group" aria-label="Parents and sons of the two households">
      ${weaveLines()}
      ${kinName('benjamin', 'Benjamin R. Austin', '', 'left', 'father', id)}
      ${kinName('william', 'William A. “Squire” Austin', '', 'right', 'father', id)}
      ${kinName('margaret', 'Margaret Warnick', '', 'left', 'mother', id)}
      ${kinName('eleanor', 'Eleanor Warnick', '', 'right', 'mother', id)}
      ${kinName('edmiston', 'Edmiston M. Austin', 'Son · born 1840', 'left', 'son', id)}
      ${kinName('benjamin-franklin', 'Benjamin Franklin Austin', 'Son · born 1839', 'right', 'son', id)}
      <span class="people-bridge people-bridge-fathers">${bits & fathers ? 'Brothers' : 'Fathers'}</span>
      <span class="people-bridge people-bridge-mothers">${bits & mothers ? 'Sisters' : 'Mothers'}</span>
    </div>
    <p class="people-field-link"><button type="button" class="people-text-action" data-people-action="scroll" data-people-value="kin-field-title">See all twenty cousins, drawn one by one ↓</button></p>
  </div>
  ${record && context ? `<div class="people-focus">
    <h2>${escapeHTML(focusLabel)}</h2>
    ${record.kind === 'person' && record.life ? `<p class="people-focus-life">${escapeHTML(record.life)}</p>` : ''}
    <p>${escapeHTML(context)}</p>
    <div class="people-small-actions">${button('View evidence', 'evidence', id)}${record.claims && record.kind === 'person' ? '<button type="button" class="people-text-action" data-people-action="scroll" data-people-value="kin-person-title">Family and records ↓</button>' : ''}${linkBranch ? travel('Find Benjamin Franklin', 'kinship', 'benjamin-franklin', 1839, 'people-text-action') : ''}</div>
  </div>` : ''}
</section>
${personPanel(ctx.records, id)}
${cousinField(ctx.records, id)}
${sisters(ctx.records)}`;
}

function compass() {
  const ticks = Array.from({ length: 72 }, (_, index) => {
    const length = index % 9 === 0 ? 15 : index % 3 === 0 ? 9 : 4;
    return `<path d="M320 57v${length}" transform="rotate(${index * 5} 320 185)"/>`;
  }).join('');
  const rays = [0, 45, 90, 135, 180, 225, 270, 315].map((angle, index) => {
    const top = index % 2 ? 105 : 74;
    return `<g transform="rotate(${angle} 320 185)"><path d="M320 ${top}l-13 ${170 - top} 13 15 13-15Z"/><path class="people-hatch-fill" d="M320 ${top}v${185 - top}l13-15Z"/></g>`;
  }).join('');

  return `<circle cx="320" cy="185" r="148" class="people-plate-faint"/>
  <circle cx="320" cy="185" r="136"/><circle cx="320" cy="185" r="132"/>
  <circle cx="320" cy="185" r="109" class="people-plate-faint"/>
  <circle cx="320" cy="185" r="92" class="people-plate-green"/>
  <g class="people-plate-detail">${ticks}</g>${rays}
  <circle cx="320" cy="185" r="13" class="people-plate-depth"/><circle cx="320" cy="185" r="5"/>
  <path class="people-plate-faint" d="M143 185h32m290 0h32M320 10v20m0 312v22M210 75l-20-20m240 20 20-20M210 295l-20 20m240-20 20 20"/>`;
}

function dispatch() {
  return `<g transform="rotate(-8 318 185)">
    <path class="people-plate-depth" d="M143 104q17-5 32 0h291l20 13v152l-12 8H150l-12-12V121Z"/>
    <path class="people-hatch-fill" d="m139 122 179 104 166-109v152l-12 9H151l-12-11Z"/>
    <path class="people-plate-depth" d="m144 108 169 125 15 1 150-127-13-7H166Z"/>
    <path d="m153 116 161 108q7 5 14 0l142-112m-323 152 104-77m221 76-95-72"/>
    <path class="people-plate-detail" d="m154 128 80 58m-77-51 60 45m246-57-51 43m-2 13 54-44M153 264h313"/>
    <path class="people-plate-green" d="M142 154c71 13 225 18 339 16m-339-12c71 15 225 20 339 16"/>
    <path class="people-plate-depth" d="M302 161q-12 2-13 17-2 14 10 21l6 6 22 1 12-12 2-18-10-13-14-5Z"/>
    <circle cx="316" cy="182" r="13"/><path d="m308 184 9-10 7 10m-13 4h10"/>
  </g>
  <path class="people-plate-faint" d="M114 254h32m-16-16v32m349-167h32m-16-16v32M111 314q167 31 414-25m-400 30q145 37 409-24"/>`;
}

function wheat() {
  const stems = [-23, -9, 7, 22].map((angle, index) => {
    const x = 204 + index * 23;
    const y = 270 + (index % 2) * 8;
    const kernels = Array.from({ length: 6 }, (_, row) => {
      const dy = 72 + row * 15;
      return `<path class="people-hatch-fill" d="M0-${dy}q-21-4-17-24 18 8 17 24Zm0 0q18-6 20-23-18 6-20 23Z"/>`;
    }).join('');
    return `<g transform="translate(${x} ${y}) rotate(${angle})"><path d="M0 34Q6-68 0-171m0 19-3-32m2 38 12-30m-20 44-14-29"/>${kernels}</g>`;
  }).join('');
  return `<path class="people-plate-green" d="M138 298q112-19 210-19t155-23m-351 51q122-14 203-12t143-30"/>
  <g transform="rotate(-8 388 203)">
    <path class="people-plate-depth" d="M280 129q54-14 106 13 50-27 105-15l25 136q-76-16-126 6-52-22-124-6Z"/>
    <path class="people-hatch-fill" d="M276 139q57-17 110 8 50-26 111-18l21 134q-69-3-127 16-72-22-129-14l4-8q65-11 124 12 55-20 119-10"/>
    <path d="m386 142 4 127m4-118q41-25 91-13l20 117q-61-8-110 9M281 146q47-13 99 6l5 109q-55-22-111-8Z"/>
    <path class="people-plate-detail" d="M295 169q42-9 73 7m-75 11q38-7 75 7m-77 10q35-6 77 7m-79 10q43-5 79 9m-81 11q39-6 82 6m37-72q36-18 72-11m-71 31q35-17 75-12m-74 31q44-15 76-10m-75 31q36-13 78-10m-77 29q39-12 80-10"/>
  </g>
  <g>${stems}</g>
  <path class="people-plate-green" d="M205 274q34 12 83 7m-82-3q35 14 82 8m-39-2q-16 14-29 11m31-10q17 11 34 9"/>
  <path class="people-plate-faint" d="M117 307q1-16 14-32-17 9-17 26m37 14q-6-24-17-26 2 21 17 26m355-46q6-14 21-18-5 13-21 18m4 17q17 0 28-14-14-1-28 14"/>
  `;
}

function quill() {
  const rules = Array.from({ length: 7 }, (_, index) => {
    const y = 158 + index * 14;
    return `<path d="M226 ${y}h${index % 2 ? 125 : 144}"/>`;
  }).join('');
  return `<g transform="rotate(-7 305 205)">
    <path class="people-plate-depth" d="M178 88h248l19 16v147l-13 17H179l-13-15V103Z"/>
    <path d="M181 101h245l5 6v143l-7 6H182l-4-5V107Zm7 7h231v140H188Z"/>
    <path class="people-plate-detail" d="M202 122h201m-201 115h201M231 133h130"/><g class="people-plate-detail">${rules}</g>
    <path class="people-plate-green" d="m252 256-13 48 21-9 14 16 8-53m20-2 12 46-19-8-13 16-10-54"/>
    <path class="people-plate-depth" d="m272 221 11 4 11-1 8 9 7 8-3 11 2 10-8 8-5 11-12-1-10 4-11-5-11-3-5-11-6-8 4-11 1-12 10-5 7-10Z"/>
    <circle cx="275" cy="252" r="23"/><circle cx="275" cy="252" r="17" class="people-plate-green"/>
    <path d="m266 253 7 5 11-13"/>
  </g>
  <path class="people-plate-depth" d="M381 275q-16-20 14-89 38-85 115-122-7 41-22 71l-20 12 13 3q-10 21-23 34l-25 7 16 3q-28 30-57 45Z"/>
  <path class="people-hatch-fill" d="M381 275q21-50 50-93t79-118q-7 41-22 71l-20 12 13 3q-10 21-23 34l-25 7 16 3q-28 30-57 45Z"/>
  <path d="M370 302Q402 203 510 64m-114 173q-1-45 13-79m3 47q1-47 26-85m-3 51q10-51 31-74"/>
  <path class="people-plate-detail" d="m400 222 42-27m-22 3 50-44m-32 19 45-42m-28 19 44-58"/>
  <path class="people-plate-faint" d="M146 316q150 22 342-7m-299 15q155 13 245 0"/>
  `;
}

function keyboard() {
  const keys = Array.from({ length: 36 }, (_, index) => {
    const row = Math.floor(index / 12);
    const x = 188 + (row === 1 ? 11 : 0) + (index % 12) * 22;
    const y = 123 + row * 23;
    return `<path d="M${x} ${y}h16v15h-16Z"/>`;
  }).join('');
  return `<path class="people-plate-depth" d="M168 102h306l40 139v16l-24 15H155l-25-17v-13Z"/>
  <path class="people-hatch-fill" d="M131 243h383v14l-24 15H155l-25-17Z"/>
  <path d="M174 111h295l29 120H145Zm-12 95h319m-315 8h311"/>
  <g class="people-plate-detail">${keys}<path d="M199 193h257m-227 23h171v11H229Z"/></g>
  <path class="people-plate-depth" d="M153 332q8-55 16-82l31-54 16-19q7-8 13-3 5 7-3 21l-7 13 30-40q13-16 20-10 7 6-1 20l-17 24 29-33q10-9 16-3 5 7-5 20l-20 25 16 13q13 13 7 21-5 6-17 0l-21-11q-17 37-48 52l-16 60Z"/>
  <path class="people-plate-depth" d="M496 333q-2-39-14-74l-30-51-12-22q-6-10-14-6-7 6 0 24l7 14-31-33q-13-13-20-6-6 7 3 19l15 22-30-26q-10-8-16-1-4 8 6 18l24 24-12 15q-9 14-2 21 6 4 16-4l15-13q18 32 50 43l10 47Z"/>
  <path class="people-plate-detail" d="M164 316q23-16 43-21m-37 28q16-10 34-14m-21-55q31-18 37-46m-27 58q22-9 39-40m-23 48q19-6 34-25m242 66q-15-13-33-19m31 27q-14-10-29-14m21-43q-24-11-42-48m33 59q-24-8-40-36m27 47q-16-7-30-24"/>
  <path class="people-plate-green" d="M207 77h224m-24-6h35m-278 0h58"/>
  `;
}

function museum() {
  return `<path class="people-plate-depth" d="M143 303h355v14H143Zm19-20h317v19H162Zm21-20h275v19H183Z"/>
  <path class="people-hatch-fill" d="M162 285h317v12H162Zm21-20h275v11H183ZM143 305h355v7H143Z"/>
  <path class="people-plate-depth" d="M181 261V109q0-11 10-16l127-49 132 49q11 5 11 16v151h-39V119H220v143Z"/>
  <path d="m189 105 129-50 132 50m-247 4h235m-248 9v136m11-136v136m240-136v136m11-136v136M214 128h213"/>
  <path class="people-plate-green" d="M219 260V119h202v141M243 258V137h154v121"/>
  <path class="people-hatch-fill" d="M223 128h97v131h-97Zm97 0h97v131h-97Z"/>
  <path class="people-plate-depth" d="M223 122 291 145v122l-68-8Zm194 0-68 23v122l68-8Z"/>
  <path d="m231 135 51 18v104l-51-6Zm179 0-52 18v104l52-6ZM230 200l51 11m78 0 51-11m-139 4v9m100-9v9"/>
  <path class="people-plate-green" d="M291 258h58m-46-22h34m-28-18h22m-20-16h18"/>
  <path class="people-plate-detail" d="M194 246h17m-17-17h17m-17-17h17m-17-17h17m-17-17h17m-17-17h17m-17-17h17m219 102h17m-17-17h17m-17-17h17m-17-17h17m-17-17h17m-17-17h17m-17-17h17"/>
  <circle cx="319" cy="86" r="13"/><path class="people-plate-faint" d="M95 320h451m-412 12h371m-342 12h311M116 132h37m-19-18v37m355 0h36m-18-18v36"/>
  `;
}

function tally() {
  const marks = Array.from({ length: 5 }, (_, row) => Array.from({ length: 4 - (row % 2) }, (_, n) => {
    const x = 292 + n * 44, y = 104 + row * 33;
    return `<path d="M${x} ${y}v20m7-20v20m7-20v20m7-20v20M${x - 5} ${y + 17}l32-14"/>`;
  }).join('')).join('');
  return `<g transform="rotate(-5 320 185)">
    <path class="people-plate-depth" d="M150 62h330l14 12v224l-12 10H152l-12-10V72Z"/>
    <path d="M160 74h312v222H160ZM160 96h312M270 74v222"/>
    <path class="people-plate-detail" d="M160 129h312M160 162h312M160 195h312M160 228h312M160 261h312"/>
    <path class="people-plate-green" d="M176 114h78m-78 33h62m-62 33h74m-74 33h56m-56 33h70m-70 33h48"/>
    <g class="people-plate-detail">${marks}</g>
  </g>
  <path class="people-plate-depth" d="M470 300q-9-30 30-98 34-60 78-88-6 34-20 58l-18 10 11 3q-12 22-30 40l-20 6 12 3q-18 22-43 66Z"/>
  <path d="M462 318q22-90 116-204"/>
  <path class="people-plate-faint" d="M118 322q160 20 380-8"/>`;
}

const plates = { survey: compass, dispatch, wheat, quill, keyboard, museum, tally };

function plate(art) {
  return `<svg class="people-plate" viewBox="0 0 640 366" role="presentation" aria-hidden="true" focusable="false">
    <defs><pattern id="people-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(27)"><path d="M0 0v5" stroke="#e2bc79" stroke-opacity=".34" stroke-width=".7"/></pattern></defs>
    <g class="people-plate-frame">
      <path d="M81 65v-17h17m444 0h17v17M81 301v17h17m444 0h17v-17M314 18h12m-6-6v12m-6 324h12m-6-6v12"/>
      <path d="M102 67h53m329 0h53M102 299h36m360 0h39" stroke-dasharray="1 6"/>
    </g>
    <g class="people-plate-strokes">${plates[art]()}</g>
  </svg>`;
}

function thread() {
  return `<svg class="people-thread people-thread-wide" viewBox="0 0 720 110" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path class="people-thread-shadow" d="M-20 39Q23 23 60 25t120 0 120 0 120 0 120 0 120 0 80 8"/>
      <path d="M-20 39Q23 23 60 25t120 0 120 0 120 0 120 0 120 0 80 8"/>
    </svg>
    <svg class="people-thread people-thread-small" viewBox="0 0 380 205" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path class="people-thread-shadow" d="M-20 38Q24 22 63 28t127 0 127 0C377 31 405 73 353 93S63 88 35 124Q23 144 63 142t127 0 127 0 82 7"/>
      <path d="M-20 38Q24 22 63 28t127 0 127 0C377 31 405 73 353 93S63 88 35 124Q23 144 63 142t127 0 127 0 82 7"/>
    </svg>`;
}

function legacyScene(ctx) {
  const { id, year } = ctx.state;
  const record = ctx.records[id];
  const story = legacy[id];
  const opening = story ?? legacy.survey;
  const detail = story?.detail ?? kinNotes[id] ?? record?.description;
  const active = stopFor[id] ?? id;
  const people = ctx.records;
  const generic = !story && record?.kind === 'person' && record.claims?.length;
  const next = story?.next ?? ['survey', 'Follow the 1829 survey', 1829];
  const nextLens = id === 'museum' ? 'place' : 'legacy';
  const [nextId, nextLabel, nextYear] = next;
  const primary = story?.detective
    ? button(story.detective[1], 'detective', story.detective[0], { className: 'people-primary' })
    : travel(nextLabel, nextLens, nextId, nextYear, 'people-primary');
  const secondary = story?.detective ? travel(nextLabel, nextLens, nextId, nextYear, 'people-text-action') : '';
  const kinLink = ['edmiston', 'benjamin-franklin', 'howard', 'dean', 'wanda'].includes(id);

  return `<section class="people-scene people-legacy" aria-labelledby="people-title">
    ${backdrop()}
    <div class="people-reading">
      <p class="people-kicker">${escapeHTML(story?.time ?? record?.subtitle ?? 'Family records')}</p>
      <h1 id="people-title">${story?.heading ?? escapeHTML(record?.title ?? id)}</h1>
      ${detail ? `<p class="people-intro">${escapeHTML(detail)}${story?.grade ? ' ' + gradeChip(story.grade) : ''}</p>` : ''}
      ${generic ? `<ul class="kin-claims people-legacy-claims">${record.claims.slice(0, 3).map(([text, g]) => `<li>${gradeChip(g)}<span>${escapeHTML(text)}</span></li>`).join('')}</ul>` : ''}
      <div class="people-actions">${primary}${secondary}</div>
      <div class="people-small-actions people-legacy-actions">
        ${record ? button('View evidence', 'evidence', id) : ''}
        ${id === 'survey' ? travel('See the Decatur survey', 'place', 'survey', 1829, 'people-text-action') : ''}
        ${kinLink || generic || ['margaret', 'eleanor', 'william', 'benjamin', 'sheriff'].includes(id) ? travel('See the kinship', 'kinship', id, year, 'people-text-action') : ''}
        ${id === 'museum' ? travel('Meet Wanda Jean Reed', 'legacy', 'wanda', 1950, 'people-text-action') : ''}
      </div>
    </div>
    <div class="people-legacy-graphic">
      <figure class="people-legacy-plate">
        ${plate(opening.art)}
        <figcaption>${opening.caption} · Original illustration</figcaption>
      </figure>
      <nav class="people-work-thread" aria-label="Work and service across generations">
        ${thread()}
        <ol>${stops.map(([stopId, label, date, targetYear]) => {
          const stopLabel = `<span class="people-stop-mark" aria-hidden="true"></span><span>${label}</span><span class="people-stop-date">${date}</span>`;
          return `<li>${travel(stopLabel, 'legacy', stopId, targetYear, 'people-stop', stopId === active)}</li>`;
        }).join('')}</ol>
      </nav>
      ${threadCompany(people, stops.some(([stopId]) => stopId === active) ? active : null)}
    </div>
  </section>`;
}

export function renderPeople(container, ctx) {
  const traceFocus = container.querySelector('[data-people-action="trace"]:focus');
  container.innerHTML = ctx.state.lens === 'kinship' ? kinship(ctx) : legacyScene(ctx);
  if (traceFocus) container.querySelector('.people-primary')?.focus({ preventScroll: true });

  for (const control of container.querySelectorAll('[data-people-action]')) {
    control.addEventListener('click', () => {
      const { peopleAction, peopleValue, peopleLens, peopleYear } = control.dataset;
      if (peopleAction === 'navigate') {
        ctx.navigate(peopleLens, peopleValue, peopleYear ? Number(peopleYear) : undefined);
      } else if (peopleAction === 'evidence') {
        ctx.openEvidence(peopleValue);
      } else if (peopleAction === 'detective') {
        ctx.openDetective(peopleValue);
      } else if (peopleAction === 'scroll') {
        const target = document.getElementById(peopleValue);
        target?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        target?.setAttribute('tabindex', '-1');
        target?.focus({ preventScroll: true });
      } else if (peopleAction === 'trace') {
        ctx.setFlag('kinshipTrace', Number(peopleValue));
      }
    });
  }
}
