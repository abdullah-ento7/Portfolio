"use strict";

const roleLines = [
  "Agricultural Entomologist",
  "Bee Venom and Apiculture Researcher",
  "Insect-Based Waste Innovator",
  "Agriculture Extension Graduate Intern"
];

const projectDetails = {
  bee: {
    eyebrow: "NARC, Islamabad · 2024",
    title: "Bee Venom: Their Collection and Uses",
    body: [
      ["Objectives", "Determine optimal bee-venom collection intervals for high yield and low mortality, while studying honeybee behavioural responses to improve collection methods."],
      ["Methodological Advancement", "Moved from traditional manual extraction to electric stimulation, reducing harm to bees and improving venom harvesting efficiency."],
      ["Ethical Considerations", "Balance increased venom production with colony welfare and respond to concerns about bee population decline and honeybee health."],
      ["Outcomes", "Established an electric-stimulation protocol with maximum observed yield of 0.15 mg at 45-minute intervals and 5–15 bees lost."],
      ["Sustainable Practice", "Promote humane harvesting that protects bee health while supporting the growing therapeutic and cosmetic demand for apitoxin."],
      ["Research Contribution", "Improve understanding of the physiological effects of venom collection and provide a foundation for future extraction studies that preserve colony vitality."]
    ]
  },
  waste: {
    eyebrow: "BZU · Nov 2024–Jun 2025",
    title: "Domestic Waste Management, Protein and Fertilizer Production",
    body: [
      ["Method", "Black Soldier Fly waste bioconversion."],
      ["Outcome", "60–80% waste volume reduction."]
    ]
  },
  agri: {
    eyebrow: "2024–25",
    title: "Agri-Connect: Empowering the Farmers of Pakistan",
    body: [
      ["Leadership", "Led 8+ team members."],
      ["Reach", "50+ farmers given digital tools."],
      ["Outcome", "20% better yield efficiency."]
    ]
  },
  mango: {
    eyebrow: "Field study · Tandojam",
    title: "Mango Leaf Miner Resistance Screening",
    body: [
      ["Study", "Screening mango cultivars for resistance to mango leaf miner."],
      ["Design", "Nine cultivars tested in a randomized complete block design."],
      ["Outcome", "Significant varietal differences found."]
    ]
  },
  "bsf-forum": {
    eyebrow: "Royal Entomological Society · Virtual Student Forum · 1 Dec 2026",
    title: "Black Soldier Fly Bioconversion",
    body: [
      ["Presentation", "Shared applied research on insect-based domestic waste management."],
      ["Focus", "Organic waste reduction, protein recovery, and insect-derived fertilizer."],
      ["Impact", "Highlighted a circular approach to waste management and sustainable agriculture."]
    ]
  }
};

const articleDetails = {
  digital: [
    "Digital Agriculture in Today's Scenario",
    [
      ["Objective", "Explore how digital technologies are transforming agriculture, making farming practices more efficient, sustainable, and adaptive to modern challenges."],
      ["Description", "The article highlights the role of digital tools and technologies in contemporary agriculture, including precision farming, IoT-based monitoring systems, data analytics, drones, AI, and sensors."],
      ["Methodology", "Examines recent advances in digital agriculture; analyzes case studies where digital tools improved productivity and reduced costs; and reviews technology adoption challenges and solutions for small and large farms."],
      ["Outcome", "Increases awareness of digital farming tools, supporting improved yields, reduced waste, and more sustainable, efficient crop management."]
    ]
  ],
  frost: [
    "Frost and Agriculture in Winter",
    [
      ["Objective", "Inform farmers about the impact of frost on winter crops and provide practical strategies to protect crops during harsh winter conditions."],
      ["Description", "The article discusses frost formation, crop damage, the physiological effects of cold conditions, and the importance of proactive frost management."],
      ["Methodology", "Explains frost formation and its effects on crops; recommends mulching, careful irrigation timing, and frost-resistant varieties; and reviews case studies of successful frost management."],
      ["Outcome", "Helps farmers protect winter crops, reduce losses, and build greater resilience and consistency in crop production."]
    ]
  ],
  apitoxin: [
    "Apitoxin and Importance of Bees for Environment",
    [
      ["Objective", "Educate readers about the ecological significance of bees and the potential health and economic benefits of apitoxin."],
      ["Description", "The article explores bees' role in pollination, biodiversity, food production, and the medicinal and economic potential of bee venom."],
      ["Methodology", "Discusses pollination and its impact on crop yields; presents scientific insights into apitoxin and its medicinal applications; and examines environmental threats to bee populations."],
      ["Outcome", "Promotes understanding of bees' critical role in environmental health and agriculture while encouraging bee conservation and responsible interest in apitoxin."]
    ]
  ]
};

