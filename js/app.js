// =========================================================================
// Mohamed Salem Portfolio - Bilingual Logic & Data (js/app.js)
// =========================================================================

const WHATSAPP_NUMBER = "201100181646";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=100069693376084";
const GITHUB_URL = "https://github.com/salem438";

let currentLang = localStorage.getItem("ms_portfolio_lang") || "ar";
let currentFilter = "all";

const PROJECTS = [
  {
    id: "trophy-world",
    category: "website",
    icon: "🏆",
    gradient: "from-amber-500/20 via-yellow-500/10 to-slate-900",
    badgeColor: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    url: "https://salem438.github.io/trophy-world/",
    ar: {
      title: "عالم الكؤوس والجوائز",
      categoryLabel: "موقع ومتجر إلكتروني",
      description: "متجر إلكتروني متكامل لبيع الكؤوس الرياضية والميداليات والدروع التذكارية مع سلة تسوق، إدارة مخزون، طباعة فواتير، ومزامنة سحابية فورية.",
      tags: ["متجر إلكتروني", "Firebase", "فواتير", "واجهة عربية RTL"]
    },
    en: {
      title: "Trophy World",
      categoryLabel: "E-Commerce Website",
      description: "Full-featured sports trophies, medals, and shields e-commerce platform with shopping cart, inventory tracking, invoice printing, and real-time cloud sync.",
      tags: ["E-Commerce", "Firebase", "Invoicing", "Responsive UI"]
    }
  },
  {
    id: "zaad-express",
    category: "app",
    icon: "🛵",
    gradient: "from-orange-500/20 via-red-500/10 to-slate-900",
    badgeColor: "bg-orange-500/15 text-orange-300 border-orange-500/30",
    url: "https://salem438.github.io/zaad-express/",
    ar: {
      title: "زاد إكسبريس للتوصيل السريع",
      categoryLabel: "تطبيق ويب تقدمي PWA",
      description: "تطبيق توصيل طلبات المطاعم يعمل مباشرة على الهاتف بدون متاجر، يضم واجهة طلب للعملاء، لوحة إدارة المناديب، وتحديثات حية للطلبات عبر السحابة.",
      tags: ["تطبيق PWA", "توصيل مطاعم", "تتبع فوري", "واتساب"]
    },
    en: {
      title: "Zaad Express Delivery",
      categoryLabel: "Progressive Web App (PWA)",
      description: "Installable restaurant food delivery PWA featuring customer ordering, driver delivery dispatch, admin controls, and real-time Firestore order updates.",
      tags: ["PWA App", "Food Delivery", "Real-Time Sync", "WhatsApp"]
    }
  },
  {
    id: "sukkari-care",
    category: "app",
    icon: "🩺",
    gradient: "from-emerald-500/20 via-teal-500/10 to-slate-900",
    badgeColor: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    url: "https://salem438.github.io/sukkari-care/",
    ar: {
      title: "سكري كير (Sukkari Care)",
      categoryLabel: "تطبيق متابعة صحية PWA",
      description: "تطبيق ذكي لتسجيل قراءات السكر والوجبات والأدوية اليومية مع تقارير تحليلية منظمة ولوحة متابعة تساعد المريض والطبيب على قراءة المؤشرات بدقة.",
      tags: ["تطبيق PWA", "تقارير صحية", "Firebase", "سهولة الاستخدام"]
    },
    en: {
      title: "Sukkari Care",
      categoryLabel: "Healthcare Tracking App",
      description: "Smart PWA for logging daily blood sugar readings, meals, and medications with structured reporting dashboards and real-time cloud synchronization.",
      tags: ["Healthcare PWA", "Analytics", "Firebase", "Mobile-First"]
    }
  },
  {
    id: "style-chain-erp",
    category: "erp",
    icon: "👔",
    gradient: "from-indigo-500/20 via-sky-500/10 to-slate-900",
    badgeColor: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    url: "https://salem438.github.io/style-chain-erp/",
    ar: {
      title: "Style Chain ERP",
      categoryLabel: "نظام ERP ونقاط بيع POS",
      description: "نظام إدارة متكامل لسلاسل محلات الملابس والفروع المتعددة يشمل الكاشير POS، طباعة الباركود، الجرد المخزني، وصلاحيات الموظفين مع مزامنة سحابية.",
      tags: ["نظام ERP", "نقاط بيع POS", "تعدد الفروع", "باركود وجرد"]
    },
    en: {
      title: "Style Chain ERP",
      categoryLabel: "Multi-Branch ERP & POS App",
      description: "Comprehensive retail clothing ERP and POS system supporting multi-branch operations, barcode printing, stocktaking, and role-based access control.",
      tags: ["ERP System", "POS Cashier", "Multi-Branch", "Barcode"]
    }
  },
  {
    id: "ammar-platform",
    category: "platform",
    icon: "🏛️",
    gradient: "from-purple-500/20 via-pink-500/10 to-slate-900",
    badgeColor: "bg-purple-500/15 text-purple-300 border-purple-500/30",
    url: "https://salem438.github.io/ammar-platform/",
    ar: {
      title: "منصة عمار (Ammar Platform)",
      categoryLabel: "منصة وموقع إلكتروني متكامل",
      description: "منصة ويب احترافية مزودة بلوحة تحكم إدارية متكاملة لإدارة المحتوى والبيانات لحظيًا عبر السحابة بتصميم عصري متجاوب مع جميع الشاشات.",
      tags: ["منصة ويب", "لوحة تحكم", "Firebase", "تصميم متجاوب"]
    },
    en: {
      title: "Ammar Platform",
      categoryLabel: "Web Platform & Admin Portal",
      description: "Modern web platform integrated with a real-time admin dashboard for dynamic content and operations management across desktop and mobile devices.",
      tags: ["Web Platform", "Admin Panel", "Cloud Sync", "Modern UI"]
    }
  }
];

