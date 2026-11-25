/* =====================================================================
   i18n.js — English / Arabic switch and light / dark theme switch.
   Static text: elements with data-i18n (text) or data-i18n-html.
   Their English text stays in index.html; Arabic lives in AR below.
   Content from data.js is translated by data.ar.js.
   ===================================================================== */
(() => {
  "use strict";
  const App = window.App;
  const root = document.documentElement;

  /* ---------- storage that never throws ---------- */
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } }
  };

  /* ---------- Arabic strings for static HTML and dynamic UI ---------- */
  const AR = {
    "skip": "تخطَّ إلى المحتوى",
    "nav.home": "الرئيسية", "nav.about": "نبذة", "nav.skills": "المهارات", "nav.tools": "الأدوات", "nav.projects": "المشاريع",
    "nav.certs": "الشهادات", "nav.honors": "الإنجازات", "nav.exp": "الخبرات", "nav.contact": "تواصل",
    "nav.name": "شوق الثبيتي",
    "hero.small": "Shouq Althubaiti", "hero.name": "شوق الثبيتي",

    "hero.role": 'التحقيق الجنائي الرقمي والاستجابة للحوادث، مع تركيز على <span class="ai">أمن الذكاء الاصطناعي</span>.',
    "hero.lead": "أحقق في الأدلة الرقمية، وأحلل البرمجيات الخبيثة، وأبني أدوات جنائية لأدلة لا تتعامل معها الأدوات التقليدية جيدًا بعد، مثل سجلات رحلات الطائرات المسيّرة ووكلاء الذكاء الاصطناعي.",
    "hero.cta1": "اطّلع على أعمالي", "hero.cta2": "تحميل السيرة الذاتية",
    "hero.f1": "الرياض، المملكة العربية السعودية", "hero.f2": "العربية والإنجليزية", "hero.f3": "LinkedIn",

    "about.title": "من مختبر أدلة في المدينة المنورة إلى قاعة التدريب في طويق",
    "about.p1": "بدأ أول عمل حقيقي لي في القضايا ببرنامج تدريبي مدته 360 ساعة في إدارة الأدلة الجنائية بالمدينة المنورة: تصوير الأجهزة جنائيًا، وتوثيق كل عملية استحواذ، والحفاظ على سلسلة الحيازة لكل دليل.",
    "about.p2": "بعد تخرجي في الأمن السيبراني والحوسبة الجنائية من جامعة الأمير مقرن، التحقت بمعسكر الجرائم السيبرانية والتحقيق الجنائي الرقمي المتقدم في أكاديمية طويق. أنهيته طالبةً متميزة مع جائزة أفضل مشروع، ثم عدت إلى المعسكر نفسه مساعدةَ مدرب.",
    "about.p3": "إلى جانب التدريب أركّز على أمن الذكاء الاصطناعي، مثل حقن الأوامر ووكلاء الذكاء الاصطناعي الذين يمكن توجيههم ضد الأنظمة التي يخدمونها، وعلى بناء أدوات جنائية لأدلة أحدث مثل سجلات الطائرات المسيّرة وبيانات الساعات الذكية.",
    "about.f1t": "التعليم", "about.f1d": "بكالوريوس الأمن السيبراني والحوسبة الجنائية، جامعة الأمير مقرن",
    "about.f2t": "تدريب ميداني", "about.f2d": "برنامج جرائم المعلومات، إدارة الأدلة الجنائية، المدينة المنورة",
    "about.f3t": "الكتابة", "about.f3d": "مؤلفة <em>دليل الفاحص الرقمي: خطوات التوصيل والاستخراج الجنائي</em>، ومصممة تحديات جنائية على بيانات الساعات الذكية (مسارات GPS، وتخطيط القلب، وتشبّع الأكسجين، ونبض القلب)",
    "about.f4t": "التركيز", "about.f4d": "صيد التهديدات، وإدارة الأدلة الرقمية، وأمن الذكاء الاصطناعي",
    "stat.1": "ساعة تدريب في المعسكر", "stat.2": "ساعة تدريب ميداني", "stat.3": "شهادات", "stat.4": "مشاريع",

    "skills.title": "مجالات عملي", "skills.sub": "مهارات من سيرتي الذاتية ومن المشاريع أدناه.",
    "skills.c1": "التحليل الجنائي الرقمي", "skills.c2": "الاستجابة للحوادث ومراكز العمليات", "skills.c3": "تحليل البرمجيات الخبيثة",
    "skills.c4": "استخبارات التهديدات", "skills.c5": "أمن الذكاء الاصطناعي وتحليله جنائيًا", "skills.c6": "البرمجة والأتمتة",
    "skills.fw": "الأطر والمعايير",

    "tools.title": "الأدوات التي أستخدمها", "tools.sub": "مرتبة حسب موقعها في مراحل التحقيق.",
    "projects.title": "أعمال مختارة",
    "f.all": "الكل", "f.dfir": "التحقيق الجنائي", "f.ai": "أمن الذكاء الاصطناعي", "f.soc": "مراكز العمليات",
    "f.malware": "البرمجيات الخبيثة", "f.ti": "استخبارات التهديدات", "f.training": "التدريب",
    "certs.title": "الشهادات", "certs.sub": "اضغط على أي شهادة لعرضها بالحجم الكامل.",
    "honors.title": "التقدير والتكريم",
    "exp.title": "الخبرات والتعليم",
    "lg.edu": "التعليم", "lg.work": "العمل", "lg.train": "التدريب", "lg.cert": "الشهادات",
    "contact.title": "تواصل معي", "contact.lead": "البريد الإلكتروني أسرع طريقة للوصول إليّ.",
    "contact.email": "البريد الإلكتروني", "contact.li": "LinkedIn", "contact.loc": "الموقع", "contact.locv": "الرياض، المملكة العربية السعودية",
    "contact.cv": "تحميل السيرة الذاتية",
    "lb.zoom": "تكبير", "lb.open": "فتح الأصل ↗",

    /* dynamic UI */
    "ui.view": "عرض المشروع", "ui.read": "تصفّح الدليل", "ui.page": "صفحة {a} من {b}", "ui.prev": "السابق", "ui.next": "التالي", "ui.guide": "دليل", "ui.report": "تقرير", "ui.readReport": "تصفّح التقرير", "ui.featured": "مشروع مميز", "ui.demo": "▶ فيديو توضيحي",
    "ui.count": "{a} من {b} مشاريع", "ui.overview": "نظرة عامة", "ui.problem": "المشكلة", "ui.impl": "التنفيذ التقني",
    "ui.tech": "الأدوات والتقنيات", "ui.contrib": "مساهمتي", "ui.outcomes": "النتائج", "ui.links": "روابط",
    "ui.more": "عرض {n} أخرى", "ui.noshots": "لا توجد لقطات شاشة في مجلد المشروع، لذلك يظهر رسم توضيحي.",
    "ui.illus": "رسم توضيحي (بلا لقطة شاشة)", "ui.verify": "تحقق ↗", "ui.pdf": "ملف PDF الأصلي ↗",
    "ui.also": "أنجزت أيضًا", "ui.usedIn": "استُخدمت في {x}", "ui.openPdf": "فتح PDF ↗", "ui.openOrig": "فتح الأصل ↗",
    "tl.edu": "تعليم", "tl.work": "عمل", "tl.train": "تدريب", "tl.cert": "شهادات",
    "cat.dfir": "التحقيق الجنائي", "cat.ai-security": "أمن الذكاء الاصطناعي", "cat.soc": "مراكز العمليات", "cat.malware": "البرمجيات الخبيثة",
    "cat.threat-intel": "استخبارات التهديدات", "cat.training": "التدريب",
    "btn.lang": "English", "btn.langLabel": "Switch to English", "btn.themeDark": "الوضع الداكن", "btn.themeLight": "الوضع الفاتح"
  };
  const EN = {
    "ui.view": "View project", "ui.read": "Read the guide", "ui.page": "Page {a} of {b}", "ui.prev": "Previous", "ui.next": "Next", "ui.guide": "Guide", "ui.report": "Report", "ui.readReport": "Read the report", "ui.featured": "Featured project", "ui.demo": "▶ Demo video",
    "ui.count": "{a} of {b} projects", "ui.overview": "Overview", "ui.problem": "Problem addressed", "ui.impl": "Technical implementation",
    "ui.tech": "Tools & technologies", "ui.contrib": "My contribution", "ui.outcomes": "Outcomes", "ui.links": "Links",
    "ui.more": "Show {n} more", "ui.noshots": "No screenshots in the project folder — category illustration shown.",
    "ui.illus": "Illustration (no screenshot)", "ui.verify": "Verify ↗", "ui.pdf": "Original PDF ↗",
    "ui.also": "Also completed", "ui.usedIn": "Used in {x}", "ui.openPdf": "Open PDF ↗", "ui.openOrig": "Open original ↗",
    "tl.edu": "Education", "tl.work": "Work", "tl.train": "Training", "tl.cert": "Certification",
    "cat.dfir": "DFIR", "cat.ai-security": "AI Security", "cat.soc": "SOC", "cat.malware": "Malware", "cat.threat-intel": "Threat Intel", "cat.training": "Training",
    "btn.lang": "عربي", "btn.langLabel": "التبديل إلى العربية", "btn.themeDark": "Dark mode", "btn.themeLight": "Light mode"
  };

  /* ---------- helpers used by the other modules ---------- */
  App.lang = store.get("lang") === "ar" ? "ar" : "en";
  App.t = (key, vars = {}) => {
    const s = (App.lang === "ar" ? AR[key] : EN[key]) ?? EN[key] ?? key;
    return s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
  };
  /** Field of a content object in the current language. arObj = matching entry of PORTFOLIO_AR. */
  App.L = (obj, field, arObj) => (App.lang === "ar" && arObj && arObj[field] != null ? arObj[field] : obj[field]);
  App.AR = window.PORTFOLIO_AR || {};
  const listeners = [];
  App.onLang = fn => listeners.push(fn);

  /* remember the English text of every static element once */
  const nodes = App.$$("[data-i18n], [data-i18n-html]");
  nodes.forEach(el => { el.dataset.en = el.hasAttribute("data-i18n-html") ? el.innerHTML : el.textContent; });

  function applyStatic() {
    root.lang = App.lang;
    root.dir = App.lang === "ar" ? "rtl" : "ltr";
    nodes.forEach(el => {
      const key = el.dataset.i18n || el.dataset.i18nHtml;
      const val = App.lang === "ar" && AR[key] != null ? AR[key] : el.dataset.en;
      if (el.hasAttribute("data-i18n-html")) el.innerHTML = val; else el.textContent = val;
    });
    const lb = App.$("#langBtn");
    if (lb) { lb.textContent = App.t("btn.lang"); lb.setAttribute("aria-label", App.t("btn.langLabel")); lb.lang = App.lang === "ar" ? "en" : "ar"; }
    document.title = App.lang === "ar" ? "شوق الثبيتي — التحقيق الجنائي الرقمي وأمن الذكاء الاصطناعي" : "Shouq Althubaiti — DFIR & AI Security";
    updateThemeBtn();
  }

  App.setLang = lang => {
    App.lang = lang; store.set("lang", lang);
    applyStatic();
    listeners.forEach(fn => { try { fn(lang); } catch (e) { console.warn(e); } });
  };

  /* ---------- theme ---------- */
  const themeBtn = App.$("#themeBtn");
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  let theme = store.get("theme") || (prefersLight ? "light" : "dark");
  function updateThemeBtn() {
    if (!themeBtn) return;
    const toLight = theme === "dark";
    themeBtn.setAttribute("aria-label", App.t(toLight ? "btn.themeLight" : "btn.themeDark"));
    themeBtn.title = themeBtn.getAttribute("aria-label");
    themeBtn.dataset.mode = theme;
  }
  function setTheme(t) {
    theme = t; root.dataset.theme = t; store.set("theme", t);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = t === "light" ? "#F7F9FC" : "#0B1220";
    updateThemeBtn();
  }
  setTheme(theme);
  if (themeBtn) themeBtn.addEventListener("click", () => setTheme(theme === "dark" ? "light" : "dark"));

  const langBtn = App.$("#langBtn");
  if (langBtn) langBtn.addEventListener("click", () => App.setLang(App.lang === "ar" ? "en" : "ar"));

  applyStatic();
})();