let venomChart = null;

function startTyping() {
  const target = document.querySelector("#typedText");
  if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let lineIndex = 0;
  let characterIndex = roleLines[0].length;
  let deleting = true;

  const type = () => {
    const line = roleLines[lineIndex];
    if (deleting) {
      characterIndex -= 1;
    } else {
      characterIndex += 1;
    }
    target.textContent = line.slice(0, characterIndex);

    if (deleting && characterIndex === 0) {
      deleting = false;
      lineIndex = (lineIndex + 1) % roleLines.length;
      window.setTimeout(type, 350);
      return;
    }
    if (!deleting && characterIndex === roleLines[lineIndex].length) {
      deleting = true;
      window.setTimeout(type, 1700);
      return;
    }
    window.setTimeout(type, deleting ? 45 : 75);
  };

  window.setTimeout(type, 1700);
}

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primaryNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });

  nav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    }
  });
}

function setupProjectFilters() {
  const buttons = document.querySelectorAll("[data-project-filter]");
  const cards = document.querySelectorAll("[data-project-category]");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.projectFilter;
      buttons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      cards.forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.projectCategory !== filter;
      });
    });
  });
}

function setupCertificationFilters() {
  const buttons = document.querySelectorAll("[data-cert-filter]");
  const list = document.querySelector(".cert-list");
  const certificationsData = [...(window.portfolioCertifications || [])].sort((a, b) => {
    const dateA = Date.parse(a.startedOn);
    const dateB = Date.parse(b.startedOn);
    return (Number.isNaN(dateB) ? 0 : dateB) - (Number.isNaN(dateA) ? 0 : dateA);
  });
  const classifyCertification = (certification) => {
    const title = certification.title.toLowerCase();
    const sourceCategory = certification.category;

    if (sourceCategory === "conferences") return "conferences";
    if (sourceCategory === "leadership") {
      if (/ai integrated leadership|fellowship|resilience|compassion|professional emails/i.test(certification.title)) return "leadership";
      return "leadership";
    }
    if (sourceCategory === "research") return "research";

    if (/cloud computing|microsoft entra|azure|microsoft 365|power platform|power bi|copilot|microsoft word|microsoft excel|microsoft powerpoint/i.test(title)) {
      return /build|deploy|add chat|bot|app|teams tab|teams toolkit/i.test(title) ? "development" : "technology";
    }
    if (/build|deploy|app|software|code in place|generative ai application/i.test(title)) return "development";
    if (/artificial intelligence| ai |ai for|explore ai|probability for ai|job search with ai/i.test(title)) return "technology";

    if (/project|agile|product management/i.test(title)) return "development";
    if (/data|research|statistics|statistical|inquiry|web of science/i.test(title)) return "research";

    if (/plant|agricultur|crop|pest|pesticide|insect|bee|biology|biodiversity|ecology|evolution|dengue|disease|farming|fao|parc|regenerative|land management/i.test(title)) return "agriculture";

    if (/fellowship|career|resilience|professional|leadership|youth|english for/i.test(title)) return "leadership";
    if (/seo|freelancing|creative writing|digital/i.test(title)) return "development";
    if (sourceCategory === "entomology") return "agriculture";
    if (sourceCategory === "project-data") return "research";
    if (sourceCategory === "ai") return "technology";
    if (sourceCategory === "microsoft") return "technology";
    if (sourceCategory === "digital") return "development";
    return "technology";
  };

  if (list) {
    list.replaceChildren();
    certificationsData.forEach((certification) => {
      const item = document.createElement("li");
      const category = classifyCertification(certification);
      item.dataset.certCategory = category;

      const title = certification.url
        ? Object.assign(document.createElement("a"), {
            href: certification.url,
            target: "_blank",
            rel: "noopener noreferrer"
          })
        : document.createElement("strong");
      title.textContent = certification.title;
      title.className = certification.url ? "cert-title cert-link" : "cert-title";

      const authority = document.createElement("span");
      authority.className = "cert-authority";
      authority.textContent = certification.authority;

      const date = document.createElement("time");
      date.className = "cert-date";
      date.textContent = certification.finishedOn
        ? `${certification.startedOn} – ${certification.finishedOn}`
        : certification.startedOn;

      item.append(title, authority, date);
      if (certification.licenseNumber) {
        const license = document.createElement("span");
        license.className = "cert-license";
        license.textContent = `Credential ID: ${certification.licenseNumber}`;
        item.append(license);
      }
      list.append(item);
    });
  }

  const certifications = document.querySelectorAll(".cert-list [data-cert-category]");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.certFilter;
      buttons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      certifications.forEach((certification) => {
        certification.hidden = filter !== "all" && certification.dataset.certCategory !== filter;
      });
    });
  });
}