const SERVICES = [
  {
    icon: "🏪",
    ar: {
      title: "بناء أنظمة إدارة المطاعم والمحلات (ERP & POS)",
      desc: "أنظمة كاشير متكاملة، شاشات مطبخ، جرد مخزون، إدارة فروع وموظفين، وتقارير أرباح لحظية مصممة لسهولة التشغيل التجاري."
    },
    en: {
      title: "Restaurant & Retail Management Systems (ERP & POS)",
      desc: "Complete POS cashier systems, kitchen displays, inventory tracking, multi-branch & staff management, and real-time profit reports."
    }
  },
  {
    icon: "🛒",
    ar: {
      title: "تصميم وتطوير المتاجر الإلكترونية",
      desc: "متاجر سريعة ومتجاوبة مع الجوال تدعم سلة التسوق، إدارة المنتجات، الفواتير، وطلبات الواتساب المباشرة لزيادة مبيعاتك."
    },
    en: {
      title: "E-Commerce Store Development",
      desc: "Fast, mobile-first online stores with product management, shopping cart, invoicing, and direct WhatsApp ordering to boost conversions."
    }
  },
  {
    icon: "📱",
    ar: {
      title: "تطوير تطبيقات الويب التقدمية (PWA)",
      desc: "تطبيقات تثبّت مباشرة على شاشة الهاتف من المتصفح وتعمل بكفاءة عالية بدون تكاليف أو قيود متاجر التطبيقات."
    },
    en: {
      title: "Progressive Web Apps (PWA)",
      desc: "Installable mobile-ready web apps accessible directly from the browser with smooth performance and zero app store publishing fees."
    }
  },
  {
    icon: "☁️",
    ar: {
      title: "الربط السحابي ومزامنة البيانات الفورية",
      desc: "ربط قواعد البيانات السحابية (Firebase) لتشغيل أكثر من جهاز في نفس الوقت مع حماية البيانات والنسخ الاحتياطي."
    },
    en: {
      title: "Cloud Integration & Real-Time Sync",
      desc: "Connecting cloud databases (Firebase) to run multiple devices simultaneously with real-time updates and secure backups."
    }
  }
];

