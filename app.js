import { AGENCY_CONFIG, PRICING_PLANS, CATEGORIES } from "./data/categories.js";

let activeCategoryId = CATEGORIES[0].id;
let activeBlogFilter = CATEGORIES[0].id;

// Simple stateful appointment booking flow for the live AI demo
let bookingState = {
  step: null, // null | "name" | "phone" | "service" | "slot"
  data: { name: "", phone: "", service: "", slot: "" },
};

const els = {
  brandName: document.getElementById("brand-name"),
  heroBadge: document.getElementById("hero-badge"),
  heroTitle: document.getElementById("hero-title"),
  heroDesc: document.getElementById("hero-desc"),
  heroStats: document.getElementById("hero-stats"),
  heroHighlights: document.getElementById("hero-highlights"),
  heroOwner: document.getElementById("hero-owner"),
  categoryGrid: document.getElementById("category-grid"),
  demoHeading: document.getElementById("demo-heading"),
  quickPrompts: document.getElementById("quick-prompts"),
  chatAssistantName: document.getElementById("chat-assistant-name"),
  chatClinicName: document.getElementById("chat-clinic-name"),
  chatMessages: document.getElementById("chat-messages"),
  chatForm: document.getElementById("chat-form"),
  chatInput: document.getElementById("chat-input"),
  pricingGrid: document.getElementById("pricing-grid"),
  blogFilters: document.getElementById("blog-filters"),
  blogGrid: document.getElementById("blog-grid"),
  contactLinkedin: document.getElementById("contact-linkedin"),
  contactLinkedinName: document.getElementById("contact-linkedin-name"),
  contactLinkedinUrl: document.getElementById("contact-linkedin-url"),
  contactEmail: document.getElementById("contact-email"),
  contactEmailAddr: document.getElementById("contact-email-addr"),
  footerYear: document.getElementById("footer-year"),
  footerBrand: document.getElementById("footer-brand"),
  footerOwner: document.getElementById("footer-owner"),
  footerLinkedin: document.getElementById("footer-linkedin"),
  footerEmail: document.getElementById("footer-email"),
  blogModal: document.getElementById("blog-modal"),
  modalCloseBtn: document.getElementById("modal-close-btn"),
  modalCloseBackdrop: document.getElementById("modal-close-backdrop"),
  modalCtaBtn: document.getElementById("modal-cta-btn"),
  modalCategory: document.getElementById("modal-category"),
  modalTitle: document.getElementById("modal-title"),
  modalMeta: document.getElementById("modal-meta"),
  modalBody: document.getElementById("modal-body"),
  vapiStatus: document.getElementById("vapi-status"),
  vapiCallBtn: document.getElementById("vapi-call-btn"),
  floatingPanel: document.getElementById("floating-chat-panel"),
  floatingLauncher: document.getElementById("floating-launcher"),
  floatingCloseBtn: document.getElementById("floating-close-btn"),
  floatingVoiceBtn: document.getElementById("floating-voice-btn"),
  openWidgetBtn: document.getElementById("open-widget-btn"),
  navToggle: document.getElementById("nav-toggle"),
  navLinks: document.getElementById("nav-links"),
};

let vapiInstance = null;
let vapiCallActive = false;

function getActiveCategory() {
  return CATEGORIES.find((c) => c.id === activeCategoryId) || CATEGORIES[0];
}

function renderAgencyInfo() {
  els.brandName.textContent = AGENCY_CONFIG.brandName;
  els.heroOwner.textContent = AGENCY_CONFIG.ownerName;

  els.contactLinkedin.href = AGENCY_CONFIG.linkedinUrl;
  els.contactLinkedinName.textContent = AGENCY_CONFIG.ownerName;
  els.contactLinkedinUrl.textContent = AGENCY_CONFIG.linkedinHandle;

  els.contactEmail.href = `mailto:${AGENCY_CONFIG.email}`;
  els.contactEmailAddr.textContent = AGENCY_CONFIG.email;

  els.footerYear.textContent = new Date().getFullYear();
  els.footerBrand.textContent = AGENCY_CONFIG.brandName;
  els.footerOwner.textContent = AGENCY_CONFIG.ownerName;
  els.footerLinkedin.href = AGENCY_CONFIG.linkedinUrl;
  els.footerEmail.href = `mailto:${AGENCY_CONFIG.email}`;
}

