"use strict";

const routeSections = new Map(
  Array.from(document.querySelectorAll(".view"), (section) => [section.id, section]),
);
const caseLinks = document.querySelectorAll("[data-route]");
const storageKey = "austin-reed-historical-detective-v1";
const defaults = { winter: "painting", books: "thomas", suit: "", examined: [] };

function readProgress() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey));
    return {
      winter: ["painting", "deed", "cabin"].includes(saved?.winter) ? saved.winter : defaults.winter,
      books: ["thomas", "joseph"].includes(saved?.books) ? saved.books : defaults.books,
      suit: ["benjamin", "whitley"].includes(saved?.suit) ? saved.suit : defaults.suit,
      examined: Array.isArray(saved?.examined) ? saved.examined : defaults.examined,
    };
  } catch {
    return defaults;
  }
}

const progress = readProgress();

function persistProgress() {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // The exhibit also works when session storage is unavailable.
  }
}

function setExamined(route) {
  if (!progress.examined.includes(route)) progress.examined.push(route);
  updateNavigation();
}

function updateNavigation() {
  for (const link of caseLinks) {
    if (link.dataset.route === document.body.dataset.view) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }

    const examined = link.querySelector(".visited-note");
    if (examined) examined.hidden = !progress.examined.includes(link.dataset.route);
  }
}

function routeFromHash() {
  const route = location.hash.slice(1);
  return routeSections.has(route) ? route : "opening";
}

function showRoute(route, moveFocus = true) {
  document.body.dataset.view = route;
  for (const [name, section] of routeSections) section.hidden = name !== route;

  const heading = routeSections.get(route).querySelector("h1");
  const caseLink = Array.from(caseLinks).find((link) => link.dataset.route === route);
  const label = caseLink?.querySelector(".route-label").textContent;
  document.title = label ? `${label} · Historical Detective` : "Historical Detective · Austin Family Heritage";

  updateNavigation();
  if (moveFocus) heading.focus({ preventScroll: true });
  if (moveFocus || route !== "opening") window.scrollTo(0, 0);
}

function showMatching(elements, key, value) {
  for (const element of elements) element.hidden = element.dataset[key] !== value;
}

function markSelected(buttons, key, value) {
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset[key] === value));
  }
}

const winterExhibit = document.querySelector(".winter-exhibit");
const winterStops = winterExhibit.querySelectorAll("[data-winter-stop]");
const winterRecords = winterExhibit.querySelectorAll("[data-winter-record]");
const bookExhibit = document.querySelector(".books-exhibit");
const bookTellers = bookExhibit.querySelectorAll("[data-book-teller]");
const bookFaces = bookExhibit.querySelectorAll("[data-book-face]");
const bookRecords = bookExhibit.querySelectorAll("[data-book-record]");
const bookScans = bookExhibit.querySelectorAll("[data-book-scan]");
const suitExhibit = document.querySelector(".suit-exhibit");
const litigants = suitExhibit.querySelectorAll("[data-litigant]");
const suitMarkers = suitExhibit.querySelectorAll("[data-suit-marker]");
const suitPrompt = suitExhibit.querySelector("[data-suit-prompt]");
const suitReveal = suitExhibit.querySelector("[data-suit-reveal]");
const suitHeadings = suitExhibit.querySelectorAll("[data-suit-heading]");
const suitExplanations = suitExhibit.querySelectorAll("[data-suit-explanation]");

function showWinter() {
  winterExhibit.dataset.winter = progress.winter;
  markSelected(winterStops, "winterStop", progress.winter);
  showMatching(winterRecords, "winterRecord", progress.winter);
}

function showBooks() {
  bookExhibit.dataset.books = progress.books;
  markSelected(bookTellers, "bookTeller", progress.books);
  showMatching(bookFaces, "bookFace", progress.books);
  showMatching(bookRecords, "bookRecord", progress.books);
  showMatching(bookScans, "bookScan", progress.books);
}

function showSuit() {
  const revealed = Boolean(progress.suit);
  suitExhibit.dataset.suit = progress.suit;
  markSelected(litigants, "litigant", progress.suit);
  suitPrompt.hidden = revealed;
  suitReveal.hidden = !revealed;
  showMatching(suitHeadings, "suitHeading", progress.suit);
  showMatching(suitExplanations, "suitExplanation", progress.suit);
  for (const marker of suitMarkers) marker.hidden = !revealed;
}

for (const button of winterStops) {
  button.addEventListener("click", () => {
    progress.winter = button.dataset.winterStop;
    showWinter();
    if (progress.winter === "cabin") setExamined("winter");
    persistProgress();
  });
}

for (const button of bookTellers) {
  button.addEventListener("click", () => {
    progress.books = button.dataset.bookTeller;
    showBooks();
    if (progress.books === "joseph") setExamined("books");
    persistProgress();
  });
}

for (const button of litigants) {
  button.addEventListener("click", () => {
    progress.suit = button.dataset.litigant;
    showSuit();
    setExamined("suit");
    persistProgress();
  });
}

const panels = {
  family: document.querySelector("#family-panel"),
  sources: document.querySelector("#sources-panel"),
};

for (const trigger of document.querySelectorAll("[data-open]")) {
  trigger.addEventListener("click", () => {
    const panel = panels[trigger.dataset.open];
    panel.showModal();

    const source = trigger.dataset.source && document.getElementById(trigger.dataset.source);
    const heading = source ? source.querySelector("h3") : panel.querySelector("h2");
    heading.focus({ preventScroll: true });
    panel.scrollTop = 0;
    if (source) {
      const headerBottom = panel.querySelector(".panel-header").getBoundingClientRect().bottom;
      panel.scrollTop = source.getBoundingClientRect().top - headerBottom - 12;
    }

    panel.addEventListener("close", () => trigger.focus({ preventScroll: true }), { once: true });
  });
}

for (const link of document.querySelectorAll(".identity, .case-navigation a, .opening .primary-control")) {
  link.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const route = link.hash.slice(1);
    if (!routeSections.has(route)) return;
    event.preventDefault();

    if (route !== document.body.dataset.view) history.pushState(null, "", link.hash);
    showRoute(route);
  });
}

document.querySelector(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  document.querySelector("#exhibit").focus();
});

function syncRoute() {
  const route = routeFromHash();
  if (document.body.dataset.view !== route) showRoute(route);
}

window.addEventListener("popstate", syncRoute);
window.addEventListener("hashchange", syncRoute);

showWinter();
showBooks();
showSuit();
showRoute(routeFromHash(), false);
