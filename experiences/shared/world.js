import { surveyStage, surveyTransport, mountSurvey } from './survey.js';

let activeSurvey = null;
let playNextSurvey = false;
const grade = g => `<span class="grade" data-grade="${g}">${g}</span>`;

const stops = [
  { id: 'survey', year: 1829, date: 'June 1829', name: 'Survey' },
  { id: 'votes', year: 1830, date: 'August 1830', name: 'Spoken votes' },
  { id: 'census1830', year: 1830, date: 'November 1830', name: 'Census' },
  { id: 'winter', year: 1830, date: '1830–31', name: 'Deep snow' },
  { id: 'road', year: 1831, date: 'March 1831', name: 'Road review' },
  { id: 'marriage', year: 1832, date: 'January 1832', name: 'Marriage' },
  { id: 'lawsuit', year: 1851, date: '1851', name: 'The lawsuit' }
];

const stories = {
  survey: {
    kicker: 'Macon County · 1829', title: 'Who laid out Decatur', emphasis: 'for $24?',
    description: 'Draw the 1829 survey and see how a twenty-acre town took shape.'
  },
  decatur: {
    kicker: 'Macon County · 1829', title: 'Twenty acres', emphasis: 'for a county seat',
    description: 'Commissioners chose the site. The old town lay within Prairie, Water, Wood and Church streets, with a public square inside.'
  },
  sangamon: {
    kicker: 'Macon County · Sangamon country', title: 'Along the', emphasis: 'Sangamon',
    description: 'The Sangamon runs south of Decatur. Blue Mound Township lies to the southwest.'
  },
  votes: {
    kicker: 'Ward’s precinct · 2 August 1830', title: 'Who wrote down', emphasis: 'the votes?',
    description: 'Men voted aloud. William A. Austin was one of two clerks at Ward’s precinct, south of the river, writing each vote on the tally sheet.'
  },
  census1830: {
    kicker: 'Macon County · 25 November 1830', title: 'The sheriff', emphasis: 'counts the county',
    description: 'As assistant marshal, William Warnick took the 1830 census and certified 1,122 people. His own household stands two lines below Benjamin R. Austin’s.'
  },
  winter: {
    kicker: 'Sangamon country · 1830–31', title: 'The winter of', emphasis: 'deep snow',
    description: 'A family story says Lincoln was snowbound with the Warnicks. A stay in their cabin remains unconfirmed.'
  },
  'warnick-home': {
    kicker: 'Macon County · Warnick household', title: 'At the Warnick', emphasis: 'household',
    description: 'The 1830 census lists Sheriff William Warnick’s household two lines below Benjamin R. Austin’s. A former Warnick cabin was remembered as fourteen by sixteen feet.'
  },
  road: {
    kicker: 'Macon County · March 1831', title: 'Follow William’s', emphasis: 'road',
    description: 'On March 7, William A. Austin was appointed to review a proposed road past Sheriff Warnick’s house.'
  },
  marriage: {
    kicker: 'Macon County · January 1832', title: 'A marriage links', emphasis: 'two households',
    description: 'William A. Austin married Eleanor Warnick, the sheriff’s daughter, on January 5, 1832. William’s brother Benjamin had already married Eleanor’s sister Margaret.'
  },
  lawsuit: {
    kicker: 'Illinois · 1851', title: 'The Austins and Lincoln', emphasis: 'in court',
    description: 'In Austin v. Whitley, Post & Lincoln represented Whitley in a suit brought by Benjamin R. Austin.'
  }
};

const river = 'M-30 683C56 689 84 640 143 631s67 18 112-10 20-53 65-56 61 30 110 11 35-55 94-55 56 34 101 17 27-40 63-48 73 13 105-13 15-53 58-65 51 15 88-3 18-39 50-49 67 8 91-21 22-27 53-36';
const road = 'M275 696C369 675 432 624 493 593s102-64 103-116 17-73 74-109 62-58 103-96 109-60 173-90';
const grid = 'M74 165H1110M74 279H1110M74 393H1110M74 507H1110M74 621H1110M171 60V713M323 60V713M475 60V713M627 60V713M779 60V713M931 60V713M1083 60V713';

function randomSequence(seed) {
  let cursor = seed;
  return () => {
    cursor = (cursor * 16807) % 2147483647;
    return cursor / 2147483647;
  };
}