function renderHero() {
  const cat = getActiveCategory();
  document.documentElement.style.setProperty("--primary", cat.accentColor);

  els.heroBadge.textContent = `${cat.icon} ${cat.name}`;
  els.heroTitle.textContent = cat.tagline;
  els.heroDesc.textContent = cat.description;

  els.heroStats.innerHTML = cat.stats
    .map(
      (s) => `
      <div class="stat-item">
        <strong>${s.value}</strong>
        <span>${s.label}</span>
      </div>`
    )
    .join("");

  els.heroHighlights.innerHTML = cat.highlights.map((item) => `<li>${item}</li>`).join("");
}

function renderCategories() {
  els.categoryGrid.innerHTML = CATEGORIES.map((cat) => {
    const isActive = cat.id === activeCategoryId;
    return `
      <button type="button" class="category-card ${isActive ? "active" : ""}" data-category-id="${cat.id}">
        <div class="category-top">
          <span class="category-icon">${cat.icon}</span>
          <span class="category-badge">${cat.badge}</span>
        </div>
        <h3>${cat.name}</h3>
        <p>${cat.tagline}</p>
      </button>
    `;
  }).join("");

  els.categoryGrid.querySelectorAll("[data-category-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategoryId = btn.dataset.categoryId;
      activeBlogFilter = activeCategoryId;
      renderAllDynamicSections();
    });
  });
}

function renderPricing() {
  els.pricingGrid.innerHTML = PRICING_PLANS.map(
    (plan) => `
    <article class="price-card ${plan.popular ? "popular" : ""}">
      <span class="price-badge">${plan.badge}</span>
      <h3>${plan.name}</h3>
      <div class="price-amount">$${plan.price}<span>${plan.period}</span></div>
      <p class="price-desc">${plan.description}</p>
      <ul class="price-features">
        ${plan.features.map((f) => `<li>${f}</li>`).join("")}
      </ul>
      <a href="#contact" class="btn ${plan.popular ? "btn-primary" : "btn-outline"}">${plan.ctaText}</a>
    </article>
  `
  ).join("");
}

function appendMessage(text, sender = "bot") {
  const div = document.createElement("div");
  div.className = `msg msg-${sender}`;
  div.textContent = text;
  els.chatMessages.appendChild(div);
  els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
}

function openFloatingChat() {
  if (els.floatingPanel) {
    els.floatingPanel.hidden = false;
    els.chatInput?.focus();
  }
}

function closeFloatingChat() {
  if (els.floatingPanel) {
    els.floatingPanel.hidden = true;
  }
}

function findKnowledgeMatch(lower, knowledgeBase) {
  let bestItem = null;
  let bestScore = 0;

  for (const item of knowledgeBase) {
    for (const kw of item.keywords) {
      const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const exactRegex = new RegExp(`\\b${escaped}\\b`, "i");
      if (exactRegex.test(lower)) {
        // Prefer exact & longer multi-word matches (e.g. "booking hour" > "hour")
        const score = kw.length + 100;
        if (score > bestScore) {
          bestScore = score;
          bestItem = item;
        }
      } else if (lower.includes(kw)) {
        const score = kw.length;
        if (score > bestScore) {
          bestScore = score;
          bestItem = item;
        }
      }
    }
  }
  return bestItem;
}

function resetDemoChat() {
  const cat = getActiveCategory();
  bookingState = { step: null, data: { name: "", phone: "", service: "", slot: "" } };

  els.demoHeading.textContent = `Meet ${AGENCY_CONFIG.brandName} AI — Live Chat & Voice`;
  els.chatAssistantName.textContent = `${AGENCY_CONFIG.brandName} AI`;
  els.chatClinicName.textContent = cat.aiDemo.clinicName;
  els.chatMessages.innerHTML = "";
  appendMessage(cat.aiDemo.welcomeMessage, "bot");

  els.quickPrompts.innerHTML = cat.aiDemo.quickPrompts
    .map((p) => `<button type="button" class="prompt-chip">${p}</button>`)
    .join("");

  els.quickPrompts.querySelectorAll(".prompt-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      openFloatingChat();
      handleUserMessage(chip.textContent);
    });
  });
}

