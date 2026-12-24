(function () {
  const LANG_KEY = "petrosim_website_lang";
  const THEME_KEY = "petrosim_website_theme";

  const translations = {
    en: {
      "app.title": "PetroSim Lab — Interactive 3D Petroleum Engineering Simulator",
      "nav.capabilities": "Capabilities",
      "nav.roadmap": "Roadmap",
      "nav.releases": "Releases",
      "hero.eyebrow": "Hassi Messaoud Field Model · 0 – 3,500 m TVD",
      "hero.title": "Interactive 3D Petroleum Engineering Simulator",
      "hero.desc": "Desktop engineering environment for deep well drilling, IWCF well control, 2D/3D well completion, and interactive 3D rig equipment inspection — powered by a deterministic Rust physics core.",
      "hero.download": "Download for Windows",
      "hero.allReleases": "All Releases",
      "hero.caption": "3D Rig & Wellbore Viewport · Offline Desktop App",
      "hero.spec": "Tauri v2 · Rust · Three.js",
      "cap.kicker": "Core Architecture",
      "cap.title": "Engineering Modules & Workflow",
      "cap.1.tag": "Drilling & IWCF",
      "cap.1.title": "Well Drilling & IWCF Well Control",
      "cap.1.desc": "Full 0–3,500 m drilling campaign with casing, cementing, LOT, kick detection, BOP shut-in, and Driller's Method Kill Sheet.",
      "cap.2.tag": "Completion",
      "cap.2.title": "Well Completion 2D / 3D",
      "cap.2.desc": "Production tubing string design, packers, perforation intervals, and subsurface safety valves with synchronized 2D/3D views.",
      "cap.3.tag": "Equipment",
      "cap.3.title": "3D Equipment Library",
      "cap.3.desc": "Interactive CAD-style 3D cutaway inspector for PDC bits, BOP stacks, mud pumps, shale shakers, and completion hardware.",
      "cap.4.tag": "Thermodynamics",
      "cap.4.title": "Black-Oil PVT Engine",
      "cap.4.desc": "Standing and Vasquez-Beggs correlations for bubble-point pressure, solution GOR, formation volume factor, and oil viscosity.",
      "cap.5.tag": "Persistence",
      "cap.5.title": "Portable .wdr Project Workflow",
      "cap.5.desc": "Save, reload, and share complete drilling and completion campaigns in self-contained .wdr workspace files.",
      "cap.6.tag": "Multilingual",
      "cap.6.title": "Arabic, English & French UI",
      "cap.6.desc": "Full RTL/LTR desktop interface with authentic oilfield terminology across Arabic, English, and French.",
      "road.kicker": "Platform Roadmap",
      "road.title": "Release Progression",
      "road.1.status": "Available",
      "road.1.title": "Drilling & IWCF Core",
      "road.1.desc": "Deterministic Rust hydraulics, geohazards, and full Kill Sheet workflow.",
      "road.2.status": "Available",
      "road.2.title": "Well Completion 2D/3D",
      "road.2.desc": "Tubing, packers, sand control, gas lift, and nodal production checks.",
      "road.3.status": "In Progress",
      "road.3.title": "Well Testing & PVT",
      "road.3.desc": "Drawdown/buildup transient analysis, permeability, and skin factor.",
      "road.4.status": "Planned",
      "road.4.title": "Reservoir & Sandbox",
      "road.4.desc": "3D porous-media flow grid and custom professor-guided scenarios.",
      "footer.copy": "PetroSim Lab · Public Releases & Documentation",
      "footer.releases": "GitHub Releases",
      "footer.changelog": "Latest Tag"
    },
    ar: {
      "app.title": "PetroSim Lab — منصة محاكاة هندسة البترول ثلاثية الأبعاد",
      "nav.capabilities": "القدرات",
      "nav.roadmap": "خارطة الطريق",
      "nav.releases": "الإصدارات",
      "hero.eyebrow": "نموذج حقل حاسي مسعود · عمق 0 – 3,500 م TVD",
      "hero.title": "منصة محاكاة هندسة البترول التفاعلية ثلاثية الأبعاد",
      "hero.desc": "بيئة مكتبية متكاملة لمحاكاة حفر الآبار العميقة، السيطرة على الآبار (IWCF)، إتمام الآبار 2D/3D، وفحص المعدات النفطية — بمحرك فيزيائي حتمي بلغة Rust.",
      "hero.download": "تنزيل لنظام Windows",
      "hero.allReleases": "جميع الإصدارات",
      "hero.caption": "مشهد الحفر والبئر ثلاثي الأبعاد · تطبيق مكتبي مستقل",
      "hero.spec": "Tauri v2 · Rust · Three.js",
      "cap.kicker": "البنية الهندسية",
      "cap.title": "الوحدات الأساسية وسير العمل",
      "cap.1.tag": "الحفر و IWCF",
      "cap.1.title": "محاكاة الحفر والسيطرة على البئر",
      "cap.1.desc": "حملة حفر كاملة حتى 3,500 م مع التغليف والتسميت واختبار LOT وكشف الرفسة وإغلاق BOP وبطاقة القتل.",
      "cap.2.tag": "الإتمام",
      "cap.2.title": "إتمام الآبار 2D / 3D",
      "cap.2.desc": "تصميم أنابيب الإنتاج والحشوات (Packers) والتثقيب وصمامات الأمان تحت السطحية مع عرض متزامن ثنائي وثلاثي الأبعاد.",
      "cap.3.tag": "المعدات",
      "cap.3.title": "مكتبة المعدات ثلاثية الأبعاد",
      "cap.3.desc": "فحص تفاعلي مقطعي لمعدات الحفر والإتمام: لقم PDC، مجموعة BOP، مضخات الطين، والهزازات.",
      "cap.4.tag": "الديناميكا الحرارية",
      "cap.4.title": "محرك Black-Oil PVT",
      "cap.4.desc": "حسابات ضغط التشبع ونسبة الغاز المذاب ومعامل التكوين الحجمي واللزوجة بمعادلات Standing وVasquez-Beggs.",
      "cap.5.tag": "حفظ المشاريع",
      "cap.5.title": "ملفات مشاريع .wdr المحمولة",
      "cap.5.desc": "حفظ وإعادة فتح ومشاركة حملات الحفر والإتمام الكاملة داخل ملفات مساحة عمل .wdr متوافقة.",
      "cap.6.tag": "تعدد اللغات",
      "cap.6.title": "واجهة عربية وإنجليزية وفرنسية",
      "cap.6.desc": "دعم كامل للاتجاهين RTL/LTR مع مصطلحات هندسة البترول المعتمدة ميدانياً.",
      "road.kicker": "مسار التطوير",
      "road.title": "مراحل تطور المنصة",
      "road.1.status": "متاح",
      "road.1.title": "نواة الحفر و IWCF",
      "road.1.desc": "هيدروليك Rust حتمي، مفاجآت جيولوجية، وسير عمل بطاقة القتل.",
      "road.2.status": "متاح",
      "road.2.title": "إتمام الآبار 2D/3D",
      "road.2.desc": "أنابيب الإنتاج، الحشوات، التحكم بالرمال، الرفع بالغاز، وفحص الإنتاج.",
      "road.3.status": "قيد التطوير",
      "road.3.title": "اختبارات الآبار و PVT",
      "road.3.desc": "تحليل تغيرات الضغط العابر وحساب النفاذية ومعامل الجلد.",
      "road.4.status": "مخطط",
      "road.4.title": "المكامن ومساحة العمل الحرة",
      "road.4.desc": "شبكة تدفق ثلاثية الأبعاد في الوسط المسامي وسيناريوهات تعليمية مخصصة.",
      "footer.copy": "PetroSim Lab · قناة الإصدارات الرسمية والتوثيق",
      "footer.releases": "إصدارات GitHub",
      "footer.changelog": "أحدث إصدار"
    },
    fr: {
      "app.title": "PetroSim Lab — Suite Interactive 3D d'Ingénierie Pétrolière",
      "nav.capabilities": "Capacités",
      "nav.roadmap": "Feuille de route",
      "nav.releases": "Versions",
      "hero.eyebrow": "Modèle Hassi Messaoud · 0 – 3 500 m TVD",
      "hero.title": "Suite Interactive 3D d'Ingénierie Pétrolière",
      "hero.desc": "Environnement desktop pour le forage profond, le contrôle de puits (IWCF), la complétion 2D/3D et l'inspection 3D des équipements — propulsé par un moteur physique Rust déterministe.",
      "hero.download": "Télécharger pour Windows",
      "hero.allReleases": "Toutes les versions",
      "hero.caption": "Vue 3D Chantier & Puits · Application Desktop Autonome",
      "hero.spec": "Tauri v2 · Rust · Three.js",
      "cap.kicker": "Architecture",
      "cap.title": "Modules & Flux de Travail",
      "cap.1.tag": "Forage & IWCF",
      "cap.1.title": "Forage & Contrôle de Puits IWCF",
      "cap.1.desc": "Campagne complète 0–3 500 m avec tubage, cimentation, test LOT, détection de venue, fermeture BOP et Kill Sheet.",
      "cap.2.tag": "Complétion",
      "cap.2.title": "Complétion de Puits 2D / 3D",
      "cap.2.desc": "Conception du tubing de production, packers, perforations et vannes de sécurité avec vues 2D/3D synchronisées.",
      "cap.3.tag": "Équipements",
      "cap.3.title": "Bibliothèque d'Équipements 3D",
      "cap.3.desc": "Inspecteur 3D en coupe des équipements pétroliers : trépans PDC, BOP, pompes à boue et tamis vibrants.",
      "cap.4.tag": "Thermodynamique",
      "cap.4.title": "Moteur Black-Oil PVT",
      "cap.4.desc": "Corrélations Standing et Vasquez-Beggs pour pression de bulle, GOR, facteur volumétrique et viscosité.",
      "cap.5.tag": "Persistance",
      "cap.5.title": "Projets Portables .wdr",
      "cap.5.desc": "Sauvegarde, réouverture et partage des campagnes de forage et complétion au format .wdr.",
      "cap.6.tag": "Multilingue",
      "cap.6.title": "Interface Arabe, Anglais & Français",
      "cap.6.desc": "Prise en charge complète RTL/LTR avec terminologie pétrolière authentique.",
      "road.kicker": "Évolution",
      "road.title": "Feuille de Route",
      "road.1.status": "Disponible",
      "road.1.title": "Noyau Forage & IWCF",
      "road.1.desc": "Hydraulique Rust déterministe, aléas géologiques et Kill Sheet.",
      "road.2.status": "Disponible",
      "road.2.title": "Complétion 2D/3D",
      "road.2.desc": "Tubing, packers, contrôle des sables, gas-lift et analyse nodale.",
      "road.3.status": "En cours",
      "road.3.title": "Essais de Puits & PVT",
      "road.3.desc": "Analyse transitoire drawdown/buildup, perméabilité et skin.",
      "road.4.status": "Planifié",
      "road.4.title": "Réservoir & Sandbox",
      "road.4.desc": "Grille d'écoulement 3D et exercices pédagogiques personnalisés.",
      "footer.copy": "PetroSim Lab · Versions Publiques & Documentation",
      "footer.releases": "Versions GitHub",
      "footer.changelog": "Dernière version"
    }
  };

  function applyLang(lang) {
    const safeLang = translations[lang] ? lang : "en";
    const dict = translations[safeLang];
    document.documentElement.lang = safeLang;
    document.documentElement.dir = safeLang === "ar" ? "rtl" : "ltr";
    localStorage.setItem(LANG_KEY, safeLang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === safeLang);
    });

    window.dispatchEvent(new CustomEvent("petrosim:lang", { detail: safeLang }));
  }

  function applyTheme(theme) {
    const safeTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", safeTheme);
    document.body.setAttribute("data-theme", safeTheme);
    localStorage.setItem(THEME_KEY, safeTheme);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem(THEME_KEY) || "light";
    applyTheme(savedTheme);

    const savedLang = localStorage.getItem(LANG_KEY) || "en";
    applyLang(savedLang);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLang(btn.getAttribute("data-lang") || "en");
      });
    });

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    }
  });
})();