function drawTerrain() {
  const random = randomSequence(907);
  const woods = [
    [295, 388, 64, 38, 16], [385, 436, 70, 38, 24], [455, 481, 66, 31, 24],
    [472, 549, 32, 20, 13], [535, 549, 48, 21, 20], [599, 577, 57, 21, 21],
    [650, 558, 48, 23, 18], [690, 459, 53, 21, 24], [747, 470, 51, 21, 18],
    [777, 532, 62, 26, 22], [829, 499, 47, 22, 19], [853, 450, 56, 21, 22],
    [919, 444, 64, 24, 25], [968, 409, 43, 21, 15], [1020, 383, 55, 23, 20],
    [1068, 331, 32, 29, 18], [1061, 543, 65, 50, 33], [952, 580, 62, 40, 29],
    [869, 624, 65, 36, 20], [730, 645, 65, 33, 24], [665, 671, 58, 30, 19],
    [529, 704, 74, 32, 23], [422, 667, 74, 23, 21], [314, 670, 60, 24, 16],
    [213, 599, 56, 32, 18], [929, 306, 71, 25, 22], [986, 269, 54, 31, 23],
    [1044, 215, 46, 35, 20], [950, 140, 66, 32, 19], [894, 91, 64, 22, 19],
    [716, 116, 52, 19, 17], [612, 196, 52, 22, 17], [505, 181, 55, 22, 13],
    [435, 317, 57, 34, 21], [919, 708, 65, 31, 17], [1037, 670, 59, 31, 20]
  ].flatMap(([x, y, rx, ry, count]) => Array.from({ length: count }, () => {
    const angle = random() * Math.PI * 2;
    const radius = Math.sqrt(random());
    return {
      x: x + Math.cos(angle) * rx * radius,
      y: y + Math.sin(angle) * ry * radius,
      scale: .43 + random() * .7,
      type: Math.floor(random() * 3)
    };
  })).sort((left, right) => left.y - right.y).map(tree =>
    `<use href="#world-tree-${tree.type}" transform="translate(${tree.x.toFixed(1)} ${tree.y.toFixed(1)}) scale(${tree.scale.toFixed(2)})"/>`
  ).join('');

  const hills = [
    [671, 198, 93, 62, 13, -0.54, 2.55], [945, 130, 145, 72, 12, 0, Math.PI * 2],
    [1029, 554, 104, 62, 13, -.4, Math.PI * 2], [704, 666, 123, 59, 13, -2.7, 1.74],
    [506, 350, 153, 53, 14, -2.6, 2.75], [325, 592, 86, 46, 10, -2.8, 2.8],
    [839, 335, 62, 29, 8, -1.7, 1.62]
  ].map(([x, y, rx, ry, count, start, end], hill) => Array.from({ length: count }, (_, ring) => {
    const coordinates = Array.from({ length: 83 }, (_, step) => {
      const angle = start + (end - start) * step / 82;
      const wave = 1 + .15 * Math.sin(angle * 3 + hill) + .055 * Math.cos(angle * 5 + 2 + ring * .035);
      const px = x + Math.cos(angle) * (rx + ring * 7.6) * wave;
      const py = y + Math.sin(angle) * (ry + ring * 4.3) * wave - Math.cos(angle) * (rx + ring * 5) * .17;
      return `${px.toFixed(1)},${py.toFixed(1)}`;
    });
    const brass = ring % 4 === 0;
    return `<path d="M${coordinates.join('L')}" stroke="${brass ? '#a78b62' : '#84968b'}" opacity="${brass ? '.43' : '.31'}"/>`;
  }).join('')).join('');

  function flecks(count, maximumSize) {
    return Array.from({ length: count }, () =>
      `<circle cx="${(150 + random() * 955).toFixed(1)}" cy="${(15 + random() * 735).toFixed(1)}" r="${(.22 + random() * maximumSize).toFixed(2)}"/>`
    ).join('');
  }

  const grasses = Array.from({ length: 108 }, () =>
    `<path d="M${(240 + random() * 860).toFixed(1)} ${(52 + random() * 680).toFixed(1)}
      q-1-3-4-4m4 4q0-4 1-6m-1 6q2-3 5-3"/>`
  ).join('');
  return { woods, hills, grasses, stipple: flecks(1260, 1.05), snow: flecks(335, 1.6) };
}

const terrain = drawTerrain();