function isValidName(input) {
  const cleaned = input.trim();
  return /^[a-zA-Z\s.'-]{2,50}$/.test(cleaned) && /[a-zA-Z]{2,}/.test(cleaned);
}

function isValidPhone(input) {
  const digits = input.replace(/[\s\-().+]/g, "");
  return /^\d{7,15}$/.test(digits);
}

function isValidService(input) {
  const lower = input.toLowerCase();
  const validKeywords = [
    "clean", "scaling", "polish", "whiten", "brace", "aligner", "invisalign",
    "checkup", "check-up", "consult", "root", "canal", "filling", "cavity",
    "implant", "extract", "tooth", "teeth", "pain", "ache", "emergency",
    "ortho", "xray", "x-ray", "gum", "crown", "denture", "bridge", "general",
  ];
  return validKeywords.some((kw) => lower.includes(kw));
}

function validateBookingSlot(input) {
  const lower = input.toLowerCase().trim();
  if (lower.includes("sunday") || /\bsun\b/.test(lower)) {
    return {
      ok: false,
      reason: "We are closed on Sundays (emergency support only). Please choose a day Mon–Fri (9 AM–6:30 PM) or Saturday (10 AM–4:30 PM).",
    };
  }

  const hasDayOrDate =
    /(today|tomorrow|mon(day)?|tue(sday)?|wed(nesday)?|thu(rsday)?|fri(day)?|sat(urday)?|next\s+\w+|\b\d{1,2}[\/\-]\d{1,2}\b)/.test(lower);
  const timeMatch = lower.match(/\b(1[0-2]|[1-9])(?::([0-5]\d))?\s*(am|pm)\b|\b([01]?\d|2[0-3]):([0-5]\d)\b/);

  if (!hasDayOrDate && !timeMatch) {
    return {
      ok: false,
      reason:
        "I didn't recognize that as a valid day or time. Please enter a day and time (e.g., 'Tomorrow 3 PM' or 'Monday 11:30 AM') within Mon–Fri 9 AM–6:30 PM or Sat 10 AM–4:30 PM.",
    };
  }

  if (timeMatch) {
    let hour24;
    let minute = 0;
    if (timeMatch[3]) {
      // 12-hour AM/PM format
      const h = parseInt(timeMatch[1], 10);
      minute = timeMatch[2] ? parseInt(timeMatch[2], 10) : 0;
      const period = timeMatch[3];
      hour24 = period === "pm" && h !== 12 ? h + 12 : period === "am" && h === 12 ? 0 : h;
    } else {
      // 24-hour HH:MM format
      hour24 = parseInt(timeMatch[4], 10);
      minute = parseInt(timeMatch[5], 10);
    }

    const totalMinutes = hour24 * 60 + minute;
    const isSat = /sat(urday)?/.test(lower);
    const minMinutes = isSat ? 10 * 60 : 9 * 60;
    const maxMinutes = isSat ? 16 * 60 + 30 : 18 * 60 + 30;

    if (totalMinutes < minMinutes || totalMinutes > maxMinutes) {
      return {
        ok: false,
        reason: isSat
          ? "On Saturdays our booking hours are 10:00 AM – 4:30 PM. Please pick a time in that range."
          : "Our Mon–Fri booking hours are 9:00 AM – 6:30 PM. Please pick a time in that range.",
      };
    }
  }

  return { ok: true };
}

function handleUserMessage(rawText) {
  const text = rawText.trim();
  if (!text) return;

  appendMessage(text, "user");
  const lower = text.toLowerCase();
  const cat = getActiveCategory();

  setTimeout(() => {
    // Allow cancelling at any booking step
    if (bookingState.step && /\b(cancel|stop|exit|quit|nevermind)\b/.test(lower)) {
      bookingState = { step: null, data: { name: "", phone: "", service: "", slot: "" } };
      appendMessage("No problem! Appointment booking cancelled. How else can I help you today?", "bot");
      return;
    }

    // If user asks an explicit FAQ question (clinic, hours, prices, services) even mid-booking, answer it!
    const faqInterrupt = findKnowledgeMatch(lower, cat.aiDemo.knowledgeBase);
    const looksLikeQuestion =
      /\b(clinic|hour|hours|price|pricing|prices|cost|fee|service|services|booking hour)\b/.test(lower);
    if (bookingState.step && faqInterrupt && looksLikeQuestion && bookingState.step !== "service") {
      appendMessage(
        `${faqInterrupt.reply} (Whenever you're ready, we're still on your booking — or type 'cancel'.)`,
        "bot"
      );
      return;
    }

    // Handle multi-step booking flow with strict validation
    if (bookingState.step === "name") {
      if (!isValidName(text)) {
        appendMessage(
          "That doesn't look like a valid name. Please enter your full name (letters only, e.g., Ali Khan), or type 'cancel' to exit.",
          "bot"
        );
        return;
      }
      bookingState.data.name = text;
      bookingState.step = "phone";
      appendMessage(`Thanks, ${text}! What is the best phone number to reach you?`, "bot");
      return;
    }

    if (bookingState.step === "phone") {
      if (!isValidPhone(text)) {
        appendMessage(
          "Please enter a valid phone number (7–15 digits, e.g., 03001234567 or +1 555 234 5678), or type 'cancel' to exit.",
          "bot"
        );
        return;
      }
      bookingState.data.phone = text;
      bookingState.step = "service";
      appendMessage("Got it. Which service do you need? (e.g., Teeth Cleaning, Checkup, Braces, Emergency)", "bot");
      return;
    }

    if (bookingState.step === "service") {
      if (!isValidService(text)) {
        appendMessage(
          "I didn't recognize that dental service. Please tell me which service you need (e.g., Teeth Cleaning, Checkup, Braces, Whitening, Root Canal, or Emergency), or type 'cancel' to exit.",
          "bot"
        );
        return;
      }
      bookingState.data.service = text;
      bookingState.step = "slot";
      appendMessage("Which day and time works best? (Booking hours: Mon–Fri 9 AM–6:30 PM, Sat 10 AM–4:30 PM)", "bot");
      return;
    }

    if (bookingState.step === "slot") {
      const check = validateBookingSlot(text);
      if (!check.ok) {
        appendMessage(`${check.reason} (Or type 'cancel' to exit.)`, "bot");
        return;
      }
      bookingState.data.slot = text;
      const { name, phone, service, slot } = bookingState.data;
      bookingState = { step: null, data: { name: "", phone: "", service: "", slot: "" } };
      appendMessage(
        `Appointment confirmed! Name: ${name} | Phone: ${phone} | Service: ${service} | Preferred Time: ${slot}. Our SlotFlow Dental Care team will send a confirmation shortly.`,
        "bot"
      );
      return;
    }

    // Trigger booking flow (skip if user specifically asked about "booking hours")
    if (
      !lower.includes("booking hour") &&
      (lower.includes("book") ||
        lower.includes("appointment") ||
        lower.includes("schedule") ||
        lower.includes("slot"))
    ) {
      bookingState.step = "name";
      appendMessage("I'd be happy to book an appointment for you! May I have your full name?", "bot");
      return;
    }

    // Match knowledge base (exact & longest keyword first)
    const match = findKnowledgeMatch(lower, cat.aiDemo.knowledgeBase);

    if (match) {
      appendMessage(match.reply, "bot");
    } else {
      appendMessage(
        "I can answer questions about 'clinic', 'prices', 'hours', 'services', or 'booking hours' — or type 'Book appointment' to schedule!",
        "bot"
      );
    }
  }, 260);
}

function renderBlogSection() {
  const filterButtons = CATEGORIES.map((c) => ({
    id: c.id,
    label: `${c.icon} ${c.shortName}`,
  }));

  els.blogFilters.innerHTML = filterButtons
    .map(
      (f) => `
      <button type="button" class="filter-btn ${activeBlogFilter === f.id ? "active" : ""}" data-filter="${f.id}">
        ${f.label}
      </button>
    `
    )
    .join("");

  els.blogFilters.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeBlogFilter = btn.dataset.filter;
      renderBlogSection();
    });
  });

  const posts = CATEGORIES.flatMap((cat) =>
    cat.blogs.map((post) => ({ ...post, categoryId: cat.id, categoryName: cat.name, icon: cat.icon }))
  ).filter((post) => post.categoryId === activeBlogFilter);

  els.blogGrid.innerHTML = posts
    .map(
      (post) => `
      <article class="blog-card">
        <span class="blog-meta">${post.icon} ${post.categoryName} &bull; ${post.readTime}</span>
        <h3>${post.title}</h3>
        <p>${post.summary}</p>
        <button type="button" class="read-more-btn" data-post-id="${post.id}">Read article &rarr;</button>
      </article>
    `
    )
    .join("");

  els.blogGrid.querySelectorAll("[data-post-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const post = posts.find((p) => p.id === btn.dataset.postId);
      if (post) openBlogModal(post);
    });
  });
}

