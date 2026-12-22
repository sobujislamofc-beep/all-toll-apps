(function () {
  const $ = s => document.querySelector(s);
  const grid = $("#toolGrid");
  const modal = $("#toolModal");
  const content = $("#toolContent");
  let page = "home", category = "all", query = "", currentToolId = null;

  const palette = {
    calculators: ["#a897ff", "#a897ff22"],
    converters: ["#50d9d0", "#50d9d022"],
    text: ["#ff91b8", "#ff91b822"],
    dev: ["#ffc56f", "#ffc56f22"],
    media: ["#72a8ff", "#72a8ff22"],
    daily: ["#8be28b", "#8be28b22"]
  };

  const iconPath = id => {
    const map = {
      calculator: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h.01M12 11h.01M15 11h.01M9 15h.01M12 15h.01M15 15h.01"/>',
      scientific: '<path d="M5 3h14v18H5z"/><path d="M8 7h8M8 12l2 2 2-2M15 11v4"/>',
      age: '<circle cx="12" cy="8" r="3"/><path d="M5 20a7 7 0 0 1 14 0"/>',
      percentage: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
      discount: '<path d="M20 12 12 20 4 12V4h8z"/><circle cx="8" cy="8" r="1"/>',
      emi: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h3"/>',
      bmi: '<circle cx="12" cy="6" r="3"/><path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/>',
      tip: '<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
      date: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>',
      gst: '<path d="M4 4h16v16H4z"/><path d="M8 9h8M8 13h5M8 17h3"/>',
      length: '<path d="M3 8h18M3 16h18M6 5 3 8l3 3M18 13l3 3-3 3"/>',
      weight: '<path d="M5 8h14l2 12H3L5 8Z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
      temperature: '<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0Z"/>',
      data: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 16 1.7 16 0V5"/>',
      speed: '<path d="M4 17a8 8 0 1 1 16 0"/><path d="m12 13 4-4"/>',
      time: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      area: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 12h16M12 4v16"/>',
      numbase: '<path d="M7 8l-4 4 4 4M17 8l4 4-4 4M14 4l-4 16"/>',
      textcase: '<path d="M4 18 9 6l5 12M6 14h6M16 8h4M18 8v10"/>',
      wordcount: '<path d="M4 6h16M4 10h16M4 14h11M4 18h8"/>',
      password: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
      random: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="15" r="1"/>',
      lorem: '<path d="M4 7h16M4 12h12M4 17h16"/>',
      slug: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
      dedupe: '<path d="M4 6h16M4 12h10M4 18h10M16 15l2 2 4-4"/>',
      morse: '<circle cx="6" cy="12" r="1.5"/><path d="M11 12h4"/><circle cx="19" cy="12" r="1.5"/>',
      jsonfmt: '<path d="M8 4H6a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h2M16 4h2a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-2"/>',
      base64: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h4M7 14h10"/>',
      urlencode: '<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18"/>',
      hashgen: '<path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18"/>',
      regex: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
      colorpick: '<circle cx="12" cy="12" r="8"/><path d="M12 4v8l5.5 3"/>',
      uuid: '<rect x="4" y="6" width="16" height="12" rx="2"/><path d="M8 12h8"/>',
      jwt: '<path d="M12 2l3 6 6 .5-4.5 4 1.5 6.5L12 16l-6 3 1.5-6.5L3 8.5 9 8z"/>',
      csvjson: '<path d="M4 6h16v12H4z"/><path d="M4 10h16M10 6v12"/>',
      qrgen: '<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><path d="M14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z"/>',
      stopwatch: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
      timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
      notes: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/>',
      checklist: '<path d="M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',
      imagecompress: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/>',
      imageresize: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 16l-4 4M16 8l4-4"/>',
      imageconvert: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 15 3-3 2 2 3-4 3 5"/>',
      imagetopdf: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 16h7"/>',
      stopwatchlap: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'
    };
    return `<svg viewBox="0 0 24 24" aria-hidden="true">${map[id] || map.calculator}</svg>`;
  };

  function isBn() { return document.body.classList.contains("bn"); }
  function tTitle(t) { return isBn() ? (t.bn || t.name) : t.name; }
  function tDesc(t) { return isBn() ? (t.bnDesc || t.desc) : t.desc; }

  function renderChips() {
    const counts = { all: STXTools.length };
    STXTools.forEach(t => { counts[t.cat] = (counts[t.cat] || 0) + 1; });
    const d = STXLang[isBn() ? "bn" : "en"];
    const cats = [
      ["all", d.allCategories],
      ["calculators", d.catCalculators],
      ["converters", d.catConverters],
      ["text", d.catText],
      ["dev", d.catDev],
      ["media", d.catMedia],
      ["daily", d.catDaily]
    ];
    $("#categoryChips").innerHTML = cats.map(([k, label]) =>
      `<button class="category-chip ${category === k ? "active" : ""}" data-filter="${k}">${label} <span>${counts[k] || 0}</span></button>`
    ).join("");
    $("#categoryChips").querySelectorAll(".category-chip").forEach(b => {
      b.onclick = () => setCategory(b.dataset.filter);
    });
  }

  function updateStats() {
    const st = STXStore.get();
    $("#toolCount").textContent = STXTools.length;
    $("#favoriteCount").textContent = st.favorites.length;
    $("#recentCount").textContent = st.recent.length;
  }

  function render() {
    updateStats();
    renderChips();
    const d = STXLang[isBn() ? "bn" : "en"];

    if (page === "settings") {
      $("#sectionTitle").textContent = d.settings;
      $("#emptyState").classList.add("hidden");
      renderSettings();
      return;
    }

    let list = STXTools.filter(t =>
      (category === "all" || t.cat === category) &&
      (`${t.name} ${t.bn || ""} ${t.desc} ${t.bnDesc || ""}`).toLowerCase().includes(query.trim().toLowerCase())
    );

    if (page === "favorites") {
      list = list.filter(t => STXStore.isFavorite(t.id));
      $("#sectionTitle").textContent = d.favHeading;
    } else if (page === "history") {
      const rec = STXStore.get().recent;
      list = list.filter(t => rec.includes(t.id)).sort((a, b) => rec.indexOf(a.id) - rec.indexOf(b.id));
      $("#sectionTitle").textContent = d.histHeading;
    } else {
      $("#sectionTitle").textContent = d.exploreTools;
    }

    grid.innerHTML = list.map(t => {
      const [glow, tint] = palette[t.cat] || palette.calculators;
      const fav = STXStore.isFavorite(t.id);
      return `<article class="tool-card" data-id="${t.id}" tabindex="0" role="button" aria-label="Open ${tTitle(t)}" style="--glow:${glow};--tint:${tint}">
        <div class="card-top">
          <span class="tool-icon">${iconPath(t.id)}</span>
          <button class="fav-toggle ${fav ? "on" : ""}" data-fav="${t.id}" aria-label="${fav ? d.removeFavorite : d.addFavorite}">${fav ? "★" : "♡"}</button>
        </div>
        <strong>${tTitle(t)}</strong>
        <small>${tDesc(t)}</small>
        <span class="card-open">↗</span>
      </article>`;
    }).join("");

    $("#emptyState").classList.toggle("hidden", list.length > 0);
    grid.querySelectorAll(".tool-card").forEach(c => {
      c.onclick = e => { if (!e.target.closest("[data-fav]")) openTool(c.dataset.id); };
      c.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openTool(c.dataset.id); } };
    });
    grid.querySelectorAll("[data-fav]").forEach(b => {
      b.onclick = e => {
        e.stopPropagation();
        STXStore.toggleFavorite(b.dataset.fav);
        render();
        toast(d.favUpdated);
      };
    });
  }

  function renderSettings() {
    const st = STXStore.get();
    const d = STXLang[isBn() ? "bn" : "en"];
    grid.innerHTML = `<section class="settings-panel">
      <div class="settings-hero">
        <span class="settings-symbol">✦</span>
        <div><strong>${d.controlCenter}</strong><p>Version 3.4 · ${d.localSuite}</p></div>
      </div>
      <div class="settings-group-title">${d.personalization}</div>
      <div class="setting-row"><div><strong>${d.appearance}</strong><small>${d.appearanceDesc}</small></div><select id="settingTheme"><option value="dark">${d.darkMode}</option><option value="light">${d.lightMode}</option></select></div>
      <div class="setting-row"><div><strong>${d.languageLabel}</strong><small>${d.languageDesc}</small></div><select id="settingLang"><option value="en">English</option><option value="bn">বাংলা</option></select></div>
      <div class="setting-row"><div><strong>${d.reduceMotion}</strong><small>${d.reduceMotionDesc}</small></div><label class="switch"><input type="checkbox" id="reduceMotion" ${st.reduceMotion ? "checked" : ""}><span></span></label></div>
      <div class="settings-group-title">${d.yourData}</div>
      <div class="setting-row"><div><strong>${d.backupTitle}</strong><small>${d.backupDesc}</small></div><button class="secondary" id="exportData">${d.exportBackup}</button></div>
      <div class="setting-row"><div><strong>${d.restoreTitle}</strong><small>${d.restoreDesc}</small></div><button class="secondary" id="importData">${d.importBackup}</button><input type="file" id="backupFile" accept=".json,application/json" hidden></div>
      <div class="setting-row"><div><strong>${d.privacyTitle}</strong><small>${d.privacyDesc}</small></div><span class="privacy-badge">${d.localFirstBadge}</span></div>
      <div class="setting-actions"><button class="secondary" id="clearHistory">${d.clearHistory}</button><button class="secondary danger-btn" id="resetData">${d.resetAppData}</button></div>
      <div class="settings-group-title">${d.appExperience}</div>
      <div class="setting-row"><div><strong>${d.installTitle}</strong><small>${d.installDesc}</small></div><button class="secondary" id="installApp">${d.installBtn}</button></div>
      <div class="setting-row"><div><strong>${d.shareTitle}</strong><small>${d.shareDesc}</small></div><button class="secondary" id="shareApp">${d.shareBtn}</button></div>
      <div class="about-card"><span class="about-mark">X</span><div><strong>SMART TOOLS X PRO</strong><small>Version 3.4 · ${STXTools.length} ${d.toolsAvailable}</small><small>${d.localNote}</small></div></div>
    </section>`;

    $("#settingTheme").value = st.theme;
    $("#settingLang").value = st.lang;
    $("#settingTheme").onchange = e => setTheme(e.target.value);
    $("#settingLang").onchange = e => setLang(e.target.value);
    $("#reduceMotion").onchange = e => {
      STXStore.set("reduceMotion", e.target.checked);
      document.body.classList.toggle("reduce-motion", e.target.checked);
      toast(e.target.checked ? d.motionOn : d.motionOff);
    };
    $("#clearHistory").onclick = () => { STXStore.clearHistory(); updateStats(); toast(d.historyCleared); };
    $("#resetData").onclick = () => {
      if (confirm(d.confirmReset)) {
        STXStore.reset();
        setTheme("dark");
        setLang("en");
        document.body.classList.remove("reduce-motion");
        render();
        toast(d.dataReset);
      }
    };
    $("#exportData").onclick = () => {
      const payload = { app: "SMART TOOLS X", version: 3.4, exportedAt: new Date().toISOString(), data: STXStore.get() };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const u = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = u; a.download = "smart-tools-x-backup-v3-4.json"; a.rel = "noopener";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 2000);
      toast(d.backupExported);
    };
    $("#importData").onclick = () => $("#backupFile").click();
    $("#backupFile").onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const payload = JSON.parse(await f.text());
        const d = payload.data;
        if (!d || !Array.isArray(d.favorites) || !Array.isArray(d.recent)) throw new Error(d.invalidBackup);
        if (!confirm(d.confirmRestore)) return;
        ["favorites", "recent", "notes", "multiNotes", "calcHistory", "theme", "lang", "reduceMotion"].forEach(k => {
          if (Object.prototype.hasOwnProperty.call(d, k)) STXStore.set(k, d[k]);
        });
        setTheme(STXStore.get().theme || "dark");
        setLang(STXStore.get().lang || "en");
        document.body.classList.toggle("reduce-motion", !!STXStore.get().reduceMotion);
        render();
        toast(d.backupRestored);
      } catch (err) {
        alert(err.message || "Could not read backup file.");
      } finally {
        e.target.value = "";
      }
    };
    $("#installApp").onclick = async () => {
      if (window.__stxInstallPrompt) {
        window.__stxInstallPrompt.prompt();
        await window.__stxInstallPrompt.userChoice;
        window.__stxInstallPrompt = null;
      } else {
        alert("Use your browser menu and select Add to Home screen.");
      }
    };
    $("#shareApp").onclick = async () => {
      try {
        if (navigator.share) await navigator.share({ title: "SMART TOOLS X", url: location.href });
        else if (navigator.clipboard) { await navigator.clipboard.writeText(location.href); toast(d.linkCopied); }
      } catch (e) {}
    };
  }

  function updateModalFav() {
    if (!currentToolId) return;
    const d = STXLang[isBn() ? "bn" : "en"];
    $("#modalFavorite").textContent = STXStore.isFavorite(currentToolId) ? d.removeFavorite : d.addFavorite;
  }

  function openTool(id) {
    const t = STXTools.find(x => x.id === id);
    if (!t) return;
    currentToolId = id;
    STXStore.addRecent(id);
    $("#modalTitle").textContent = tTitle(t);
    $("#modalCategory").textContent = t.cat.toUpperCase();
    if (["amortization","compound","roi","breakeven","cagr"].includes(t.type) && window.STXFinance) {
      content.innerHTML = window.STXFinance.render(t);
      window.STXFinance.bind(t, content);
    } else if (["wordfreq","diffcheck","jsonkeys","emailextract"].includes(t.type) && window.STXTextSuite) {
      content.innerHTML = window.STXTextSuite.render(t);
      window.STXTextSuite.bind(t, content);
    } else if (["caesar","hexcodec","pwstrength"].includes(t.type) && window.STXCryptoSuite) {
      content.innerHTML = window.STXCryptoSuite.render(t);
      window.STXCryptoSuite.bind(t, content);
    } else {
      content.innerHTML = STXToolUI.render(t);
      STXToolUI.bind(t, content, toast);
    }
    updateModalFav();
    $("#modalFavorite").onclick = () => {
      STXStore.toggleFavorite(id);
      updateModalFav();
      updateStats();
      if (page !== "settings") render();
    };
    modal.classList.remove("hidden");
    document.body.classList.add("modal-open");
    updateStats();
  }

  function closeModal() {
    modal.classList.add("hidden");
    document.body.classList.remove("modal-open");
    currentToolId = null;
  }

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window._stxToast);
    window._stxToast = setTimeout(() => t.classList.remove("show"), 1900);
  }

  function setTheme(v) {
    STXStore.set("theme", v);
    document.body.classList.toggle("light", v === "light");
    $("#themeIcon").textContent = v === "light" ? "☾" : "☼";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = v === "light" ? "#f3f6fc" : "#080c17";
  }

  function setLang(v) {
    STXStore.set("lang", v);
    document.body.classList.toggle("bn", v === "bn");
    $("#langBtn").textContent = v === "bn" ? "English" : "বাংলা";
    const d = STXLang[v];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.dataset.i18n;
      if (d[k]) el.innerHTML = d[k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const k = el.dataset.i18nPlaceholder;
      if (d[k]) el.placeholder = d[k];
    });
    updateModalFav();
    render();
  }

  function setNav() {
    document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.page === page));
  }

  function setCategory(v) {
    category = v;
    $("#categorySelect").value = v;
    render();
  }

  $("#searchInput").oninput = e => {
    query = e.target.value;
    if (page === "settings") { page = "home"; setNav(); }
    $("#clearSearch").classList.toggle("visible", !!query);
    render();
  };
  $("#clearSearch").onclick = () => {
    $("#searchInput").value = "";
    query = "";
    $("#clearSearch").classList.remove("visible");
    render();
  };
  $("#categorySelect").onchange = e => setCategory(e.target.value);
  $("#themeBtn").onclick = () => setTheme(document.body.classList.contains("light") ? "dark" : "light");
  $("#langBtn").onclick = () => setLang(STXStore.get().lang === "en" ? "bn" : "en");
  $("#exploreBtn").onclick = () => $("#toolsSection").scrollIntoView({ behavior: "smooth" });
  $("#resetFilters").onclick = () => { $("#searchInput").value = ""; query = ""; setCategory("all"); };
  $("#closeModal").onclick = closeModal;
  modal.onclick = e => { if (e.target === modal) closeModal(); };
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      $("#searchInput").focus();
    }
  });
  document.querySelectorAll(".nav-item").forEach(b => {
    b.onclick = () => {
      page = b.dataset.page;
      setNav();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  });

  $("#todayLabel").textContent = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
  }
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); window.__stxInstallPrompt = e; });

  setTheme(STXStore.get().theme || "dark");
  setLang(STXStore.get().lang || "en");
  document.body.classList.toggle("reduce-motion", !!STXStore.get().reduceMotion);
})();