function drawCabin(snowing) {
  return `<g transform="translate(541 593)">
    <path d="M-75 25q33-16 76-13t72 20q-18 10-68 15-50 2-80-22Z" fill="#22342f"/>
    <path d="M-63 28l15-6m-12 10 25-8m-13 14 21-8m-9 12 17-7m55-11 28 8m-29-3 21 8m-24-2 14 7" stroke="#998c70" opacity=".67"/>
    <path d="M-48-9 3-20 36-4 31 26-13 38-48 21Z" fill="#534832" stroke="#ba9f72" stroke-width="1.1"/>
    <path d="M-13-9 36-4 31 26-13 38Z" fill="#746146" stroke="#b6a27a" stroke-width=".8"/>
    <path d="M-53-7-41-30 4-46 40-7-11 9Z" fill="#323a32" stroke="#d4b688" stroke-width="1.15"/>
    <path d="M-53-7-41-30-11 9Z" fill="#6d583c" stroke="#b6a079" stroke-width=".9"/>
    <path d="M-44-21 4-37m-45 20 48-17m-44 20 48-16m-45 20 49-15m-45 20 49-16m-45 21 50-16m-46 21 49-17m-45 22 50-17m-46 21 48-16
      M-47-8l36 15m-33-19 29 12m-28-17 23 10m-22-13 16 8m-21 1 26 11"
      stroke="#e0c497" opacity=".61" stroke-width=".75"/>
    <path d="M-47-1l32 14m-32-9 33 14m-33-10 33 15m-33-10 33 15m-33-10 33 15
      m2-20 44-13m-43 18 43-13m-43 18 42-12m-42 17 42-12m-42 17 42-12m-42 17 42-12"
      stroke="#d4b487" opacity=".65" stroke-width=".9"/>
    <path d="M-6 13 7 10 7 32-6 35Z" fill="#253631" stroke="#ae956c" stroke-width="1"/>
    <path d="M16 9 26 6 26 17 16 19Z" fill="#d4ad67" stroke="#3b382b" stroke-width="1"/>
    <path d="M21 8v10m-5-4 10-2" stroke="#443f31" stroke-width=".95"/>
    <path d="M-33 0-24 4-24 13-33 10Z" fill="#24312c" stroke="#b29970" stroke-width=".9"/>
    <path d="M12-28v-22l11-2 1 36-7-4Z" fill="#887451" stroke="#b3a07a" stroke-width=".86"/>
    <path d="m12-44 11-2m-10 7 10-2m-10 8 11-2m-7-12v5m2 3v5m0 3v5" stroke="#383c32" stroke-width=".8"/>
    ${snowing ? '<path d="M-55-9-43-31 4-48 42-8 34-10 28-8 21-11 7-5 1-5-7 3-11 6-19 5-26-2-32-3-37-10-46-12Z M10-49l2-4 12-2 2 4-3 2-4-1-5 2Z M-72 28q24-12 35-7l-11 4 5 3-13 5 10 5q-15-2-26-10Zm91 10q36-9 54-6-5 5-17 5l-10 4-13-1-12 4-12-1Z" fill="#c1cfc7" opacity=".94"/>' : ''}
  </g>`;
}

function drawCompass() {
  return `<g transform="translate(971 131)" fill="none" stroke="#c9ac78">
    <circle r="59" stroke-width=".65" stroke-dasharray="1 3"/>
    <circle r="51" stroke-width=".7" opacity=".83"/><circle r="45" stroke-width=".65" opacity=".52"/>
    <path d="M0-58V58M-58 0H58M-36-36 36 36M-36 36 36-36" stroke-width=".65" opacity=".55"/>
    <path d="M0-54 9-9 0 0-9-9Z M54 0 9 9 0 0 9-9Z M0 54-9 9 0 0 9 9Z M-54 0-9-9 0 0-9 9Z" fill="#5d5640" stroke-width=".85"/>
    <path d="M0-54V0L-9-9Z M54 0H0l9-9Z M0 54V0l9 9Z M-54 0H0l-9 9Z" fill="#d1b381" stroke-width=".75"/>
    <path d="M-32-32-9-10 0 0-10-9Z M32-32 10-9 0 0 9-10Z M32 32 9 10 0 0 10 9Z M-32 32-10 9 0 0-9 10Z" fill="#ac936b" stroke-width=".65"/>
    <circle r="4" fill="#243735" stroke-width="1.2"/>
    <text x="0" y="-69" text-anchor="middle" fill="#decaa1" stroke="none" font-family="Georgia, serif" font-size="17">N</text>
  </g>`;
}

