/* ==========================================================================
   ui.js — DOM rendering and interaction logic that sits on top of AppMap
   ========================================================================== */

const REGIONS = ["North India", "South India", "East India", "West India", "Central India", "Northeast India"];
const ART_TYPES = ["Architecture", "Sculpture", "Painting", "Temple Art", "Buddhist Art", "Indo-Islamic Art", "Textile & Craft", "Folk Art", "Manuscript Art", "Performing/Cultural Arts"];
const PERIODS = [
  { id: "ancient", label: "Ancient" },
  { id: "early-medieval", label: "Early Medieval" },
  { id: "medieval", label: "Medieval" },
  { id: "indo-islamic", label: "Mughal / Indo-Islamic" },
  { id: "early-modern", label: "Early Modern" },
  { id: "colonial", label: "Colonial" },
  { id: "modern", label: "Modern" }
];

const AppUI = (() => {
  let compareSelection = [];
  let journeyIndex = -1;
  let journeyIds = [];

  function $(sel, scope = document) { return scope.querySelector(sel); }
  function $all(sel, scope = document) { return Array.from(scope.querySelectorAll(sel)); }

  /* ---------------- Filter chips ---------------- */
  function renderFilterPanel() {
    const regionRow = $("#filter-region");
    const artRow = $("#filter-arttype");
    const periodRow = $("#filter-period");

    regionRow.innerHTML = REGIONS.map((r) => chipHtml(r, "region")).join("");
    artRow.innerHTML = ART_TYPES.map((a) => chipHtml(a, "artType")).join("");
    periodRow.innerHTML = PERIODS.map((p) => chipHtml(p.label, "periodCategory", p.id)).join("");

    $all(".chip", document.getElementById("filter-panel")).forEach((chip) => {
      chip.addEventListener("click", () => {
        const key = chip.dataset.filterKey;
        const value = chip.dataset.filterValue;
        AppMap.setFilter(key, value);
        syncChipStates();
        refreshResultsUI();
      });
    });
  }

  function chipHtml(label, key, value) {
    const val = value || label;
    return `<button type="button" class="chip" data-filter-key="${key}" data-filter-value="${val}">${label}</button>`;
  }

  function syncChipStates() {
    const state = AppMap.getState();
    $all(".chip").forEach((chip) => {
      const key = chip.dataset.filterKey;
      const active = state[key] === chip.dataset.filterValue;
      chip.classList.toggle("active", active);
    });
  }

  /* ---------------- Search ---------------- */
  function bindSearch() {
    const input = $("#location-search");
    input.addEventListener("input", () => {
      AppMap.setQuery(input.value);
      refreshResultsUI();
    });
  }

  /* ---------------- Toolbar buttons ---------------- */
  function bindToolbar() {
    $("#reset-map-btn").addEventListener("click", () => {
      AppMap.resetAll();
      $("#location-search").value = "";
      syncChipStates();
      refreshResultsUI();
      setCurrentSelection(null);
      showToast("Map reset to default view.");
    });

    $("#show-all-btn").addEventListener("click", () => {
      const filtered = AppMap.getFiltered();
      AppMap.focusLocations(filtered.map((l) => l.id));
    });

    $("#discover-btn").addEventListener("click", () => {
      const pool = AppMap.getFiltered();
      if (!pool.length) return;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      selectLocation(pick.id, { flyTo: true });
      showToast(`Discovered: ${pick.name}, ${pick.state}`);
    });
  }

  /* ---------------- Results counter / current selection ---------------- */
  function refreshResultsUI() {
    const filtered = AppMap.getFiltered();
    $("#location-counter").textContent = `Showing ${filtered.length} of ${artLocations.length} locations`;
  }

  function onMarkersRendered(filtered) {
    refreshResultsUI();
  }

  function setCurrentSelection(loc) {
    const el = $("#current-selection");
    el.textContent = loc ? `Currently Exploring: ${loc.name}` : "";
  }

  /* ---------------- Detail panel ---------------- */
  function renderDetailPanel(loc) {
    const panel = $("#detail-panel");
    const artTypeTags = loc.artTypes.map((t) => `<span class="detail-tag">${t}</span>`).join("");
    const gallery = (loc.images || []).slice(0, 3).map((img) => `
      <figure>
        <img src="${img.url}" alt="${img.alt}" loading="lazy" onerror="this.closest('figure').style.display='none'">
        <figcaption>${img.caption} — ${img.source}</figcaption>
      </figure>`).join("");

    panel.innerHTML = `
      <button type="button" class="detail-close" id="detail-close-btn" aria-label="Close location details">✕</button>
      <span class="eyebrow">${loc.region} · ${loc.state}</span>
      <h3>${loc.name}</h3>
      <div class="detail-tags">${artTypeTags}</div>

      ${gallery ? `<div class="detail-gallery">${gallery}</div>` : ""}

      <div class="detail-block">
        <span class="block-num">01</span>
        <h5>Location</h5>
        <p>${loc.name}, ${loc.state} (${loc.region})</p>
      </div>
      <div class="detail-block">
        <span class="block-num">02</span>
        <h5>Art Tradition</h5>
        <p>${loc.tradition}</p>
      </div>
      <div class="detail-block">
        <span class="block-num">03</span>
        <h5>Historical Period</h5>
        <p>${loc.period}</p>
      </div>
      <div class="detail-block">
        <span class="block-num">04</span>
        <h5>Historical Context</h5>
        ${loc.historicalContext.map((p) => `<p>${p}</p>`).join("")}
      </div>
      <div class="detail-block">
        <span class="block-num">05</span>
        <h5>Artistic Features</h5>
        <ul>${loc.artisticFeatures.map((f) => `<li>${f}</li>`).join("")}</ul>
      </div>
      <div class="detail-block">
        <span class="block-num">06</span>
        <h5>Important Works</h5>
        <ul>${loc.importantWorks.map((w) => `<li>${w}</li>`).join("")}</ul>
      </div>
      <div class="detail-block">
        <span class="block-num">07</span>
        <h5>Cultural Significance</h5>
        <p>${loc.culturalSignificance}</p>
      </div>
      <div class="detail-actions">
        <button type="button" class="btn btn-outline btn-sm" id="compare-add-btn">Add to compare</button>
        <button type="button" class="btn btn-ghost btn-sm" id="detail-close-btn-2">Close</button>
      </div>
    `;
    $("#detail-close-btn", panel).addEventListener("click", closeDetailPanel);
    $("#detail-close-btn-2", panel).addEventListener("click", closeDetailPanel);
    $("#compare-add-btn", panel).addEventListener("click", () => addToCompare(loc.id));

    openDetailPanel();
  }

  function openDetailPanel() {
    $("#detail-panel").classList.add("open");
    $("#detail-overlay").classList.add("open");
    $("#detail-panel").setAttribute("aria-hidden", "false");
  }
  function closeDetailPanel() {
    $("#detail-panel").classList.remove("open");
    $("#detail-overlay").classList.remove("open");
    $("#detail-panel").setAttribute("aria-hidden", "true");
  }

  function selectLocation(id, { flyTo = true } = {}) {
    const loc = artLocations.find((l) => l.id === id);
    if (!loc) return;
    AppMap.setSelected(id);
    renderDetailPanel(loc);
    setCurrentSelection(loc);
    if (flyTo) AppMap.focusLocation(id);
  }

  /* ---------------- Timeline ---------------- */
  function renderTimeline() {
    const track = $("#timeline-track");
    track.innerHTML = timelinePeriods.map((p) => `
      <button type="button" class="timeline-item" data-period="${p.id}" aria-pressed="false">
        <span class="tl-eyebrow">${p.range}</span>
        <h4>${p.label}</h4>
        <p>${artLocations.filter((l) => l.periodCategory === p.id).length} mapped locations</p>
      </button>`).join("");

    $all(".timeline-item", track).forEach((btn) => {
      btn.addEventListener("click", () => {
        const period = btn.dataset.period;
        const state = AppMap.getState();
        const activating = state.periodCategory !== period;
        AppMap.setFilter("periodCategory", period);
        syncChipStates();
        $all(".timeline-item", track).forEach((b) => {
          b.classList.toggle("active", activating && b === btn);
          b.setAttribute("aria-pressed", String(activating && b === btn));
        });
        refreshResultsUI();
        if (activating) {
          const ids = artLocations.filter((l) => l.periodCategory === period).map((l) => l.id);
          AppMap.focusLocations(ids);
        }
      });
    });
  }

  /* ---------------- Art tradition explorer cards ---------------- */
  function renderTraditionCards() {
    const grid = $("#tradition-grid");
    grid.innerHTML = artTraditions.map((t) => `
      <article class="tradition-card reveal">
        <div class="tc-image"><img src="${t.image}" alt="${t.name}" loading="lazy" onerror="this.parentElement.style.display='none'"></div>
        <div class="tc-body">
          <div class="tc-meta"><span>${t.region}</span><span>·</span><span>${t.period}</span></div>
          <h3>${t.name}</h3>
          <p>${t.description}</p>
          <div class="card-btn-row">
            <button type="button" class="btn btn-outline btn-sm view-on-map-btn" data-ids="${t.locationIds.join(",")}">View on Map</button>
          </div>
        </div>
      </article>`).join("");

    $all(".view-on-map-btn", grid).forEach((btn) => {
      btn.addEventListener("click", () => {
        const ids = btn.dataset.ids.split(",");
        AppMap.focusLocations(ids);
        document.getElementById("map").scrollIntoView({ behavior: "smooth", block: "start" });
        if (ids.length === 1) setTimeout(() => selectLocation(ids[0], { flyTo: false }), 500);
      });
    });
  }

  /* ---------------- Featured heritage grid ---------------- */
  const FEATURED_IDS = ["ajanta", "khajuraho", "konark", "hampi", "thanjavur", "agra", "mahabalipuram", "delhi"];
  function renderHeritageGrid() {
    const grid = $("#heritage-grid");
    const items = artLocations.filter((l) => FEATURED_IDS.includes(l.id));
    grid.innerHTML = items.map((loc) => `
      <article class="heritage-card reveal">
        <div class="hc-image"><img src="${(loc.images[0] || {}).url || ""}" alt="${(loc.images[0] || {}).alt || loc.name}" loading="lazy" onerror="this.onerror=null;this.src='https://commons.wikimedia.org/wiki/Special:FilePath/Ajanta_Caves_04.jpg?width=800';"></div>
        <div class="hc-body">
          <div class="hc-meta"><span>${loc.state}</span><span>·</span><span>${loc.period}</span></div>
          <h3>${loc.name}</h3>
          <p>${loc.tradition}</p>
          <div class="card-btn-row">
            <button type="button" class="btn btn-primary btn-sm explore-btn" data-id="${loc.id}">Explore</button>
          </div>
        </div>
      </article>`).join("");

    $all(".explore-btn", grid).forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById("map").scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => selectLocation(btn.dataset.id, { flyTo: true }), 450);
      });
    });
  }

  /* ---------------- Compare tool ---------------- */
  function addToCompare(id) {
    if (compareSelection.includes(id)) { showToast("Already added to comparison."); return; }
    if (compareSelection.length >= 2) compareSelection.shift();
    compareSelection.push(id);
    renderCompare();
    showToast("Added to comparison. Scroll to Heritage section to view.");
  }

  function renderCompare() {
    const bar = $("#compare-bar");
    const tableWrap = $("#compare-table-wrap");
    const slots = [0, 1].map((i) => {
      const id = compareSelection[i];
      const loc = id ? artLocations.find((l) => l.id === id) : null;
      return `<span class="compare-slot ${loc ? "filled" : ""}">${loc ? loc.name : `Slot ${i + 1}: empty`}</span>`;
    }).join("");
    bar.innerHTML = `
      ${slots}
      <button type="button" class="btn btn-ghost btn-sm" id="compare-clear-btn">Clear comparison</button>
      <span style="font-size:0.82rem;color:var(--charcoal-soft);">Add locations from a detail panel using "Add to compare."</span>
    `;
    $("#compare-clear-btn").addEventListener("click", () => { compareSelection = []; renderCompare(); });

    if (compareSelection.length < 2) {
      tableWrap.innerHTML = `<div class="compare-empty">Select two locations (open a marker's details and click "Add to compare") to see them side by side.</div>`;
      return;
    }
    const [a, b] = compareSelection.map((id) => artLocations.find((l) => l.id === id));
    const rows = [
      ["Region", a.region, b.region],
      ["State", a.state, b.state],
      ["Art Tradition", a.tradition, b.tradition],
      ["Period", a.period, b.period],
      ["Art Types", a.artTypes.join(", "), b.artTypes.join(", ")],
      ["Cultural Significance", a.culturalSignificance, b.culturalSignificance]
    ];
    tableWrap.innerHTML = `
      <table class="compare-table">
        <thead><tr><th></th><th>${a.name}</th><th>${b.name}</th></tr></thead>
        <tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody>
      </table>`;
  }

  /* ---------------- Journey mode ---------------- */
  function bindJourney() {
    journeyIds = FEATURED_IDS;
    $("#journey-start-btn").addEventListener("click", () => {
      journeyIndex = 0;
      updateJourney();
      document.getElementById("map").scrollIntoView({ behavior: "smooth" });
    });
    $("#journey-next-btn").addEventListener("click", () => { journeyIndex = Math.min(journeyIndex + 1, journeyIds.length - 1); updateJourney(); });
    $("#journey-prev-btn").addEventListener("click", () => { journeyIndex = Math.max(journeyIndex - 1, 0); updateJourney(); });
  }
  function updateJourney() {
    if (journeyIndex < 0) return;
    const id = journeyIds[journeyIndex];
    selectLocation(id, { flyTo: true });
    $("#journey-status").textContent = `Stop ${journeyIndex + 1} of ${journeyIds.length}`;
    $("#journey-prev-btn").disabled = journeyIndex === 0;
    $("#journey-next-btn").disabled = journeyIndex === journeyIds.length - 1;
  }

  /* ---------------- Stats ---------------- */
  function renderStats() {
    const traditions = new Set();
    artLocations.forEach((l) => l.artTypes.forEach((t) => traditions.add(t)));
    const regions = new Set(artLocations.map((l) => l.region));
    $("#stat-locations").textContent = `${artLocations.length}`;
    $("#stat-traditions").textContent = `${traditions.size}`;
    $("#stat-regions").textContent = `${regions.size}`;
  }

  /* ---------------- Nav / scroll / reveal ---------------- */
  function bindNav() {
    const toggle = $("#nav-toggle");
    const links = $("#nav-links");
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    $all("#nav-links a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));

    $("#hero-explore-btn").addEventListener("click", () => {
      document.getElementById("map").scrollIntoView({ behavior: "smooth" });
    });
  }

  function bindOverlay() {
    $("#detail-overlay").addEventListener("click", closeDetailPanel);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDetailPanel();
    });
  }

  function initReveal() {
    const items = $all(".reveal");
    if (!("IntersectionObserver" in window)) { items.forEach((i) => i.classList.add("visible")); return; }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("visible"); obs.unobserve(entry.target); } });
    }, { threshold: 0.12 });
    items.forEach((i) => obs.observe(i));
  }

  let toastTimer;
  function showToast(msg) {
    const toast = $("#toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  return {
    renderFilterPanel, syncChipStates, bindSearch, bindToolbar, refreshResultsUI,
    onMarkersRendered, selectLocation, renderTimeline, renderTraditionCards,
    renderHeritageGrid, renderCompare, bindJourney, renderStats, bindNav, bindOverlay,
    initReveal, showToast
  };
})();
