(() => {
  const { apps, installGuides, faqs } = window.KAYCEE_HUB_DATA;

  let currentHeroIdx = 0;
  let currentFilter = "all";
  let currentGuide = "ae";
  let currentChangelog = "all";
  let activeLightboxAppId = "kaycee-kit";
  let toastTimer = null;

  // DOM helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const getApp = (id) => apps.find((a) => a.id === id) || apps[0];

  function showToast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  // Build HTML for each app's unobstructed real UI showcase stage
  function renderAppStageHTML(app, showZoomHint = true) {
    const zoomTag = showZoomHint
      ? `<span class="stage-zoom-hint">⤢ Click to zoom UI</span>`
      : "";
    if (app.stageStyle === "checker") {
      return `
        <div class="app-ui-stage checker-stage" data-lightbox="${app.id}" role="button" tabindex="0" aria-label="Zoom ${app.name} UI">
          <div class="checker-shot-frame">
            <img src="${app.previewImage}" alt="${app.name} Real Telegram Bot UI" />
          </div>
          <div class="uploud-stage-info">
            <span class="checker-kicker">TELEGRAM BOT · INLINE UI</span>
            <div class="uploud-stage-title">Kaycee Checker</div>
            <p class="uploud-stage-sub">Instant TikTok quality analyzer &amp; multi-resolution downloader inside Telegram.</p>
            <div class="uploud-mod-list">
              <div class="uploud-mod-row">
                <span class="checker-mod-dot"></span>
                <div><strong>MULTI-RES &amp; ORIGINAL</strong><span>576p · 720p · 1080p · Original HD &amp; MP3</span></div>
              </div>
              <div class="uploud-mod-row">
                <span class="checker-mod-dot"></span>
                <div><strong>CHECK &amp; VQ SCORE</strong><span>Codec, FPS, bitrate &amp; compression audit</span></div>
              </div>
              <div class="uploud-mod-row">
                <span class="checker-mod-dot"></span>
                <div><strong>SHAZAM RECOGNIZER</strong><span>Detect song title directly from TikTok audio</span></div>
              </div>
              <div class="uploud-mod-row">
                <span class="checker-mod-dot"></span>
                <div><strong>PREVIEW &amp; CREATOR</strong><span>Quick clip preview &amp; @creator profile link</span></div>
              </div>
            </div>
          </div>
          ${zoomTag}
        </div>
      `;
    }
    if (app.stageStyle === "uploud") {
      return `
        <div class="app-ui-stage uploud-stage" data-lightbox="${app.id}" role="button" tabindex="0" aria-label="Zoom ${app.name} UI">
          <div class="uploud-popup-frame">
            <img src="${app.previewImage}" alt="${app.name} Real Chrome Popup UI" />
          </div>
          <div class="uploud-stage-info">
            <span class="uploud-kicker">CHROME EXTENSION POPUP</span>
            <div class="uploud-stage-title">Kaycee :3 Studio</div>
            <p class="uploud-stage-sub">Liquid Glass popup UI running natively inside Chrome Manifest V3.</p>
            <div class="uploud-mod-list">
              <div class="uploud-mod-row">
                <span class="uploud-mod-dot"></span>
                <div><strong>60 FPS FORCE</strong><span>Bypasses TikTok 576p canvas downgrade</span></div>
              </div>
              <div class="uploud-mod-row">
                <span class="uploud-mod-dot"></span>
                <div><strong>ANALYST FYP</strong><span>Real-time TikTok algorithm score &amp; reach</span></div>
              </div>
              <div class="uploud-mod-row">
                <span class="uploud-mod-dot"></span>
                <div><strong>KEcho DETECTOR</strong><span>Instant Shazam-style music recognizer</span></div>
              </div>
              <div class="uploud-mod-row">
                <span class="uploud-mod-dot"></span>
                <div><strong>HD DOWNLOAD</strong><span>1-click lossless MP4 &amp; MP3 grabber</span></div>
              </div>
            </div>
          </div>
          ${zoomTag}
        </div>
      `;
    }
    return `
      <div class="app-ui-stage" style="background: ${app.previewBg}" data-lightbox="${app.id}" role="button" tabindex="0" aria-label="Zoom ${app.name} UI">
        <img class="stage-img" src="${app.previewImage}" alt="${app.name} Real Main Interface" />
        ${zoomTag}
      </div>
    `;
  }

  // =========================================================================
  // 1. HERO FEATURED CAROUSEL
  // =========================================================================
  function renderHeroDashes() {
    const wrap = $("#heroDashes");
    wrap.innerHTML = apps
      .map(
        (app, i) => `
        <button
          type="button"
          class="hero-dash ${i === currentHeroIdx ? "active" : ""}"
          data-hero-idx="${i}"
          aria-label="Show ${app.name}"
          aria-selected="${i === currentHeroIdx}"
        ></button>
      `
      )
      .join("");
  }

  function updateHeroSlide(index, animate = true) {
    currentHeroIdx = (index + apps.length) % apps.length;
    const app = apps[currentHeroIdx];
    const content = $("#heroContent");

    const applyText = () => {
      $("#heroEyebrow").textContent = app.eyebrow;
      $("#heroTitle").textContent = app.name;
      $("#heroDesc").textContent = app.heroDesc;
      $("#heroDownloadBtn").textContent = app.heroCta;
      $("#heroDownloadBtn").dataset.appId = app.id;
      $("#heroDetailsBtn").dataset.appId = app.id;
      renderHeroDashes();
    };

    if (!animate) {
      applyText();
      return;
    }

    content.classList.add("switching");
    setTimeout(() => {
      applyText();
      content.classList.remove("switching");
    }, 170);
  }

  // =========================================================================
  // 2. BENTO QUICK DOWNLOAD PILLS
  // =========================================================================
  function renderQuickDownloads() {
    $("#quickDownloadStack").innerHTML = apps
      .map(
        (app) => `
        <button type="button" class="quick-dl-pill ${app.pillColor}" data-download="${app.id}">
          <span class="quick-dl-icon">${app.quickIcon === "external" ? "↗" : "↓"}</span>
          <span class="quick-dl-text">${app.quickLabel}</span>
        </button>
      `
      )
      .join("");
  }

  // =========================================================================
  // 3. 2x2 DOWNLOAD CATALOG (WITH REAL MAIN UIs)
  // =========================================================================
  function renderCatalog() {
    const filtered =
      currentFilter === "all"
        ? apps
        : apps.filter((a) => a.category === currentFilter);

    $("#catalogGrid").innerHTML = filtered
      .map(
        (app) => `
        <article class="app-card">
          ${renderAppStageHTML(app, true)}
          <div class="app-card-body">
            <div class="app-meta-row">
              <span class="badge badge-blush">${app.platformLabel}</span>
              <span class="badge badge-lilac">${app.verSize}</span>
            </div>
            <h3 class="app-card-title">${app.name}</h3>
            <p class="app-card-subtitle">${app.subtitle}</p>
            <p class="app-card-desc">${app.shortDesc}</p>
            <div class="chip-row">
              ${app.chips.map((c) => `<span class="chip">${c}</span>`).join("")}
            </div>
            <p class="app-compat">Compatible:  ${app.compat}</p>
            <div class="app-card-footer">
              <button type="button" class="btn btn-lavender" data-download="${app.id}">
                ${app.primaryCta}
              </button>
              <button type="button" class="btn btn-outline-ink" data-detail="${app.id}">
                Details
              </button>
              <a
                href="${app.repoUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="app-card-github"
              >
                GitHub Repo ↗
              </a>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  // =========================================================================
  // 4. INTERACTIVE INSTALL GUIDE & FAQ
  // =========================================================================
  function downloadRegHelper() {
    const regContent = [
      "Windows Registry Editor Version 5.00",
      "",
      "[HKEY_CURRENT_USER\\Software\\Adobe\\CSXS.9]",
      '"PlayerDebugMode"="1"',
      "",
      "[HKEY_CURRENT_USER\\Software\\Adobe\\CSXS.10]",
      '"PlayerDebugMode"="1"',
      "",
      "[HKEY_CURRENT_USER\\Software\\Adobe\\CSXS.11]",
      '"PlayerDebugMode"="1"',
      "",
      "[HKEY_CURRENT_USER\\Software\\Adobe\\CSXS.12]",
      '"PlayerDebugMode"="1"',
      "",
    ].join("\r\n");

    const blob = new Blob([regContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Enable_AE_PlayerDebugMode.reg";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Downloaded Enable_AE_PlayerDebugMode.reg");
  }

  function renderInstallGuide() {
    const g = installGuides[currentGuide];
    $("#guideContent").innerHTML = `
      <div class="guide-steps-card">
        <div class="guide-steps-header">
          <h3>${g.title}</h3>
          <span class="badge badge-blush">${g.badge}</span>
        </div>
        <div class="step-list">
          ${g.steps
            .map(
              (st) => `
              <div class="step-item">
                <span class="step-num">${st.num}</span>
                <div>
                  <h4>${st.title}</h4>
                  <p>${st.desc}</p>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      </div>

      <aside class="helper-card">
        <span class="helper-pill">${g.helperPill}</span>
        <h3>${g.helperTitle}</h3>
        <p class="helper-desc">${g.helperDesc}</p>
        ${g.blocks
          .map(
            (blk, i) => `
            <div class="code-group">
              <div class="code-label-row">
                <span class="code-label">${blk.label}</span>
                <button type="button" class="copy-mini-btn" data-copy-idx="${i}">Copy</button>
              </div>
              <pre class="code-box"><code>${blk.code.replace(/</g, "&lt;")}</code></pre>
            </div>
          `
          )
          .join("")}
        <div class="helper-cta">
          <button type="button" class="btn btn-white-hero" data-helper-action="${g.helperAction}">
            ${g.helperBtnText}
          </button>
        </div>
      </aside>
    `;
  }

  function renderFaqs() {
    $("#faqList").innerHTML = faqs
      .map(
        (item, idx) => `
        <div class="faq-item ${idx === 0 ? "open" : ""}">
          <button type="button" class="faq-trigger" aria-expanded="${idx === 0}">
            <span>${item.q}</span>
            <span class="faq-icon">${idx === 0 ? "−" : "+"}</span>
          </button>
          <div class="faq-body">${item.a}</div>
        </div>
      `
      )
      .join("");
  }

  // =========================================================================
  // 5. CHANGELOG & GITHUB VERSION ARCHIVE
  // =========================================================================
  function getAllChangelogEntries() {
    const entries = [];
    const targetApps =
      currentChangelog === "all"
        ? apps
        : apps.filter((a) => a.id === currentChangelog);

    targetApps.forEach((app) => {
      const rels = Array.isArray(app.releases) && app.releases.length
        ? app.releases
        : [
            {
              tag: app.version,
              version: app.version,
              badge: app.changelogTag,
              date: app.changelogDate,
              sortDate: "2026-01-01T00:00:00Z",
              releaseUrl: app.releasesUrl || app.repoUrl,
              zipUrl: app.downloadUrl,
              zipName: app.fileName,
              isExternal: app.actionType === "external",
              items: app.changelogItems || [],
            },
          ];

      rels.forEach((rel, idx) => {
        entries.push({ app, rel, isLatestForApp: idx === 0 });
      });
    });

    // When showing All Apps, sort chronologically newest first (real GitHub dates)
    if (currentChangelog === "all") {
      entries.sort((a, b) =>
        String(b.rel.sortDate || "").localeCompare(String(a.rel.sortDate || ""))
      );
    }
    return entries;
  }

  function renderChangelog() {
    const entries = getAllChangelogEntries();

    $("#changelogStack").innerHTML = entries
      .map(({ app, rel, isLatestForApp }) => {
        const ghLabel = rel.isExternal ? "GitHub Commits ↗" : `GitHub Tag ${rel.tag} ↗`;
        const dlBtnHtml = rel.isExternal
          ? `<a href="${rel.zipUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-ink changelog-dl-btn">↗ Open ${rel.zipName}</a>`
          : isLatestForApp
          ? `<button type="button" class="btn btn-outline-ink changelog-dl-btn" data-download="${app.id}">↓ ${rel.zipName}</button>`
          : `<a href="${rel.zipUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-ink changelog-dl-btn">↓ ${rel.zipName}</a>`;

        return `
        <article class="changelog-card">
          <div class="changelog-top">
            <div class="changelog-left">
              <span class="changelog-app-pill ${app.pillColor}">${app.name}  ${rel.version}</span>
              <span class="badge badge-blush">${rel.badge}</span>
              <span class="changelog-date">${rel.date}</span>
            </div>
            <div class="changelog-actions">
              <a
                href="${rel.releaseUrl || app.repoUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="changelog-gh-link"
              >
                ${ghLabel}
              </a>
              ${dlBtnHtml}
            </div>
          </div>
          <ul class="changelog-bullets">
            ${(rel.items || [])
              .map(
                (it) => `
                <li>
                  <span class="tag-chip ${it.type}">${it.type}</span>
                  <span>${it.text}</span>
                </li>
              `
              )
              .join("")}
          </ul>
        </article>
      `;
      })
      .join("");
  }

  function syncBentoPreviewVersions() {
    const kit = getApp("kaycee-kit");
    const flow = getApp("kaycee-flow");
    const kitEl = $("#bentoVerKit");
    const flowEl = $("#bentoVerFlow");
    if (kitEl && kit) kitEl.textContent = `${kit.version} · .zip`;
    if (flowEl && flow) flowEl.textContent = `${flow.version} · .zip`;
  }

  // Optional live GitHub Releases sync (cached 15 min in sessionStorage, silent fallback offline)
  function formatReleaseDate(isoStr) {
    try {
      const d = new Date(isoStr);
      if (isNaN(d.getTime())) return "";
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const day = String(d.getUTCDate()).padStart(2, "0");
      return `${day} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
    } catch {
      return "";
    }
  }

  function parseGitHubReleaseNotes(body, fallbackTitle) {
    const lines = String(body || "")
      .split(/\r?\n/)
      .map((l) => l.replace(/^[\s\-*•]+/, "").trim())
      .filter((l) => l && !l.startsWith("#") && l.length > 3);
    if (!lines.length) {
      return [{ type: "NEW", text: fallbackTitle || "Official GitHub release package" }];
    }
    return lines.slice(0, 5).map((line) => {
      const low = line.toLowerCase();
      let type = "NEW";
      if (low.startsWith("fix") || low.includes("bug") || low.includes("perbaikan")) type = "FIX";
      else if (low.startsWith("perf") || low.includes("optim") || low.includes("refactor")) type = "PERF";
      return { type, text: line.replace(/\*\*/g, "") };
    });
  }

  async function syncGitHubReleases() {
    const CACHE_KEY = "kaycee_studio_gh_sync_v1";
    const TTL_MS = 15 * 60 * 1000;
    let cached = null;
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Date.now() - parsed.ts < TTL_MS) cached = parsed.data;
      }
    } catch {}

    const repoData = cached || {};
    if (!cached) {
      let anySuccess = false;
      await Promise.all(
        apps.map(async (app) => {
          if (!app.githubRepo) return;
          try {
            const res = await fetch(
              `https://api.github.com/repos/${app.githubRepo}/releases?per_page=5`,
              { headers: { Accept: "application/vnd.github+json" } }
            );
            if (!res.ok) return;
            const list = await res.json();
            if (Array.isArray(list) && list.length > 0) {
              repoData[app.id] = list;
              anySuccess = true;
            }
          } catch {}
        })
      );
      if (anySuccess) {
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: repoData }));
        } catch {}
      }
    }

    let changed = false;
    apps.forEach((app) => {
      const ghList = repoData[app.id];
      if (!Array.isArray(ghList) || !ghList.length) return;

      const latest = ghList[0];
      const tag = String(latest.tag_name || "").trim();
      if (!tag) return;
      const ver = tag.startsWith("v") ? tag : `v${tag}`;
      const existingTags = new Set((app.releases || []).map((r) => r.tag));

      // Only override if GitHub has a newer tag than our built-in snapshot
      if (!existingTags.has(tag)) {
        const dateStr = formatReleaseDate(latest.published_at || latest.created_at) || app.changelogDate;
        const zipUrl = `https://github.com/${app.githubRepo}/archive/refs/tags/${encodeURIComponent(tag)}.zip`;
        const zipName = `${app.githubRepo.split("/")[1]}-${tag}.zip`;
        const newRel = {
          tag,
          version: ver,
          badge: latest.prerelease ? "BETA" : "LATEST",
          date: dateStr,
          sortDate: latest.published_at || latest.created_at || new Date().toISOString(),
          releaseUrl: latest.html_url || `https://github.com/${app.githubRepo}/releases/tag/${encodeURIComponent(tag)}`,
          zipUrl,
          zipName,
          items: parseGitHubReleaseNotes(latest.body, latest.name),
        };
        if (Array.isArray(app.releases) && app.releases.length && app.releases[0].badge === "LATEST") {
          app.releases[0].badge = "RELEASE";
        }
        app.releases = [newRel, ...(app.releases || [])];
        app.version = ver;
        app.versionBadge = latest.prerelease ? `${ver.toUpperCase()}` : `${ver} RELEASE`;
        app.verSize = `${ver} · GitHub .ZIP`;
        app.quickLabel = `${app.name} · ${ver} (.zip)`;
        app.heroCta = `↓ Download ${ver} (.zip)`;
        app.detailCta = `↓ Download ${app.name} ${ver} (.zip)`;
        app.fileName = `${app.name.replace(/\s+/g, "_")}_${ver}.zip`;
        if (app.actionType !== "external") app.downloadUrl = zipUrl;
        changed = true;
      }
    });

    if (changed) {
      updateHeroSlide(currentHeroIdx, false);
      syncBentoPreviewVersions();
      renderQuickDownloads();
      renderCatalog();
      renderChangelog();
    }
  }

  // =========================================================================
  // 6. FULL-PAGE APP DETAIL VIEW (ALL 4 APPS!)
  // =========================================================================
  function openAppDetail(appId, updateHash = true) {
    const app = getApp(appId);
    $("#homeView").classList.add("hidden");
    $("#detailView").classList.remove("hidden");

    $$(".nav-link").forEach((l) =>
      l.classList.toggle("active", l.dataset.section === "downloads")
    );

    $("#detailContainer").innerHTML = `
      <div class="detail-topbar">
        <button type="button" class="back-btn" id="detailBackBtn">← All Downloads</button>
        <div class="detail-switcher">
          ${apps
            .map(
              (a) => `
              <button
                type="button"
                class="filter-pill ${a.id === app.id ? "active" : ""}"
                data-detail="${a.id}"
              >
                ${a.name}
              </button>
            `
            )
            .join("")}
        </div>
      </div>

      <div class="detail-hero-card">
        ${renderAppStageHTML(app, true)}
        <div>
          <div class="detail-badges">
            <span class="badge badge-blush">${app.packageBadge}</span>
            <span class="badge badge-lilac">${app.versionBadge}</span>
            <span class="badge badge-rose">${app.size} · FREE</span>
          </div>
          <h1 class="detail-title">${app.name}</h1>
          <p class="detail-subtitle">${app.subtitle}</p>
          <p class="detail-desc">${app.detailDesc}</p>

          <div class="detail-specs-grid">
            ${app.specs
              .map(
                (sp) => `
                <div class="spec-box">
                  <span>${sp.label}</span>
                  <strong>${sp.value}</strong>
                </div>
              `
              )
              .join("")}
          </div>

          <div class="detail-cta-row">
            <button type="button" class="btn btn-lavender btn-lg" data-download="${app.id}">
              ${app.detailCta}
            </button>
            <a
              href="${app.repoUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-outline-ink btn-lg"
            >
              ${app.secondaryCta}
            </a>
          </div>
          <p class="detail-build-note">${app.buildNote}</p>
        </div>
      </div>

      <div class="detail-lower-grid">
        <div>
          <h2 class="detail-col-title">${app.sectionLeftTitle}</h2>
          <div class="detail-features-grid">
            ${app.features
              .map(
                (f) => `
                <div class="feature-card">
                  <span class="feature-num">${f.num}</span>
                  <h4>${f.title}</h4>
                  <p>${f.desc}</p>
                </div>
              `
              )
              .join("")}
          </div>
        </div>

        <div>
          <h2 class="detail-col-title">${app.sectionRightTitle}</h2>
          <div class="detail-setup-card">
            <span class="badge badge-blush">${app.setupPill}</span>
            <ul class="detail-setup-list">
              ${app.setupSteps.map((s) => `<li>${s}</li>`).join("")}
            </ul>
          </div>

          <div class="detail-req-card">
            <h4>${app.reqTitle}</h4>
            ${app.reqs
              .map(
                (r) => `
                <div class="req-row">
                  <strong>${r.key}</strong>
                  <span>${r.value}</span>
                </div>
              `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;

    if (updateHash && window.location.hash !== `#app/${app.id}`) {
      history.pushState(null, "", `#app/${app.id}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeAppDetail(targetSection = null) {
    $("#detailView").classList.add("hidden");
    $("#homeView").classList.remove("hidden");

    if (targetSection) {
      history.replaceState(null, "", `#${targetSection}`);
      const el = document.getElementById(targetSection);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 30);
      }
      $$(".nav-link").forEach((l) =>
        l.classList.toggle("active", l.dataset.section === targetSection)
      );
    } else {
      history.replaceState(null, "", "#home");
      window.scrollTo({ top: 0, behavior: "smooth" });
      $$(".nav-link").forEach((l) =>
        l.classList.toggle("active", l.dataset.section === "home")
      );
    }
  }

  // =========================================================================
  // 7. DOWNLOAD CONFIRMATION MODAL & FULL-SIZE UI LIGHTBOX
  // =========================================================================
  function openDownloadModal(appId) {
    const app = getApp(appId);
    const isExt = app.actionType === "external";

    $("#dlModalStatus").textContent = isExt
      ? "✦  CLOUD TELEGRAM BOT"
      : "✓  DOWNLOAD READY";
    $("#dlModalTitle").textContent = `${app.name} ${app.version}`;
    $("#dlModalMeta").textContent = `${app.fileName}  ·  ${app.size}  ·  Verified Release`;
    $("#dlModalLead").textContent = isExt
      ? "Try @kayceechekerbot live on Telegram — zero installation required."
      : "Grab the latest official ZIP package from GitHub.";
    $("#dlModalSub").textContent = isExt
      ? "Click below to open https://t.me/kayceechekerbot directly in your Telegram app."
      : "Click the direct download link below to get the latest verified build.";

    const primary = $("#dlModalPrimary");
    primary.href = app.downloadUrl;
    primary.textContent = isExt
      ? `↗ Open ${app.fileName} on Telegram`
      : `↓ Direct Download (${app.fileName})`;

    $("#dlModalSteps").innerHTML = app.setupSteps
      .map((s) => `<li>${s}</li>`)
      .join("");

    const secBtn = $("#dlModalSecondaryBtn");
    if (app.category === "ae" || app.category === "chrome") {
      secBtn.textContent = "View Repo on GitHub ↗";
      secBtn.href = app.repoUrl;
    } else {
      secBtn.textContent = "Source Code on GitHub ↗";
      secBtn.href = app.repoUrl;
    }

    $("#dlModalGuideBtn").dataset.guideCategory = app.category;
    $("#downloadModal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function renderLightbox(appId) {
    activeLightboxAppId = appId;
    const app = getApp(appId);
    $("#lbTitle").textContent = `${app.name} — Main Interface Preview`;
    $("#lbSub").textContent = app.previewCaption;

    const stage = $("#lbStage");
    stage.style.background = app.previewBg;
    stage.innerHTML = `<img src="${app.previewImage}" alt="${app.name} Main Interface" />`;

    $("#lbSwitcher").innerHTML = apps
      .map(
        (a) => `
        <button
          type="button"
          class="filter-pill ${a.id === app.id ? "active" : ""}"
          data-lb-switch="${a.id}"
        >
          ${a.name}
        </button>
      `
      )
      .join("");

    $("#lbDownloadBtn").textContent = app.detailCta;
    $("#lbDownloadBtn").dataset.download = app.id;
    $("#lbDetailBtn").dataset.detail = app.id;
  }

  function openLightbox(appId) {
    renderLightbox(appId);
    $("#lightboxModal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.classList.add("hidden");
    if (
      $("#downloadModal").classList.contains("hidden") &&
      $("#lightboxModal").classList.contains("hidden") &&
      $("#mobileDrawer").classList.contains("hidden")
    ) {
      document.body.style.overflow = "";
    }
  }

  // =========================================================================
  // 8. EVENT DELEGATION & ROUTING
  // =========================================================================
  document.addEventListener("click", (e) => {
    // Hero arrows & dashes
    if (e.target.closest("#heroPrev")) {
      updateHeroSlide(currentHeroIdx - 1);
      return;
    }
    if (e.target.closest("#heroNext")) {
      updateHeroSlide(currentHeroIdx + 1);
      return;
    }
    const dash = e.target.closest("[data-hero-idx]");
    if (dash) {
      updateHeroSlide(Number(dash.dataset.heroIdx));
      return;
    }
    if (e.target.closest("#heroDownloadBtn")) {
      openDownloadModal(apps[currentHeroIdx].id);
      return;
    }
    if (e.target.closest("#heroDetailsBtn")) {
      openAppDetail(apps[currentHeroIdx].id);
      return;
    }

    // Download modal triggers
    const dlBtn = e.target.closest("[data-download]");
    if (dlBtn) {
      closeModal("lightboxModal");
      openDownloadModal(dlBtn.dataset.download);
      return;
    }

    // Detail view triggers
    const detBtn = e.target.closest("[data-detail]");
    if (detBtn) {
      closeModal("lightboxModal");
      closeModal("downloadModal");
      openAppDetail(detBtn.dataset.detail);
      return;
    }

    if (e.target.closest("#detailBackBtn")) {
      closeAppDetail("downloads");
      return;
    }

    // Lightbox triggers & switcher
    const lbTrigger = e.target.closest("[data-lightbox]");
    if (lbTrigger) {
      openLightbox(lbTrigger.dataset.lightbox);
      return;
    }
    const lbSwitch = e.target.closest("[data-lb-switch]");
    if (lbSwitch) {
      renderLightbox(lbSwitch.dataset.lbSwitch);
      return;
    }

    // Close modals
    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) {
      closeModal(closeBtn.dataset.closeModal);
      return;
    }
    if (e.target.id === "downloadModal") {
      closeModal("downloadModal");
      return;
    }
    if (e.target.id === "lightboxModal") {
      closeModal("lightboxModal");
      return;
    }

    // Modal -> jump to Install Guide
    if (e.target.closest("#dlModalGuideBtn")) {
      const cat = e.target.closest("#dlModalGuideBtn").dataset.guideCategory || "ae";
      closeModal("downloadModal");
      currentGuide = cat;
      $$("#guideTabs .filter-pill").forEach((b) =>
        b.classList.toggle("active", b.dataset.guide === currentGuide)
      );
      renderInstallGuide();
      closeAppDetail("install-guide");
      return;
    }

    // Catalog filter pills
    const filterBtn = e.target.closest("#catalogFilters [data-filter]");
    if (filterBtn) {
      currentFilter = filterBtn.dataset.filter;
      $$("#catalogFilters .filter-pill").forEach((b) =>
        b.classList.toggle("active", b === filterBtn)
      );
      renderCatalog();
      return;
    }

    // Install guide tabs
    const guideBtn = e.target.closest("#guideTabs [data-guide]");
    if (guideBtn) {
      currentGuide = guideBtn.dataset.guide;
      $$("#guideTabs .filter-pill").forEach((b) =>
        b.classList.toggle("active", b === guideBtn)
      );
      renderInstallGuide();
      return;
    }

    // Copy command in Install Guide
    const copyBtn = e.target.closest("[data-copy-idx]");
    if (copyBtn) {
      const idx = Number(copyBtn.dataset.copyIdx);
      const code = installGuides[currentGuide].blocks[idx].code;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => showToast("Command copied to clipboard!"));
      } else {
        showToast("Copied: " + code);
      }
      return;
    }

    // Helper CTA actions
    const helperBtn = e.target.closest("[data-helper-action]");
    if (helperBtn) {
      const act = helperBtn.dataset.helperAction;
      if (act === "download-reg") downloadRegHelper();
      else if (act === "download-uploud") openDownloadModal("kaycee-uploud");
      else if (act === "open-checker") openDownloadModal("kaycee-checker");
      return;
    }

    // FAQ Accordion
    const faqTrig = e.target.closest(".faq-trigger");
    if (faqTrig) {
      const item = faqTrig.closest(".faq-item");
      const wasOpen = item.classList.contains("open");
      $$(".faq-item").forEach((el) => {
        el.classList.remove("open");
        $(".faq-icon", el).textContent = "+";
        $(".faq-trigger", el).setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("open");
        $(".faq-icon", item).textContent = "−";
        faqTrig.setAttribute("aria-expanded", "true");
      }
      return;
    }

    // Changelog filter pills
    const clBtn = e.target.closest("#changelogFilters [data-cl]");
    if (clBtn) {
      currentChangelog = clBtn.dataset.cl;
      $$("#changelogFilters .filter-pill").forEach((b) =>
        b.classList.toggle("active", b === clBtn)
      );
      renderChangelog();
      return;
    }

    // Navbar links when inside Detail View
    const navLink = e.target.closest(".nav-link, [data-nav-home], [data-drawer-link]");
    if (navLink) {
      const href = navLink.getAttribute("href") || "#home";
      const sec = href.replace("#", "");
      closeModal("mobileDrawer");
      if (!$("#detailView").classList.contains("hidden")) {
        e.preventDefault();
        closeAppDetail(sec);
      } else {
        $$(".nav-link").forEach((l) =>
          l.classList.toggle("active", l.dataset.section === sec)
        );
      }
      return;
    }

    // Mobile drawer
    if (e.target.closest("#mobileMenuBtn")) {
      $("#mobileDrawer").classList.remove("hidden");
      document.body.style.overflow = "hidden";
      return;
    }
    if (e.target.closest("#closeDrawerBtn") || e.target.id === "mobileDrawer") {
      closeModal("mobileDrawer");
      return;
    }
  });

  // Keyboard Escape closes modals/drawer
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal("downloadModal");
      closeModal("lightboxModal");
      closeModal("mobileDrawer");
    }
  });

  // Sticky navbar subtle glass background on scroll + active link spy
  window.addEventListener("scroll", () => {
    $("#navbar").classList.toggle("scrolled", window.scrollY > 16);
    if (!$("#detailView").classList.contains("hidden")) return;
    const sections = ["home", "downloads", "install-guide", "changelog", "support"];
    let active = "home";
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 160) {
        active = id;
      }
    }
    $$(".nav-link").forEach((l) =>
      l.classList.toggle("active", l.dataset.section === active)
    );
  });

  // Hash routing support (#app/kaycee-kit, etc.)
  function syncFromHash() {
    const hash = window.location.hash;
    if (hash.startsWith("#app/")) {
      const appId = hash.slice(5);
      openAppDetail(appId, false);
    } else if (!$("#detailView").classList.contains("hidden")) {
      $("#detailView").classList.add("hidden");
      $("#homeView").classList.remove("hidden");
    }
  }
  window.addEventListener("hashchange", syncFromHash);

  // Initial render
  updateHeroSlide(0, false);
  syncBentoPreviewVersions();
  renderQuickDownloads();
  renderCatalog();
  renderInstallGuide();
  renderFaqs();
  renderChangelog();
  syncFromHash();
  syncGitHubReleases();
})();
