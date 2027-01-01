const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const resourceSearch = document.querySelector("#resource-search");
const resourceCategory = document.querySelector("#resource-category");
const resourceCards = [...document.querySelectorAll(".resource-card")];
const resourceCount = document.querySelector("#resource-count");
const emptyState = document.querySelector("#resource-empty");
const dialog = document.querySelector(".detail-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogBody = document.querySelector("#dialog-body");
const backToTop = document.querySelector(".back-to-top");

const details = {
  cancer: ["Cancer biology", "Cancer biology studies how cells acquire changes that affect growth, survival, and communication. Researchers investigate cellular processes, interactions with surrounding tissues, and the many factors that influence disease. This field is broad and active; a single model or result cannot explain every cancer."],
  molecular: ["Molecular biology", "Molecular biology examines the molecules and processes that make cells work. Topics include how DNA is maintained, how genes are expressed, how proteins perform cellular tasks, and how these processes interact with their environment."],
  genetics: ["Genetics", "Genetics explores genes, inherited information, and biological variation. Traits may be influenced by many genes and environmental factors, so inheritance is often more nuanced than a simple one-gene, one-trait model."],
  microbiology: ["Microbiology", "Microbiology is the study of microorganisms, including bacteria, archaea, microscopic fungi, and some algae and parasites. Microbes inhabit diverse environments and can have many different relationships with other organisms."],
  immunology: ["Immunology", "Immunology studies the cells, tissues, and processes involved in immune defense. Immune responses are coordinated and context-dependent; this overview is educational and does not provide medical guidance."],
  pharma: ["Pharmaceutical biotechnology", "Pharmaceutical biotechnology applies biological knowledge and systems to the research and development of medicines. The path from a laboratory idea to a regulated treatment involves extensive testing, review, and clinical evidence."],
  agri: ["Agricultural biotechnology", "Agricultural biotechnology uses biological science and tools in the context of crops, livestock, and food systems. Applications and their outcomes depend on the organism, method, environment, and social context."],
  cells: ["Life, from cell to system", "Cells are the smallest units generally considered to be living. They exchange materials and signals with their surroundings, maintain internal conditions, and carry out specialized tasks. In multicellular organisms, cells coordinate within tissues and organ systems.", "Biology also studies how these levels connect: molecules shape cell behavior, cells build tissues, and organisms interact with their environments."],
  "central-dogma": ["From DNA to protein", "Many genes encode information that can be transcribed into RNA; some RNA molecules are then translated into proteins. This is a useful introductory model, not a complete account of how genetic information works. Some RNAs have functions of their own, and regulation influences when and how genes are used.", "Cells control gene expression through multiple mechanisms, and the details vary across organisms and cell types."],
  inheritance: ["Genes, traits, and variation", "Genes are regions of DNA that contribute to functional products. Inheritance passes genetic information between generations, while variation arises through multiple biological processes. Many traits reflect interactions among genes, development, and environment.", "A trait cannot always be predicted from one genetic difference alone; interpretation depends on context and evidence."],
  biochemistry: ["The chemistry of living things", "Biochemistry examines the molecules and chemical reactions associated with life. Proteins can act as enzymes, structural components, or signals; carbohydrates and lipids have varied roles; and metabolism links many reactions that transform matter and energy."],
  biotech: ["Biology as a toolkit", "Biotechnology describes a wide range of approaches that use organisms, cells, or biological molecules to address practical questions. Applications span research, health, agriculture, and industry. Each application needs to be evaluated on its evidence, purpose, risks, and wider effects."],
  method: ["How to read a study", "Start by asking what question a study set out to answer. Look at how participants or samples were selected, what was measured, what comparison was used, and whether the methods fit the question.", "Then distinguish the authors’ observations from their interpretations. Consider uncertainty, limitations, independent replication, and whether conclusions extend beyond the studied group or conditions."],
  "cell-signals": ["How cells coordinate their everyday work", "Cells communicate using signals that can alter the activity of a receiving cell. Signaling depends on the kind of signal, the receptors present, and the cell’s current state. Feedback can amplify or dampen a response.", "This sample explainer introduces general concepts; it does not report a new experiment or a recent scientific finding.", "Source / reference: Original educational sample article prepared for BioResearch Hub; no external study is claimed."],
  diversity: ["Reading the story written in variation", "Genetic variation describes differences in genetic information among individuals or populations. Researchers study patterns of variation to ask questions about ancestry, population history, and biology, using methods appropriate to the data and question.", "Genetic patterns do not define social identity, and a population-level result should not be treated as a prediction about an individual.", "Source / reference: Original educational sample article prepared for BioResearch Hub; no external study is claimed."],
  microbiome: ["The living communities around us", "Microbial communities contain interacting microorganisms and are shaped by their environment. Researchers study their composition and activity using different approaches, each with its own strengths and limits.", "A detected association does not by itself establish cause and effect. This sample explainer does not claim a new discovery.", "Source / reference: Original educational sample article prepared for BioResearch Hub; no external study is claimed."]
};

function closeNavigation() {
  navigation.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.querySelector(".sr-only").textContent = "Open navigation menu";
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
  menuToggle.querySelector(".sr-only").textContent = isExpanded ? "Open navigation menu" : "Close navigation menu";
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeNavigation();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    resourceSearch.focus();
  }
});

function filterResources() {
  const query = resourceSearch.value.trim().toLocaleLowerCase();
  const category = resourceCategory.value;
  let visibleCount = 0;
  resourceCards.forEach((card) => {
    const matchesCategory = category === "all" || card.dataset.category === category;
    const matchesQuery = !query || `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase().includes(query);
    const visible = matchesCategory && matchesQuery;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });
  resourceCount.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "learning guide" : "learning guides"}`;
  emptyState.hidden = visibleCount !== 0;
}

resourceSearch.addEventListener("input", filterResources);
resourceCategory.addEventListener("change", filterResources);

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-detail]");
  if (!trigger) return;
  const detail = details[trigger.dataset.detail];
  if (!detail) return;
  dialogTitle.textContent = detail[0];
  dialogBody.replaceChildren(...detail.slice(1).map((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    return paragraph;
  }));
  dialog.showModal();
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("is-visible", window.scrollY > 500);
}, { passive: true });

backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
document.querySelector("#current-year").textContent = String(new Date().getFullYear());
