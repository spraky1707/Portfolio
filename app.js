(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // View & UI State
  const pages = $$(".page-slide");
  let currentPage = 0;
  let isTransitioning = false;
  let activeRole = data.roles[0].id;
  let activePipeIndex = 0;
  let activeLangIndex = 0;
  let activeFilter = "all";
  let searchQuery = "";
  let selectedSkill = null;
  let activeCertFilter = "All";
  let activeAchTab = "prizes";
  let pendingSocialKey = null;

  // Toast helper
  let toastTimer;
  function showToast(msg) {
    const toast = $("#toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  async function copyText(text, label = "Copied") {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label}: ${text}`);
    } catch {
      showToast(`Copy manually: ${text}`);
    }
  }

  // Theme setup
  function initTheme() {
    const saved = localStorage.getItem("pk_theme");
    const theme = saved || "dark";
    document.documentElement.setAttribute("data-theme", theme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("pk_theme", next);
    showToast(`Switched to ${next} theme`);
  }

  // Modern Slow View Transition Engine
  function updateViewChrome() {
    const total = pages.length;
    const progressPct = ((currentPage + 1) / total) * 100;
    $("#pageProgressFill").style.width = `${progressPct}%`;

    // Nav links highlight
    $$(".nav-link").forEach((link) => {
      link.classList.toggle("active", Number(link.dataset.goPage) === currentPage);
    });

    // Subtle ambient cue label
    const nextIdx = (currentPage + 1) % total;
    const nextTitle = pages[nextIdx]?.dataset.title || "";
    const cueText =
      currentPage === total - 1
        ? `Click anywhere to restart → ${nextTitle}`
        : `Click anywhere to continue → ${nextTitle}`;
    $("#ambientCueText").textContent = cueText;

    // Gentle ambient glow drift per section
    const glowShift = -50 + (currentPage - 3) * 4;
    $(".bg-glow").style.transform = `translateX(${glowShift}%)`;
  }

  function clearAnimClasses(el) {
    el.classList.remove(
      "is-entering",
      "is-leaving",
      "cinema-enter-forward",
      "cinema-exit-forward",
      "cinema-enter-backward",
      "cinema-exit-backward"
    );
  }

  function goToPage(targetIndex) {
    const total = pages.length;
    if (targetIndex < 0) targetIndex = total - 1;
    if (targetIndex >= total) targetIndex = 0;
    if (targetIndex === currentPage || isTransitioning) return;

    isTransitioning = true;
    const prevEl = pages[currentPage];
    const nextEl = pages[targetIndex];
    const goingForward =
      targetIndex > currentPage || (currentPage === total - 1 && targetIndex === 0);

    currentPage = targetIndex;
    updateViewChrome();

    window.scrollTo({ top: 0, behavior: "smooth" });

    clearAnimClasses(prevEl);
    clearAnimClasses(nextEl);

    prevEl.classList.remove("active");
    prevEl.classList.add("is-leaving", goingForward ? "cinema-exit-forward" : "cinema-exit-backward");

    nextEl.classList.add("active", "is-entering", goingForward ? "cinema-enter-forward" : "cinema-enter-backward");

    let finished = false;
    const finishTransition = () => {
      if (finished) return;
      finished = true;
      clearAnimClasses(prevEl);
      clearAnimClasses(nextEl);
      isTransitioning = false;
    };

    nextEl.addEventListener("animationend", finishTransition, { once: true });
    setTimeout(finishTransition, 1200);
  }

  function handleNextPage() {
    goToPage((currentPage + 1) % pages.length);
  }

  function handlePrevPage() {
    goToPage((currentPage - 1 + pages.length) % pages.length);
  }

  // Hero Role Switcher
  function renderRoles() {
    const container = $(".role-switcher");
    container.innerHTML = data.roles
      .map(
        (r) => `
      <button type="button" class="role-btn ${r.id === activeRole ? "active" : ""}" data-role="${r.id}">
        ${r.label}
      </button>`
      )
      .join("");

    const current = data.roles.find((r) => r.id === activeRole);
    $("#roleHeadline").textContent = current.headline;
    $("#heroSummary").textContent = data.profile.summary;

    $$(".role-btn", container).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeRole = btn.dataset.role;
        renderRoles();
        renderSkills();
      });
    });
  }

  // Kappan AI Architecture Explorer
  function renderKappan() {
    const flagship = data.projects[0];
    $("#kappanTechRow").innerHTML = flagship.tech
      .map((t) => `<span class="tech-badge">${t}</span>`)
      .join("");

    $("#pipelineSteps").innerHTML = data.kappanArchitecture
      .map(
        (layer, idx) => `
      <button type="button" class="pipe-step ${idx === activePipeIndex ? "active" : ""}" data-idx="${idx}">
        <span class="pipe-step-left">
          <span class="pipe-num">${layer.step}</span>
          <span>${layer.name}</span>
        </span>
        <span class="pipe-badge">${layer.badge}</span>
      </button>`
      )
      .join("");

    const cur = data.kappanArchitecture[activePipeIndex];
    $("#pipelineDetail").innerHTML = `
      <h4>Layer ${cur.step}: ${cur.name}</h4>
      <p>${cur.summary}</p>
      <div class="comp-chips">
        ${cur.components.map((c) => `<span class="comp-chip">${c}</span>`).join("")}
      </div>
    `;

    $$(".pipe-step").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePipeIndex = Number(btn.dataset.idx);
        renderKappan();
      });
    });

    renderKappanLanguages();
    $("#flagshipBullets").innerHTML = flagship.highlights.map((b) => `<li>${b}</li>`).join("");
  }

  function renderKappanLanguages() {
    $("#langTabs").innerHTML = data.kappanLanguages
      .map(
        (lang, idx) => `
      <button type="button" class="lang-tab ${idx === activeLangIndex ? "active" : ""}" data-lang="${idx}">
        ${lang.code} • ${lang.name.split(" ")[0]}
      </button>`
      )
      .join("");

    const currentLang = data.kappanLanguages[activeLangIndex];
    $("#chatSim").innerHTML = `
      <div class="chat-channel">CHANNEL: ${currentLang.channel} (${currentLang.name})</div>
      <div class="chat-bubble">${currentLang.samplePrompt}</div>
      <div class="chat-trace">${currentLang.samplePipeline}</div>
    `;

    $$(".lang-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeLangIndex = Number(btn.dataset.lang);
        renderKappanLanguages();
      });
    });
  }

  // Projects Explorer
  function getFilteredProjects() {
    return data.projects.filter((p) => {
      const matchesGroup = activeFilter === "all" || p.filterGroup === activeFilter;
      const haystack = `${p.title} ${p.type} ${p.subtitle} ${p.tech.join(" ")} ${p.highlights.join(" ")}`.toLowerCase();
      const matchesSearch = !searchQuery || haystack.includes(searchQuery.toLowerCase());
      const matchesSkill =
        !selectedSkill ||
        haystack.includes(selectedSkill.toLowerCase()) ||
        (selectedSkill === "CNN (VGG-16)" && haystack.includes("vgg-16")) ||
        (selectedSkill === "Naive Bayes" && haystack.includes("naive bayes"));
      return matchesGroup && matchesSearch && matchesSkill;
    });
  }

  function renderProjects() {
    const list = getFilteredProjects();
    const banner = $("#activeSkillBanner");
    if (selectedSkill) {
      banner.hidden = false;
      $("#activeSkillName").textContent = selectedSkill;
    } else {
      banner.hidden = true;
    }

    const grid = $("#projectsGrid");
    if (list.length === 0) {
      grid.innerHTML = `
        <div class="panel" style="grid-column: 1 / -1;">
          <h3>No matching projects</h3>
          <p class="muted">Try clearing your search term or switching category filters.</p>
        </div>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (p) => `
      <article class="project-card ${p.featured ? "featured" : ""}" data-project-id="${p.id}" tabindex="0" role="button" aria-label="View details for ${p.title}">
        <div>
          <div class="project-top">
            <span class="badge">${p.type}</span>
            ${p.featured ? '<span class="tag-live">FLAGSHIP</span>' : ""}
          </div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-sub">${p.subtitle}</p>
        </div>
        <div>
          <div class="project-tags">
            ${p.tech.slice(0, 4).map((t) => `<span>${t}</span>`).join("")}
          </div>
          <div class="project-more" style="margin-top: 0.75rem;">Inspect details →</div>
        </div>
      </article>`
      )
      .join("");

    $$(".project-card", grid).forEach((card) => {
      const open = () => openProjectModal(card.dataset.projectId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openProjectModal(id) {
    const p = data.projects.find((item) => item.id === id);
    if (!p) return;
    $("#modalType").textContent = p.type;
    $("#modalTitle").textContent = p.title;
    $("#modalSubtitle").textContent = p.subtitle;
    $("#modalTech").innerHTML = p.tech.map((t) => `<span class="tech-badge">${t}</span>`).join("");
    $("#modalHighlights").innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");
    $("#projectModal").hidden = false;
  }

  // Skills & Coursework
  function renderSkills() {
    const roleObj = data.roles.find((r) => r.id === activeRole);
    const highlighted = new Set(roleObj.highlightSkills);

    $("#skillsMatrix").innerHTML = data.skills
      .map(
        (group) => `
      <div class="skill-group">
        <h3>${group.category}</h3>
        <div class="skill-chips">
          ${group.items
            .map((item) => {
              const isSelected = selectedSkill === item.name;
              const isRoleMatch = highlighted.has(item.name);
              return `<button type="button" class="skill-chip ${isSelected ? "active" : ""} ${isRoleMatch ? "role-highlight" : ""}" data-skill="${item.name}" data-note="${item.note}">${item.name}</button>`;
            })
            .join("")}
        </div>
      </div>`
      )
      .join("");

    $("#courseworkChips").innerHTML = data.profile.coursework
      .map((c) => `<span>${c}</span>`)
      .join("");

    $$(".skill-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const skillName = chip.dataset.skill;
        const note = chip.dataset.note;
        selectedSkill = selectedSkill === skillName ? null : skillName;
        renderSkills();
        renderProjects();

        if (selectedSkill) {
          const count = getFilteredProjects().length;
          $("#skillDetailBody").innerHTML = `
            <h4 style="margin:0 0 0.35rem;">${skillName}</h4>
            <p class="muted" style="margin:0 0 0.75rem;">${note}</p>
            <p style="margin:0 0 0.75rem; font-size:0.9rem;">Matching projects found: <strong>${count}</strong></p>
            <button type="button" id="jumpFilteredProjectsBtn" class="btn btn-secondary" style="padding:0.45rem 0.85rem; font-size:0.84rem;">View Filtered Projects →</button>
          `;
          $("#jumpFilteredProjectsBtn").addEventListener("click", () => goToPage(2));
        } else {
          $("#skillDetailBody").innerHTML = `<p class="muted">Select any skill chip on the left to view usage details and filter related projects.</p>`;
        }
      });
    });
  }

  // Experience, Education & Certifications
  function renderTimeline() {
    const expHtml = data.experience
      .map(
        (exp) => `
      <div class="timeline-item">
        <span class="badge">${exp.type} • ${exp.period}</span>
        <h4>${exp.role}</h4>
        <div class="timeline-meta">${exp.org}</div>
        <ul>${exp.details.map((d) => `<li>${d}</li>`).join("")}</ul>
      </div>`
      )
      .join("");

    const eduHtml = `
      <div class="timeline-item">
        <span class="badge">Education • ${data.profile.period}</span>
        <h4>${data.profile.degree}</h4>
        <div class="timeline-meta">${data.profile.institution}</div>
        <ul>
          <li>Current CGPA: <strong>${data.profile.cgpa}</strong></li>
          <li>Coursework: ${data.profile.coursework.join(", ")}</li>
        </ul>
      </div>
    `;

    $("#timelineList").innerHTML = expHtml + eduHtml;
  }

  function renderCerts() {
    const filtered =
      activeCertFilter === "All"
        ? data.certifications
        : data.certifications.filter((c) => c.issuer === activeCertFilter || c.category === activeCertFilter);

    $("#certsList").innerHTML = filtered
      .map(
        (c) => `
      <div class="cert-item">
        <div>
          <div class="cert-title">${c.title}</div>
          <div class="muted small">${c.issuer}</div>
        </div>
        <span class="badge">${c.year}</span>
      </div>`
      )
      .join("");
  }

  // Achievements
  function renderAchievements() {
    const stage = $("#achievementsStage");
    if (activeAchTab === "prizes") {
      stage.innerHTML = data.achievements.prizes
        .map(
          (item) => `
        <article class="ach-card">
          <span class="badge">${item.badge} • ${item.date}</span>
          <h4>${item.title}</h4>
          <p>${item.detail}</p>
        </article>`
        )
        .join("");
    } else if (activeAchTab === "hackathons") {
      stage.innerHTML = data.achievements.hackathons
        .map(
          (item) => `
        <article class="ach-card">
          <span class="badge">${item.badge} • ${item.date}</span>
          <h4>${item.title}</h4>
          <p>${item.detail}</p>
        </article>`
        )
        .join("");
    } else if (activeAchTab === "speeches") {
      stage.innerHTML = data.achievements.speeches
        .map(
          (s, i) => `
        <article class="ach-card">
          <span class="badge">Speech 0${i + 1} • ${s.year}</span>
          <h4>${s.topic}</h4>
          <p>${s.forum} • Theme: ${s.theme}</p>
        </article>`
        )
        .join("");
    } else {
      stage.innerHTML = data.achievements.leadership
        .map(
          (l) => `
        <article class="ach-card">
          <span class="badge">Leadership</span>
          <h4>${l.role}</h4>
          <p style="color:var(--text); font-weight:500; margin-bottom:0.4rem;">${l.highlight}</p>
          <p>${l.detail}</p>
        </article>`
        )
        .join("");
    }
  }

  // Command Palette
  const commands = [
    { label: "Overview", hint: "Intro", action: () => goToPage(0) },
    { label: "Kappan AI Architecture", hint: "Flagship", action: () => goToPage(1) },
    { label: "Projects Explorer", hint: "11 Projects", action: () => goToPage(2) },
    { label: "Skills & Coursework", hint: "Tech Stack", action: () => goToPage(3) },
    { label: "Experience & Certifications", hint: "Credentials", action: () => goToPage(4) },
    { label: "Hackathons, Prizes & Leadership", hint: "Achievements", action: () => goToPage(5) },
    { label: "Contact", hint: "Get in Touch", action: () => goToPage(6) },
    { label: "Copy Email Address", hint: "prawinkrish1705@gmail.com", action: () => copyText(data.profile.email, "Email copied") },
    { label: "Copy Phone Number", hint: "+91 9345809191", action: () => copyText(data.profile.phone, "Phone copied") },
    { label: "Toggle Dark / Light Theme", hint: "Appearance", action: toggleTheme },
    { label: "Print / Save Portfolio PDF", hint: "Print", action: () => window.print() }
  ];

  function renderCmdList(query = "") {
    const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));
    $("#cmdList").innerHTML = filtered
      .map(
        (c, idx) => `
      <li class="cmd-item" data-cmd-idx="${idx}">
        <span>${c.label}</span>
        <span class="mono muted small">${c.hint}</span>
      </li>`
      )
      .join("");

    $$(".cmd-item").forEach((el) => {
      el.addEventListener("click", () => {
        const cmd = filtered[Number(el.dataset.cmdIdx)];
        $("#cmdModal").hidden = true;
        cmd.action();
      });
    });
  }

  function openCmdPalette() {
    $("#cmdModal").hidden = false;
    const input = $("#cmdInput");
    input.value = "";
    renderCmdList("");
    setTimeout(() => input.focus(), 20);
  }

  // Social links
  function handleSocialClick(network) {
    const saved = localStorage.getItem(`pk_url_${network}`);
    const configured = data.profile.links[network] || saved;
    if (configured) {
      window.open(configured, "_blank", "noopener,noreferrer");
      return;
    }
    pendingSocialKey = network;
    $("#socialModalBadge").textContent = network.toUpperCase();
    $("#socialModalTitle").textContent = `Add ${network === "linkedin" ? "LinkedIn" : "GitHub"} Profile URL`;
    $("#socialUrlInput").value = "";
    $("#socialModal").hidden = false;
  }

  // Bind Events
  function bindEvents() {
    $("#themeToggle").addEventListener("click", toggleTheme);
    $("#printBtn").addEventListener("click", () => window.print());
    $("#openCmdBtn").addEventListener("click", openCmdPalette);
    $("#copyEmailBtn").addEventListener("click", () => copyText(data.profile.email, "Email copied"));
    $("#ambientCue").addEventListener("click", handleNextPage);

    // Navbar / Hero CTA section jumps
    $$("[data-go-page]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        goToPage(Number(el.dataset.goPage));
      });
    });

    // Click any non-interactive part of the page to smoothly transition to the next view
    $("#pagesViewport").addEventListener("click", (e) => {
      // Do not transition if user is highlighting text
      const selection = window.getSelection();
      if (selection && selection.toString().trim().length > 0) return;

      // Do not transition if a modal is open
      const modalOpen = !$("#projectModal").hidden || !$("#cmdModal").hidden || !$("#socialModal").hidden;
      if (modalOpen) return;

      // Ignore clicks on interactive controls
      const interactive = e.target.closest(
        "button, a, input, textarea, select, label, .project-card, .skill-chip, .pipe-step, .lang-tab, .ach-tab, .filter-pill, .mini-filter, .role-btn, .copy-inline, .search-box"
      );
      if (interactive) return;

      handleNextPage();
    });

    $$(".copy-inline").forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.dataset.copy, "Copied"));
    });

    $$(".social-link-btn").forEach((btn) => {
      btn.addEventListener("click", () => handleSocialClick(btn.dataset.network));
    });

    $$("#projectFilters .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        $$("#projectFilters .filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        activeFilter = pill.dataset.filter;
        renderProjects();
      });
    });

    $("#projectSearch").addEventListener("input", (e) => {
      searchQuery = e.target.value.trim();
      $("#clearSearchBtn").hidden = !searchQuery;
      renderProjects();
    });

    $("#clearSearchBtn").addEventListener("click", () => {
      searchQuery = "";
      $("#projectSearch").value = "";
      $("#clearSearchBtn").hidden = true;
      renderProjects();
    });

    $("#clearSkillFilter").addEventListener("click", () => {
      selectedSkill = null;
      $("#skillDetailBody").innerHTML = `<p class="muted">Select any skill chip on the left to view usage details and filter related projects.</p>`;
      renderSkills();
      renderProjects();
    });

    $$("#certFilters .mini-filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#certFilters .mini-filter").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCertFilter = btn.dataset.cert;
        renderCerts();
      });
    });

    $$(".ach-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        $$(".ach-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        activeAchTab = tab.dataset.ach;
        renderAchievements();
      });
    });

    $("#contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#senderName").value.trim();
      const subject = $("#mailSubject").value.trim();
      const body = $("#mailBody").value.trim();
      const mailto = `mailto:${data.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name}\n\n${body}`)}`;
      window.location.href = mailto;
      showToast("Opening email draft...");
    });

    $("#socialUrlForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const url = $("#socialUrlInput").value.trim();
      if (!url || !pendingSocialKey) return;
      localStorage.setItem(`pk_url_${pendingSocialKey}`, url);
      $("#socialModal").hidden = true;
      window.open(url, "_blank", "noopener,noreferrer");
      showToast("Profile URL saved in browser");
    });

    // Modals close
    $("#closeModalBtn").addEventListener("click", () => ($("#projectModal").hidden = true));
    $("#closeSocialModalBtn").addEventListener("click", () => ($("#socialModal").hidden = true));
    $("#projectModal").addEventListener("click", (e) => {
      if (e.target === $("#projectModal")) $("#projectModal").hidden = true;
    });
    $("#cmdModal").addEventListener("click", (e) => {
      if (e.target === $("#cmdModal")) $("#cmdModal").hidden = true;
    });
    $("#socialModal").addEventListener("click", (e) => {
      if (e.target === $("#socialModal")) $("#socialModal").hidden = true;
    });

    $("#cmdInput").addEventListener("input", (e) => renderCmdList(e.target.value));

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openCmdPalette();
        return;
      }
      if (e.key === "Escape") {
        $("#projectModal").hidden = true;
        $("#cmdModal").hidden = true;
        $("#socialModal").hidden = true;
        return;
      }

      const tag = document.activeElement?.tagName;
      const inInput = tag === "INPUT" || tag === "TEXTAREA";
      const modalOpen = !$("#projectModal").hidden || !$("#cmdModal").hidden || !$("#socialModal").hidden;
      if (inInput || modalOpen) return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNextPage();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrevPage();
      }
    });
  }

  // Init
  initTheme();
  updateViewChrome();
  renderRoles();
  renderKappan();
  renderProjects();
  renderSkills();
  renderTimeline();
  renderCerts();
  renderAchievements();
  bindEvents();
})();
