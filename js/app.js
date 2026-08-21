/* ==========================================================================
   app.js — application bootstrap
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  try {
    AppMap.init();
    AppUI.renderFilterPanel();
    AppUI.bindSearch();
    AppUI.bindToolbar();
    AppUI.renderTimeline();
    AppUI.renderTraditionCards();
    AppUI.renderHeritageGrid();
    AppUI.renderCompare();
    AppUI.bindJourney();
    AppUI.renderStats();
    AppUI.bindNav();
    AppUI.bindOverlay();
    AppUI.refreshResultsUI();
    AppUI.initReveal();

    document.getElementById("current-year").textContent = new Date().getFullYear();
  } catch (err) {
    console.error("Initialization error:", err);
  }
});
