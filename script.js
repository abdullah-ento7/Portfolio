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
            "Study honeybee behavioural responses during collection to improve methods."
          ]
        },
        {
          title: "Innovation",
          items: [
            "Moved from traditional manual extraction to electric stimulation, which is less harmful to bees and more efficient.",
            "Balances higher venom output with colony welfare, responding to global concerns about bee decline."
          ]
        },
        {
          title: "Outcomes",
          items: [
            "Established an electric-stimulation protocol with peak yield of 0.15 mg at 45-minute intervals, with only 5-15 bees lost.",
            "Supports sustainable apiculture and humane harvesting for the growing therapeutic and cosmetic demand for apitoxin.",
            "Improves understanding of the physiological effects of collection methods for future optimisation."
          ]
        },
        {
          title: "Tools used",
          text: "Electric-stimulation collector · Honeybee colony · Collection interval records · Venom-yield measurements"
        }
      ]
    },
    {
      category: "FIELD STUDY",
      title: "Pest Incidence Survey in Rice",
      sections: [
        { title: "Objective", text: "Survey the incidence and distribution of insect pests across selected rice fields and crop growth stages." },
        { title: "Methodology", text: "[ADD survey locations, sampling schedule, sampling unit and identification method.]" },
        { title: "Results", text: "[ADD verified pest observations and key findings.]" },
        { title: "Tools used", text: "[ADD field scouting tools, identification keys and analysis software.]" }
      ]
    },
    {
      category: "LAB RESEARCH",
      title: "Efficacy of Neem-Based Biopesticide on Aphids",
      sections: [
        { title: "Objective", text: "Assess the efficacy of a neem-based biopesticide against aphids and its potential role in integrated pest management." },
        { title: "Methodology", text: "[ADD aphid species, neem treatment concentrations, controls, replication and assessment period.]" },
        { title: "Results", text: "[ADD verified treatment results and statistical analysis.]" },
        { title: "Tools used", text: "[ADD laboratory equipment, materials and statistical software.]" }
      ]
    },
    {
      category: "SURVEY",
      title: "Pollinator Diversity in Mustard Fields",
      sections: [
        { title: "Objective", text: "Document pollinator diversity and visitation patterns in flowering mustard fields." },
        { title: "Methodology", text: "[ADD survey sites, observation windows, transect or sampling protocol, and identification method.]" },
        { title: "Results", text: "[ADD verified pollinator observations and findings.]" },
        { title: "Tools used", text: "[ADD field equipment, identification references and analysis tools.]" }
      ]
    }
  ];

  const articleDetails = [
    {
      category: "NEWSPAPER ARTICLE",
      title: "Digital Agriculture in Today's Scenario",
      sections: [
        { title: "Objective", text: "Explore how digital technologies make farming more efficient, sustainable and adaptive." },
        { title: "Description", text: "Covers precision farming, IoT-based monitoring and data analytics for optimizing crop production and resource use." },
        { title: "Methodology", items: ["Review of drones, AI and sensors.", "Case studies of improved productivity and lower costs.", "Adoption challenges and solutions for small and large farms."] },
        { title: "Outcome", text: "Greater farmer awareness of digital tools, leading to better yield, less waste and sustainable practices." }
      ]
    },
    {
      category: "NEWSPAPER ARTICLE",
      title: "Frost and Agriculture in Winter",
      sections: [
        { title: "Objective", text: "Inform farmers about frost impact on winter crops and give practical protection strategies." },
        { title: "Description", text: "Explains the types of frost damage and why frost management matters for sustaining productivity." },
        { title: "Methodology", items: ["How frost forms and affects crop physiology.", "Protective measures: mulching, irrigation timing, frost-resistant varieties.", "Case studies of successful frost management."] },
        { title: "Outcome", text: "Farmers gain practical knowledge to reduce winter crop losses and build resilience to cold weather." }
      ]
    },
    {
      category: "NEWSPAPER ARTICLE",
      title: "Apitoxin and Importance of Bees for Environment",
      sections: [
        { title: "Objective", text: "Educate readers on the ecological role of bees in pollination and the health and economic potential of apitoxin." },
        { title: "Description", text: "Covers pollination, food production and biodiversity, plus the medicinal and economic potential of bee venom." },
        { title: "Methodology", items: ["Ecological role of bees and impact on crop yield.", "Scientific insights into apitoxin's medicinal properties.", "Threats to bee populations and conservation efforts."] },
        { title: "Outcome", text: "Better understanding of bees' role in environmental health and agriculture, and stronger support for bee conservation." }
      ]
    }
  ];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const dialog = $("#detailDialog");
  const dialogBody = $("#dialogBody");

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
    $("#dialogEyebrow").textContent = detail.category;
    $("#dialogTitle").textContent = detail.title;
    dialogBody.replaceChildren();
    detail.sections.forEach(addDialogSection);
    dialog.showModal();
  }

  function initTheme() {
    const button = $(".theme-toggle");
    let savedTheme = null;
    try {
      savedTheme = localStorage.getItem("portfolio-theme");
    } catch (error) {
      // Storage can be unavailable in private browsing; the in-memory toggle still works.
    }
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
    const setTheme = (isDark, persist) => {
      document.body.classList.toggle("theme-dark", isDark);
      button.setAttribute("aria-pressed", String(isDark));
      button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      button.innerHTML = `<i data-lucide="${isDark ? "sun" : "moon"}" aria-hidden="true"></i>`;
      drawIcons();
      if (persist) {
        try {
          localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
        } catch (error) {
          // Keep the selected theme for this page view if storage is unavailable.
        }
      }
    };
    setTheme(savedTheme ? savedTheme === "dark" : prefersDark, false);
    button.addEventListener("click", () => setTheme(!document.body.classList.contains("theme-dark"), true));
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

    const sections = $$("main section[id]");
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
    sections.forEach((section) => observer.observe(section));
  }

  function initTyping() {
    const element = $("#typedRole");
    const phrases = [
      "Agricultural Entomology Student",
      "Integrated Pest Management Enthusiast",
      "Future Crop Protection Scientist"
    ];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
    $$(".original-link").forEach((link) => link.addEventListener("click", (event) => {
      event.preventDefault();
      openDetail({
        category: "LINK PLACEHOLDER",
        title: "Read the original article",
        sections: [{ title: "Add the source link", text: "Replace this placeholder link with the newspaper's public article URL before publishing." }]
      });
    }));
  }

  function initDialogs() {
    $$(".dialog-close").forEach((button) => button.addEventListener("click", () => button.closest("dialog").close()));
    [dialog, $("#lightbox")].forEach((item) => {
      item.addEventListener("click", (event) => {
        if (event.target === item) item.close();
      });
    });
    const lightbox = $("#lightbox");
    $$(".gallery-item").forEach((button) => {
      button.addEventListener("click", () => {
        const image = $("img", lightbox);
        image.src = button.dataset.image;
        image.alt = $("img", button).alt;
        $(".lightbox-caption", lightbox).innerHTML = "";
        const commonName = document.createElement("span");
        commonName.textContent = button.dataset.caption;
        const speciesPill = document.createElement("span");
        speciesPill.className = "species-pill";
        const latinName = document.createElement("em");
        latinName.textContent = button.dataset.latin;
        speciesPill.append(latinName);
        $(".lightbox-caption", lightbox).append(commonName, speciesPill);
        lightbox.showModal();
      });
    });
    lightbox.addEventListener("close", () => {
      $("img", lightbox).removeAttribute("src");
    });
  }

  function initCounters() {
    const counters = $$("[data-counter][data-count]");
    if (!counters.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = Number(entry.target.dataset.count);
        const startedAt = performance.now();
        const duration = 1100;
        const update = (now) => {
          const progress = Math.min((now - startedAt) / duration, 1);
          entry.target.textContent = Math.round(target * (1 - (1 - progress) ** 3)).toLocaleString();
          if (progress < 1) requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
        observer.unobserve(entry.target);
      });
    }, { threshold: .55 });
    counters.forEach((counter) => observer.observe(counter));
  }

  function initSkills() {
    $$(".skill-track i").forEach((bar) => {
      const level = Math.max(0, Math.min(100, Number(bar.dataset.level) || 0));
      bar.style.setProperty("--level", level);
    });
    const skills = $$(".skill-column");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .2 });
    skills.forEach((skill) => observer.observe(skill));
  }

  function initChart() {
    const canvas = $("#venomChart");
    if (!canvas) return;
    if (!window.Chart) {
      canvas.hidden = true;
      $("#chartFallback").hidden = false;
      return;
    }
    const styles = getComputedStyle(document.body);
    const textColor = styles.getPropertyValue("--text-muted").trim();
    const gridColor = styles.getPropertyValue("--border").trim();
    const barColor = styles.getPropertyValue("--secondary").trim();
    const chart = new Chart(canvas, {
      type: "bar",
      data: {
        labels: ["15 min", "30 min", "45 min", "60 min"],
        datasets: [{
          label: "Sample yield (mg)",
          data: [0.06, 0.11, 0.15, 0.12],
          backgroundColor: barColor,
          borderRadius: 5,
          maxBarThickness: 42
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 700 },
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: (context) => ` Sample yield: ${context.parsed.y.toFixed(2)} mg (illustrative)` } }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: textColor, font: { size: 10 } } },
          y: {
            beginAtZero: true,
            max: 0.18,
            title: { display: true, text: "Yield (mg)", color: textColor, font: { size: 10 } },
            grid: { color: gridColor },
            ticks: { color: textColor, stepSize: 0.05, font: { size: 9 } }
          }
        }
      }
    });
    const themeButton = $(".theme-toggle");
    themeButton.addEventListener("click", () => {
      window.setTimeout(() => {
        const updated = getComputedStyle(document.body);
        chart.options.scales.x.ticks.color = updated.getPropertyValue("--text-muted").trim();
        chart.options.scales.y.ticks.color = updated.getPropertyValue("--text-muted").trim();
        chart.options.scales.y.title.color = updated.getPropertyValue("--text-muted").trim();
        chart.options.scales.y.grid.color = updated.getPropertyValue("--border").trim();
        chart.data.datasets[0].backgroundColor = updated.getPropertyValue("--secondary").trim();
        chart.update();
      }, 0);
    });
  }

  function initContactForm() {
    const form = $("#contactForm");
    const status = $("#formStatus");
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      if (form.action.includes("YOUR_FORM_ID")) {
        status.textContent = "Form setup needed: replace YOUR_FORM_ID in index.html to enable message delivery.";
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
        status.textContent = "Your message could not be sent. Please email Abdullah directly.";
      } finally {
        submit.disabled = false;
      }
    });
  }

  function initAos() {
    if (!window.AOS || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
    initSkills();
    initChart();
    initContactForm();
    initAos();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
