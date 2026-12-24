(function () {
  const REPO = "abouhoraira2006/petrosim-lab";
  const API_URL = `https://api.github.com/repos/${REPO}/releases/latest`;
  const FALLBACK_URL = `https://github.com/${REPO}/releases/latest`;

  const labels = {
    en: {
      checking: "Checking latest release...",
      fallback: "View Releases on GitHub",
      winSmart: "Windows Smart Installer",
      winNsis: "Windows Offline Setup (.exe)",
      linux: "Linux Package",
      released: "Released"
    },
    ar: {
      checking: "جاري التحقق من أحدث إصدار...",
      fallback: "عرض الإصدارات على GitHub",
      winSmart: "مثبّت Windows الذكي",
      winNsis: "حزمة Windows الكاملة (.exe)",
      linux: "حزمة Linux",
      released: "تاريخ الإصدار"
    },
    fr: {
      checking: "Vérification de la dernière version...",
      fallback: "Voir les versions sur GitHub",
      winSmart: "Installateur Intelligent Windows",
      winNsis: "Installateur Windows (.exe)",
      linux: "Paquet Linux",
      released: "Publié le"
    }
  };

  let cachedRelease = null;

  function currentLang() {
    const l = document.documentElement.lang;
    return labels[l] ? l : "en";
  }

  function render() {
    const l = labels[currentLang()];
    const tagEl = document.getElementById("release-tag");
    const dateEl = document.getElementById("release-date");
    const primaryBtn = document.getElementById("download-primary");
    const linksEl = document.getElementById("release-links");

    if (!tagEl || !dateEl || !primaryBtn || !linksEl) return;

    if (!cachedRelease) {
      tagEl.textContent = "PetroSim Lab";
      dateEl.textContent = l.fallback;
      primaryBtn.setAttribute("href", FALLBACK_URL);
      linksEl.innerHTML = `<a href="${FALLBACK_URL}" target="_blank" rel="noopener noreferrer">${l.fallback} ↗</a>`;
      return;
    }

    const assets = Array.isArray(cachedRelease.assets) ? cachedRelease.assets : [];
    const smartExe = assets.find((a) => /Smart-Installer.*\.exe$/i.test(a.name));
    const nsisExe = assets.find((a) => /-setup\.exe$/i.test(a.name));
    const linuxPkg = assets.find((a) => /\.(AppImage|deb|rpm)$/i.test(a.name));

    tagEl.textContent = cachedRelease.tag_name || "Latest";
    if (cachedRelease.published_at) {
      const formatted = new Date(cachedRelease.published_at).toLocaleDateString(currentLang(), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      dateEl.textContent = `${l.released}: ${formatted}`;
    } else {
      dateEl.textContent = "";
    }

    const mainAsset = smartExe || nsisExe;
    primaryBtn.setAttribute("href", mainAsset ? mainAsset.browser_download_url : FALLBACK_URL);

    const extraLinks = [];
    if (smartExe) {
      extraLinks.push(`<a href="${smartExe.browser_download_url}" target="_blank" rel="noopener noreferrer">${l.winSmart}</a>`);
    }
    if (nsisExe) {
      extraLinks.push(`<a href="${nsisExe.browser_download_url}" target="_blank" rel="noopener noreferrer">${l.winNsis}</a>`);
    }
    if (linuxPkg) {
      extraLinks.push(`<a href="${linuxPkg.browser_download_url}" target="_blank" rel="noopener noreferrer">${l.linux}</a>`);
    }
    if (extraLinks.length === 0) {
      extraLinks.push(`<a href="${FALLBACK_URL}" target="_blank" rel="noopener noreferrer">${l.fallback} ↗</a>`);
    }
    linksEl.innerHTML = extraLinks.join("");
  }

  async function loadLatestRelease() {
    const dateEl = document.getElementById("release-date");
    if (dateEl) dateEl.textContent = labels[currentLang()].checking;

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