function setupDialogs() {
  const dialog = document.querySelector("#detailDialog");
  const title = document.querySelector("#dialogTitle");
  const eyebrow = document.querySelector("#dialogEyebrow");
  const body = document.querySelector("#dialogBody");
  const closeButton = document.querySelector(".dialog-close");
  if (!(dialog instanceof HTMLDialogElement) || !title || !eyebrow || !body || !closeButton) return;

  function openDialog(label, heading, sections, source) {
    const section = source.closest("[data-section]");
    if (section) {
      const styles = getComputedStyle(section);
      dialog.style.setProperty("--sec", styles.getPropertyValue("--sec").trim());
      dialog.style.setProperty("--sec-tint", styles.getPropertyValue("--sec-tint").trim());
    }
    eyebrow.textContent = label;
    title.textContent = heading;
    body.replaceChildren();
    sections.forEach(([sectionTitle, content]) => {
      const section = document.createElement("section");
      const subheading = document.createElement("h3");
      const paragraph = document.createElement("p");
      subheading.textContent = sectionTitle;
      paragraph.textContent = content;
      section.append(subheading, paragraph);
      body.append(section);
    });
    dialog.showModal();
  }

  document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => {
      const project = projectDetails[button.dataset.project];
      if (project) openDialog(project.eyebrow, project.title, project.body, button);
    });
  });

  document.querySelectorAll("[data-article]").forEach((button) => {
    button.addEventListener("click", () => {
      const article = articleDetails[button.dataset.article];
      if (!article) return;
      openDialog("Kisan Baithak", article[0], article[1], button);
    });
  });

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

function setupContactForm() {
  const form = document.querySelector(".contact-form");
  const status = document.querySelector("#formStatus");
  if (!(form instanceof HTMLFormElement) || !status) return;

  form.addEventListener("submit", (event) => {
    if (form.action.includes("[PLACEHOLDER]")) {
      event.preventDefault();
      status.textContent = "Formspree endpoint is a placeholder. Replace it before submitting.";
    } else {
      status.textContent = "Submitting your message.";
    }
  });
}

