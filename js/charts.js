/* ==========================================================================
   charts.js
   Creates all interactive Chart.js visualizations using our green/cream palette.
   ========================================================================== */

/**
 * 1. Competitor Positioning Radar Chart (Module 2)
 */
function renderCompetitorChart(competitorData) {
  const ctx = document.getElementById("competitorRadarChart");
  if (!ctx || typeof Chart === "undefined") return;

  const colors = [
    { border: "#1b4332", bg: "rgba(27, 67, 50, 0.18)" },
    { border: "#40916c", bg: "rgba(64, 145, 108, 0.12)" },
    { border: "#d97706", bg: "rgba(217, 119, 6, 0.10)" },
    { border: "#2b6cb0", bg: "rgba(43, 108, 176, 0.10)" }
  ];

  const datasets = competitorData.brands.map((brand, index) => ({
    label: brand.name,
    data: brand.scores,
    borderColor: colors[index % colors.length].border,
    backgroundColor: colors[index % colors.length].bg,
    borderWidth: 2,
    pointRadius: 3
  }));

  new Chart(ctx, {
    type: "radar",
    data: {
      labels: competitorData.attributes,
      datasets: datasets
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          min: 0,
          max: 100,
          ticks: { stepSize: 25, backdropColor: "transparent" }
        }
      },
      plugins: {
        title: {
          display: true,
          text: "Hypothetical Brand Positioning (0–100)"
        },
        legend: {
          position: "bottom",
          labels: { boxWidth: 12, font: { size: 11 } }
        }
      }
    }
  });
}

/**
 * 2. Social Listening: Sentiment Doughnut & Topic Volume Bar Charts (Module 7)
 */
function renderSentimentCharts(sentimentData) {
  const sentimentCtx = document.getElementById("sentimentChart");
  const topicCtx = document.getElementById("topicVolumeChart");
  if (typeof Chart === "undefined") return;

  if (sentimentCtx) {
    new Chart(sentimentCtx, {
      type: "doughnut",
      data: {
        labels: sentimentData.sentimentBreakdown.labels,
        datasets: [{
          data: sentimentData.sentimentBreakdown.values,
          backgroundColor: ["#2d6a4f", "#d97706", "#c85a53"],
          borderWidth: 2,
          borderColor: "#ffffff"
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: `Hypothetical Sentiment Split (${sentimentData.totalMentions} Mentions)`
          },
          legend: { position: "bottom" }
        }
      }
    });
  }

  if (topicCtx) {
    new Chart(topicCtx, {
      type: "bar",
      data: {
        labels: sentimentData.topicVolumes.labels,
        datasets: [{
          label: "Hypothetical Mentions",
          data: sentimentData.topicVolumes.values,
          backgroundColor: "#40916c",
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: "y",
        plugins: {
          title: {
            display: true,
            text: "Top Conversation Themes (Hypothetical)"
          },
          legend: { display: false }
        },
        scales: {
          x: { beginAtZero: true }
        }
      }
    });
  }
}

/**
 * 3. Campaign Analytics: Weekly Trend Line Chart & Channel Share Bar Chart (Module 8)
 */
function renderAnalyticsCharts(analyticsData) {
  const trendCtx = document.getElementById("weeklyTrendChart");
  const shareCtx = document.getElementById("channelShareChart");
  if (typeof Chart === "undefined") return;

  if (trendCtx) {
    new Chart(trendCtx, {
      type: "line",
      data: {
        labels: analyticsData.weeklyTrend.labels,
        datasets: [
          {
            label: "Hypothetical Reach (Thousands)",
            data: analyticsData.weeklyTrend.reachThousands,
            borderColor: "#1b4332",
            backgroundColor: "rgba(27, 67, 50, 0.12)",
            fill: true,
            tension: 0.3,
            yAxisID: "y"
          },
          {
            label: "Engagement Rate (%)",
            data: analyticsData.weeklyTrend.engagementRatePercent,
            borderColor: "#74c69d",
            backgroundColor: "#74c69d",
            tension: 0.3,
            yAxisID: "y1"
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: "4-Week Hypothetical Campaign Trajectory"
          },
          legend: { position: "bottom" }
        },
        scales: {
          y: {
            type: "linear",
            position: "left",
            beginAtZero: true,
            title: { display: true, text: "Reach (K)" }
          },
          y1: {
            type: "linear",
            position: "right",
            min: 0,
            max: 8,
            grid: { drawOnChartArea: false },
            title: { display: true, text: "Engagement (%)" }
          }
        }
      }
    });
  }

  if (shareCtx) {
    new Chart(shareCtx, {
      type: "bar",
      data: {
        labels: analyticsData.channelShare.labels,
        datasets: [{
          label: "Projected Reach Share (%)",
          data: analyticsData.channelShare.reachPercent,
          backgroundColor: ["#1b4332", "#2d6a4f", "#74c69d", "#d97706"],
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: "Projected Reach Share by Channel (%)"
          },
          legend: { display: false }
        },
        scales: {
          y: { beginAtZero: true, max: 70 }
        }
      }
    });
  }
}
