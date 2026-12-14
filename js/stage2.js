/* ==========================================================================
   stage2.js
   Renders extended Stage 2 deliverables across Modules 2, 3, 6, and 7:
   - 4 Audience Segments & 3 Personas (Module 2)
   - 5 Content Pillars, 5 Reel Scripts, 5 Carousel Outlines, 10 Static Concepts (Module 3)
   - Influencer Selection Criteria & Budget Allocation (Module 6)
   - Social Listening Tracker & 20 Hypothetical Sentiment Comments (Module 7)
   ========================================================================== */

/**
 * Renders Module 2 Audience Segments & Personas from data/stage2-content.json
 */
function renderStage2Audience(stage2Data) {
  const segmentsGrid = document.getElementById("audienceSegmentsGrid");
  const personasGrid = document.getElementById("customerPersonasGrid");

  if (segmentsGrid && stage2Data.audienceSegments) {
    segmentsGrid.innerHTML = stage2Data.audienceSegments
      .map(
        (seg) => `
        <div class="card">
          <h3>${seg.name}</h3>
          <p><strong>Geography:</strong> ${seg.geography}</p>
          <p><strong>Behavior:</strong> ${seg.behavior}</p>
          <p style="margin-top:0.35rem; color: var(--green-primary);"><strong>Key Hook:</strong> "${seg.hook}"</p>
        </div>
      `
      )
      .join("");
  }

  if (personasGrid && stage2Data.personas) {
    personasGrid.innerHTML = stage2Data.personas
      .map(
        (p) => `
        <div class="card">
          <h3>${p.name}</h3>
          <ul>
            <li><strong>Profile:</strong> ${p.age}</li>
            <li><strong>Goals:</strong> ${p.goals}</li>
            <li><strong>Pain Points:</strong> ${p.painPoints}</li>
            <li><strong>Top Channels:</strong> ${p.channels}</li>
          </ul>
        </div>
      `
      )
      .join("");
  }
}

/**
 * Renders Module 3 Content Pillars, Reel Scripts, Carousel Outlines & Static Concepts
 */
function renderStage2Strategy(stage2Data) {
  const pillarsEl = document.getElementById("fivePillarsGrid");
  const reelsEl = document.getElementById("reelScriptsContainer");
  const carouselsEl = document.getElementById("carouselOutlinesContainer");
  const staticsEl = document.getElementById("staticConceptsContainer");

  if (pillarsEl && stage2Data.contentPillars) {
    pillarsEl.innerHTML = stage2Data.contentPillars
      .map(
        (pillar) => `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.35rem;">
            <strong style="color:var(--green-dark);">${pillar.name}</strong>
            <span class="pill">${pillar.share}</span>
          </div>
          <p>${pillar.goal}</p>
        </div>
      `
      )
      .join("");
  }

  if (reelsEl && stage2Data.reelScripts) {
    reelsEl.innerHTML = stage2Data.reelScripts
      .map(
        (r) => `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <h3>Reel #${r.id}: ${r.title}</h3>
            <span class="pill">${r.duration}</span>
          </div>
          <p><strong>Hook:</strong> ${r.hook}</p>
          <p><strong>Body:</strong> ${r.body}</p>
          <p><strong>CTA:</strong> ${r.cta}</p>
        </div>
      `
      )
      .join("");
  }

  if (carouselsEl && stage2Data.carouselOutlines) {
    carouselsEl.innerHTML = stage2Data.carouselOutlines
      .map(
        (c) => `
        <div class="card">
          <h3>Carousel #${c.id}: ${c.title}</h3>
          <p>${c.slides}</p>
        </div>
      `
      )
      .join("");
  }

  if (staticsEl && stage2Data.staticPostConcepts) {
    staticsEl.innerHTML = stage2Data.staticPostConcepts
      .map(
        (s) => `
        <div class="card">
          <strong>#${s.id} ${s.title}</strong>
          <p style="margin-top:0.25rem;">${s.concept}</p>
        </div>
      `
      )
      .join("");
  }
}

/**
 * Renders Module 6 Influencer Selection Criteria & Budget Allocation
 */
function renderInfluencerCriteriaAndBudget(influencerData) {
  const criteriaGrid = document.getElementById("influencerCriteriaGrid");
  const budgetBody = document.getElementById("influencerBudgetBody");

  if (criteriaGrid && influencerData.selectionCriteria) {
    criteriaGrid.innerHTML = influencerData.selectionCriteria
      .map(
        (c) => `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong>${c.criterion}</strong>
            <span class="pill">${c.weight}</span>
          </div>
          <p style="margin-top:0.35rem;">${c.description}</p>
        </div>
      `
      )
      .join("");
  }

  if (budgetBody && influencerData.budgetAllocation) {
    budgetBody.innerHTML = influencerData.budgetAllocation
      .map(
        (b) => `
        <tr>
          <td><strong>${b.tier}</strong></td>
          <td>${b.creatorsPlanned}</td>
          <td>${b.budgetShare}</td>
          <td>${b.objective}</td>
        </tr>
      `
      )
      .join("");
  }
}

/**
 * Renders Module 7 Social Listening Tracker & 20 Hypothetical Sentiment Comments
 */
function renderSocialListeningDetails(sentimentData) {
  const trackerBody = document.getElementById("listeningTrackerBody");
  const commentsBody = document.getElementById("sentimentCommentsBody");
  const commentFilter = document.getElementById("commentSentimentFilter");

  if (trackerBody && sentimentData.listeningTracker) {
    trackerBody.innerHTML = sentimentData.listeningTracker
      .map(
        (row) => `
        <tr>
          <td><strong>${row.keywordGroup}</strong></td>
          <td>${row.platforms}</td>
          <td>${row.monitoringCadence}</td>
          <td>${row.escalationRule}</td>
        </tr>
      `
      )
      .join("");
  }

  if (commentsBody && sentimentData.sampleComments) {
    function renderComments() {
      const filterVal = commentFilter ? commentFilter.value : "All";
      const list = sentimentData.sampleComments.filter(
        (c) => filterVal === "All" || c.sentiment === filterVal
      );
      commentsBody.innerHTML = list
        .map(
          (c) => `
          <tr>
            <td>#${c.id}</td>
            <td>${c.platform}</td>
            <td><span class="pill">${c.sentiment}</span></td>
            <td>"${c.comment}"</td>
            <td>${c.response}</td>
          </tr>
        `
        )
        .join("");
    }

    if (commentFilter) {
      commentFilter.addEventListener("change", renderComments);
    }
    renderComments();
  }
}