function drawTown() {
  return `<g transform="translate(779 279)"><g class="world-town">
    <circle r="71" fill="url(#world-halo)"/>
    <path class="world-town-paper" d="M-39-37H39V37H-39Z" fill="#1a2b26" fill-opacity=".94"/>
    <path class="world-town-edge" pathLength="1" d="M-39-37H39V37H-39Z" stroke="#e9c98e" stroke-width="1.55"/>
    <path class="world-town-streets" pathLength="1" d="M-21-37V37M0-37V-10M0 10V37M21-37V37M-39-18H39M-39 0H-11M11 0H39M-39 18H39"
      stroke="#d8b982" stroke-width="1.12"/>
    <g class="world-town-square"><path d="M-9-9H9V9H-9Z" fill="#ddbd82" stroke="#f3dbab" stroke-width="1.2"/>
    <path d="M-6 6 6-6m-10 2 2-2m4 12 4-4" stroke="#786542" stroke-width=".7"/></g>
    <g class="world-town-labels"><path d="M-48-37h9m-9 74h9m78-74h9m-9 74h9m-87-82v8m78-8v8m-78 74v8m78-8v8" stroke="#c9a776" stroke-width=".8"/>
    <g fill="#e9cfa2" font-family="Georgia, serif" font-size="10" letter-spacing=".8">
      <text x="0" y="-43" text-anchor="middle">PRAIRIE</text>
      <text x="0" y="49" text-anchor="middle">WOOD</text>
      <text transform="translate(-45 0) rotate(-90)" text-anchor="middle">CHURCH</text>
      <text transform="translate(45 0) rotate(90)" text-anchor="middle">WATER</text>
    </g></g>
  </g></g>`;
}

