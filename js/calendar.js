/* ==========================================================================
   calendar.js
   Handles rendering and filtering the 30-Day Content Calendar (Module 4).
   ========================================================================== */

/**
 * Initializes the 30-Day Content Calendar with filter listeners.
 * @param {Array} posts - List of post objects loaded from data/content-calendar.json
 */
function initContentCalendar(posts) {
  const calendarGrid = document.getElementById("calendarGrid");
  const platformFilter = document.getElementById("platformFilter");
  const typeFilter = document.getElementById("typeFilter");
  const resetBtn = document.getElementById("resetCalendarBtn");
  const countBadge = document.getElementById("calendarCount");

  // Helper function to render matching posts into the grid
  function renderPosts() {
    const selectedPlatform = platformFilter.value;
    const selectedType = typeFilter.value;

    // Filter posts based on both dropdown selections
    const filtered = posts.filter((post) => {
      const matchesPlatform = selectedPlatform === "All" || post.platform === selectedPlatform;
      const matchesType = selectedType === "All" || post.type === selectedType;
      return matchesPlatform && matchesType;
    });

    // Update the count badge (e.g., "12 of 30 Posts")
    countBadge.textContent = `${filtered.length} of ${posts.length} Posts`;

    // Clear existing cards before re-rendering
    calendarGrid.innerHTML = "";

    if (filtered.length === 0) {
      calendarGrid.innerHTML = `<p style="color: var(--text-muted);">No posts match the selected filters.</p>`;
      return;
    }

    // Create a card element for each filtered post
    filtered.forEach((post) => {
      const card = document.createElement("article");
      card.className = "calendar-card";
      card.innerHTML = `
        <div>
          <div class="calendar-card-top">
            <span>Day ${post.day}</span>
            <span class="pill">${post.platform}</span>
          </div>
          <h4 style="margin-top: 0.45rem;">${post.title}</h4>
          <p style="margin-top: 0.3rem;">${post.hook}</p>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 0.5rem;">
          <span class="pill pill-type">${post.type}</span>
          <span style="font-size: 0.74rem; color: var(--green-primary); font-weight: 600;">${post.pillar}</span>
        </div>
      `;
      calendarGrid.appendChild(card);
    });
  }

  // Re-render whenever the user changes a filter dropdown
  platformFilter.addEventListener("change", renderPosts);
  typeFilter.addEventListener("change", renderPosts);

  // Reset both filters back to "All"
  resetBtn.addEventListener("click", () => {
    platformFilter.value = "All";
    typeFilter.value = "All";
    renderPosts();
  });

  // Initial render on page load
  renderPosts();
}
