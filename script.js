"use strict";

const roleLines = [
  "Agricultural Entomologist",
  "Bee Venom and Apiculture Researcher",
  "Insect-Based Waste Innovator",
  "Agriculture Extension Intern"
];

const projectDetails = {
  bee: {
    eyebrow: "Honeybee Research Institute, NARC, Islamabad · Summer 2024",
    title: "Bee Venom: Collection and Effect on Honeybees",
    body: [
      ["Objectives", "Identify a collection interval that delivers high venom yield with low bee mortality, and study honeybee behaviour during collection to improve methods."],
      ["Innovation", "Replaced traditional manual extraction with electric stimulation, a more efficient and less harmful method that balances venom output with colony welfare amid concerns about bee decline."],
      ["Outcomes", "Established an electric-stimulation protocol with a peak yield of 0.15 mg at 45-minute intervals and only 5–15 bees lost."],
      ["Honeybee health", "Developed recommendations for monitoring honeybee health during venom collection."],
      ["Commercialisation", "Drafted strategies for apitoxin applications in therapeutic and cosmetic industries."],
      ["Tools and methods", "Electric stimulation collector, Apis mellifera colonies, bee-venom apparatus, and safety tools."]
    ]
  },
  waste: {
    eyebrow: "BZU Insect Ecology Lab · Nov 2024–Jul 2025",
    title: "Domestic Waste Management, Protein and Fertiliser Production",
    body: [
      ["Objective", "Convert domestic organic waste into useful products using Black Soldier Fly (Hermetia illucens)."],
      ["Method", "Processed 5–10 kg of household waste daily through insect-based bioconversion."],
      ["Results", "Reduced waste volume by 60–80% and produced sustainable insect protein and organic fertiliser for agriculture."],
      ["Tools", "Black Soldier Fly colony, rearing units, and safety apparatus."]
    ]
  },
  agri: {
    eyebrow: "Founder and Consultant · Sep 2024–Mar 2025",
    title: "Agri-Connect: Empowering the Farmers of Pakistan",
    body: [
      ["Objective", "Help small farmers access markets and share ideas and challenges."],
      ["Method", "Founded and consulted on the initiative, leading a team of 8+ members to provide farmers with digital tools for sustainable practices."],
      ["Results", "Empowered 50+ farmers and improved crop-yield efficiency by 20%."]
    ]
  },
  "bsf-forum": {
    eyebrow: "Royal Entomological Society · Virtual Student Forum · 1 Dec 2026",
    title: "Black Soldier Fly Bioconversion",
    body: [
      ["Presentation", "Shared applied research on insect-based domestic waste management."],
      ["Focus", "Organic waste reduction, protein recovery, and insect-derived fertiliser."],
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
      ["Methodology", "Examines recent advances in digital agriculture; analyses case studies where digital tools improved productivity and reduced costs; and reviews technology adoption challenges and solutions for small and large farms."],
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

function setupCounters() {
  const counters = [...document.querySelectorAll("[data-counter]")];
  if (!counters.length) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duration = 1100;

  const render = (counter, progress) => {
    const start = Number(counter.dataset.counter);
    const end = Number(counter.dataset.counterEnd);
    const suffix = counter.dataset.counterSuffix || "";
    const primary = Math.floor(start * progress);
    const range = Number.isFinite(end) ? `–${Math.floor(end * progress)}` : "";
    counter.textContent = `${primary}${range}${suffix}`;
  };

  const animate = (counter) => {
    if (counter.dataset.counterAnimated === "true") return;
    counter.dataset.counterAnimated = "true";
    if (reducedMotion) return;

    let startedAt;
    const frame = (now) => {
      startedAt ??= now;
      const progress = Math.min((now - startedAt) / duration, 1);
      render(counter, 1 - (1 - progress) ** 3);
      if (progress < 1) window.requestAnimationFrame(frame);
    };
    window.requestAnimationFrame(frame);
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animate(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.35 });
    counters.forEach((counter) => observer.observe(counter));
  } else {
    counters.forEach(animate);
  }
}

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primaryNav");
  const navContainer = toggle?.closest("nav");
  if (!toggle || !nav || !navContainer) return;

  const menuLinks = [...nav.querySelectorAll("a[href]")];
  const isMobile = () => window.matchMedia("(max-width: 760px)").matches;
  const setOpen = (open, restoreFocus = false) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
    nav.classList.toggle("is-open", open);
    if (open) menuLinks[0]?.focus();
    else if (restoreFocus) toggle.focus();
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      setOpen(false);
    }
  });
  navContainer.addEventListener("keydown", (event) => {
    if (toggle.getAttribute("aria-expanded") !== "true" || !isMobile()) return;
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false, true);
      return;
    }
    if (event.key !== "Tab") return;

    const focusable = [toggle, ...menuLinks];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  window.addEventListener("resize", () => {
    if (!isMobile() && toggle.getAttribute("aria-expanded") === "true") setOpen(false);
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
  if (!buttons.length) return;
  if (!list) throw new Error("Certification filters need a certification list.");
  if (!Array.isArray(window.portfolioCertifications)) {
    throw new Error("Certification data did not load.");
  }

  const certificationsData = [...window.portfolioCertifications].sort((a, b) => {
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

  const certifications = [...list.querySelectorAll("[data-cert-category]")];
  const activateTab = (button) => {
    const filter = button.dataset.certFilter;
    buttons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    list.setAttribute("aria-labelledby", button.id);
    certifications.forEach((certification) => {
      certification.hidden = filter !== "all" && certification.dataset.certCategory !== filter;
    });
  };

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => activateTab(button));
    button.addEventListener("keydown", (event) => {
      let nextIndex;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % buttons.length;
      else if (event.key === "ArrowLeft") nextIndex = (index - 1 + buttons.length) % buttons.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = buttons.length - 1;
      else return;
      event.preventDefault();
      buttons[nextIndex].focus();
      buttons[nextIndex].click();
    });
  });
}