function drawMap({ year, id, surveyed, snowing }) {
  const isHistorical = year !== null && year >= 1829 && year <= 1851;
  return `<svg class="world-engraving" viewBox="0 0 1100 760" fill="none"
      aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="world-ground" cx=".67" cy=".53" r=".72">
        <stop stop-color="#40514a"/><stop offset=".37" stop-color="#34453e"/>
        <stop offset=".76" stop-color="#223438"/><stop offset="1" stop-color="#142329"/>
      </radialGradient>
      <radialGradient id="world-frost" cx=".64" cy=".56" r=".66">
        <stop stop-color="#95aca5" stop-opacity=".48"/><stop offset=".75" stop-color="#557878" stop-opacity=".34"/>
        <stop offset="1" stop-color="#31505b" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="world-halo">
        <stop stop-color="#dab679" stop-opacity=".36"/><stop offset="1" stop-color="#dab679" stop-opacity="0"/>
      </radialGradient>
      <pattern id="world-fields" width="5" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
        <path d="M0 0V4" stroke="#c1a67c" stroke-width=".78"/>
      </pattern>
      <pattern id="world-ripples" width="5" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
        <path d="M0 0H5" stroke="#c5d2bd" stroke-width=".8"/>
      </pattern>
      <filter id="world-wash" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="9"/><feGaussianBlur stdDeviation="1.4"/></filter>
      <filter id="world-grain">
        <feTurbulence type="fractalNoise" baseFrequency=".39" numOctaves="3" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
      <g id="world-tree-0">
        <path d="M-11 2 11-3 9 1-7 5Z" fill="#182b29"/>
        <path d="M0 5v-20m0 12-6-7m6 9 5-7" stroke="#b4a37f"/>
        <path d="M-2-7c-7 2-10-4-6-7-3-5 2-9 5-8 1-5 8-6 9 0 6-1 8 4 5 7 3 4-1 9-7 8-2 2-4 2-6 0Z" fill="#354944" stroke="#8b9a82" stroke-width=".8"/>
        <path d="M-7-13l5-1m-3-4 6-1m-1-4 3-1m-2 7 6-2m-9 8 5-2m1 3 5-3" stroke="#a9ac8c" stroke-width=".8" opacity=".83"/>
      </g>
      <g id="world-tree-1">
        <path d="m-6 3 19-4-6 4-11 2Z" fill="#182b29"/>
        <path d="M0 5V-25M0-28l-5 9 2-1-6 9 4-2-6 9 11-3 9 2-5-8 3 1-5-8 3 1Z" fill="#30443f" stroke="#8e9b80" stroke-width=".95"/>
        <path d="M-2-20v15m-4-3 4-2m-3-3 5-3m1 10 3 1" stroke="#b3a383" stroke-width=".72" opacity=".8"/>
      </g>
      <g id="world-tree-2">
        <path d="M-8 3 9-2l4 2-8 4Z" fill="#1b2d2b"/>
        <path d="M0 5v-16m0 6 5-5m-5 3-6-6" stroke="#ae976d" stroke-width=".92"/>
        <path d="M-6-6c-7-2-7-8-2-10-1-4 1-7 7-7 4-3 8 0 8 4 5 1 7 5 3 8 1 4-4 6-8 6-2 1-5 1-8-1Z" fill="#3b4c42" stroke="#9ba48a" stroke-width=".83"/>
        <path d="M-8-13l5-2m-3 5 6-2m-4-7 6-1m0 4 5-2m-5 9 6-3m-4 5 5-2" stroke="#b2ad8a" stroke-width=".76" opacity=".81"/>
      </g>
    </defs>
    <path d="M0 0H1100V760H0Z" fill="url(#world-ground)"/>
    ${snowing ? '<path d="M0 0H1100V760H0Z" fill="url(#world-frost)"/>' : ''}
    <path d="M0 0H1100V760H0Z" fill="#98a29a" filter="url(#world-grain)" opacity=".18"/>
    <g fill="#d2bd8d" opacity=".24">${terrain.stipple}</g>
    <g stroke="#b7ad87" stroke-width=".76" opacity=".49">${terrain.grasses}</g>
    <g stroke-width=".83">${terrain.hills}</g>
    <g class="world-handcolour" filter="url(#world-wash)" opacity=".5">
      <path d="M323 165H475V279H323Z M627 393H779V507H627Z M931 165H1083V279H931Z" fill="#c98a7c" opacity=".2"/>
      <path d="M475 165H627V279H475Z M323 393H475V507H323Z M779 507H931V621H779Z" fill="#d8b865" opacity=".17"/>
      <path d="M627 165H779V279H627Z M475 507H627V621H475Z M171 279H323V393H171Z" fill="#8fb08a" opacity=".17"/>
      <path d="M779 279H931V393H779Z M171 507H323V621H171Z M475 279H627V393H475Z" fill="#86a9b5" opacity=".15"/>
      <path d="M323 164H779V622H323Z" stroke="#c98a7c" stroke-width="7" opacity=".3"/>
    </g>
    <g stroke="#c0a06a" stroke-width=".77">
      <path d="${grid}" opacity="${surveyed ? '.54' : '.38'}"/>
      <path d="M323 164H779V622H323Z M627 164H931V393H627Z" opacity=".34" stroke-dasharray="1.5 4"/>
      <path d="M471 279h8m-4-4v8m148-4h8m-4-4v8m148 110h8m-4-4v8m148 110h8m-4-4v8m-308-4h8m-4-4v8m-4-118h8m-4-4v8" opacity=".9"/>
    </g>
    <g opacity=".42">
      <path d="M585 257 666 229 696 265 618 302Z M615 318l82-28 19 26-81 31Z M835 211l66-28 23 32-68 29Z M839 248l43-17 22 36-51 18Z
        M501 606l72-24 31 33-70 26Z M485 617l36 34-53 18-31-35Z M805 562l37-17 36 30-45 22Z"
        fill="url(#world-fields)" stroke="#b7a079" stroke-width=".76"/>
      <path d="M602 280l79-32m-53 84 76-29m143-75 67-28m-69 65 49-18m-379 374 73-25m-112 28 23 20m310-75 39-18" stroke="#c3a882" stroke-width=".71"/>
    </g>
    <path d="${river}" stroke="#152b2e" stroke-width="24" opacity=".8"/>
    <path d="${river}" stroke="#5a8182" stroke-width="16"/>
    <path d="${river}" stroke="#729999" stroke-width="11"/>
    <path d="${river}" stroke="url(#world-ripples)" stroke-width="8" opacity=".66"/>
    <path d="${river}" stroke="#c6d2bd" stroke-width="1.2" opacity=".47" transform="translate(0 -4)"/>
    <path d="M306 568q-19-11-35-31t-47-8q-37 10-50-24m483 22q-17 16-9 37t-30 48q-24 17-22 41m335-246q-30-9-21-40t-17-45q-21-17-24-41"
      stroke="#789e9b" stroke-width="2" opacity=".7"/>
    <g opacity=".94">${terrain.woods}</g>
    ${snowing ? `<g fill="#d3e2d7" opacity=".58">${terrain.snow}</g>
      <path d="${river}" stroke="#b9cbc0" stroke-width="3.2" opacity=".64" transform="translate(0 -7)"/>
      <path d="${river}" stroke="#b9cbc0" stroke-width="2.1" opacity=".49" transform="translate(0 7)"/>` : ''}
    ${year >= 1831 && year <= 1832 ? `<g>
      <path d="${road}" stroke="#252e27" stroke-width="12" opacity=".9"/>
      <path d="${road}" stroke="#c3a26f" stroke-width="5.4" opacity=".87"/>
      <path d="${road}" stroke="#23342d" stroke-width="2.7"/>
      <path d="${road}" stroke="#f0d099" stroke-width="1.18" stroke-dasharray="1.5 6"/>
    </g>` : ''}
    ${id === 'marriage' ? `<g>
      <path d="M530 557Q685 462 748 264" stroke="#242f2a" stroke-width="7"/>
      <path d="M530 557Q685 462 748 264" stroke="#e4ba7e" stroke-width="2.2" stroke-dasharray="2 5"/>
      <circle cx="530" cy="557" r="6" fill="#253331" stroke="#e4ba7e" stroke-width="1.4"/>
      <circle cx="748" cy="264" r="6" fill="#253331" stroke="#e4ba7e" stroke-width="1.4"/>
    </g>` : ''}
    ${year >= 1830 && year <= 1832 ? drawCabin(snowing) : ''}
    ${surveyed && isHistorical ? drawTown() : '<path d="M767 279h24m-12-12v24" stroke="#e6c994" stroke-width="1.25" opacity=".79"/>'}
    <path d="${surveyed ? 'M779 184V216' : 'M779 231V267'}" stroke="#d3b884" stroke-width=".9" stroke-dasharray="1.7 3.2" opacity=".8"/>
    <text x="421" y="600" text-anchor="middle" fill="#c7b58d" opacity=".83"
      font-family="Georgia, serif" font-size="13" letter-spacing="2.3">BLUE MOUND</text>
    ${id === 'lawsuit' ? `<g transform="translate(842 415)" stroke="#c1a474" stroke-width="1.4" opacity=".9">
      <circle r="45" stroke-dasharray="1 4" stroke-width=".9"/>
      <path d="M0-28v49m-17 9h34M-14 28Q0 19 14 28M-31-17q31 15 62 0m-54 4-11 22h22Zm46 0-11 22h22Z"/>
      <path d="M-36 9q13 16 26 0M10 9q13 16 26 0" fill="#827155" fill-opacity=".69"/>
      <circle cy="-30" r="3" fill="#c1a474"/>
    </g>` : ''}
    ${drawCompass()}
  </svg>`;
}