const TRANSLATIONS = {
  ar: {
    brandName: "محمد سالم",
    brandTag: "مطور برمجيات وأنظمة أعمال",
    navAbout: "نبذة عني",
    navServices: "الخدمات",
    navProjects: "الأعمال",
    navContact: "تواصل معي",
    langBtn: "English",
    heroBadge: "متاح لتنفيذ المشاريع والأنظمة التجارية",
    heroTitlePrefix: "أحوّل فكرتك أو نشاطك التجاري إلى",
    heroTitleHighlight: "نظام رقمي متكامل",
    heroName: "محمد سالم",
    heroRole: "مطور مواقع وتطبيقات ويب وأنظمة ERP ومتاجر إلكترونية",
    heroDesc: "أساعد أصحاب المطاعم والمحلات والشركات ورواد الأعمال على إطلاق متاجر إلكترونية احترافية، تطبيقات ويب تقدمية (PWA)، وأنظمة إدارة ومبيعات (ERP & POS) مربوطة بالسحابة وتعمل بكفاءة على جميع الأجهزة.",
    ctaPrimary: "اطلب مشروعك الآن عبر واتساب",
    ctaSecondary: "استعرض أعمالي",
    statProjects: "مشاريع منشورة",
    statSystems: "أنظمة وتطبيقات",
    statSupport: "دعم وتطوير مستمر",
    servicesTitle: "الخدمات والحلول البرمجية",
    servicesSub: "حلول عملية مصممة خصيصًا لتسريع عملك وزيادة مبيعاتك وإدارة نشاطك بدقة",
    projectsTitle: "معرض الأعمال والمشاريع",
    projectsSub: "نماذج حية من المواقع والتطبيقات والأنظمة التي تم تطويرها ونشرها",
    filterAll: "الكل",
    filterWebsite: "مواقع ومتاجر",
    filterApp: "تطبيقات PWA",
    filterErp: "أنظمة ERP",
    filterPlatform: "منصات",
    livePreview: "معاينة مباشرة",
    orderSimilar: "اطلب مشروعًا مشابهًا",
    skillsTitle: "التقنيات والأدوات المستخدمة",
    skillsSub: "أحدث تقنيات الويب والسحابة لضمان السرعة والاستقرار وسهولة التطوير",
    contactTitle: "ابدأ مشروعك الآن",
    contactSub: "أرسل تفاصيل فكرتك أو النظام الذي تحتاجه وسأتواصل معك فورًا لمناقشة التنفيذ",
    formNameLabel: "الاسم الكريم",
    formNamePlaceholder: "اكتب اسمك هنا",
    formServiceLabel: "نوع المشروع المطلوب",
    formServiceOptions: [
      "نظام إدارة مطعم أو محل (ERP / POS)",
      "متجر إلكتروني متكامل",
      "تطبيق ويب تقدمي (PWA)",
      "منصة ويب أو موقع تعريفي",
      "ربط سحابي وتطوير نظام قائم"
    ],
    formDetailsLabel: "تفاصيل المشروع",
    formDetailsPlaceholder: "اشرح باختصار فكرة المشروع أو المميزات التي تحتاجها...",
    formSubmitBtn: "إرسال الطلب مباشرة عبر واتساب",
    whatsappDirectLabel: "واتساب مباشر",
    facebookLabel: "فيسبوك",
    githubLabel: "GitHub",
    footerCopy: "جميع الحقوق محفوظة © 2026 — تصميم وتطوير محمد سالم",
    modalTitle: "طلب تنفيذ مشروع مشابه",
    modalSubPrefix: "بخصوص مشروع:",
    modalPhonePlaceholder: "رقم هاتفك للتواصل (اختياري)",
    modalNotesPlaceholder: "أضف أي تعديلات أو متطلبات خاصة بنشاطك...",
    modalSendBtn: "إرسال الطلب على واتساب الآن"
  },
  en: {
    brandName: "Mohamed Salem",
    brandTag: "Web, PWA & ERP Developer",
    navAbout: "About",
    navServices: "Services",
    navProjects: "Portfolio",
    navContact: "Contact",
    langBtn: "العربية",
    heroBadge: "Available for Commercial Projects & Custom Systems",
    heroTitlePrefix: "Transforming Your Business Into a",
    heroTitleHighlight: "Smart Digital System",
    heroName: "Mohamed Salem",
    heroRole: "Web & App Developer | ERP Systems & E-Commerce Specialist",
    heroDesc: "I help restaurants, retail stores, businesses, and entrepreneurs launch high-converting e-commerce websites, Progressive Web Apps (PWAs), and cloud-synced ERP & POS management systems across all devices.",
    ctaPrimary: "Start Your Project on WhatsApp",
    ctaSecondary: "Explore My Work",
    statProjects: "Live Projects",
    statSystems: "Apps & ERP Systems",
    statSupport: "Continuous Support",
    servicesTitle: "Services & Software Solutions",
    servicesSub: "Practical, scalable solutions built to streamline operations and grow your revenue",
    projectsTitle: "Featured Projects & Portfolio",
    projectsSub: "Live websites, PWAs, and business management platforms built and deployed",
    filterAll: "All",
    filterWebsite: "Websites & Stores",
    filterApp: "PWA Apps",
    filterErp: "ERP Systems",
    filterPlatform: "Platforms",
    livePreview: "Live Preview",
    orderSimilar: "Request Similar Project",
    skillsTitle: "Tech Stack & Tools",
    skillsSub: "Modern web and cloud technologies ensuring speed, reliability, and scalability",
    contactTitle: "Let's Build Your Project",
    contactSub: "Send your project details below and I will get back to you right away on WhatsApp",
    formNameLabel: "Your Name",
    formNamePlaceholder: "Enter your full name",
    formServiceLabel: "Project Type",
    formServiceOptions: [
      "Restaurant / Retail Management System (ERP / POS)",
      "Full E-Commerce Store",
      "Progressive Web App (PWA)",
      "Web Platform or Business Website",
      "Cloud Sync & System Upgrade"
    ],
    formDetailsLabel: "Project Details",
    formDetailsPlaceholder: "Briefly describe your business or the features you need...",
    formSubmitBtn: "Send Inquiry via WhatsApp",
    whatsappDirectLabel: "Direct WhatsApp",
    facebookLabel: "Facebook",
    githubLabel: "GitHub",
    footerCopy: "All Rights Reserved © 2026 — Designed & Developed by Mohamed Salem",
    modalTitle: "Request a Similar Project",
    modalSubPrefix: "Reference Project:",
    modalPhonePlaceholder: "Your phone number (optional)",
    modalNotesPlaceholder: "Describe any customizations you need for your business...",
    modalSendBtn: "Send Request via WhatsApp"
  }
};

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("ms_portfolio_lang", lang);
  const htmlEl = document.documentElement;
  htmlEl.lang = lang;
  htmlEl.dir = lang === "ar" ? "rtl" : "ltr";

  const t = TRANSLATIONS[lang];

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key] && typeof t[key] === "string") {
      el.textContent = t[key];
    }
  });

  const nameInput = document.getElementById("contact-name");
  const detailsInput = document.getElementById("contact-details");
  const serviceSelect = document.getElementById("contact-service");
  if (nameInput) nameInput.placeholder = t.formNamePlaceholder;
  if (detailsInput) detailsInput.placeholder = t.formDetailsPlaceholder;
  if (serviceSelect) {
    serviceSelect.innerHTML = t.formServiceOptions
      .map(opt => `<option value="${opt}">${opt}</option>`)
      .join("");
  }

  renderServices();
  renderProjects();
}