function appendScientificText(target, text) {
  const scientificName = /\b(Apis mellifera|Hermetia illucens)\b/g;
  let start = 0;
  let match;
  while ((match = scientificName.exec(text)) !== null) {
    target.append(document.createTextNode(text.slice(start, match.index)));
    const emphasis = document.createElement("em");
    emphasis.textContent = match[0];
    target.append(emphasis);
    start = match.index + match[0].length;
  }
  target.append(document.createTextNode(text.slice(start)));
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
      appendScientificText(paragraph, content);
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
    const action = form.getAttribute("action") || "";
    if (!action.toLowerCase().startsWith("mailto:")) return;

    event.preventDefault();
    const recipient = action.slice("mailto:".length).trim();
    if (!recipient) {
      status.textContent = "The contact email address is not configured.";
      return;
    }

    const values = new FormData(form);
    const name = String(values.get("name") || "").trim();
    const email = String(values.get("email") || "").trim();
    const message = String(values.get("message") || "").trim();
    const subject = `Portfolio message from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = "Your email app should open with the message ready to send.";
  });
}

function setupSectionTracking() {
  const sections = [...document.querySelectorAll("[data-section]")];
  if (!sections.length) return;

  function setCurrentSection(section) {
    if (!section) return;
    const accent = getComputedStyle(section).getPropertyValue("--sec").trim();
    document.documentElement.style.setProperty("--active-sec", accent);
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

function setupThemeToggle() {
  const buttons = document.querySelectorAll(".theme-toggle");
  if (!buttons.length) return;

  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(isDark)));
    window.dispatchEvent(new Event("themechange"));
  };

  applyTheme(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const isDark = document.documentElement.dataset.theme === "dark";
      applyTheme(isDark ? "light" : "dark");
    });
  });
}

function setupResearchChart() {
  const canvas = document.querySelector("#venomChart");
  if (!canvas) return;

  const status = document.querySelector("#chartStatus");
  if (typeof Chart === "undefined") {
    if (status) status.textContent = "The interactive chart could not load. The measured peak was 0.15 mg at a 45-minute interval.";
    return;
  }

  const getColor = (property) => getComputedStyle(document.documentElement).getPropertyValue(property).trim();
  const chart = new Chart(canvas, {
    type: "bar",
    data: {
      labels: ["45-minute interval"],
      datasets: [{
        label: "Peak venom yield",
        data: [0.15],
        backgroundColor: getColor("--projects-sec"),
        borderColor: getColor("--projects-sec"),
        borderWidth: 1,
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? false : { duration: 400 },
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (context) => `${context.parsed.y.toFixed(2)} mg` } }
      },
      scales: {
        x: {
          ticks: { color: getColor("--muted") },
          grid: { display: false }
        },
        y: {
          beginAtZero: true,
          max: 0.2,
          title: { display: true, text: "Yield (mg)", color: getColor("--ink") },
          ticks: {
            stepSize: 0.05,
            color: getColor("--muted"),
            callback: (value) => `${Number(value).toFixed(2)} mg`
          },
          grid: { color: getColor("--chart-grid") }
        }
      }
    }
  });

  const updateChartColors = () => {
    chart.data.datasets[0].backgroundColor = getColor("--projects-sec");
    chart.data.datasets[0].borderColor = getColor("--projects-sec");
    chart.options.scales.x.ticks.color = getColor("--muted");
    chart.options.scales.y.title.color = getColor("--ink");
    chart.options.scales.y.ticks.color = getColor("--muted");
    chart.options.scales.y.grid.color = getColor("--chart-grid");
    chart.update("none");
  };
  window.addEventListener("themechange", updateChartColors);
}

function setupAos() {
  if (!window.AOS || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("aos-enabled");
  window.AOS.init({ once: true, duration: 700, offset: 70, easing: "ease-out-cubic" });
}

startTyping();
setupCounters();
setupNavigation();
setupProjectFilters();
setupCertificationFilters();
setupDialogs();
setupContactForm();
setupSectionTracking();
setupThemeToggle();
setupResearchChart();
setupAos();
