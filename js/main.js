/* ==========================================================================
   main.js
   App entry point: handles navigation, loads JSON datasets, and wires modules.
   ========================================================================== */

/**
 * Helper to fetch a JSON file from the /data folder.
 * Note: fetch() requires running via a local server (e.g., VS Code Live Server
 * or `python -m http.server`).
 */
async function loadJson(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Could not load ${path} (HTTP ${response.status})`);
  }
  return response.json();
}

/**
 * Sets up mobile sidebar toggle and active navigation link highlighting.
 */
function initNavigation() {
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
      // Close mobile drawer after clicking a link
      if (sidebar) sidebar.classList.remove("open");
    });
  });
}

/**
 * Populates the Competitor Comparison Table (Module 2).
 */
function renderCompetitorTable(competitorData) {
  const tbody = document.getElementById("competitorTableBody");
  if (!tbody) return;

  tbody.innerHTML = competitorData.brands
    .map(
      (brand) => `
      <tr>
        <td><strong>${brand.name}</strong></td>
        <td>${brand.positioning}</td>
        <td>${brand.priceTier}</td>
        <td>${brand.contentFocus}</td>
      </tr>
    `
    )
    .join("");
}

/**
 * Populates and filters the Influencer Comparison Table (Module 6).
 */
function initInfluencerTable(influencers) {
  const tbody = document.getElementById("influencerTableBody");
  const tierFilter = document.getElementById("tierFilter");
  if (!tbody || !tierFilter) return;

  function renderRows() {
    const selectedTier = tierFilter.value;
    const filtered = influencers.filter(
      (item) => selectedTier === "All" || item.tier === selectedTier
    );

    tbody.innerHTML = filtered
      .map(
        (inf) => `
        <tr>
          <td><strong>${inf.archetype}</strong></td>
          <td><span class="pill">${inf.tier}</span></td>
          <td>${inf.region}</td>
          <td>${inf.niche}</td>
          <td>${inf.estFollowers}</td>
          <td>${inf.estEngagementRate}</td>
          <td>${inf.estBudget || "N/A"}</td>
          <td><strong>${inf.fitScore || "N/A"}</strong></td>
          <td>${inf.contentFormat}</td>
          <td>${inf.campaignRole}</td>
        </tr>
      `
      )
      .join("");
  }

  tierFilter.addEventListener("change", renderRows);
  renderRows();
}

/**
 * Populates the Social Listening Theme Cards (Module 7).
 */
function renderSentimentThemes(sentimentData) {
  const grid = document.getElementById("sentimentThemesGrid");
  if (!grid) return;

  grid.innerHTML = sentimentData.sampleThemes
    .map(
      (item) => `
      <div class="card">
        <span class="pill">${item.sentiment}</span>
        <h3 style="margin-top: 0.5rem;">${item.theme}</h3>
        <p style="margin-top: 0.35rem;"><strong>Planned Response:</strong> ${item.action}</p>
      </div>
    `
    )
    .join("");
}

/**
 * Wires the Interactive Channel KPI Selector (Module 8).
 */
function initKpiSelector(analyticsData) {
  const select = document.getElementById("channelKpiSelect");
  const kpiReach = document.getElementById("kpiReach");
  const kpiEngagement = document.getElementById("kpiEngagement");
  const kpiViews = document.getElementById("kpiViews");
  const kpiCtr = document.getElementById("kpiCtr");

  if (!select) return;

  select.addEventListener("change", () => {
    const stats = analyticsData.kpisByChannel[select.value];
    if (!stats) return;
    kpiReach.textContent = stats.reach;
    kpiEngagement.textContent = stats.engagementRate;
    kpiViews.textContent = stats.videoViews;
    kpiCtr.textContent = stats.linkCtr;
  });
}

/**
 * Bootstraps the entire portfolio application once the DOM is ready.
 */
document.addEventListener("DOMContentLoaded", async () => {
  initNavigation();

  try {
    // Load all 7 JSON datasets in parallel
    const [competitors, calendar, influencers, sentiment, analytics, stage2, creativesData] = await Promise.all([
      loadJson("data/competitors.json"),
      loadJson("data/content-calendar.json"),
      loadJson("data/influencers.json"),
      loadJson("data/sentiment-data.json"),
      loadJson("data/analytics-data.json"),
      loadJson("data/stage2-content.json"),
      loadJson("data/creatives.json")
    ]);

    // Initialize Modules 2, 3, 4, 5, 6, 7, 8, and 9
    renderStage2Audience(stage2);
    renderCompetitorTable(competitors);
    renderCompetitorChart(competitors);
    renderStage2Strategy(stage2);
    initContentCalendar(calendar.posts);
    initCreativeGallery(creativesData.creatives);
    renderInfluencerCriteriaAndBudget(influencers);
    initInfluencerTable(influencers.influencers);
    renderSentimentCharts(sentiment);
    renderSentimentThemes(sentiment);
    renderSocialListeningDetails(sentiment);
    initKpiSelector(analytics);
    renderAnalyticsCharts(analytics);
    initReportExport(analytics, sentiment);
  } catch (error) {
    console.error("Data loading error:", error);
    const main = document.querySelector(".main-content");
    if (main) {
      const warning = document.createElement("div");
      warning.className = "disclaimer-banner";
      warning.style.borderLeftColor = "#c85a53";
      warning.innerHTML = `
        <div>
          <strong>Local Server Required:</strong> Could not load JSON files from <code>data/</code>.
          If you opened <code>index.html</code> directly via <code>file://</code>, please run a local server
          (e.g., VS Code <em>Live Server</em> or <code>python -m http.server</code>).
        </div>
      `;
      main.prepend(warning);
    }
  }
});
