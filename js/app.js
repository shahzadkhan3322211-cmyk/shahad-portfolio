(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const ICONS = {
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z"/></svg>`,
    film: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M17 3v18"/><path d="M3 12h18"/><path d="M3 7.5h4"/><path d="M3 16.5h4"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>`,
    palette: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".8" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".8" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".8" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".8" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.12a1.65 1.65 0 0 1 1.24-2.74h1.99c3.05 0 5.56-2.5 5.56-5.55C22 6.01 17.46 2 12 2Z"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
    ratio: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h3v3"/><path d="M17 15h-3v-3"/></svg>`,
    file: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21Z"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>`,
    mic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>`,
    briefcase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    scissors: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88"/><path d="M14.47 14.48 20 20"/><path d="M8.12 8.12 12 12"/></svg>`,
    share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>`,
    copy: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="13" height="13" x="9" y="9" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    external: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`
  };

  const ACCENT_COLORS = {
    purple: "var(--cat-purple)",
    violet: "var(--cat-violet)",
    teal: "var(--cat-teal)",
    amber: "var(--cat-amber)"
  };

  function encodePath(filename) {
    if (!filename) return "";
    if (/^https?:\/\//i.test(filename)) return filename;
    return String(filename)
      .split("/")
      .map((seg) => encodeURIComponent(seg))
      .join("/");
  }

  function videoCountLabel(count) {
    return count === 1 ? "1 Video" : `${count} Videos`;
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2500);
  }

  /* ------------------------------------------------------------------------
     Dark / Light Theme Toggle (Dark default, persisted in localStorage)
     ------------------------------------------------------------------------ */
  const THEME_KEY = "shahzad-theme";
  const themeToggle = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    const next = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    if (themeToggle) {
      const isLight = next === "light";
      themeToggle.setAttribute("aria-pressed", String(isLight));
      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
      );
    }
  }

  const currentInitial = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(currentInitial);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const active = document.documentElement.getAttribute("data-theme") || "dark";
      const next = active === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        /* ignore storage restrictions */
      }
      showToast(next === "light" ? "Light theme enabled" : "Dark theme enabled");
    });
  }

  /* ------------------------------------------------------------------------
     Populate Profile, Logo & About Text
     ------------------------------------------------------------------------ */
  const heroHeading = document.getElementById("hero-heading");
  const heroRole = document.getElementById("hero-role");
  const heroIntro = document.getElementById("hero-intro");
  const aboutText = document.getElementById("about-text");
  const heroPhoto = document.getElementById("hero-photo");
  const secondaryPhoto = document.getElementById("secondary-photo");
  const brandLogoImg = document.getElementById("brand-logo-img");

  if (heroHeading) {
    const raw = data.profile.greeting || "Hi, I'm Shahzad.";
    const match = raw.match(/^(.*?)(\bShahzad\.?)$/i);
    if (match) {
      heroHeading.innerHTML = `<span class="hero-greeting-part">${match[1].trim()}</span> <span class="hero-name-accent">${match[2]}</span>`;
    } else {
      heroHeading.textContent = raw;
    }
  }
  if (heroRole) heroRole.textContent = data.profile.title;
  if (heroIntro) heroIntro.textContent = data.profile.intro;
  if (aboutText) aboutText.textContent = data.profile.about;
  if (heroPhoto) {
    heroPhoto.src = encodePath(data.profile.photo);
    if (data.profile.photoSrcset) heroPhoto.srcset = data.profile.photoSrcset;
    heroPhoto.alt = data.profile.photoAlt;
  }
  if (secondaryPhoto && data.profile.secondaryPhoto) {
    secondaryPhoto.src = encodePath(data.profile.secondaryPhoto);
    secondaryPhoto.alt = data.profile.secondaryPhotoAlt || "Portrait of Shahzad";
  }
  if (brandLogoImg && data.profile.logo) {
    brandLogoImg.src = encodePath(data.profile.logo);
    brandLogoImg.alt = data.profile.logoAlt || "SK Monogram Logo";
  }

  /* ------------------------------------------------------------------------
     Organized Category Folders + Separated Collection Sections
     ------------------------------------------------------------------------ */
  const foldersGrid = document.getElementById("folders-grid");
  const collectionsContainer = document.getElementById("collections-container");
  const viewAllBtn = document.getElementById("view-all-btn");
  const viewAllLabel = document.getElementById("view-all-label");
  const activeFolderBar = document.getElementById("active-folder-bar");
  const activeFolderLabel = document.getElementById("active-folder-label");
  const activeFolderDot = document.getElementById("active-folder-dot");
  const backToFoldersBtn = document.getElementById("back-to-folders");

  if (viewAllLabel) {
    viewAllLabel.textContent = `All Folders (${data.projects.length})`;
  }

  let activeCategory = "all";
  let currentProjectIndex = -1;

  function renderFolders() {
    if (!foldersGrid) return;
    foldersGrid.innerHTML = data.categories
      .map((cat, idx) => {
        const count = data.projects.filter((p) => p.categoryKey === cat.key).length;
        const selected = activeCategory === cat.key;
        return `
          <button
            type="button"
            class="folder-card reveal${selected ? " is-selected" : ""}"
            style="--stagger: ${idx * 60}ms"
            role="tab"
            aria-selected="${selected ? "true" : "false"}"
            data-category="${cat.key}"
            data-accent="${cat.accent}"
          >
            <div class="folder-card__top">
              <span class="folder-card__icon">${ICONS[cat.icon] || ICONS.film}</span>
              <span class="folder-card__num">${cat.index}</span>
            </div>
            <h3 class="folder-card__title">${cat.title}</h3>
            <div class="folder-card__meta">
              <span class="folder-card__count">${videoCountLabel(count)}</span>
              <span class="folder-card__arrow" aria-hidden="true">${ICONS.arrowRight}</span>
            </div>
          </button>`;
      })
      .join("");

    foldersGrid.querySelectorAll(".folder-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.category;
        selectCategory(activeCategory === key ? "all" : key, true);
      });
    });
  }

  function renderMetaChips(project) {
    const chips = [];
    if (project.aspect) {
      chips.push(`<li class="meta-chip">${ICONS.ratio}<span class="meta-chip__label">Aspect Ratio:</span><span class="meta-chip__value">${project.aspect}</span></li>`);
    }
    if (project.duration) {
      chips.push(`<li class="meta-chip">${ICONS.clock}<span class="meta-chip__label">Duration:</span><span class="meta-chip__value">${project.duration}</span></li>`);
    }
    if (!chips.length) return "";
    return `<ul class="meta-strip" aria-label="Project metadata">${chips.join("")}</ul>`;
  }

  function renderProjectCard(project, isFeatured, localIdx) {
    const globalIndex = data.projects.findIndex((p) => p.id === project.id);
    const stagger = Math.min((localIdx || 0) * 70, 280);
    const buttonLabel = project.videos && project.videos.length
      ? "Watch Video"
      : project.audios && project.audios.length
        ? "Listen Audio"
        : project.projectUrl
          ? "View Project"
          : "Watch Video";
    return `
      <article class="project-card reveal${isFeatured ? " project-card--featured" : ""}" style="--stagger: ${stagger}ms" data-id="${project.id}">
        <button
          type="button"
          class="project-media-btn"
          data-open-index="${globalIndex}"
          aria-label="Play ${project.title} (${project.aspect}, ${project.duration})"
        >
          <img
            src="${encodePath(project.thumbnail)}"
            alt="${project.title} preview frame"
            loading="lazy"
            decoding="async"
          />
          <div class="project-media-overlay">
            <span class="play-disc" aria-hidden="true">
              <span class="play-pulse"></span>
              ${ICONS.play}
            </span>
            <span class="media-hover-title" aria-hidden="true">${project.title}</span>
          </div>
        </button>

        <div class="project-body">
          <div class="project-top">
            <h4 class="project-title">${project.title}</h4>
            <span class="project-index" aria-hidden="true">${project.index}</span>
          </div>

          ${renderMetaChips(project)}

          <p class="project-desc">${project.shortDescription}</p>
          <p class="project-craft"><strong>Work shown:</strong> ${project.craft}.</p>

          <div class="project-footer">
            <button
              type="button"
              class="watch-link"
              data-open-index="${globalIndex}"
              aria-label="Watch ${project.title}"
            >
              <span>${buttonLabel}</span>
              <span class="watch-link__circle" aria-hidden="true">${ICONS.arrowRight}</span>
            </button>
            <span class="project-file-hint">${project.src}</span>
          </div>
        </div>
      </article>`;
  }

  function renderCollections() {
    if (!collectionsContainer) return;
    collectionsContainer.innerHTML = data.categories
      .map((cat) => {
        const items = data.projects.filter((p) => p.categoryKey === cat.key);
        const isSingle = items.length === 1;
        const gridClass = isSingle
          ? "collection-grid--single"
          : items.length === 2 || items.length === 4
            ? "collection-grid--pair"
            : "collection-grid--multi";
        return `
          <div
            class="collection-group reveal"
            data-group="${cat.key}"
            data-accent="${cat.accent}"
          >
            <div class="collection-head">
              <div class="collection-head__left">
                <span class="collection-head__badge">${ICONS[cat.icon] || ICONS.film}</span>
                <div>
                  <div class="collection-head__eyebrow">Folder ${cat.index}</div>
                  <h3 class="collection-head__title">${cat.title}</h3>
                  <p class="collection-head__desc">${cat.description}</p>
                </div>
              </div>
              <span class="collection-head__count">${videoCountLabel(items.length)}</span>
            </div>

            <div class="${gridClass}">
              ${items.map((p, idx) => renderProjectCard(p, isSingle, idx)).join("")}
            </div>
          </div>`;
      })
      .join("");

    collectionsContainer.querySelectorAll("[data-open-index]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        openModal(Number(trigger.dataset.openIndex));
      });
    });
  }

  function selectCategory(key, scrollToContent) {
    activeCategory = key;

    if (foldersGrid) {
      foldersGrid.querySelectorAll(".folder-card").forEach((card) => {
        const isSel = card.dataset.category === activeCategory;
        card.classList.toggle("is-selected", isSel);
        card.setAttribute("aria-selected", String(isSel));
      });
    }

    if (viewAllBtn) {
      const isAll = activeCategory === "all";
      viewAllBtn.classList.toggle("is-active", isAll);
      viewAllBtn.setAttribute("aria-pressed", String(isAll));
    }

    if (collectionsContainer) {
      collectionsContainer.querySelectorAll(".collection-group").forEach((group) => {
        const show = activeCategory === "all" || group.dataset.group === activeCategory;
        group.hidden = !show;
        if (show) {
          group.classList.add("is-visible");
          group.querySelectorAll(".project-card").forEach((card) => card.classList.add("is-visible"));
        }
      });
    }

    if (activeFolderBar) {
      if (activeCategory === "all") {
        activeFolderBar.hidden = true;
      } else {
        const cat = data.categories.find((c) => c.key === activeCategory);
        const count = data.projects.filter((p) => p.categoryKey === activeCategory).length;
        if (cat) {
          activeFolderLabel.textContent = `Viewing folder: ${cat.title} (${videoCountLabel(count)})`;
          activeFolderDot.style.background = ACCENT_COLORS[cat.accent] || "var(--accent)";
        }
        activeFolderBar.hidden = false;
      }
    }

    if (scrollToContent && activeCategory !== "all" && activeFolderBar) {
      activeFolderBar.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  if (viewAllBtn) viewAllBtn.addEventListener("click", () => selectCategory("all", false));
  if (backToFoldersBtn) backToFoldersBtn.addEventListener("click", () => selectCategory("all", false));

  document.querySelectorAll("[data-jump-category]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.jumpCategory;
      selectCategory(key, false);
      const workSection = document.getElementById("work");
      if (workSection) workSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  /* ------------------------------------------------------------------------
     Tools I Work With — Official Brand Logos with Staggered Reveal
     ------------------------------------------------------------------------ */
  const toolsGrid = document.getElementById("tools-grid");
  function renderTools() {
    if (!toolsGrid) return;
    toolsGrid.innerHTML = data.tools
      .map(
        (tool, idx) => `
      <div class="tool-card reveal" style="--stagger: ${idx * 48}ms">
        <div class="tool-logo-wrap${tool.rounded ? " is-fullbleed" : ""}">
          <img
            class="tool-logo${tool.mono ? " tool-logo--mono" : ""}"
            src="${encodePath(tool.logo)}"
            alt="${tool.name} logo"
            width="36"
            height="36"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div class="tool-info">
          <h3 class="tool-name">${tool.name}</h3>
          <p class="tool-role">${tool.role}</p>
        </div>
      </div>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Editable Contact Cards (never invents owner details)
     ------------------------------------------------------------------------ */
  const contactCards = document.getElementById("contact-cards");
  const contactCta = document.getElementById("contact-primary-cta");
  const contactNote = document.getElementById("contact-note");

  function renderContact() {
    const emailItem = data.contact.find((c) => c.id === "email");
    const hasPlaceholders = data.contact.some((c) => c.isPlaceholder);

    if (contactNote && !hasPlaceholders) {
      contactNote.hidden = true;
    }

    if (contactCta && emailItem) {
      if (emailItem.isPlaceholder) {
        contactCta.href = "#contact-cards";
        contactCta.addEventListener("click", (e) => {
          e.preventDefault();
          copyText(emailItem.value, "Placeholder email copied — update js/portfolio-data.js");
        });
      } else {
        contactCta.href = emailItem.href;
      }
    }

    if (!contactCards) return;
    contactCards.innerHTML = data.contact
      .map((item, idx) => {
        const isPrimary = idx === 0;
        const iconSvg = ICONS[item.icon] || ICONS.mail;
        const metaIcon = item.isPlaceholder ? ICONS.copy : ICONS.external;
        const metaLabel = item.isPlaceholder
          ? "Placeholder · Click to copy"
          : (item.actionLabel || "Open link");

        if (item.isPlaceholder) {
          return `
            <button
              type="button"
              class="contact-card${isPrimary ? " contact-card--primary" : ""}"
              data-copy="${item.value}"
              data-label="${item.label}"
            >
              <span class="contact-card__icon">${iconSvg}</span>
              <span class="contact-card__label">${item.label}</span>
              <span class="contact-card__value">${item.value}</span>
              <span class="contact-card__meta">${metaIcon}<span>${metaLabel}</span></span>
            </button>`;
        }

        const isExternal = /^https?:\/\//i.test(item.href);
        return `
          <a
            class="contact-card${isPrimary ? " contact-card--primary" : ""}"
            href="${item.href}"
            ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ""}
          >
            <span class="contact-card__icon">${iconSvg}</span>
            <span class="contact-card__label">${item.label}</span>
            <span class="contact-card__value">${item.value}</span>
            <span class="contact-card__meta">${metaIcon}<span>${metaLabel}</span></span>
          </a>`;
      })
      .join("");

    contactCards.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyText(btn.dataset.copy, `${btn.dataset.label} placeholder copied`);
      });
    });
  }

  function copyText(value, successMessage) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(value).then(
        () => showToast(successMessage),
        () => fallbackCopy(value, successMessage)
      );
    } else {
      fallbackCopy(value, successMessage);
    }
  }

  function fallbackCopy(value, successMessage) {
    const input = document.createElement("textarea");
    input.value = value;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand("copy");
      showToast(successMessage);
    } catch {
      showToast(value);
    }
    document.body.removeChild(input);
  }

  /* ------------------------------------------------------------------------
     Video Lightbox Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("video-modal");
  const modalVideo = document.getElementById("modal-video");
  const modalIndex = document.getElementById("modal-index");
  const modalTitle = document.getElementById("modal-title");
  const modalSpecs = document.getElementById("modal-specs");
  const modalDesc = document.getElementById("modal-desc");
  const modalCraft = document.getElementById("modal-craft");
  const modalExtras = document.getElementById("modal-extras");
  const modalClose = document.getElementById("modal-close");
  const modalPrev = document.getElementById("modal-prev");
  const modalNext = document.getElementById("modal-next");

  let lastFocusedEl = null;
  let closeTimer = null;

  function loadModalVideoSrc(videoSrc, posterSrc) {
    if (!videoSrc) {
      modalVideo.pause();
      modalVideo.removeAttribute("src");
      modalVideo.hidden = true;
      return;
    }
    modalVideo.hidden = false;
    modalVideo.pause();
    if (posterSrc) modalVideo.poster = encodePath(posterSrc);
    modalVideo.src = encodePath(videoSrc);
    modalVideo.load();
    const playPromise = modalVideo.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        /* Fallback to manual controls if browser blocks autoplay */
      });
    }
  }

  function loadModalProject(index) {
    const total = data.projects.length;
    const normalized = (index + total) % total;
    const project = data.projects[normalized];
    currentProjectIndex = normalized;

    modalIndex.textContent = project.index;
    modalTitle.textContent = `${project.title} — ${project.categoryLabel}`;
    modalDesc.textContent = project.description;
    if (modalCraft) {
      const workLine = project.craft ? `<strong>Work shown:</strong> ${project.craft}.` : "";
      const clientLine = project.clientName ? ` <strong>Client:</strong> ${project.clientName}.` : "";
      modalCraft.innerHTML = `${workLine}${clientLine}`.trim();
      modalCraft.hidden = !modalCraft.innerHTML;
    }

    const videosList = Array.isArray(project.videos) && project.videos.length
      ? project.videos
      : project.src
        ? [project.src]
        : [];
    const audiosList = Array.isArray(project.audios) ? project.audios : [];
    const primaryLabel = videosList[0] ? videosList[0].split("/").pop() : (project.projectUrl ? "External Link" : "Audio");

    const specItems = [];
    if (project.aspect) {
      specItems.push(`<span class="meta-chip">${ICONS.ratio}<span class="meta-chip__label">Aspect Ratio:</span><span class="meta-chip__value">${project.aspect}</span></span>`);
    }
    if (project.duration) {
      specItems.push(`<span class="meta-chip">${ICONS.clock}<span class="meta-chip__label">Duration:</span><span class="meta-chip__value">${project.duration}</span></span>`);
    }
    specItems.push(`<span class="meta-chip">${ICONS.file}<span class="meta-chip__label">Source:</span><span class="meta-chip__value">${primaryLabel}</span></span>`);
    modalSpecs.innerHTML = specItems.join("");

    // Render optional extras (multiple videos switcher, audio players, tools, external link)
    if (modalExtras) {
      const parts = [];
      if (videosList.length > 1) {
        parts.push(
          `<div class="modal-video-switcher" role="group" aria-label="Select video clip">${videosList
            .map(
              (v, i) =>
                `<button type="button" class="modal-switch-btn${i === 0 ? " is-active" : ""}" data-video-src="${v}">Clip ${i + 1}: ${v.split("/").pop()}</button>`
            )
            .join("")}</div>`
        );
      }
      if (audiosList.length) {
        parts.push(
          `<div class="modal-audio-list">${audiosList
            .map(
              (a) =>
                `<div class="modal-audio-item"><span class="modal-audio-item__label">${a.split("/").pop()}</span><audio controls preload="none" src="${encodePath(a)}"></audio></div>`
            )
            .join("")}</div>`
        );
      }
      if (project.projectUrl) {
        parts.push(
          `<a class="modal-ext-link" href="${project.projectUrl}" target="_blank" rel="noopener noreferrer">Open External Project ${ICONS.external}</a>`
        );
      }
      modalExtras.innerHTML = parts.join("");
      modalExtras.hidden = parts.length === 0;

      modalExtras.querySelectorAll("[data-video-src]").forEach((btn) => {
        btn.addEventListener("click", () => {
          modalExtras.querySelectorAll(".modal-switch-btn").forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          loadModalVideoSrc(btn.dataset.videoSrc, project.thumbnail);
        });
      });
    }

    // Handle video-only, audio-only, or external-link entries gracefully
    const existingPoster = modal.querySelector(".modal-audio-poster");
    if (existingPoster) existingPoster.remove();

    if (videosList.length > 0) {
      loadModalVideoSrc(videosList[0], project.thumbnail);
    } else {
      loadModalVideoSrc("", "");
      const wrap = modal.querySelector(".modal-player-wrap");
      if (wrap) {
        const div = document.createElement("div");
        div.className = "modal-audio-poster";
        div.innerHTML = `${ICONS.mic}<span>${audiosList.length ? "Use the audio player below to listen." : "Open the external project link below to view."}</span>`;
        wrap.appendChild(div);
      }
    }
  }

  function openModal(index) {
    if (!modal) return;
    window.clearTimeout(closeTimer);
    modal.classList.remove("is-closing");
    lastFocusedEl = document.activeElement;
    loadModalProject(index);
    // Double rAF guarantees smooth scale + fade transition from initial hidden state
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    window.requestAnimationFrame(() => {
      modal.classList.add("is-open");
      window.setTimeout(() => modalClose && modalClose.focus(), 60);
    });
  }

  function closeModal() {
    if (!modal || !modal.classList.contains("is-open")) return;
    modalVideo.pause();
    modal.classList.remove("is-open");
    modal.classList.add("is-closing");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    const delay = 280;
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      modal.classList.remove("is-closing");
      modalVideo.removeAttribute("src");
      modalVideo.load();
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }, delay);
  }

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalPrev)
    modalPrev.addEventListener("click", () => loadModalProject(currentProjectIndex - 1));
  if (modalNext)
    modalNext.addEventListener("click", () => loadModalProject(currentProjectIndex + 1));

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!modal || !modal.classList.contains("is-open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") loadModalProject(currentProjectIndex - 1);
    if (e.key === "ArrowRight") loadModalProject(currentProjectIndex + 1);
  });

  /* ------------------------------------------------------------------------
     Subtle Cursor-Following Ambient Glow (GPU-composited, pointer-only)
     ------------------------------------------------------------------------ */
  const cursorGlow = document.getElementById("cursor-glow");
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (cursorGlow && canHover) {
    let targetX = -999;
    let targetY = -999;
    let currentX = -999;
    let currentY = -999;
    let rafId = null;

    function tick() {
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;
      cursorGlow.style.transform = `translate3d(${currentX - 230}px, ${currentY - 230}px, 0)`;

      if (Math.abs(targetX - currentX) > 0.35 || Math.abs(targetY - currentY) > 0.35) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    document.addEventListener(
      "pointermove",
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!cursorGlow.classList.contains("is-active")) {
          currentX = targetX;
          currentY = targetY;
          cursorGlow.classList.add("is-active");
        }
        if (!rafId) rafId = window.requestAnimationFrame(tick);
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => {
      cursorGlow.classList.remove("is-active");
    });
  }

  /* ------------------------------------------------------------------------
     X1-X4 3D Circular Rotating Image Showcase
     ------------------------------------------------------------------------ */
  const orbitRing = document.getElementById("orbit-ring");
  const orbitStage = document.getElementById("orbit-stage");
  const orbitPrev = document.getElementById("orbit-prev");
  const orbitNext = document.getElementById("orbit-next");
  const orbitToggle = document.getElementById("orbit-toggle");
  const orbitToggleLabel = document.getElementById("orbit-toggle-label");

  if (orbitRing && Array.isArray(data.orbitGallery) && data.orbitGallery.length) {
    const items = data.orbitGallery;
    const step = 360 / items.length;
    // Start slightly angled so 3D depth & overlapping side cards are unmistakable immediately
    let currentAngle = -20;
    let targetAngle = -20;
    let isPaused = false;
    let isHovered = false;
    let lastTs = 0;
    const speedDegPerSec = 20;

    orbitRing.innerHTML = items
      .map(
        (item, idx) => `
          <figure class="orbit-card" data-idx="${idx}" style="--angle: ${idx * step}deg">
            <img
              src="${encodePath(item.src)}"
              alt="${item.alt}"
              loading="lazy"
              decoding="async"
            />
            <figcaption class="orbit-card__label">${item.label}</figcaption>
          </figure>`
      )
      .join("");

    const cardEls = Array.from(orbitRing.querySelectorAll(".orbit-card"));

    function applyOrbitAngle() {
      orbitRing.style.setProperty("--orbit-angle", `${currentAngle.toFixed(2)}deg`);
      cardEls.forEach((el, idx) => {
        const relDeg = idx * step + currentAngle;
        const rad = (relDeg * Math.PI) / 180;
        const depth = Math.cos(rad); // +1 front, 0 sides, -1 back
        const norm = (depth + 1) / 2; // 0 (back) -> 1 (front)
        const opacity = 0.42 + norm * 0.58;
        const brightness = 0.52 + norm * 0.52;
        el.style.opacity = opacity.toFixed(3);
        el.style.filter = `brightness(${brightness.toFixed(3)})`;
        el.style.zIndex = String(Math.round(norm * 100));
        el.classList.toggle("is-front", depth > 0.7);
      });
    }

    function updateToggleUi() {
      if (!orbitToggle || !orbitToggleLabel) return;
      orbitToggle.setAttribute("aria-pressed", String(isPaused));
      orbitToggleLabel.textContent = isPaused ? "Play Rotation" : "Pause Rotation";
    }

    if (orbitStage) {
      orbitStage.addEventListener("pointerenter", () => {
        isHovered = true;
      });
      orbitStage.addEventListener("pointerleave", () => {
        isHovered = false;
      });
    }

    if (orbitPrev) {
      orbitPrev.addEventListener("click", () => {
        targetAngle += step;
      });
    }

    if (orbitNext) {
      orbitNext.addEventListener("click", () => {
        targetAngle -= step;
      });
    }

    if (orbitToggle) {
      orbitToggle.addEventListener("click", () => {
        isPaused = !isPaused;
        updateToggleUi();
      });
    }

    updateToggleUi();
    applyOrbitAngle();

    // Start/stop the 60fps 3D carousel loop based on viewport visibility & tab state
    let orbitVisible = true;
    let orbitRafId = null;

    function startOrbitLoop() {
      if (orbitRafId || !orbitVisible || document.hidden) return;
      lastTs = 0;
      orbitRafId = window.requestAnimationFrame(spinLoop);
    }

    function stopOrbitLoop() {
      if (orbitRafId) {
        window.cancelAnimationFrame(orbitRafId);
        orbitRafId = null;
      }
    }

    function spinLoop(ts) {
      orbitRafId = null;
      if (!orbitVisible || document.hidden) return;
      if (!lastTs) lastTs = ts;
      const dt = Math.min((ts - lastTs) / 1000, 0.1);
      lastTs = ts;
      if (!isPaused && !isHovered) {
        targetAngle -= speedDegPerSec * dt;
      }
      const diff = targetAngle - currentAngle;
      if (Math.abs(diff) > 0.02) {
        currentAngle += diff * Math.min(1, dt * 6.5);
        applyOrbitAngle();
      }
      orbitRafId = window.requestAnimationFrame(spinLoop);
    }

    if ("IntersectionObserver" in window && orbitStage) {
      const orbitObs = new IntersectionObserver(
        (entries) => {
          orbitVisible = entries.some((e) => e.isIntersecting);
          if (orbitVisible) startOrbitLoop();
          else stopOrbitLoop();
        },
        { rootMargin: "120px 0px" }
      );
      orbitObs.observe(orbitStage);
    } else {
      startOrbitLoop();
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopOrbitLoop();
      else startOrbitLoop();
    });

    if (orbitPrev) {
      orbitPrev.addEventListener("click", startOrbitLoop);
    }
    if (orbitNext) {
      orbitNext.addEventListener("click", startOrbitLoop);
    }
  }

  /* ------------------------------------------------------------------------
     Scroll-Driven Sticky Portrait Animation (requestAnimationFrame)
     Strictly driven by actual scroll progress — never auto-plays.
     ------------------------------------------------------------------------ */
  const spotlightSection = document.getElementById("spotlight");
  const scrollCard = document.getElementById("scroll-portrait-card");
  const scrollGlow = document.getElementById("scroll-portrait-glow");
  const scrollCopyLeft = document.getElementById("scroll-copy-left");
  const scrollCopyRight = document.getElementById("scroll-copy-right");
  const scrollBar = document.getElementById("scroll-portrait-bar");

  if (spotlightSection && scrollCard) {
    let ticking = false;
    let lastP = -1;
    let spotlightActive = true;

    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const smoothstep = (t) => t * t * (3 - 2 * t);

    function updateSpotlight() {
      ticking = false;
      const rect = spotlightSection.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const scrollable = Math.max(1, rect.height - vh);
      const p = clamp(-rect.top / scrollable, 0, 1);

      // Avoid redundant GPU style writes when clamped unchanged
      if (Math.abs(p - lastP) < 0.0005) return;
      lastP = p;

      const isMobile = window.innerWidth <= 820;
      const enterDist = isMobile ? 42 : 48; // vw
      const exitDist = isMobile ? -40 : -46; // vw

      let txVw = 0;
      let scale = 1;
      let rotateDeg = 0;
      let opacity = 1;
      let glowOpacity = 0.2;
      let copyOpacity = 0;
      let copyY = 20;

      if (p < 0.36) {
        // Phase 1: Slide in from right toward center
        const t = smoothstep(p / 0.36);
        txVw = lerp(enterDist, 0, t);
        scale = lerp(0.8, 0.98, t);
        rotateDeg = lerp(isMobile ? 4 : 6, 0, t);
        opacity = lerp(0.32, 1, t);
        glowOpacity = lerp(0.18, 0.65, t);
        copyOpacity = smoothstep(clamp((p - 0.14) / 0.22, 0, 1));
        copyY = lerp(22, 0, copyOpacity);
      } else if (p <= 0.64) {
        // Phase 2: Peak centered zoom with dramatic purple spotlight
        const t = (p - 0.36) / 0.28;
        const peakCurve = Math.sin(t * Math.PI); // 0 -> 1 -> 0
        txVw = 0;
        scale = lerp(0.98, isMobile ? 1.06 : 1.1, peakCurve * 0.7 + t * 0.3);
        rotateDeg = 0;
        opacity = 1;
        glowOpacity = lerp(0.65, 1, peakCurve);
        copyOpacity = 1;
        copyY = 0;
      } else {
        // Phase 3: Smoothly exit left into next section
        const t = smoothstep((p - 0.64) / 0.36);
        txVw = lerp(0, exitDist, t);
        scale = lerp(1.06, 0.84, t);
        rotateDeg = lerp(0, isMobile ? -4 : -5.5, t);
        opacity = lerp(1, 0.28, t);
        glowOpacity = lerp(0.7, 0.15, t);
        copyOpacity = lerp(1, 0, smoothstep(clamp((p - 0.64) / 0.2, 0, 1)));
        copyY = lerp(0, -18, t);
      }

      scrollCard.style.transform = `translate3d(${txVw.toFixed(2)}vw, 0, 0) scale(${scale.toFixed(3)}) rotate(${rotateDeg.toFixed(2)}deg)`;
      scrollCard.style.opacity = opacity.toFixed(3);

      if (scrollGlow) {
        scrollGlow.style.opacity = glowOpacity.toFixed(3);
        scrollGlow.style.transform = `translate(-50%, -50%) scale(${(0.88 + glowOpacity * 0.22).toFixed(3)})`;
      }
      if (scrollCopyLeft) {
        scrollCopyLeft.style.opacity = copyOpacity.toFixed(3);
        scrollCopyLeft.style.transform = `translate3d(0, ${copyY.toFixed(1)}px, 0)`;
      }
      if (scrollCopyRight) {
        scrollCopyRight.style.opacity = copyOpacity.toFixed(3);
        scrollCopyRight.style.transform = `translate3d(0, ${copyY.toFixed(1)}px, 0)`;
      }
      if (scrollBar) {
        scrollBar.style.transform = `scaleX(${p.toFixed(4)})`;
      }
    }

    function requestSpotlightUpdate() {
      if (!spotlightActive || ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateSpotlight);
    }

    if ("IntersectionObserver" in window) {
      const spotObs = new IntersectionObserver(
        (entries) => {
          spotlightActive = entries.some((e) => e.isIntersecting);
          if (spotlightActive) {
            lastP = -1;
            requestSpotlightUpdate();
          }
        },
        { rootMargin: "200px 0px" }
      );
      spotObs.observe(spotlightSection);
    }

    window.addEventListener("scroll", requestSpotlightUpdate, { passive: true });
    window.addEventListener("resize", () => { lastP = -1; requestSpotlightUpdate(); }, { passive: true });
    updateSpotlight();
  }

  /* ------------------------------------------------------------------------
     Header Scroll State, Active Nav Tracking & Mobile Menu
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 18);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const open = mobileMenu.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const navLinks = document.querySelectorAll(".nav-link, .mobile-menu a");
  const sections = ["home", "work", "tools", "about", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -48% 0px", threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ------------------------------------------------------------------------
     Automatic Add Projects Registry Loader (Add Projects/projects.json)
     - ONLY publishes entries with status === "Ready"
     - NEVER publishes "Draft" entries
     - Deduplicates against existing projects by id, title, or primary file
     - Supports all 10 categories, multiple videos/audios, and external URLs
     ------------------------------------------------------------------------ */
  const CATEGORY_REGISTRY_MAP = {
    "product advertisements": { key: "product", title: "Product Advertisements", accent: "purple", icon: "film", desc: "Product-advertising video edits showcasing different visual styles, lighting setups, and pacing." },
    "ai character transformation": { key: "transformation", title: "AI Character Transformation", accent: "violet", icon: "sparkles", desc: "AI-generated character transformation projects edited across varied cinematic lighting environments." },
    "ai storytelling": { key: "storytelling", title: "Animated Storytelling", accent: "teal", icon: "book", desc: "Animated and AI storytelling videos combining narrative pacing and visual expression." },
    "animated storytelling": { key: "storytelling", title: "Animated Storytelling", accent: "teal", icon: "book", desc: "Animated and AI storytelling videos combining narrative pacing and visual expression." },
    "color grading": { key: "color", title: "Color Grading", accent: "amber", icon: "palette", desc: "Before-and-after color-grading showcases comparing original footage against the final graded look." },
    "ai ugc videos": { key: "ai-ugc", title: "AI UGC Videos", accent: "violet", icon: "share", desc: "AI-powered user-generated-style video ads and creator content." },
    "client projects": { key: "client-projects", title: "Client Projects", accent: "purple", icon: "briefcase", desc: "Commissioned creative video and AI production projects." },
    "video editing": { key: "video-editing", title: "Video Editing", accent: "teal", icon: "scissors", desc: "Creative editing, pacing, transitions, and post-production reels." },
    "cinematic videos": { key: "cinematic", title: "Cinematic Videos", accent: "purple", icon: "film", desc: "Cinematic sequences combining visual direction, motion, and atmosphere." },
    "social media content": { key: "social-media", title: "Social Media Content", accent: "amber", icon: "share", desc: "Short-form reels and visual content built for social platforms." },
    "audio & voiceovers": { key: "audio", title: "Audio & Voiceovers", accent: "teal", icon: "mic", desc: "AI voiceovers, sound design, and audio production samples." },
    "other creative projects": { key: "other", title: "Other Creative Projects", accent: "violet", icon: "layers", desc: "Experimental and multidisciplinary creative projects." }
  };

  function resolveRegistryCategory(rawCategory) {
    const norm = String(rawCategory || "Other Creative Projects").trim().toLowerCase();
    const mapped = CATEGORY_REGISTRY_MAP[norm] || CATEGORY_REGISTRY_MAP["other creative projects"];
    let existing = data.categories.find((c) => c.key === mapped.key);
    if (!existing) {
      const nextIdx = String(data.categories.length + 1).padStart(2, "0");
      existing = {
        key: mapped.key,
        index: nextIdx,
        title: mapped.title,
        shortTitle: mapped.title,
        accent: mapped.accent,
        icon: mapped.icon,
        description: mapped.desc
      };
      data.categories.push(existing);
    }
    return existing;
  }

  function observeNewReveals(scope) {
    const targets = scope ? scope.querySelectorAll(".reveal:not(.is-visible)") : [];
    if (!targets.length) return;
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries, o) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              o.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      targets.forEach((el) => obs.observe(el));
    } else {
      targets.forEach((el) => el.classList.add("is-visible"));
    }
  }

  function mergeRegistryProjects(entries) {
    if (!Array.isArray(entries)) return 0;
    const seenIds = new Set(data.projects.map((p) => String(p.id || "").toLowerCase()));
    const seenTitles = new Set(data.projects.map((p) => String(p.title || "").trim().toLowerCase()));
    const seenSrcs = new Set(data.projects.map((p) => String(p.src || "").trim().toLowerCase()));
    let added = 0;

    entries.forEach((entry) => {
      if (!entry || typeof entry !== "object") return;
      // Strict rule: ONLY publish entries explicitly marked "Ready"
      const status = String(entry.status || "Draft").trim().toLowerCase();
      if (status !== "ready") return;

      const title = String(entry.title || "").trim();
      if (!title) return;

      const videos = [];
      if (entry.videoFilename) videos.push(`Add Projects/Videos/${String(entry.videoFilename).trim()}`);
      if (Array.isArray(entry.additionalVideos)) {
        entry.additionalVideos.forEach((v) => {
          if (v && String(v).trim()) videos.push(`Add Projects/Videos/${String(v).trim()}`);
        });
      }

      const audios = [];
      if (entry.audioFilename) audios.push(`Add Projects/Audios/${String(entry.audioFilename).trim()}`);
      if (Array.isArray(entry.additionalAudios)) {
        entry.additionalAudios.forEach((a) => {
          if (a && String(a).trim()) audios.push(`Add Projects/Audios/${String(a).trim()}`);
        });
      }

      const primarySrc = videos[0] || audios[0] || String(entry.projectUrl || "").trim();
      const id = String(entry.id || title.toLowerCase().replace(/[^a-z0-9]+/g, "-")).toLowerCase();

      // Deduplicate against existing projects
      if (seenIds.has(id) || seenTitles.has(title.toLowerCase()) || (primarySrc && seenSrcs.has(primarySrc.toLowerCase()))) {
        return;
      }

      const cat = resolveRegistryCategory(entry.category);
      const thumb = entry.thumbnailFilename
        ? `Add Projects/Images & Thumbnails/${String(entry.thumbnailFilename).trim()}`
        : data.profile.secondaryPhoto || data.profile.photo;

      const toolsText = Array.isArray(entry.aiToolsUsed) && entry.aiToolsUsed.length
        ? entry.aiToolsUsed.join(", ")
        : "";
      const craftParts = [];
      if (entry.projectType) craftParts.push(String(entry.projectType).trim());
      if (toolsText) craftParts.push(`Tools: ${toolsText}`);

      const nextIndex = String(data.projects.length + 1).padStart(2, "0");
      data.projects.push({
        id,
        categoryKey: cat.key,
        categoryLabel: cat.title,
        index: nextIndex,
        title,
        src: entry.videoFilename ? String(entry.videoFilename).trim() : (audios[0] ? audios[0].split("/").pop() : "External"),
        videos,
        audios,
        thumbnail: thumb,
        duration: String(entry.duration || "").trim(),
        aspect: String(entry.aspect || "").trim(),
        craft: craftParts.join(" · ") || "AI-assisted creative production",
        clientName: String(entry.clientName || "").trim(),
        projectUrl: String(entry.projectUrl || "").trim(),
        shortDescription: String(entry.description || "").trim(),
        description: String(entry.description || "").trim()
      });

      seenIds.add(id);
      seenTitles.add(title.toLowerCase());
      if (primarySrc) seenSrcs.add(primarySrc.toLowerCase());
      added += 1;
    });

    if (added > 0) {
      if (viewAllLabel) viewAllLabel.textContent = `All Folders (${data.projects.length})`;
      renderFolders();
      renderCollections();
      selectCategory(activeCategory, false);
      observeNewReveals(foldersGrid);
      observeNewReveals(collectionsContainer);
    }
    return added;
  }

  function loadAddProjectsRegistry() {
    if (!window.fetch) return;
    fetch("Add%20Projects/projects.json", { cache: "no-cache" })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json && Array.isArray(json.projects)) {
          mergeRegistryProjects(json.projects);
        }
      })
      .catch(() => {
        /* Silently skip when opened directly via file:// without a server */
      });
  }

  // Expose safe read-only helper for automated/manual verification
  window.__PORTFOLIO_REGISTRY__ = { mergeRegistryProjects };

  /* ------------------------------------------------------------------------
     Initialize Content & Lightweight Intersection Observer Reveals
     ------------------------------------------------------------------------ */
  renderFolders();
  renderCollections();
  renderTools();
  renderContact();
  loadAddProjectsRegistry();

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
