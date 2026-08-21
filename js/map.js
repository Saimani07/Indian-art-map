/* ==========================================================================
   map.js — Leaflet map setup, marker rendering, filtering, and search
   ========================================================================== */

const CATEGORY_COLORS = {
  "Architecture": "#1E2A44",
  "Sculpture": "#A9822E",
  "Painting": "#BE5B31",
  "Temple Art": "#7A3B69",
  "Buddhist Art": "#3E7C59",
  "Indo-Islamic Art": "#2E6B8A",
  "Textile & Craft": "#B0552D",
  "Folk Art": "#6B7C3E",
  "Manuscript Art": "#8A5A2E",
  "Performing/Cultural Arts": "#8A3E5A"
};
const DEFAULT_COLOR = "#7A6E5B";

const INDIA_BOUNDS = [[6.5, 66.5], [37.5, 98.5]];
const INDIA_CENTER = [22.5, 80.0];
const DEFAULT_ZOOM = 5;

const AppMap = (() => {
  let map;
  let markerLayer;
  let markersById = {};

  const state = {
    region: null,       // string or null
    artType: null,      // string or null
    periodCategory: null, // string or null
    query: "",
    selectedId: null,
    highlightedTimelineId: null
  };

  function primaryColor(loc) {
    const t = loc.artTypes.find((a) => CATEGORY_COLORS[a]) || loc.artTypes[0];
    return CATEGORY_COLORS[t] || DEFAULT_COLOR;
  }

  function makeIcon(loc, isSelected) {
    const color = primaryColor(loc);
    const size = isSelected ? 26 : 18;
    const html = `<span class="art-marker" style="
      display:block;width:${size}px;height:${size}px;border-radius:50%;
      background:${color};border:2.5px solid #FFFDF8;
      box-shadow:0 2px 6px rgba(0,0,0,0.35);
      ${isSelected ? "outline:3px solid #BE5B31;outline-offset:2px;" : ""}
    "></span>`;
    return L.divIcon({
      html,
      className: "art-div-icon",
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
      popupAnchor: [0, -size / 2]
    });
  }

  function matchesFilters(loc) {
    if (state.region && loc.region !== state.region) return false;
    if (state.artType && !loc.artTypes.includes(state.artType)) return false;
    if (state.periodCategory && loc.periodCategory !== state.periodCategory) return false;
    if (state.query) {
      const q = state.query.toLowerCase();
      const haystack = [
        loc.name, loc.state, loc.region, loc.tradition, loc.period,
        ...(loc.artTypes || []),
        ...(loc.importantWorks || [])
      ].join(" ").toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  }

  function getFiltered() {
    return artLocations.filter(matchesFilters);
  }

  function popupHtml(loc) {
    return `
      <div class="popup-card">
        <h4>${loc.name}</h4>
        <p>${loc.state} · ${loc.tradition}</p>
        <button type="button" class="btn btn-primary btn-sm popup-details-btn" data-id="${loc.id}">View details</button>
      </div>`;
  }

  function renderMarkers() {
    markerLayer.clearLayers();
    markersById = {};
    const filtered = getFiltered();

    filtered.forEach((loc) => {
      const marker = L.marker([loc.latitude, loc.longitude], {
        icon: makeIcon(loc, loc.id === state.selectedId),
        title: loc.name,
        keyboard: true,
        alt: `${loc.name}, ${loc.state} — ${loc.tradition}`
      });
      marker.bindPopup(popupHtml(loc), { closeButton: true, maxWidth: 240 });
      marker.on("click", () => {
        AppUI.selectLocation(loc.id, { flyTo: false });
      });
      marker.on("popupopen", (e) => {
        const btn = e.popup._contentNode.querySelector(".popup-details-btn");
        if (btn) btn.addEventListener("click", () => AppUI.selectLocation(loc.id, { flyTo: false }));
      });
      marker.addTo(markerLayer);
      markersById[loc.id] = marker;
    });

    AppUI.onMarkersRendered(filtered);
    return filtered;
  }

  function init() {
    map = L.map("india-map", {
      zoomControl: true,
      scrollWheelZoom: true,
      minZoom: 4,
      maxZoom: 12
    }).fitBounds(INDIA_BOUNDS);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18
    }).addTo(map);

    markerLayer = L.layerGroup().addTo(map);
    map.setView(INDIA_CENTER, DEFAULT_ZOOM);

    renderMarkers();
  }

  function setFilter(key, value) {
    state[key] = state[key] === value ? null : value; // toggle
    renderMarkers();
  }

  function clearFilter(key) {
    state[key] = null;
  }

  function setQuery(q) {
    state.query = q.trim();
    renderMarkers();
  }

  function resetAll() {
    state.region = null;
    state.artType = null;
    state.periodCategory = null;
    state.query = "";
    state.selectedId = null;
    map.closePopup();
    map.setView(INDIA_CENTER, DEFAULT_ZOOM);
    renderMarkers();
  }

  function focusLocation(id, zoom = 8) {
    const loc = artLocations.find((l) => l.id === id);
    if (!loc) return;
    map.flyTo([loc.latitude, loc.longitude], zoom, { duration: 0.8 });
    const marker = markersById[id];
    if (marker) setTimeout(() => marker.openPopup(), 400);
  }

  function focusLocations(ids) {
    const pts = artLocations.filter((l) => ids.includes(l.id)).map((l) => [l.latitude, l.longitude]);
    if (!pts.length) return;
    if (pts.length === 1) { map.flyTo(pts[0], 8, { duration: 0.8 }); return; }
    map.flyToBounds(pts, { padding: [60, 60], duration: 0.8, maxZoom: 8 });
  }

  function setSelected(id) {
    state.selectedId = id;
    renderMarkers();
  }

  function getState() { return state; }

  return {
    init, renderMarkers, setFilter, clearFilter, setQuery, resetAll,
    focusLocation, focusLocations, setSelected, getFiltered, getState,
    get map() { return map; }
  };
})();
