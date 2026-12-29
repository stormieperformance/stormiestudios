// Theme toggle, hamburger menu, and language switching — shared across every page.
(function () {
  // ---------- Theme toggle ----------
  function setTheme(t) {
    document.body.setAttribute('data-theme', t);
    localStorage.setItem('ss-theme', t);
    document.querySelectorAll('[data-mode-icon]').forEach(function (icon) {
      icon.innerHTML = t === 'b'
        ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
        : '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';
    });
  }
  document.querySelectorAll('[data-mode-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var current = document.body.getAttribute('data-theme');
      setTheme(current === 'b' ? 'c' : 'b');
    });
  });
  setTheme(localStorage.getItem('ss-theme') === 'b' ? 'b' : 'c');

  // ---------- Hamburger mobile menu ----------
  var hamburger = document.querySelector('[data-hamburger]');
  var mobileMenu = document.querySelector('[data-mobile-menu]');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  // ---------- Language switching ----------
  // Shared strings used identically across every page (nav, footer, common CTA).
  var SHARED_I18N = {
    en: {
      nav_work: 'Work', nav_services: 'Services', nav_about: 'About', nav_process: 'What you get',
      nav_cta: 'Discuss a project', nav_draft: 'Get a free draft',
      footer_tagline1: 'Web studio for established businesses.',
      footer_tagline2: 'Websites that perform.<br>Professionally managed.',
      footer_nav_title: 'Navigation', footer_nav_services: 'What you get', footer_nav_work: 'Work',
      footer_nav_about: 'About', footer_nav_who: 'Services', footer_nav_faq: 'FAQ', footer_nav_contact: 'Contact',
      footer_company_title: 'Company', footer_company_name: 'Stormie Studios',
      footer_company_city: 'Stockholm, Sweden', footer_company_reg: 'Registered business in Sweden',
      footer_legal_title: 'Legal', footer_legal_privacy: 'Privacy Policy', footer_legal_terms: 'Terms &amp; Conditions', footer_legal_cookie: 'Cookie Policy',
      footer_rights: '&copy; 2026 Stormie Studios. All rights reserved.',
      footer_credit: 'Built by Stormie Studios.',
    },
    sv: {
      nav_work: 'Arbete', nav_services: 'Tjänster', nav_about: 'Om oss', nav_process: 'Vad ni får',
      nav_cta: 'Diskutera ett projekt', nav_draft: 'Få ett gratis utkast',
      footer_tagline1: 'Webbstudio för etablerade företag.',
      footer_tagline2: 'Webbplatser som presterar.<br>Professionellt förvaltade.',
      footer_nav_title: 'Navigering', footer_nav_services: 'Vad ni får', footer_nav_work: 'Arbete',
      footer_nav_about: 'Om oss', footer_nav_who: 'Tjänster', footer_nav_faq: 'Vanliga frågor', footer_nav_contact: 'Kontakt',
      footer_company_title: 'Företag', footer_company_name: 'Stormie Studios',
      footer_company_city: 'Stockholm, Sverige', footer_company_reg: 'Registrerad verksamhet i Sverige',
      footer_legal_title: 'Juridik', footer_legal_privacy: 'Integritetspolicy', footer_legal_terms: 'Villkor', footer_legal_cookie: 'Cookiepolicy',
      footer_rights: '&copy; 2026 Stormie Studios. Alla rättigheter förbehållna.',
      footer_credit: 'Byggd av Stormie Studios.',
    },
    th: {
      nav_work: 'ผลงาน', nav_services: 'บริการ', nav_about: 'เกี่ยวกับเรา', nav_process: 'สิ่งที่คุณจะได้รับ',
      nav_cta: 'คุยเรื่องโปรเจกต์', nav_draft: 'รับแบบร่างฟรี',
      footer_tagline1: 'เว็บสตูดิโอสำหรับธุรกิจที่ก่อตั้งแล้ว',
      footer_tagline2: 'เว็บไซต์ที่ให้ผลลัพธ์<br>ดูแลอย่างมืออาชีพ',
      footer_nav_title: 'เมนู', footer_nav_services: 'สิ่งที่คุณจะได้รับ', footer_nav_work: 'ผลงาน',
      footer_nav_about: 'เกี่ยวกับเรา', footer_nav_who: 'บริการ', footer_nav_faq: 'คำถามที่พบบ่อย', footer_nav_contact: 'ติดต่อเรา',
      footer_company_title: 'บริษัท', footer_company_name: 'Stormie Studios',
      footer_company_city: 'สตอกโฮล์ม สวีเดน', footer_company_reg: 'จดทะเบียนธุรกิจในสวีเดน',
      footer_legal_title: 'กฎหมาย', footer_legal_privacy: 'นโยบายความเป็นส่วนตัว', footer_legal_terms: 'ข้อกำหนดและเงื่อนไข', footer_legal_cookie: 'นโยบายคุกกี้',
      footer_rights: '&copy; 2026 Stormie Studios สงวนลิขสิทธิ์',
      footer_credit: 'สร้างโดย Stormie Studios',
    },
  };

  function mergedDict(lang) {
    var pageDict = (window.PAGE_I18N && window.PAGE_I18N[lang]) || {};
    return Object.assign({}, SHARED_I18N[lang], pageDict);
  }

  function applyLang(lang) {
    var dict = mergedDict(lang);
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    document.documentElement.setAttribute('lang', lang);
    // The Thai typeface is only downloaded when someone reads the site in Thai.
    if (lang === 'th' && !document.getElementById('font-th')) {
      var th = document.createElement('link');
      th.id = 'font-th'; th.rel = 'stylesheet';
      th.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600;700&display=swap';
      document.head.appendChild(th);
    }
    document.body.classList.toggle('lang-th', lang === 'th');
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
    localStorage.setItem('ss-lang', lang);
    if (typeof window.onLangChange === 'function') window.onLangChange(lang);
  }

  // English and Swedish live at their own URLs (/ and /sv/) so search engines can index both.
  // Pages that have both versions declare them with <link rel="alternate" hreflang="...">.
  // Thai is still switched in place.
  var pageLang = document.documentElement.getAttribute('lang') || 'en';
  function altUrl(lang) {
    var link = document.querySelector('link[rel="alternate"][hreflang="' + lang + '"]');
    if (!link) return null;
    var u = new URL(link.href);
    return u.pathname + location.hash;
  }
  function goLang(lang) {
    var target = (lang === 'en' || lang === 'sv') ? altUrl(lang) : null;
    if (target && lang !== pageLang) {
      localStorage.setItem('ss-lang', lang);
      location.href = target;
    } else {
      applyLang(lang);
    }
  }

  document.querySelectorAll('[data-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () { goLang(btn.dataset.lang); });
  });

  window.ssApplyLang = applyLang;
  // A link to a Swedish page always opens in Swedish, whatever was chosen earlier.
  var savedLang = pageLang === 'sv' ? 'sv' : (localStorage.getItem('ss-lang') || pageLang);
  if ((savedLang === 'en' || savedLang === 'sv') && savedLang !== pageLang) {
    var redirect = altUrl(savedLang);
    if (redirect) { location.replace(redirect); return; }
  }
  applyLang(savedLang);

  // ---------- Buttons: lean towards the pointer, roll over, and spark when pressed ----------
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  function sparks(x, y) {
    for (var i = 0; i < 9; i++) {
      var el = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      el.setAttribute('viewBox', '0 0 92 212'); el.setAttribute('class', 'spark'); el.setAttribute('aria-hidden', 'true');
      el.innerHTML = '<polygon points="92,0 29,112 41,113 0,212 65,93 53,94"/>';
      el.style.left = x + 'px'; el.style.top = y + 'px';
      document.body.appendChild(el);
      var a = (i / 9) * Math.PI * 2 + Math.random() * 0.5, d = 75 + Math.random() * 55, turn = a * 57.3 + 65;
      el.animate([
        { transform: 'rotate(' + turn + 'deg) scale(0.4)', opacity: 1 },
        { transform: 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d + 'px) rotate(' + turn + 'deg) scale(' + (0.8 + Math.random() * 0.7) + ')', opacity: 1, offset: 0.7 },
        { transform: 'translate(' + Math.cos(a) * d * 1.25 + 'px,' + Math.sin(a) * d * 1.25 + 'px) rotate(' + turn + 'deg) scale(0.2)', opacity: 0 }
      ], { duration: 620 + Math.random() * 200, easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)' }).onfinish = (function (n) { return function () { n.remove(); }; })(el);
    }
  }
  document.querySelectorAll('.go').forEach(function (b) {
    if (canHover) {
      b.addEventListener('pointerenter', function () { b.classList.add('is-on'); });
      b.addEventListener('pointermove', function (e) {
        if (calm) return;
        var r = b.getBoundingClientRect();
        var mx = parseFloat(b.style.getPropertyValue('--mx')) || 0, my = parseFloat(b.style.getPropertyValue('--my')) || 0;
        b.style.setProperty('--mx', ((e.clientX - (r.left - mx + r.width / 2)) * 0.12).toFixed(1) + 'px');
        b.style.setProperty('--my', ((e.clientY - (r.top - my + r.height / 2)) * 0.25).toFixed(1) + 'px');
      });
      b.addEventListener('pointerleave', function () { b.classList.remove('is-on'); b.style.removeProperty('--mx'); b.style.removeProperty('--my'); });
    } else {
      // on a phone the roll plays on tap
      b.addEventListener('pointerdown', function () { b.classList.add('is-on'); setTimeout(function () { b.classList.remove('is-on'); }, 700); });
    }
    b.addEventListener('click', function (e) {
      if (calm) return;
      var r = b.getBoundingClientRect(), key = !e.clientX && !e.clientY;
      sparks(key ? r.left + r.width / 2 : e.clientX, key ? r.top + r.height / 2 : e.clientY);
    });
  });

  // Scroll reveal: fade+slide elements up into place as they enter the viewport.
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('is-visible');
    });
  }
})();
