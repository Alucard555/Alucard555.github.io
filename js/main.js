/*
  Portfolio of Olua Prince Charles Junior — scripts
  Designed & built by Olua Prince Charles Junior
  © 2026 Olua Prince Charles Junior. All rights reserved.
*/
(function () {
  document.documentElement.classList.add("js");

  /* ---------- French translations (English lives in the HTML) ---------- */
  var fr = {
    "skip": "Aller au contenu",
    "nav.work": "Réalisations",
    "nav.experience": "Parcours",
    "nav.skills": "Compétences",
    "nav.contact": "Contact",
    "menu": "Menu",
    "hero.role": "Développeur full-stack & designer UI/UX",
    "hero.lede": "Je mène les produits web de la maquette Figma jusqu'au déploiement FastAPI et Next.js, et je rédige la documentation, les réponses aux appels d'offres et les supports bilingues qui les accompagnent. Basé à Abidjan, je travaille en français et en anglais.",
    "hero.cta": "M'écrire",
    "hero.cv": "Télécharger mon CV (PDF)",
    "hero.where": "Abidjan, Côte d'Ivoire",
    "facts.now": "Actuellement",
    "facts.nowv": "Africa Digital Connect (ADC), depuis décembre 2025",
    "facts.edu": "Formation",
    "facts.eduv": "Licence (BTech) en TIC, génie logiciel — Takoradi Technical University",
    "facts.lang": "Langues",
    "facts.langv": "Anglais (natif), français (professionnel)",
    "facts.stack": "Stack principale",
    "work.title": "Réalisations",
    "work.intro": "Des sites clients que j'ai conçus et développés, puis les produits sur lesquels je travaille chez ADC.",
    "case.client": "Site client",
    "case.vms": "Site d'un shipchandler desservant Abidjan, San Pedro et Conakry. Les agents maritimes consultent les services et envoient leur liste de commande pour obtenir un devis. Multipage, responsive, avec métadonnées SEO, sitemap et aperçus de partage.",
    "case.ets": "Site d'une société de services maritimes : avitaillement, lubrifiants, fournitures techniques et affrètement de pétroliers, avec pages à propos, produits et contact, du bureau jusqu'au téléphone.",
    "case.visit": "Voir veltormarinesupply.com",
    "adc.title": "Produits chez Africa Digital Connect",
    "adc.balafon": "SaaS B2B multi-tenant reliant SolarWinds et N-able : chat en langage naturel, tableau de bord client et console Super Admin. UI/UX et prototype interactif.",
    "adc.gimo": "Documentation fonctionnelle et guides vidéo des modules vente FTTH, SFM, Stock et Instances.",
    "adc.siten": "Site web ADC",
    "adc.site": "Analyse du cahier des charges et prototype premium : hero animé, carrousels de services et formulaires conformes au RGPD.",
    "adc.baobab": "Landing page d'une plateforme de gestion des recettes municipales pour les communes ivoiriennes.",
    "adc.ccrn": "Certification CCR",
    "adc.ccr": "Landing page de la certification « Collaborateur Cyber-Responsable » en cybersécurité.",
    "adc.ain": "Suite d'automatisation IA",
    "adc.ai": "Claude Skills internes qui produisent notes techniques, comptes rendus, réponses aux appels d'offres, sites web et vidéos aux standards ADC.",
    "own.title": "Projets personnels et académiques",
    "own.rental": "PWA immobilière pour l'Afrique francophone : FastAPI, PostgreSQL, Docker et CI/CD GitHub Actions.",
    "own.simn": "Détecteur de similarité",
    "own.sim": "Projet d'équipe à la Takoradi Technical University qui détecte la similarité entre des textes pour la validation académique. Logique back-end en Python.",
    "exp.title": "Parcours",
    "exp.intro": "Quatre ans de développement logiciel, de l'informatique de campus aux produits clients.",
    "exp.d1": "Déc. 2025 – aujourd'hui",
    "exp.r1": "Développeur Full-Stack & Designer UI/UX",
    "exp.a1": "Conception UI/UX et prototypes interactifs de plateformes SaaS, dont BALAFON AI, la refonte du site ADC et la plateforme communautaire MCTD.",
    "exp.a2": "Applications web sur la stack ADC (FastAPI, PostgreSQL, Next.js, pnpm), en modules administrables depuis un back-office.",
    "exp.a3": "Documentation et storytelling vidéo de la plateforme GIMO pour Orange Côte d'Ivoire.",
    "exp.a4": "Réponses aux appels d'offres (analyse, matrice d'exigences, rédaction bilingue), comptes rendus de réunions partenaires et notes techniques.",
    "exp.a5": "Traduction FR/EN de plans d'ingénierie avec mise en page préservée, en Python et PyMuPDF.",
    "exp.d2": "Sept. – nov. 2023",
    "exp.r2": "Stagiaire en génie logiciel",
    "exp.b1": "Développement full-stack au sein de l'équipe : cycles de build et objectifs de sprint.",
    "exp.d3": "Sept. – nov. 2022",
    "exp.c1": "Développement et tests de composants web internes, compatibles avec tous les navigateurs.",
    "exp.d4": "Sept. – oct. 2021",
    "exp.e1": "Support de l'infrastructure informatique et fonctionnalités web pour la gestion du campus.",
    "skills.title": "Compétences et outils",
    "skills.intro": "Ce que j'utilise au quotidien, regroupé par étape de projet.",
    "sk.front": "Frontend & mobile",
    "sk.back": "Backend & données",
    "sk.ops": "DevOps & outils",
    "sk.designv": "Figma, UI/UX, prototypage, Photoshop, Premiere Pro",
    "sk.ai": "IA & automatisation",
    "sk.aiv": "Claude Skills, automatisation Word et PDF, PyMuPDF, Tella, HyperFrames",
    "sk.pm": "Gestion de projet",
    "sk.pmv": "Cahier des charges, appels d'offres, rédaction technique, comptes rendus, coordination client et partenaires",
    "edu.title": "Formation",
    "edu.1": "Licence (BTech) en TIC — Génie logiciel",
    "edu.2": "Baccalauréat — Série Commerce",
    "cert.2": "React.js : cours complet",
    "cert.4": "Leadership, entrepreneuriat & business",
    "contact.title": "Un site ou un produit à construire ?",
    "contact.lede": "Dites-moi ce dont vous avez besoin et pour quand. Écrivez-moi en français ou en anglais.",
    "contact.phone": "Téléphone",
    "contact.wa": "M'écrire sur WhatsApp",
    "contact.office": "Localisation",
    "footer": "Conçu et développé par Olua Prince Charles Junior."
  };

  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var en = {};
  nodes.forEach(function (n) { var k = n.getAttribute("data-i18n"); if (!(k in en)) en[k] = n.innerHTML; });
  var buttons = document.querySelectorAll(".lang button");
  var meta = { en: document.title, fr: "Olua Prince Charles Junior — Développeur Full-Stack & Designer UI/UX, Abidjan" };

  function store(lang) { try { localStorage.setItem("lang", lang); } catch (e) {} }
  function saved() { try { return localStorage.getItem("lang"); } catch (e) { return null; } }

  function apply(lang) {
    var dict = lang === "fr" ? fr : en;
    nodes.forEach(function (n) {
      var k = n.getAttribute("data-i18n");
      if (dict[k] !== undefined) n.innerHTML = dict[k];
    });
    document.documentElement.lang = lang;
    document.title = meta[lang];
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
  }

  function setLang(lang, animate) {
    if (!animate) { apply(lang); return; }
    document.body.classList.add("swapping");
    setTimeout(function () { apply(lang); document.body.classList.remove("swapping"); }, 180);
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () { store(b.dataset.lang); setLang(b.dataset.lang, true); });
  });

  var initial = saved() || ((navigator.language || "").toLowerCase().indexOf("fr") === 0 ? "fr" : "en");
  if (initial === "fr") setLang("fr", false);

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  function closeMenu() { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) { if (e.target.tagName === "A") closeMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* ---------- Header border + active section ---------- */
  var header = document.querySelector(".site-header");
  window.addEventListener("scroll", function () { header.classList.toggle("scrolled", window.scrollY > 8); }, { passive: true });

  if ("IntersectionObserver" in window) {
    var links = {};
    nav.querySelectorAll("a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = links[en.target.id];
        if (a && en.isIntersecting) {
          nav.querySelectorAll("a").forEach(function (x) { x.classList.remove("active"); });
          a.classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
