(() => {
  "use strict";

  const projectDetails = [
    {
      category: "FEATURED PROJECT · APICULTURE",
      title: "Bee Venom: Collection and Uses",
      sections: [
        {
          title: "Objectives",
          items: [
            "Find the best collection interval to maximize venom yield while keeping bee mortality low.",
            "Study honeybee behaviour during collection to improve methods."
          ]
        },
        {
          title: "Methodology",
          text: "Research at HBRI, NARC, Islamabad, during a Pakistan Agricultural Research Council (PARC) summer internship in July–August 2024. The work focused on optimizing collection time and voltage for venom productivity. It also included wax moth mortality and insecticide toxicity experiments."
        },
        {
          title: "Innovation",
          items: [
            "Moved from manual extraction to electric stimulation, which is less harmful to bees and more efficient.",
            "Balances venom output with colony welfare amid global bee decline."
          ]
        },
        {
          title: "Results",
          items: [
            "Established an electric-stimulation protocol with peak yield of 0.15 mg at 45-minute intervals and only 5–15 bees lost.",
            "Supports sustainable, humane apiculture for growing therapeutic and cosmetic demand for apitoxin.",
            "Provides a basis for future optimisation studies."
          ]
        },
        {
          title: "Tools",
          text: "Apis mellifera · Electric stimulation · Collection-time and voltage optimization · Wax moth mortality and insecticide toxicity experiments"
        }
      ]
    },
    {
      category: "LAB RESEARCH",
      title: "Black Soldier Fly: A potential insect for managing kitchen bio-waste",
      sections: [
        {
          title: "Objective",
          text: "Evaluate the potential of Black Soldier Fly (Hermetia illucens L.) larvae for kitchen bio-waste management by assessing larval growth, waste reduction, bioconversion efficiency and useful byproducts."
        },
        {
          title: "Methodology",
          text: "A total of 15 kg of kitchen bio-waste (vegetable and fruit peels and food residues) was collected from seven volunteer households (H1–H7) over 15 days. The waste was ground, mixed and divided into three 5 kg ± 0.1 kg replicates. Each replicate received 600 first-instar larvae and was maintained at 30–35°C and above 60% humidity. Larval weight and residual waste were measured after 20 days."
        },
        {
          title: "Analysis",
          text: "One-way ANOVA and Tukey tests were used, with α = 0.05. The supplied method does not specify how the three replicates were allocated across the seven household sources."
        },
        {
          title: "Presentation",
          text: "Research presented at the Royal Entomological Society Virtual Forum on December 1, 2026."
        },
        {
          title: "Results",
          items: [
            "Larvae reared on H1 and H4 waste had the highest reported weights: 0.27 g ± SE and 0.26 g ± SE. H7 larvae weighed 0.09 g ± SE; the study associates stronger growth with waste richer in protein, lipids and sugars than fibrous waste.",
            "Waste reduction reached up to 74%. H4 had the lowest residual waste (2.13 kg ± SE), while H5 had the highest (3.47 kg ± SE).",
            "The larvae produced biomass reported as 40–50% protein, and the frass contained nitrogen, phosphorus and potassium (N, P, K)."
          ]
        },
        {
          title: "Sustainability & considerations",
          text: "The study describes BSF treatment as a cost-effective, eco-friendly alternative that can reduce methane emissions compared with traditional methods. Frass-quality variability, equipment requirements and regulatory gaps remain challenges for commercial scaling."
        }
      ]
    },
    {
      category: "FIELD STUDY",
      title: "Screening Mango Cultivars for Resistance to Mango Leaf Miner",
      sections: [
        { title: "Objective", text: "Evaluate mango cultivars for resistance to mango leaf miner under field conditions in Tandojam." },
        { title: "Methodology", text: "Nine cultivars—Sindhri, Sanara, Siroli, Langra, Almas, Bombay Alphonso, Began Pali, Chaunsa and Zafran—were evaluated in a randomized complete block design with three replications. Infestation, temperature and humidity were recorded weekly." },
        { title: "Results", text: "Results showed significant varietal differences in infestation." },
        { title: "Design", text: "Randomized complete block design with three replications; weekly records of leaf-miner infestation, temperature and relative humidity." }
      ]
    },
    {
      category: "SURVEY",
      title: "Dengue Surveys and Mass Rearing of Insects",
      sections: [
        { title: "Project context", text: "Dengue surveys and insect mass rearing are listed among university activities." },
        { title: "Methodology", text: "Specific methods were not included in the supplied records." },
        { title: "Results", text: "Results were not included in the supplied records." }
      ]
    },
    {
      category: "AGRICULTURE INNOVATION",
      title: "Agri-Connect: Empowering the Farmers of Pakistan",
      sections: [
        { title: "Description", text: "A comprehensive platform concept addressing challenges faced by farmers in Pakistan and promoting sustainable agriculture practices." },
        { title: "Presentation scope", text: "The presentation outlines farmer challenges, the Agri-Connect solution, its features and benefits, and an implementation strategy." },
        { title: "Period", text: "August 2024–March 2025." }
      ]
    },
    {
      category: "PROJECT MANAGEMENT CAPSTONE",
      title: "Capstone: Applying Project Management in the Real World",
      sections: [
        { title: "Objective", text: "Plan a restaurant chain's pilot rollout of tabletop menu tablets." },
        { title: "Methodology", text: "Worked through the project lifecycle: scoped requirements, negotiated with stakeholders, created documentation and planned delivery against time and budget." },
        { title: "Skills applied", text: "Stakeholder management, requirements analysis, communication and reporting." },
        { title: "Period", text: "September–December 2025." }
      ]
    }
  ];

  const articleDetails = [
    {
      category: "NEWSPAPER ARTICLE",
      title: "Digital Agriculture in Today's Scenario",
      sections: [
        { title: "Objective", text: "Explore how digital technologies make farming more efficient, sustainable and adaptive." },
        { title: "Description", text: "Precision farming, IoT monitoring and data analytics for optimizing crop production and resource use." },
        { title: "Methodology", items: ["Review of drones, AI and sensors.", "Case studies of higher productivity and lower costs.", "Adoption challenges and solutions for small and large farms."] },
        { title: "Outcome", text: "Greater farmer awareness of digital tools, better yield, less waste and sustainable practices." }
      ]
    },
    {
      category: "NEWSPAPER ARTICLE",
      title: "Frost and Agriculture in Winter",
      sections: [
        { title: "Objective", text: "Inform farmers about frost impact on winter crops and practical protection." },
        { title: "Description", text: "Types of frost damage and why frost management matters." },
        { title: "Methodology", items: ["How frost forms and affects crop physiology.", "Mulching, irrigation timing and frost-resistant varieties.", "Case studies of successful frost management."] },
        { title: "Outcome", text: "Farmers gain practical knowledge to reduce winter losses and build cold resilience." }
      ]
    },
    {
      category: "NEWSPAPER ARTICLE",
      title: "Apitoxin and Importance of Bees for Environment",
      sections: [
        { title: "Objective", text: "Educate readers on bees' role in pollination and the health and economic potential of apitoxin." },
        { title: "Description", text: "Pollination, food production, biodiversity, and medicinal and economic potential of bee venom." },
        { title: "Methodology", items: ["Ecological role of bees and crop yield.", "Scientific insights into apitoxin's medicinal properties.", "Threats to bees and conservation."] },
        { title: "Outcome", text: "Better understanding of bees' role and stronger support for bee conservation." }
      ]
    }
  ];

  const certificateCategoryTitles = {
    entomology: "Entomology & Agriculture",
    research: "Research & Science",
    conferences: "Conferences & Participation",
    ai: "AI & Programming",
    "project-data": "Project Management & Data",
    microsoft: "Microsoft & Productivity",
    leadership: "Leadership & Career",
    digital: "Digital Skills"
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const dialog = $("#detailDialog");
  const dialogBody = $("#dialogBody");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function drawIcons() {
    if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.8 } });
  }

  function addDialogSection(section) {
    const heading = document.createElement("h3");
    heading.textContent = section.title;
    dialogBody.append(heading);
    if (section.text) {
      const paragraph = document.createElement("p");
      paragraph.textContent = section.text;
      dialogBody.append(paragraph);
    }
    if (section.items) {
      const list = document.createElement("ul");
      section.items.forEach((item) => {
        const row = document.createElement("li");
        row.textContent = item;
        list.append(row);
      });
      dialogBody.append(list);
    }
  }

  function openDetail(detail) {
    if (!detail) throw new RangeError("No detail content exists for this item.");
    $("#dialogEyebrow").textContent = detail.category;
    $("#dialogTitle").textContent = detail.title;
    dialogBody.replaceChildren();
    detail.sections.forEach(addDialogSection);
    dialog.showModal();
  }

  function initTheme() {
    const button = $(".theme-toggle");
    let isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const setTheme = (dark) => {
      isDark = dark;
      document.documentElement.dataset.theme = isDark ? "dark" : "light";
      button.setAttribute("aria-pressed", String(isDark));
      button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      button.innerHTML = `<i data-lucide="${isDark ? "sun" : "moon"}" aria-hidden="true"></i>`;
      drawIcons();
      document.dispatchEvent(new CustomEvent("portfolio-theme-change"));
    };
    setTheme(isDark);
    button.addEventListener("click", () => setTheme(!isDark));
  }

  function initNavigation() {
    const toggle = $(".menu-toggle");
    const nav = $("#primaryNav");
    const closeMenu = () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
      document.body.classList.remove("menu-open");
      toggle.innerHTML = '<i data-lucide="menu" aria-hidden="true"></i>';
      drawIcons();
    };
    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
      nav.classList.toggle("is-open", isOpen);
      document.body.classList.toggle("menu-open", isOpen);
      toggle.innerHTML = `<i data-lucide="${isOpen ? "x" : "menu"}" aria-hidden="true"></i>`;
      drawIcons();
    });
    $$("a", nav).forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    if (!("IntersectionObserver" in window)) return;
    const links = $$(".primary-nav a");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          const active = link.hash === `#${entry.target.id}`;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    $$("main section[id]")
      .filter((section) => links.some((link) => link.hash === `#${section.id}`))
      .forEach((section) => observer.observe(section));
  }

  function initTyping() {
    const element = $("#typedRole");
    const phrases = [
      "Agricultural Entomology Graduate",
      "Bee Venom Researcher",
      "Integrated Pest Management Enthusiast",
      "Agriculture Extension Intern"
    ];
    if (reducedMotion.matches) return;
    let phraseIndex = 0;
    let characterIndex = phrases[0].length;
    let deleting = true;
    const type = () => {
      const phrase = phrases[phraseIndex];
      characterIndex += deleting ? -1 : 1;
      element.textContent = phrase.slice(0, characterIndex);
      let delay = deleting ? 38 : 62;
      if (!deleting && characterIndex === phrase.length) {
        deleting = true;
        delay = 1450;
      } else if (deleting && characterIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 260;
      }
      window.setTimeout(type, delay);
    };
    window.setTimeout(type, 1800);
  }

  function initProjects() {
    $$(".project-open").forEach((button) => {
      button.addEventListener("click", () => openDetail(projectDetails[Number(button.dataset.project)]));
    });
    $$("[data-project-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.projectFilter;
        $$("[data-project-filter]").forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        $$(".project-card").forEach((card) => {
          card.hidden = filter !== "all" && card.dataset.projectCategory !== filter;
        });
      });
    });
  }

  function initArticles() {
    $$(".article-open").forEach((button) => {
      button.addEventListener("click", () => openDetail(articleDetails[Number(button.dataset.article)]));
    });
    $$("[data-original-article]").forEach((link) => {
      link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");
        if (href && href !== "#" && !href.includes("[ADD_ORIGINAL_URL]")) return;
        event.preventDefault();
        openDetail({
          category: "NEWSPAPER ARTICLE",
          title: articleDetails[Number(link.dataset.originalArticle)].title,
          sections: [{ title: "Original article", text: "Add the article's original URL in index.html to enable this link." }]
        });
      });
    });
  }

  function initDialogs() {
    $$(".dialog-close").forEach((button) => button.addEventListener("click", () => button.closest("dialog").close()));
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  }

  function initCounters() {
    const counters = $$("[data-counter][data-count]");
    if (!counters.length || reducedMotion.matches || !("IntersectionObserver" in window)) return;
    counters.forEach((counter) => {
      const target = Number(counter.dataset.count);
      const suffix = counter.dataset.suffix || "";
      counter.textContent = `0${suffix}`;
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const startedAt = performance.now();
          const update = (now) => {
            const progress = Math.min((now - startedAt) / 1100, 1);
            const value = Math.round(target * (1 - (1 - progress) ** 3));
            counter.textContent = `${value.toLocaleString()}${suffix}`;
            if (progress < 1) requestAnimationFrame(update);
          };
          requestAnimationFrame(update);
          observer.unobserve(counter);
        });
      }, { threshold: 0.55 });
      observer.observe(counter);
    });
  }

  function renderCertificates(category, expanded = false) {
    if (!Array.isArray(window.portfolioCertifications)) {
      throw new Error("Certification data failed to load from assets/portfolio-certifications.js.");
    }
    const selected = window.portfolioCertifications.filter((item) => item.category === category);
    if (!selected.length) return;
    const list = $("#certificateList");
    const visibleItems = expanded ? selected : selected.slice(0, 5);
    $("#certificateCategoryTitle").textContent = `${certificateCategoryTitles[category]} (${selected.length})`;
    list.replaceChildren();
    visibleItems.forEach((credential) => {
      const item = document.createElement("li");
      const heading = document.createElement("h4");
      heading.textContent = credential.title;
      const metadata = document.createElement("p");
      const dates = [credential.startedOn, credential.finishedOn].filter(Boolean).join(" – ");
      metadata.textContent = [credential.authority, dates].filter(Boolean).join(" · ");
      item.append(heading, metadata);
      if (credential.url) {
        const verificationUrl = new URL(credential.url);
        if (verificationUrl.protocol !== "https:") {
          throw new Error(`Unsupported verification URL for ${credential.title}.`);
        }
        const verify = document.createElement("a");
        verify.href = verificationUrl.href;
        verify.target = "_blank";
        verify.rel = "noopener noreferrer";
        verify.textContent = "Verify credential";
        verify.setAttribute("aria-label", `Verify ${credential.title}`);
        item.append(verify);
      }
      list.append(item);
    });
    const expand = $("#certificateExpand");
    expand.hidden = selected.length <= 5;
    expand.setAttribute("aria-expanded", String(expanded));
    expand.innerHTML = `${expanded ? "Show fewer" : "Show all listed credentials"} <i data-lucide="${expanded ? "chevron-up" : "chevron-down"}" aria-hidden="true"></i>`;
    drawIcons();
  }

  function initCertificates() {
    let currentCategory = "entomology";
    let expanded = false;
    renderCertificates(currentCategory);
    $$("[data-certificate-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        currentCategory = button.dataset.certificateFilter;
        expanded = false;
        $$("[data-certificate-filter]").forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        renderCertificates(currentCategory);
      });
    });
    $("#certificateExpand").addEventListener("click", () => {
      expanded = !expanded;
      renderCertificates(currentCategory, expanded);
    });
  }

  function initChart() {
    const canvas = $("#venomChart");
    if (!canvas) return;
    if (!window.Chart) {
      canvas.hidden = true;
      $("#chartFallback").hidden = false;
      return;
    }
    const rootStyles = getComputedStyle(document.documentElement);
    const chart = new Chart(canvas, {
      type: "bar",
      data: {
        labels: ["15 min", "30 min", "45 min", "60 min"],
        datasets: [{
          label: "Sample yield (mg)",
          data: [0.06, 0.11, 0.15, 0.12],
          backgroundColor: rootStyles.getPropertyValue("--secondary").trim(),
          borderRadius: 5,
          maxBarThickness: 42
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: reducedMotion.matches ? false : { duration: 650 },
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: (context) => ` Sample yield: ${context.parsed.y.toFixed(2)} mg (illustrative)` } }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: rootStyles.getPropertyValue("--text-muted").trim(), font: { size: 10 } }
          },
          y: {
            beginAtZero: true,
            max: 0.18,
            title: { display: true, text: "Yield (mg)", color: rootStyles.getPropertyValue("--text-muted").trim(), font: { size: 10 } },
            grid: { color: rootStyles.getPropertyValue("--border").trim() },
            ticks: { color: rootStyles.getPropertyValue("--text-muted").trim(), stepSize: 0.05, font: { size: 9 } }
          }
        }
      }
    });
    document.addEventListener("portfolio-theme-change", () => {
      const styles = getComputedStyle(document.documentElement);
      const text = styles.getPropertyValue("--text-muted").trim();
      chart.options.scales.x.ticks.color = text;
      chart.options.scales.y.ticks.color = text;
      chart.options.scales.y.title.color = text;
      chart.options.scales.y.grid.color = styles.getPropertyValue("--border").trim();
      chart.data.datasets[0].backgroundColor = styles.getPropertyValue("--secondary").trim();
      chart.update();
    });
  }

  function initContactForm() {
    const form = $("#contactForm");
    const status = $("#formStatus");
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      if (form.action.includes("[FORMSPREE_ID]")) {
        status.textContent = "Form setup needed: replace [FORMSPREE_ID] in index.html to enable message delivery.";
        return;
      }
      const submit = $('button[type="submit"]', form);
      submit.disabled = true;
      status.textContent = "Sending your message…";
      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });
        if (!response.ok) throw new Error(`Form service returned ${response.status}`);
        form.reset();
        status.textContent = "Thank you — your message has been sent.";
      } catch (error) {
        console.error("Contact form submission failed:", error);
        status.textContent = "Your message could not be sent. Please check the address and try again.";
      } finally {
        submit.disabled = false;
      }
    });
  }

  function initAos() {
    if (!window.AOS || reducedMotion.matches) return;
    window.AOS.init({ duration: 650, easing: "ease-out-cubic", once: true, offset: 45 });
    document.body.classList.add("aos-ready");
  }

  function init() {
    $("#year").textContent = new Date().getFullYear();
    drawIcons();
    initTheme();
    initNavigation();
    initTyping();
    initProjects();
    initArticles();
    initDialogs();
    initCounters();
    initCertificates();
    initChart();
    initContactForm();
    initAos();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
