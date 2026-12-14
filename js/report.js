/* ==========================================================================
   report.js
   Handles the Downloadable Campaign Report and Print/PDF export (Module 9).
   ========================================================================== */

/**
 * Sets up the "Download Campaign Report (.txt)" and "Print / Save as PDF" buttons.
 * @param {Object} analyticsData - Hypothetical analytics data for the summary
 * @param {Object} sentimentData - Hypothetical sentiment data for the summary
 */
function initReportExport(analyticsData, sentimentData) {
  const downloadBtn = document.getElementById("downloadReportBtn");
  const printBtn = document.getElementById("printReportBtn");

  // 1. Downloadable plain-text / Markdown-style report
  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      const kpi = analyticsData.kpisByChannel.all;
      const sentiment = sentimentData.sentimentBreakdown;

      const reportText = [
        "======================================================================",
        "DIGITAL MARKETING CAMPAIGN PORTFOLIO REPORT (EDUCATIONAL PROJECT)",
        "======================================================================",
        "Project Title : Mamaearth - Glow With Confidence",
        "Category      : Skincare and Face Care",
        "Target Market : India (Metro & Tier-2 Cities)",
        "Disclaimer    : Proposed educational campaign. All metrics are hypothetical.",
        "----------------------------------------------------------------------",
        "",
        "1. CAMPAIGN OBJECTIVE",
        "   Encourage simple, consistent 3-step everyday face care habits",
        "   (Cleanse, Hydrate, Protect) through relatable short-form content.",
        "",
        "2. CHANNEL STRATEGY MIX",
        "   - Instagram (54%): Reels for reach, Carousels for saves, Story Polls",
        "   - YouTube Shorts (30%): 60-sec routine & ingredient explainers",
        "   - Facebook (12%): Shareable checklists & family community posts",
        "   - Pinterest / Blog (4%): Evergreen routine guides",
        "",
        "3. HYPOTHETICAL 30-DAY KPI PROJECTIONS (ALL CHANNELS)",
        `   - Projected Reach     : ${kpi.reach}`,
        `   - Engagement Rate     : ${kpi.engagementRate}`,
        `   - Video Views         : ${kpi.videoViews}`,
        `   - Simulated Link CTR  : ${kpi.linkCtr}`,
        "",
        "4. HYPOTHETICAL SOCIAL LISTENING & SENTIMENT",
        `   - Total Sample Mentions : ${sentimentData.totalMentions}`,
        `   - Positive              : ${sentiment.values[0]}%`,
        `   - Neutral               : ${sentiment.values[1]}%`,
        `   - Negative              : ${sentiment.values[2]}%`,
        "",
        "5. KEY RECOMMENDATIONS",
        "   - Focus creator budgets on Nano & Micro tiers in Tier-2 cities.",
        "   - Convert common audience questions into saveable Carousel guides.",
        "   - Maintain transparent, non-medical everyday skincare messaging.",
        "======================================================================"
      ].join("\n");

      // Create a temporary Blob and trigger browser file download
      const blob = new Blob([reportText], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Mamaearth-Glow-With-Confidence-Campaign-Report.txt";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    });
  }

  // 2. Print / Save as PDF via browser print dialog (styled by @media print in styles.css)
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }
}
