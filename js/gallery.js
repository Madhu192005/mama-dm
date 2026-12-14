/* ==========================================================================
   gallery.js
   Interactive Social Media Creative Gallery (Module 5):
   - Displays all 69 creative assets from data/creatives.json
   - Category filter & live keyword search
   - Displays image dimensions on cards & modal
   - Lightbox modal preview with Carousel Slide navigation
   - Individual SVG download & Download All Carousel Slides
   ========================================================================== */

/**
 * Triggers a browser download for a given file path and suggested filename.
 */
function downloadCreativeFile(filePath, downloadName) {
  const link = document.createElement("a");
  link.href = filePath;
  link.download = downloadName || filePath.split("/").pop();
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Initializes the Creative Gallery, filters, search, and lightbox modal.
 * @param {Array} creatives - Array of creative asset objects from data/creatives.json
 */
function initCreativeGallery(creatives) {
  const grid = document.getElementById("creativeGalleryGrid");
  const categoryFilter = document.getElementById("creativeCategoryFilter");
  const searchInput = document.getElementById("creativeSearchInput");
  const resetBtn = document.getElementById("resetGalleryBtn");
  const countBadge = document.getElementById("creativeCountBadge");

  // Modal elements
  const modal = document.getElementById("creativeModal");
  const modalClose = document.getElementById("modalCloseBtn");
  const modalImg = document.getElementById("modalPreviewImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalMeta = document.getElementById("modalMeta");
  const modalCaption = document.getElementById("modalCaption");
  const modalHashtags = document.getElementById("modalHashtags");
  const modalDownloadBtn = document.getElementById("modalDownloadBtn");
  const modalCarouselControls = document.getElementById("modalCarouselControls");
  const modalPrevSlideBtn = document.getElementById("modalPrevSlideBtn");
  const modalNextSlideBtn = document.getElementById("modalNextSlideBtn");
  const modalDownloadAllBtn = document.getElementById("modalDownloadAllBtn");
  const modalSlideIndicator = document.getElementById("modalSlideIndicator");

  if (!grid) return;

  let activeCarouselSlides = [];
  let activeSlideIndex = 0;
  let currentModalItem = null;

  /**
   * Opens the lightbox modal for a selected creative item.
   */
  function openModal(item) {
    if (!modal) return;
    currentModalItem = item;
    modalImg.src = item.file;
    modalImg.alt = item.title;
    modalTitle.textContent = item.title;
    modalMeta.textContent = `${item.category} • ${item.platform} • ${item.dimensionsLabel}`;
    modalCaption.textContent = item.caption;
    modalHashtags.textContent = item.hashtags;

    // Handle carousel slide navigation if this item belongs to a carousel group
    if (item.carouselGroup && modalCarouselControls) {
      activeCarouselSlides = creatives
        .filter((c) => c.carouselGroup === item.carouselGroup)
        .sort((a, b) => (a.slideNumber || 0) - (b.slideNumber || 0));
      activeSlideIndex = activeCarouselSlides.findIndex((c) => c.id === item.id);
      modalCarouselControls.style.display = "flex";
      modalSlideIndicator.textContent = `Slide ${activeSlideIndex + 1} of ${activeCarouselSlides.length}`;
    } else if (modalCarouselControls) {
      activeCarouselSlides = [];
      modalCarouselControls.style.display = "none";
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  // Modal event listeners
  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) {
      closeModal();
    }
  });

  if (modalDownloadBtn) {
    modalDownloadBtn.addEventListener("click", () => {
      if (currentModalItem) {
        downloadCreativeFile(currentModalItem.file, `${currentModalItem.id}.svg`);
      }
    });
  }

  if (modalPrevSlideBtn) {
    modalPrevSlideBtn.addEventListener("click", () => {
      if (activeCarouselSlides.length === 0) return;
      activeSlideIndex = (activeSlideIndex - 1 + activeCarouselSlides.length) % activeCarouselSlides.length;
      openModal(activeCarouselSlides[activeSlideIndex]);
    });
  }

  if (modalNextSlideBtn) {
    modalNextSlideBtn.addEventListener("click", () => {
      if (activeCarouselSlides.length === 0) return;
      activeSlideIndex = (activeSlideIndex + 1) % activeCarouselSlides.length;
      openModal(activeCarouselSlides[activeSlideIndex]);
    });
  }

  if (modalDownloadAllBtn) {
    modalDownloadAllBtn.addEventListener("click", () => {
      activeCarouselSlides.forEach((slide, idx) => {
        setTimeout(() => {
          downloadCreativeFile(slide.file, `${slide.id}.svg`);
        }, idx * 180);
      });
    });
  }

  /**
   * Renders the filtered & searched creative cards into the gallery grid.
   */
  function renderGallery() {
    const selectedCategory = categoryFilter ? categoryFilter.value : "All";
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

    const filtered = creatives.filter((item) => {
      const matchesCat = selectedCategory === "All" || item.category === selectedCategory;
      const haystack = `${item.title} ${item.category} ${item.platform} ${item.caption} ${item.hashtags}`.toLowerCase();
      const matchesSearch = !query || haystack.includes(query);
      return matchesCat && matchesSearch;
    });

    if (countBadge) {
      countBadge.textContent = `${filtered.length} of ${creatives.length} Assets`;
    }

    grid.innerHTML = "";
    if (filtered.length === 0) {
      grid.innerHTML = `<p style="color: var(--text-muted);">No creative assets match your filter or search.</p>`;
      return;
    }

    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "creative-card";
      card.innerHTML = `
        <div class="creative-preview" role="button" tabindex="0" aria-label="Preview ${item.title}">
          <img src="${item.file}" alt="${item.title}" loading="lazy" />
        </div>
        <div class="creative-body">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; margin-bottom:0.4rem;">
            <span class="pill">${item.category}</span>
            <span class="dimension-badge">${item.dimensionsLabel}</span>
          </div>
          <h3>${item.title}</h3>
          <p class="creative-caption">${item.caption}</p>
          <p class="creative-hashtags">${item.hashtags}</p>
          <div class="creative-actions">
            <button type="button" class="btn btn-outline btn-sm preview-btn">Preview</button>
            <button type="button" class="btn btn-primary btn-sm download-btn">Download SVG</button>
          </div>
        </div>
      `;

      const previewArea = card.querySelector(".creative-preview");
      const previewBtn = card.querySelector(".preview-btn");
      const downloadBtn = card.querySelector(".download-btn");

      previewArea.addEventListener("click", () => openModal(item));
      previewArea.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(item);
        }
      });
      previewBtn.addEventListener("click", () => openModal(item));
      downloadBtn.addEventListener("click", () => downloadCreativeFile(item.file, `${item.id}.svg`));

      grid.appendChild(card);
    });
  }

  if (categoryFilter) categoryFilter.addEventListener("change", renderGallery);
  if (searchInput) searchInput.addEventListener("input", renderGallery);
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (categoryFilter) categoryFilter.value = "All";
      if (searchInput) searchInput.value = "";
      renderGallery();
    });
  }

  renderGallery();
}