function setupSectionTracking() {
  const sections = [...document.querySelectorAll("[data-section]")];
  const dots = [...document.querySelectorAll(".dot-navigation a")];
  const navLinks = [...document.querySelectorAll(".nav-list a")];
  if (!sections.length) return;

  sections.forEach((section) => {
    const accent = getComputedStyle(section).getPropertyValue("--sec").trim();
    const dot = dots.find((link) => link.hash === `#${section.id}`);
    if (dot) dot.style.setProperty("--dot-sec", accent);
  });

  function setCurrentSection(section) {
    if (!section) return;
    const accent = getComputedStyle(section).getPropertyValue("--sec").trim();
    document.documentElement.style.setProperty("--active-sec", accent);
    dots.forEach((link) => {
      if (link.hash === `#${section.id}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });

    const sectionIndex = sections.indexOf(section);
    const nearestNavLink = navLinks
      .map((link) => ({ link, index: sections.findIndex((item) => `#${item.id}` === link.hash) }))
      .filter((entry) => entry.index >= 0 && entry.index <= sectionIndex)
      .sort((a, b) => b.index - a.index)[0]?.link;

    navLinks.forEach((link) => {
      if (link === nearestNavLink) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function updateFromScroll() {
    const marker = (document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0) + 32;
    const current = sections.filter((section) => section.getBoundingClientRect().top <= marker).at(-1);
    setCurrentSection(current || sections[0]);
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
    const progressBar = document.querySelector("#scrollProgress");
    if (progressBar) progressBar.style.width = `${progress * 100}%`;
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(() => updateFromScroll(), {
      rootMargin: "-100px 0px -62% 0px",
      threshold: 0
    });
    sections.forEach((section) => observer.observe(section));
  }

  let scheduled = false;
  window.addEventListener("scroll", () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(() => {
      updateFromScroll();
      scheduled = false;
    });
  }, { passive: true });
  window.addEventListener("resize", updateFromScroll);
  updateFromScroll();
}

function setupAos() {
  if (!window.AOS || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("aos-enabled");
  window.AOS.init({ once: true, duration: 700, offset: 70, easing: "ease-out-cubic" });
}

function updateChartColors() {
  if (!venomChart) return;
  const section = document.querySelector("#venomChart")?.closest("[data-section]");
  if (!section) return;
  const styles = getComputedStyle(section);
  const accent = styles.getPropertyValue("--sec").trim();
  const ink = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim();

  venomChart.data.datasets[0].backgroundColor = accent;
  venomChart.data.datasets[0].borderColor = accent;
  venomChart.options.plugins.legend.labels.color = ink;
  venomChart.options.scales.x.ticks.color = ink;
  venomChart.options.scales.x.title.color = ink;
  venomChart.options.scales.y.ticks.color = ink;
  venomChart.options.scales.y.title.color = ink;
  venomChart.update("none");
}

function setupChart() {
  const canvas = document.querySelector("#venomChart");
  if (!(canvas instanceof HTMLCanvasElement) || typeof window.Chart !== "function") return;
  const section = canvas.closest("[data-section]");
  if (!section) return;
  const styles = getComputedStyle(section);
  const accent = styles.getPropertyValue("--sec").trim();
  const ink = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim();

  venomChart = new window.Chart(canvas, {
    type: "bar",
    data: {
      labels: ["Sample 1", "Sample 2", "Sample 3", "Sample 4"],
      datasets: [{
        label: "Sample venom yield (mg) — replace with real data",
        data: [0.06, 0.11, 0.15, 0.09],
        backgroundColor: accent,
        borderColor: accent,
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { display: true, labels: { color: ink } },
        tooltip: { callbacks: { label: (context) => `${context.parsed.y} mg (sample data)` } }
      },
      scales: {
        x: { title: { display: true, text: "Sample", color: ink }, ticks: { color: ink } },
        y: { beginAtZero: true, title: { display: true, text: "Yield (mg)", color: ink }, ticks: { color: ink } }
      }
    }
  });
}

startTyping();
setupNavigation();
setupProjectFilters();
setupCertificationFilters();
setupDialogs();
setupContactForm();
setupChart();
setupSectionTracking();
setupAos();
