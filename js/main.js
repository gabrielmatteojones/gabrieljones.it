const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Chiudi il menu" : "Apri il menu");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Apri il menu");
    });
  });
}

const projectData = {
  arena: {
    index: "01",
    title: "Arena Giovani",
    category: "Iniziativa",
    description: "Uno spazio editoriale dedicato ad Arena Giovani. Qui potranno trovare posto il racconto dell’iniziativa, le persone che la animano, le attività, le immagini e i materiali che ne documentano il percorso.",
    details: "DA COMPLETARE: descrizione ufficiale, periodo, luogo, ruolo personale, attività svolte, fotografie e collegamenti. Testo dimostrativo: da sostituire con informazioni confermate."
  },
  upid: {
    index: "02",
    title: "UPID",
    category: "Iniziativa",
    description: "Una scheda per dare contesto a UPID: da dove nasce, quale esigenza affronta, chi partecipa e quali strumenti o iniziative ne fanno parte.",
    details: "Contenuti di approfondimento in aggiornamento. La scheda sarà completata con informazioni e materiali verificati."
  },
  bibliotecando: {
    index: "03",
    title: "Bibliotecando",
    category: "Iniziativa",
    description: "Un contenitore per raccontare Bibliotecando attraverso il suo concept, le attività, i contenuti, le collaborazioni e i materiali prodotti.",
    details: "Contenuti di approfondimento in aggiornamento. La scheda sarà completata con informazioni e materiali verificati."
  },
  playbook: {
    index: "04",
    title: "Progetto Playbook",
    category: "Progetto",
    description: "Un progetto personale da seguire nel tempo: obiettivi, ricerca, prove, decisioni, prototipi e prossimi passi potranno essere documentati in questa scheda.",
    details: "DA COMPLETARE: concept definitivo, stato attuale, obiettivi, contributo personale, tappe, materiali visivi e risultati. I campi sono una traccia editoriale, non dati già verificati."
  },
  inspired: {
    index: "05",
    title: "Inspired by Gabriel",
    category: "Progetto indipendente",
    description: "Un progetto indipendente con una propria identità e un sito dedicato. In questo archivio compare come parte del percorso, mentre servizi e attività freelance restano nel suo spazio separato.",
    details: "La scheda raccoglie il collegamento al progetto indipendente. Per servizi, contatti e attività freelance, visita il sito dedicato.",
    external: true
  }
};

const dialog = document.querySelector(".project-dialog");
const closeButton = document.querySelector(".dialog-close");
const cards = document.querySelectorAll("[data-project]");
const filters = document.querySelectorAll("[data-filter]");
let lastFocusedElement = null;

function openProject(key) {
  const project = projectData[key];
  if (!project || !dialog) return;

  lastFocusedElement = document.activeElement;
  document.querySelector("#dialog-index").textContent = project.index;
  document.querySelector("#dialog-title").textContent = project.title;
  document.querySelector("#dialog-category").textContent = project.category;
  document.querySelector("#dialog-description").textContent = project.description;
  document.querySelector("#dialog-details").textContent = project.details;

  const externalLink = document.querySelector("#dialog-external");
  externalLink.hidden = !project.external;
  dialog.showModal();
  document.body.classList.add("dialog-open");
  closeButton.focus();
}

function closeProject() {
  if (!dialog?.open) return;
  dialog.close();
  document.body.classList.remove("dialog-open");
  lastFocusedElement?.focus();
}

cards.forEach((card) => {
  card.addEventListener("click", () => openProject(card.dataset.project));
});
closeButton?.addEventListener("click", closeProject);
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) closeProject();
});
dialog?.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  lastFocusedElement?.focus();
});

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const selected = filter.dataset.filter;
    filters.forEach((button) => {
      const active = button === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    cards.forEach((card) => {
      card.hidden = selected !== "tutti" && card.dataset.category !== selected;
    });
  });
});

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Reveal sections as they enter the viewport (with a safe fallback).
(() => {
  const targets = document.querySelectorAll(".section-top, .project-card, .manifesto-copy, .note-card, .now-row, .contact-bottom");
  if (!targets.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  targets.forEach((el) => el.classList.add("reveal-on-scroll"));
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  targets.forEach((el) => observer.observe(el));
})();
