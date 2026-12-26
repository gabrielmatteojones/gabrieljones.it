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
    description: "Una scheda dedicata ad Arena Giovani, per raccogliere in un unico posto il percorso, le attività e i materiali del progetto.",
    details: "Contenuti di approfondimento in aggiornamento. La scheda sarà completata con informazioni e materiali verificati."
  },
  upid: {
    index: "02",
    title: "UPID",
    category: "Iniziativa",
    description: "Uno spazio per raccontare UPID e documentarne lo sviluppo, le persone coinvolte e le risorse realizzate.",
    details: "Contenuti di approfondimento in aggiornamento. La scheda sarà completata con informazioni e materiali verificati."
  },
  bibliotecando: {
    index: "03",
    title: "Bibliotecando",
    category: "Iniziativa",
    description: "La raccolta di riferimenti, attività e materiali legati a Bibliotecando.",
    details: "Contenuti di approfondimento in aggiornamento. La scheda sarà completata con informazioni e materiali verificati."
  },
  playbook: {
    index: "04",
    title: "Progetto Playbook",
    category: "Progetto",
    description: "Un progetto personale in evoluzione, raccolto qui insieme alle altre idee e iniziative.",
    details: "Obiettivi, fasi di sviluppo e materiali saranno aggiunti man mano che il progetto verrà documentato."
  },
  inspired: {
    index: "05",
    title: "Inspired by Gabriel",
    category: "Progetto indipendente",
    description: "Un progetto con una propria identità e uno spazio web dedicato, distinto da questo archivio.",
    details: "Per approfondire, visita il sito indipendente Inspired by Gabriel.",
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