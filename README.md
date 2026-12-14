# Mamaearth – Glow With Confidence (Digital Marketing Portfolio)

> **Educational Disclaimer:** This is a **proposed educational digital marketing portfolio project** for **Skincare and Face Care (India)** — not an official Mamaearth campaign. All KPIs, influencer budgets, follower counts, sentiment numbers, and performance figures are **hypothetical** sample data. Nothing was published to live social media.

---

## 1. Project Overview
**Mamaearth – Glow With Confidence** is a complete beginner-friendly digital marketing campaign portfolio website built with clean HTML, CSS, JavaScript, and Chart.js. It brings together strategy, audience research, 30-day content planning, 69 custom SVG creative mockups, creator tiering, social listening, interactive analytics, a 21-section Final Report, a Case Study, and a 12-slide Presentation.

## 2. Objectives
- Present a cohesive 30-day face care campaign centered on a simple 3-step daily routine (**Cleanse • Hydrate • Protect**).
- Connect strategy to execution with 4 audience segments, 3 personas, 5 content pillars, 5 Reel scripts, 5 Carousel outlines, and 10 static post concepts.
- Demonstrate interactive data visualization and downloadable reporting using separate JSON datasets.

## 3. Technologies Used
- **HTML5 & CSS3:** Semantic structure, CSS Variables (Green, White & Cream theme), CSS Grid/Flexbox, responsive sidebar, and `@media print` PDF export styles.
- **Vanilla JavaScript (ES6+):** Modular architecture (`main.js`, `calendar.js`, `charts.js`, `report.js`, `stage2.js`, `gallery.js`).
- **Chart.js (v4.4.3 CDN):** Radar, Doughnut, Horizontal Bar, Line, and Vertical Bar charts.
- **SVG Assets:** 69 locally generated, self-contained SVG mockups (`1080×1080`, `1080×1920`, `1200×627`, `1600×500`, `400×400`).

## 4. Folder Structure

```text
dm/
├── index.html                                         # Main 10-section portfolio website
├── Mamaearth_Glow_With_Confidence_Presentation.html   # 12-slide interactive HTML presentation
├── README.md                                          # Project documentation
├── implementation_audit.md                            # Audit report & remediation status
├── css/
│   └── styles.css                                     # Green/white/cream theme, modal & print CSS
├── js/
│   ├── main.js                                        # App entry point, navigation & JSON loader
│   ├── calendar.js                                    # 30-Day Content Calendar + filters
│   ├── charts.js                                      # Chart.js visualizations
│   ├── report.js                                      # .txt & Print/PDF report export
│   ├── stage2.js                                      # Segments, personas, scripts & listening
│   └── gallery.js                                     # 69-asset Creative Gallery, modal & downloads
├── data/
│   ├── analytics-data.json                            # Hypothetical KPIs & weekly trends
│   ├── competitors.json                               # Mamaearth, Minimalist, Plum & Dot & Key
│   ├── content-calendar.json                          # 30-day proposed content schedule
│   ├── creatives.json                                 # Catalog of all 69 SVG creative assets
│   ├── influencers.json                               # Selection criteria, budget & 6 archetypes
│   ├── sentiment-data.json                            # Tracker & 20 hypothetical comments
│   └── stage2-content.json                            # Segments, personas, pillars, scripts & outlines
├── assets/
│   └── creatives/                                     # 69 SVG creative mockups
└── reports/
    ├── Mamaearth_Glow_With_Confidence_Final_Report.html  # 21-section printable Final Report
    ├── Project_Case_Study.html                           # Project Case Study
    └── final_completion_checklist.md                     # Final Stage 4 QA checklist
```

## 5. Project Modules
1. **Brand Overview** — Positioning, theme, and proposed ₹5.0L* budget overview.
2. **Audience & Competitors** — 4 audience segments, 3 personas, and competitor comparison (Minimalist, Plum, Dot & Key) with Radar chart.
3. **Social Media Strategy** — Channel mix, 5 content pillars, 5 Reel scripts, 5 Carousel outlines, and 10 static post concepts.
4. **30-Day Content Calendar** — Filterable by platform and content type.
5. **Social Media Creative Gallery** — 69 SVG assets with category filter, search, lightbox modal, dimension badges, carousel slide navigation, and SVG downloads.
6. **Influencer Strategy** — Selection criteria, ₹1.50L* budget split, and filterable comparison table.
7. **Social Listening** — Sentiment Doughnut & Topic Bar charts, listening tracker, and 20 filterable hypothetical comments.
8. **Analytics Dashboard** — Channel KPI selector and 4-week Reach/Engagement trend charts.
9. **Final Campaign Report** — Executive summary, `.txt` download, Print/PDF, and link to the 21-section HTML report.
10. **Project Showcase** — Portfolio hub linking the cover banner, sample creatives, report, case study, and 12-slide presentation.

## 6. How to Run Locally
Because `js/main.js` loads the JSON files from `data/` using `fetch()`, run a local HTTP server from the `dm` folder:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser (or use the **Live Server** extension in VS Code).

## 7. Screenshots & Visual Previews
Real browser screenshots captured from the live portfolio (`screenshots/`):
- **Campaign Strategy:** [02-campaign-strategy.png](screenshots/02-campaign-strategy.png)
- **30-Day Content Calendar:** [03-content-calendar.png](screenshots/03-content-calendar.png)
- **Analytics Dashboard:** [05-analytics-dashboard.png](screenshots/05-analytics-dashboard.png)

Sample SVG creative assets (`assets/creatives/`):
- **Campaign Cover Banner:** [banner-01.svg](assets/creatives/banner-01.svg)
- **Sample Instagram Static & Carousel:** [ig-static-01.svg](assets/creatives/ig-static-01.svg), [ig-carousel-01-s1.svg](assets/creatives/ig-carousel-01-s1.svg)
- **Sample LinkedIn Graphic:** [li-graphic-01.svg](assets/creatives/li-graphic-01.svg)

## 8. Analytics Methodology
All metrics are modeled as **hypothetical educational projections** to demonstrate how a 30-day campaign is measured across TOFU (Reach, Video Views), MOFU (Engagement Rate, Saves), and BOFU (Simulated Link CTR), alongside sentiment distribution (64% Positive / 25% Neutral / 11% Negative).

## 9. Dataset Descriptions
- `data/content-calendar.json`: 30 days of posts across Instagram, YouTube Shorts, and Facebook.
- `data/competitors.json`: Positioning attributes and scores for Mamaearth, Minimalist, Plum, and Dot & Key.
- `data/influencers.json`: Weighted selection criteria, tier budget allocation, and 6 creator archetypes.
- `data/sentiment-data.json`: Mention volumes, listening tracker rules, and 20 sample comments.
- `data/analytics-data.json`: Channel-level KPIs and 4-week simulated trajectory.
- `data/stage2-content.json`: Audience segments, personas, 5 pillars, Reel scripts, Carousel outlines, and static concepts.
- `data/creatives.json`: Metadata, dimensions, captions, and file paths for all 69 SVG assets.

## 10. Limitations
- No live ad spend, Meta/YouTube API connections, or real user traffic data are included.
- Creative assets are vector SVG mockups rather than studio photography or produced video.

## 11. Disclaimer
This portfolio is strictly for educational demonstration. It has no affiliation with or endorsement from Mamaearth (Honasa Consumer Ltd.) or any competing brand mentioned.

## 12. Future Improvements
- Add CSV export alongside JSON datasets.
- Include a UTM link-builder utility and A/B test hypothesis tracker.
- Validate persona assumptions through primary consumer surveys.