function openBlogModal(post) {
  els.modalCategory.textContent = `${post.icon} ${post.categoryName}`;
  els.modalTitle.textContent = post.title;
  els.modalMeta.textContent = `${post.date} • ${post.readTime}`;
  els.modalBody.innerHTML = post.content.map((p) => `<p>${p}</p>`).join("");
  els.blogModal.hidden = false;
}

function closeBlogModal() {
  els.blogModal.hidden = true;
}

function renderAllDynamicSections() {
  renderHero();
  renderCategories();
  resetDemoChat();
  renderBlogSection();
}

// Event listeners
els.chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = els.chatInput.value;
  els.chatInput.value = "";
  handleUserMessage(value);
});

els.modalCloseBtn.addEventListener("click", closeBlogModal);
els.modalCloseBackdrop.addEventListener("click", closeBlogModal);
els.modalCtaBtn.addEventListener("click", closeBlogModal);

function initVapiVoiceAgent() {
  const cat = getActiveCategory();
  const apiKey = AGENCY_CONFIG.vapiPublicKey;
  const assistantId = cat?.aiDemo?.assistantId;

  if (!apiKey || !assistantId) {
    if (els.vapiCallBtn) els.vapiCallBtn.hidden = true;
    if (els.floatingVoiceBtn) els.floatingVoiceBtn.hidden = true;
    return;
  }

  const updateVoiceUI = (live, statusText) => {
    vapiCallActive = live;
    if (els.vapiStatus) els.vapiStatus.textContent = statusText;
    if (els.vapiCallBtn) els.vapiCallBtn.textContent = live ? "End Voice Call" : "Start Voice Call";
    if (els.floatingVoiceBtn) {
      els.floatingVoiceBtn.classList.toggle("is-live", live);
      els.floatingVoiceBtn.textContent = live ? "🔴 End Call" : "🎙️ Voice";
    }
  };

  const mountVapi = () => {
    if (!window.vapiSDK || vapiInstance) return;
    vapiInstance = window.vapiSDK.run({
      apiKey,
      assistant: assistantId,
      config: {
        position: "bottom-right",
        offset: "24px",
        idle: { color: "rgb(14, 165, 233)", type: "pill", title: "SlotFlow AI", subtitle: "Voice Assistant" },
        loading: { color: "rgb(2, 132, 199)", type: "pill", title: "Connecting...", subtitle: "Allow mic" },
        active: { color: "rgb(16, 185, 129)", type: "pill", title: "SlotFlow AI Live", subtitle: "Tap to end" },
      },
    });

    if (vapiInstance && typeof vapiInstance.on === "function") {
      vapiInstance.on("call-start", () => updateVoiceUI(true, "Connected — Speak with SlotFlow AI now"));
      vapiInstance.on("call-end", () => updateVoiceUI(false, "Call ended — Click Start Voice Call anytime"));
      vapiInstance.on("error", () => updateVoiceUI(false, "Could not connect — check mic permission"));
    }
  };

  if (window.vapiSDK) {
    mountVapi();
    return;
  }

  const script = document.createElement("script");
  script.src = "https://cdn.jsdelivr.net/gh/VapiAI/html-script-tag@latest/dist/assets/index.js";
  script.defer = true;
  script.async = true;
  script.onload = mountVapi;
  document.body.appendChild(script);
}

