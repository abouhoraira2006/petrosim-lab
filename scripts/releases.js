(function () {
  const REPO = "abouhoraira2006/petrosim-lab";
  const API_URL = `https://api.github.com/repos/${REPO}/releases/latest`;
  const FALLBACK_URL = `https://github.com/${REPO}/releases/latest`;

  const labels = {
    en: { download: "Download for Windows" },
    ar: { download: "تنزيل لنظام Windows" },
    fr: { download: "Télécharger pour Windows" }
  };

  let cachedRelease = null;

  function currentLang() {
    const l = document.documentElement.lang;
    return labels[l] ? l : "en";
  }

  function formatMb(bytes) {
    if (!bytes || bytes <= 0) return "";
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function render() {
    const primaryBtn = document.getElementById("download-primary");
    if (!primaryBtn) return;

    const baseLabel = labels[currentLang()].download;

    if (!cachedRelease) {
      primaryBtn.textContent = baseLabel;
      primaryBtn.setAttribute("href", FALLBACK_URL);
      return;
    }

    const assets = Array.isArray(cachedRelease.assets) ? cachedRelease.assets : [];
    const smartExe = assets.find((a) => /Smart-Installer.*\.exe$/i.test(a.name));
    const nsisExe = assets.find((a) => /-setup\.exe$/i.test(a.name));
    const mainAsset = smartExe || nsisExe;

    const tag = cachedRelease.tag_name || "";
    const size = mainAsset ? formatMb(mainAsset.size) : "";
    const suffix = [tag, size].filter(Boolean).join(" · ");

    primaryBtn.textContent = suffix ? `${baseLabel} (${suffix})` : baseLabel;
    primaryBtn.setAttribute("href", mainAsset ? mainAsset.browser_download_url : FALLBACK_URL);
  }

  async function loadLatestRelease() {
    try {
      const res = await fetch(API_URL, {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      cachedRelease = await res.json();
    } catch {
      cachedRelease = null;
    }
    render();
  }

  document.addEventListener("DOMContentLoaded", () => {
    void loadLatestRelease();
  });
  window.addEventListener("petrosim:lang", render);
})();
