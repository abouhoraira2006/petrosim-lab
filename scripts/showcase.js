(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const tabs = document.querySelectorAll(".showcase-tab");
    const panels = document.querySelectorAll(".stage-panel");
    const bulletGroups = document.querySelectorAll(".tab-bullets[data-panel]");

    function activatePanel(target) {
      tabs.forEach((t) => t.classList.toggle("active", t.getAttribute("data-panel") === target));
      panels.forEach((panel) => {
        const isMatch = panel.getAttribute("data-panel") === target;
        panel.classList.toggle("active", isMatch);
        const video = panel.querySelector("video");
        if (video) {
          if (isMatch) {
            void video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      });
      bulletGroups.forEach((group) => {
        group.hidden = group.getAttribute("data-panel") !== target;
      });
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-panel");
        if (target) activatePanel(target);
      });
    });

    // Accessible Lightbox
    const lightbox = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightbox-img");
    const lbCaption = document.getElementById("lightbox-caption");
    const lbPrev = document.getElementById("lightbox-prev");
    const lbNext = document.getElementById("lightbox-next");
    const lbClose = document.getElementById("lightbox-close");
    const zoomBtn = document.getElementById("showcase-zoom-btn");

    const items = Array.from(document.querySelectorAll("[data-lb-src]"));
    let currentIdx = 0;

    function openAt(idx) {
      if (!lightbox || !lbImg || !lbCaption || items.length === 0) return;
      currentIdx = (idx + items.length) % items.length;
      const el = items[currentIdx];
      const src = el.getAttribute("data-lb-src") || el.getAttribute("src") || "";
      const capKey = el.getAttribute("data-lb-key");
      const capEl = capKey ? document.querySelector(`[data-i18n="${capKey}"]`) : null;
      const fallbackCap = el.getAttribute("alt") || "";
      lbImg.setAttribute("src", src);
      lbImg.setAttribute("alt", capEl ? capEl.textContent || fallbackCap : fallbackCap);
      lbCaption.textContent = capEl ? capEl.textContent || fallbackCap : fallbackCap;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
    }

    items.forEach((el, idx) => {
      el.addEventListener("click", () => openAt(idx));
    });

    if (zoomBtn) {
      zoomBtn.addEventListener("click", () => {
        const activePanel = document.querySelector(".stage-panel.active");
        const target = activePanel?.querySelector("[data-lb-src]");
        const idx = target ? items.indexOf(target) : 0;
        openAt(idx >= 0 ? idx : 0);
      });
    }

    if (lbPrev) lbPrev.addEventListener("click", () => openAt(currentIdx - 1));
    if (lbNext) lbNext.addEventListener("click", () => openAt(currentIdx + 1));
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lightbox) {
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (!lightbox || !lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openAt(currentIdx - 1);
      if (e.key === "ArrowRight") openAt(currentIdx + 1);
    });

    // Mobile drawer toggle
    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const next = !drawer.classList.contains("open");
        drawer.classList.toggle("open", next);
        menuBtn.setAttribute("aria-expanded", String(next));
      });
      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          drawer.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }
  });
})();