function toggleVapiCall() {
  const cat = getActiveCategory();
  const assistantId = cat?.aiDemo?.assistantId;
  if (!vapiInstance || !assistantId) {
    if (els.vapiStatus) els.vapiStatus.textContent = "Voice SDK still loading, please wait...";
    return;
  }

  if (vapiCallActive) {
    vapiInstance.stop();
  } else {
    if (els.vapiStatus) els.vapiStatus.textContent = "Connecting... Please allow microphone";
    vapiInstance.start(assistantId);
  }
}

els.vapiCallBtn?.addEventListener("click", toggleVapiCall);
els.floatingVoiceBtn?.addEventListener("click", toggleVapiCall);
els.floatingLauncher?.addEventListener("click", () => {
  if (els.floatingPanel.hidden) openFloatingChat();
  else closeFloatingChat();
});
els.floatingCloseBtn?.addEventListener("click", closeFloatingChat);
els.openWidgetBtn?.addEventListener("click", openFloatingChat);

els.navToggle?.addEventListener("click", () => {
  const isOpen = els.navLinks.classList.toggle("is-open");
  els.navToggle.setAttribute("aria-expanded", String(isOpen));
});

els.navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    els.navLinks.classList.remove("is-open");
    els.navToggle?.setAttribute("aria-expanded", "false");
  });
});

function initScrollAnimations() {
  const targets = document.querySelectorAll(".reveal, .category-card, .price-card, .blog-card");
  targets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));

  // Highlight active section in floating scroll-dot navigator
  const sections = ["top", "categories", "demo", "pricing", "blog", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const dots = document.querySelectorAll(".scroll-dot");

  if (sections.length && dots.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            dots.forEach((d) =>
              d.classList.toggle("active", d.dataset.section === entry.target.id)
            );
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));
  }
}

// Initialize
renderAgencyInfo();
renderPricing();
renderAllDynamicSections();
initVapiVoiceAgent();
initScrollAnimations();
