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
      title: "Sustainable Waste Management with Black Soldier Fly",
      sections: [
        { title: "Objective", text: "Process domestic waste with Black Soldier Fly and produce outputs for agriculture." },
        { title: "Methodology", text: "Domestic waste processing with Black Soldier Fly at the BZU Insect Ecology Lab from November 2024 to June 2025." },
        { title: "Results", text: "Processed 5–10 kg of domestic waste daily, achieving 60–80% waste-volume reduction; produced BSF protein and organic fertilizer for agriculture." },
        { title: "Tools", text: "[ADD DETAILS]" }
      ]
    },
    {
      category: "FIELD STUDY",
      title: "Screening Mango Cultivars for Resistance to Mango Leaf Miner",
      sections: [
        { title: "Objective", text: "Evaluate mango cultivars for resistance to mango leaf miner under field conditions in Tandojam." },
        { title: "Methodology", text: "Nine cultivars—Sindhri, Sanara, Siroli, Langra, Almas, Bombay Alphonso, Began Pali, Chaunsa and Zafran—were evaluated in a randomized complete block design with three replications. Infestation, temperature and humidity were recorded weekly." },
        { title: "Results", text: "Results showed significant varietal differences in infestation." },
        { title: "Tools", text: "[ADD DETAILS]" }
      ]
    },
    {
      category: "SURVEY",
      title: "Dengue Surveys and Mass Rearing of Insects",
      sections: [
        { title: "Objective", text: "[ADD DETAILS]" },
        { title: "Methodology", text: "[ADD DETAILS]" },
        { title: "Results", text: "[ADD DETAILS]" },
        { title: "Tools", text: "[ADD DETAILS]" }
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

  const certificateCategories = {
    entomology: {
      title: "Entomology & Agriculture",
      items: [
        ["Bugs 101: Insect-Human Interactions", "University of Alberta"],
        ["Pest & Disease Management and Risks to Crop Production", "University of Illinois Urbana-Champaign"],
        ["Sustainable Agricultural Land Management", "University of Florida"],
        ["Agriculture, Economics and Nature", "University of Western Australia"],
        ["Understanding Plants Part 2", "Tel Aviv University"],
        ["Regenerative Agriculture: A Way to Net Zero", "Youth Nexus Pakistan"],
        ["IoT Enabled Farming", "EDUCBA"],
        ["Introduction to project FarmVibes.AI", "Microsoft"],
        ["Pesticide Management and Child Labour Prevention", "FAO"],
        ["Pesticide Registration Toolkit", "FAO"],
        ["Working with a National Plant Protection Organization", "FAO"],
        ["Introduction to Dengue", "WHO / OpenWHO"],
        ["Importance of Regenerative Agriculture to Business Transformation", "LinkedIn Learning"]
      ]
    },
    research: {
      title: "Research",
      items: [
        ["Statistical Analysis of Data for Researchers", "HEC Pakistan"],
        ["Understanding Research Methods", "SOAS"],
        ["Research Design", "University of North Texas"],
        ["Research for Impact", "Oxfam"],
        ["Perimeter of the Web of Science Core Collection", "Clarivate"]
      ]
    },
    conferences: {
      title: "Conferences & Workshops",
      items: [
        ["4th International Conference on Bee Pollination and Conservation", "MNS University of Agriculture, Multan", "Jun 2024"],
        ["RNA Modification Detection and Real-Time Sequencing webinars", "Technology Networks"],
        ["Climate Change Mitigation and Adaptation", "Youth Nexus Pakistan"],
        ["Climate Justice and Prophetic Traditions", "Youth Nexus Pakistan"],
        ["11th International Youth Conference certificate", "[ADD ISSUER]"],
        ["12th International Youth Conference certificate", "[ADD ISSUER]"]
      ]
    },
    ai: {
      title: "AI & Programming",
      items: [
        ["AI For Everyone", "DeepLearning.AI"],
        ["Generative AI Application Developer Certificate", "ULEFUSA"],
        ["Code in Place", "Stanford University"],
        ["Probability for AI", "Stanford University"],
        ["Introduction to Microsoft 365 Copilot", "Microsoft"],
        ["Explore AI for All", "Microsoft"]
      ]
    },
    "project-data": {
      title: "Project Management & Data",
      items: [
        ["Google Project Management series · 8 courses, including Capstone and Agile", "Google / Coursera"],
        ["Foundations: Data, Data Everywhere", "Google / Coursera"],
        ["Ask Questions to Make Data-Driven Decisions", "Google / Coursera"],
        ["Google Agile Essentials", "Google / Coursera"]
      ]
    },
    microsoft: {
      title: "Microsoft & Productivity",
      items: [
        ["Microsoft 365 Fundamentals Specialization", "Microsoft / Coursera"],
        ["Master Microsoft Office 365 and Power Platform", "Coursera"],
        ["Work Smarter with Word, Excel, PowerPoint", "Microsoft / Coursera"],
        ["Power Platform and Power BI courses", "Microsoft"],
        ["Azure and Microsoft Entra fundamentals", "Microsoft"],
        ["Teams Toolkit development modules", "Microsoft"],
        ["30+ Microsoft Learn and Coursera modules", "Microsoft Learn / Coursera"]
      ]
    },
    leadership: {
      title: "Leadership & Career",
      items: [
        ["Amal Academy Pre-Career Fellowship · Batch 329", "Amal Academy"],
        ["Aspire Institute Graduation and AI Integrated Leadership Program", "Aspire Institute"],
        ["Climate Leader Student English Program", "Global Mentorship Initiative"],
        ["NYCCC Fellowship 2.0", "Native Youth Club for Climate Change"],
        ["English for Career Development", "U.S. Department of State"],
        ["Write Professional Emails in English", "Georgia Tech"],
        ["The Science of Compassion", "LinkedIn Learning"],
        ["Nestlé e-learning certificates", "Nestlé"]
      ]
    },
    digital: {
      title: "Digital Skills",
      items: [
        ["Creative Writing and Freelancing", "Virtual University / DigiSkills.pk"],
        ["SEO with Squarespace", "Coursera"]
      ]
    }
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
    const selected = certificateCategories[category];
    if (!selected) return;
    const list = $("#certificateList");
    const visibleItems = expanded ? selected.items : selected.items.slice(0, 5);
    $("#certificateCategoryTitle").textContent = selected.title;
    list.replaceChildren();
    visibleItems.forEach(([title, issuer, date]) => {
      const item = document.createElement("li");
      const heading = document.createElement("h4");
      heading.textContent = title;
      const metadata = document.createElement("p");
      metadata.textContent = `${issuer} · ${date || "[ADD DATE]"}`;
      item.append(heading, metadata);
      list.append(item);
    });
    const expand = $("#certificateExpand");
    expand.hidden = selected.items.length <= 5;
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