const siteStops = {
  decatur: { x: 779, y: 218, label: 'Decatur' },
  sangamon: { x: 768, y: 519, label: 'Sangamon River' },
  winter: { x: 537, y: 635, label: 'The winter clue' },
  'warnick-home': { x: 541, y: 637, label: 'Warnick household' },
  road: { x: 625, y: 395, label: 'Road review' },
  marriage: { x: 630, y: 304, label: 'Marriage' },
  lawsuit: { x: 801, y: 475, label: '1851 case' }
};

function safe(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value ?? '').replace(/[&<>"']/g, match => entities[match]);
}

function to(lens, id, year) {
  return `navigate:${lens}:${id}:${year === null ? 'undated' : year ?? ''}`;
}

function action(label, target, primary = false, extraClass = '') {
  return `<button type="button" class="world-action ${primary ? 'world-action-primary' : ''} ${extraClass}"
    data-world-action="${safe(target)}">${safe(label)}</button>`;
}

function mapLabels({ id, year, drawn, lens, surveyed }) {
  const sites = ['decatur', 'sangamon'];
  if (id === 'lawsuit') sites.push('lawsuit');
  if (year !== null && year <= 1832) {
    sites.push(year >= 1831 || id === 'winter' ? 'warnick-home' : 'winter');
    if (year >= 1831) sites.push('road');
    if (id === 'marriage') sites.push('marriage');
  }
  return sites.map(site => {
    const pin = siteStops[site];
    const isDecatur = site === 'decatur';
    const selection = (isDecatur && (id === 'survey' || id === 'decatur')) || id === site;
    const unsurveyed = isDecatur && id === 'survey' && !drawn;
    const targets = {
      decatur: id === 'survey' && drawn ? to(lens, 'decatur', 1829) : to(lens, 'survey', 1829),
      sangamon: to('place', 'sangamon', year),
      winter: to('time', 'winter', 1830),
      'warnick-home': to('place', 'warnick-home', 1830),
      road: to('time', 'road', 1831),
      marriage: to('time', 'marriage', 1832),
      lawsuit: 'detective:suit'
    };
    return `<button type="button" class="world-map-label world-map-${site}" data-world-action="${unsurveyed ? 'draw' : targets[site]}"
      style="--world-x:${pin.x / 11}%;--world-y:${(isDecatur && surveyed ? 172 : pin.y) / 7.6}%"${selection ? ' aria-current="location"' : ''}
      ${unsurveyed ? 'aria-label="Draw the 1829 Decatur survey"' : ''}>
      <span class="world-map-reticle" aria-hidden="true"></span><span>${pin.label}</span></button>`;
  }).join('');
}

const detectiveTargets = { winter: 'winter', lawsuit: 'suit', lincoln: 'opening', museum: 'opening' };

function storyActions(id, lens, drawn, records) {
  const evidence = label => records[id] ? action(label, `evidence:${id}`) : '';
  switch (id) {
    case 'survey':
      return drawn
        ? [action('Follow the line of service', to('legacy', 'votes', 1830), true), evidence('Read the order'), action('Replay the drawing', 'replay')]
        : [action('Draw the survey', 'draw', true)];
    case 'decatur':
      return [action('Open the 1829 survey', to(lens, 'survey', 1829), true), evidence('View the evidence')];
    case 'votes':
      return [action('See the sheriff’s census', to('time', 'census1830', 1830), true), evidence('View the evidence'), action('See it as a legacy', to('legacy', 'votes', 1830))];
    case 'census1830':
      return [action('Go to the winter of 1830–31', to('time', 'winter', 1830), true), evidence('View the certificate'), action('See it as a legacy', to('legacy', 'census1830', 1830))];
    case 'winter':
      return [action('Investigate the winter', 'detective:winter', true), action('Follow William’s road', to('time', 'road', 1831))];
    case 'road':
      return [action('See the 1832 marriage', to('time', 'marriage', 1832), true), evidence('Read the road order')];
    case 'marriage':
      return [action('See the family connection', to('kinship', 'marriage', 1832), true), action('Continue to the 1851 lawsuit', to('time', 'lawsuit', 1851))];
    case 'lawsuit':
      return [action('Investigate the case', 'detective:suit', true), evidence('View the case evidence')];
    case 'sangamon':
    case 'warnick-home':
      return [action('Go to the winter of 1830–31', to('time', 'winter', 1830), true), evidence('View the evidence')];
    default: {
      const record = records[id];
      const relatedId = record?.related?.find(link => typeof link === 'string' && records[link]);
      const related = relatedId ? records[relatedId] : null;
      if (detectiveTargets[id]) {
        return [action('Open Historical Detective', `detective:${detectiveTargets[id]}`, true), evidence('View the evidence')];
      }
      if (!record) return [action('Open the 1829 survey', to('place', 'survey', 1829), true)];
      return [
        action('View the evidence', `evidence:${id}`, true),
        related ? action(related.title, to('kinship', related.id, related.year)) : action('Return to the survey', to('place', 'survey', 1829))
      ];
    }
  }
}

function timePath(id, year, record) {
  const defaultStop = stops.find(stop => stop.id === id);
  const date = year === null ? null : year ?? record?.year ?? null;
  const visible = defaultStop || !record ? stops : [
    ...stops, { id, year: date, date: date === null ? 'Undated' : String(date), name: record.title }
  ].sort((first, second) => (first.year ?? Infinity) - (second.year ?? Infinity));
  const buttons = visible.map(stop => `<li><button class="world-time-stop" type="button"
    data-world-action="${to('time', stop.id, stop.year)}"${id === stop.id ? ' aria-current="date"' : ''}>
    <span class="world-time-date">${safe(stop.date)}</span>
    <span class="world-time-name">${safe(stop.name)}</span></button></li>`).join('');
  return `<nav class="world-time-path" aria-label="Atlas timeline"><ol>${buttons}</ol></nav>`;
}

export function renderWorld(container, ctx) {
  const { id, lens, year, flags } = ctx.state;
  const record = ctx.records[id];
  const drawn = Boolean(flags?.surveyDrawn);
  const revealed = id === 'survey' && drawn;
  const surveyYear = id === 'survey' ? 1829 : year === null ? null : Number(year) || Number(record?.year) || null;
  const scene = stories[id] ?? {
    kicker: id === 'museum' ? 'Springfield · Dates unspecified' : 'Austin–Reed Family Atlas',
    title: record?.title || 'Macon County',
    emphasis: '',
    description: record?.description || ''
  };
  const options = {
    id, lens, year: surveyYear, drawn, surveyed: surveyYear !== null && surveyYear <= 1851 && (drawn || id !== 'survey' && surveyYear > 1829),
    snowing: id === 'winter'
  };
  const heading = revealed ? 'Benjamin R. Austin' : scene.title;
  const description = revealed
    ? 'On June 1, 1829, the county court ordered Benjamin R. Austin to survey and lay out Decatur and allowed him $24. The old town covered twenty acres, with a public square inside.'
    : scene.description;
  const actions = storyActions(id, lens, drawn, ctx.records).filter(Boolean).join('');

  const focusAfterDraw = Boolean(container.querySelector('[data-world-focus-after-draw]'));
  activeSurvey?.destroy();
  activeSurvey = null;
  if (revealed) options.surveyed = false; // the plat sheet carries the town while the survey is on the desk
  const credit = revealed
    ? 'Illustrative reconstruction · lot lines and numbers are not from the recorded plat'
    : `${surveyYear === null || surveyYear > 1851 || surveyYear < 1829 ? 'Illustrated 19th-century scene' : 'Illustrated reconstruction'} · approximate locations`;
  container.innerHTML = `
    <section class="world-view ${lens === 'time' ? 'world-view-time' : ''} ${options.snowing ? 'world-view-winter' : ''} ${revealed ? 'world-view-survey' : ''}" aria-labelledby="world-heading">
      <div class="world-scene">
        <div class="world-reading">
          <p class="world-kicker">${safe(revealed ? 'Macon County · The 1829 order' : scene.kicker)}</p>
          <h1 class="world-heading" id="world-heading" tabindex="-1">${safe(heading)}${!revealed && scene.emphasis ? ` <em>${safe(scene.emphasis)}</em>` : ''}</h1>
          ${description ? `<p class="world-description">${safe(description)}${revealed ? ' ' + grade('Proven') : ''}</p>` : ''}
          ${revealed ? `<p class="world-clue">A 1910 family sketch says his brother William helped. The court orders name Benjamin alone. ${grade('Weak')}</p>` : ''}
          <div class="world-actions">${actions}</div>
          ${revealed ? `<div class="world-actions survey-skip">${action('Skip to the finished plat', 'skip')}</div><p class="sr-only survey-live" aria-live="polite"></p>` : ''}
        </div>
        <div class="world-map">
          <div class="world-map-sheet"><div class="world-map-camera">
            ${drawMap(options)}
            ${mapLabels(options)}
          </div></div>
          ${revealed ? surveyStage() : ''}
          <p class="world-map-credit">${credit}</p>
        </div>
      </div>
      ${revealed ? surveyTransport() : ''}
      ${lens === 'time' ? timePath(id, year, record) : ''}
    </section>`;

  const view = container.firstElementChild;
  if (focusAfterDraw) view.querySelector('.world-heading')?.focus({ preventScroll: true });

  if (revealed) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const kickerEl = view.querySelector('.world-kicker');
    const headingEl = view.querySelector('.world-heading');
    const descriptionEl = view.querySelector('.world-description');
    const live = view.querySelector('.survey-live');
    const reveal = { kicker: kickerEl.innerHTML, heading: headingEl.innerHTML, description: descriptionEl.innerHTML };
    const autoplay = playNextSurvey && !reduced;
    playNextSurvey = false;
    activeSurvey = mountSurvey(view, {
      autoplay, reducedMotion: reduced,
      onChapter(index, chapter) {
        live.textContent = `${chapter.name}. ${chapter.text}`;
        if (view.dataset.surveyPhase !== 'playing') return;
        kickerEl.textContent = `Drawing the survey · ${index + 1} of 7`;
        headingEl.innerHTML = `${safe(chapter.title)} <em>${safe(chapter.emphasis)}</em>`;
        descriptionEl.textContent = chapter.text;
      },
      onDone() {
        kickerEl.innerHTML = reveal.kicker;
        headingEl.innerHTML = reveal.heading;
        descriptionEl.innerHTML = reveal.description;
      }
    });
  }

  view.addEventListener('click', event => {
    const trigger = event.target.closest('button[data-world-action]');
    if (!trigger) return;
    const [command, first, second, third] = trigger.dataset.worldAction.split(':');
    switch (command) {
      case 'draw':
        trigger.dataset.worldFocusAfterDraw = '';
        playNextSurvey = true;
        ctx.setFlag('surveyDrawn', true);
        if (window.matchMedia('(max-width: 860px)').matches) {
          requestAnimationFrame(() => requestAnimationFrame(() => document.querySelector('.world-view-survey')?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })));
        }
        break;
      case 'replay':
        activeSurvey?.replay();
        view.querySelector('.world-heading')?.focus({ preventScroll: true });
        break;
      case 'skip':
        activeSurvey?.skip();
        view.querySelector('.world-heading')?.focus({ preventScroll: true });
        break;
      case 'navigate':
        ctx.navigate(first, second, third === 'undated' ? null : third ? Number(third) : undefined);
        break;
      case 'evidence':
        ctx.openEvidence(first);
        break;
      case 'detective':
        ctx.openDetective(first);
        break;
    }
  });
}