function toggleLanguage() {
  setLanguage(currentLang === "ar" ? "en" : "ar");
}

function renderServices() {
  const container = document.getElementById("services-grid");
  if (!container) return;
  container.innerHTML = SERVICES.map(srv => {
    const item = srv[currentLang];
    return `
      <div class="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/40 transition group">
        <div class="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition">
          ${srv.icon}
        </div>
        <h3 class="text-lg font-extrabold text-white mb-2">${item.title}</h3>
        <p class="text-sm text-slate-400 leading-relaxed">${item.desc}</p>
      </div>
    `;
  }).join("");
}

function setProjectFilter(cat) {
  currentFilter = cat;
  document.querySelectorAll(".filter-btn").forEach(btn => {
    const active = btn.getAttribute("data-filter") === cat;
    btn.className = active
      ? "filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 transition"
      : "filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-600 transition";
  });
  renderProjects();
}

function renderProjects() {
  const container = document.getElementById("projects-grid");
  if (!container) return;
  const t = TRANSLATIONS[currentLang];

  const filtered = currentFilter === "all"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === currentFilter);

  container.innerHTML = filtered.map(proj => {
    const data = proj[currentLang];
    return `
      <article class="project-card rounded-3xl bg-slate-900/95 border border-slate-800 overflow-hidden flex flex-col justify-between">
        <div>
          <div class="p-6 bg-gradient-to-br ${proj.gradient} border-b border-slate-800/80 flex items-center justify-between">
            <div class="w-14 h-14 rounded-2xl bg-slate-950/80 border border-slate-700/80 flex items-center justify-center text-3xl shadow-lg">
              ${proj.icon}
            </div>
            <span class="px-3 py-1 rounded-full text-xs font-extrabold border ${proj.badgeColor}">
              ${data.categoryLabel}
            </span>
          </div>

          <div class="p-6 space-y-3">
            <h3 class="text-xl font-black text-white">${data.title}</h3>
            <p class="text-sm text-slate-400 leading-relaxed">${data.description}</p>
            <div class="flex flex-wrap gap-1.5 pt-2">
              ${data.tags.map(tag => `
                <span class="px-2.5 py-1 rounded-lg bg-slate-800/90 text-slate-300 text-xs font-semibold border border-slate-700/70">
                  ${tag}
                </span>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="p-5 pt-0 flex flex-col sm:flex-row gap-2.5">
          <a href="${proj.url}" target="_blank" rel="noopener noreferrer"
             class="flex-1 py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm text-center border border-slate-700 transition flex items-center justify-center gap-2">
            <span>🔗</span>
            <span>${t.livePreview}</span>
          </a>
          <button onclick="openProjectRequestModal('${proj.id}')"
             class="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm text-center shadow-lg shadow-emerald-600/20 transition flex items-center justify-center gap-2">
            <span>💬</span>
            <span>${t.orderSimilar}</span>
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function openProjectRequestModal(projectId) {
  const proj = PROJECTS.find(p => p.id === projectId);
  if (!proj) return;
  const t = TRANSLATIONS[currentLang];
  const projTitle = proj[currentLang].title;

  document.getElementById("modal-project-id").value = projectId;
  document.getElementById("modal-project-name").textContent = projTitle;
  document.getElementById("modal-client-name").placeholder = t.formNamePlaceholder;
  document.getElementById("modal-client-phone").placeholder = t.modalPhonePlaceholder;
  document.getElementById("modal-client-notes").placeholder = t.modalNotesPlaceholder;

  const modal = document.getElementById("request-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeProjectRequestModal() {
  const modal = document.getElementById("request-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function submitModalWhatsApp(e) {
  e.preventDefault();
  const projectId = document.getElementById("modal-project-id").value;
  const proj = PROJECTS.find(p => p.id === projectId);
  const projName = proj ? proj[currentLang].title : "";
  const clientName = document.getElementById("modal-client-name").value.trim();
  const clientPhone = document.getElementById("modal-client-phone").value.trim();
  const notes = document.getElementById("modal-client-notes").value.trim();

  const msg = currentLang === "ar"
    ? `السلام عليكم أستاذ محمد سالم،\nأرغب في طلب مشروع مشابه لـ: *${projName}*\nالاسم: ${clientName || "غير محدد"}\nالهاتف: ${clientPhone || "غير محدد"}\nالتفاصيل: ${notes || "يرجى التواصل لمناقشة التفاصيل"}`
    : `Hello Mohamed Salem,\nI would like to request a project similar to: *${projName}*\nName: ${clientName || "N/A"}\nPhone: ${clientPhone || "N/A"}\nDetails: ${notes || "Please contact me to discuss details"}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  closeProjectRequestModal();
}

function submitDirectContactForm(e) {
  e.preventDefault();
  const name = document.getElementById("contact-name").value.trim();
  const service = document.getElementById("contact-service").value;
  const details = document.getElementById("contact-details").value.trim();

  const msg = currentLang === "ar"
    ? `السلام عليكم أستاذ محمد سالم،\nلدي استفسار بخصوص تنفيذ مشروع جديد:\n• الاسم: ${name}\n• نوع المشروع: ${service}\n• التفاصيل: ${details}`
    : `Hello Mohamed Salem,\nI have an inquiry for a new project:\n• Name: ${name}\n• Project Type: ${service}\n• Details: ${details}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
}

window.addEventListener("DOMContentLoaded", () => {
  setLanguage(currentLang);
});
