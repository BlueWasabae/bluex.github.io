// ========================================================
// BlueX Portfolio & Trading Ecosystem - Core Engine
// Features:
// 1. Navigation & Smooth Scroll
// 2. Light & Dark Theme Toggle with Persistence
// 3. Complete Bilingual Khmer (ខ្មែរ) & English Localization Engine
// 4. Institutional Forex & Gold Lot Size & Risk Calculator
// 5. YouTube Video Showcase Switcher
// 6. Interactive FAQ Accordion
// 7. Scroll Reveal & Ambient Light Animations
// 8. Contact Form Handling
// ========================================================

document.addEventListener('DOMContentLoaded', () => {

  // ========================================================
  // 0. CLEAN URL NORMALIZATION: Strip .html without reloading
  // ========================================================
  if (window.history && window.history.replaceState && window.location.pathname.endsWith('.html')) {
    const cleanPath = window.location.pathname.replace(/\.html$/, '');
    window.history.replaceState(null, '', cleanPath + window.location.search + window.location.hash);
  }

  // ========================================================
  // 1. NAVIGATION ACTIVE STATE & SMOOTH SCROLLING (ZERO REFLOW)
  // ========================================================
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id], header[id]');
  let sectionPositions = [];

  function cacheSectionPositions() {
    sectionPositions = Array.from(sections).map(current => ({
      id: current.getAttribute('id'),
      top: current.offsetTop - 140,
      height: current.offsetHeight
    }));
  }
  cacheSectionPositions();
  window.addEventListener('resize', cacheSectionPositions, { passive: true });
  window.addEventListener('load', cacheSectionPositions, { passive: true });

  let navScrollTicking = false;
  function updateActiveNavLink() {
    const currentPath = window.location.pathname.replace(/\/$/, '');
    const isSmcGenesis = currentPath.endsWith('smc-genesis') || currentPath.endsWith('smc-genesis.html');
    const isGoldHedging = currentPath.endsWith('gold-hedging') || currentPath.endsWith('gold-hedging.html');
    const isKnowledge = currentPath.endsWith('knowledge') || currentPath.endsWith('knowledge.html');

    if (isSmcGenesis || isGoldHedging || isKnowledge) {
      navLinks.forEach(link => {
        const href = (link.getAttribute('href') || '').replace(/\/$/, '');
        if (
          (isSmcGenesis && (href.includes('smc-genesis') || href.endsWith('smc-genesis'))) ||
          (isGoldHedging && (href.includes('gold-hedging') || href.endsWith('gold-hedging'))) ||
          (isKnowledge && (href.includes('knowledge') || href.endsWith('knowledge')))
        ) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
      navScrollTicking = false;
      return;
    }

    const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    for (let i = 0; i < sectionPositions.length; i++) {
      const s = sectionPositions[i];
      if (scrollY >= s.top && scrollY < s.top + s.height) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${s.id}`) {
            if (!link.classList.contains('active')) link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
        break;
      }
    }
    navScrollTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!navScrollTicking) {
      window.requestAnimationFrame(updateActiveNavLink);
      navScrollTicking = true;
    }
  }, { passive: true });
  updateActiveNavLink();

  // ========================================================
  // 1A. LUXURY MOBILE NAVIGATION DRAWER & BACKDROP
  // ========================================================
  const siteHeader = document.querySelector('.site-header');
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const navMenu = document.getElementById('navMenu');

  // Inject or retrieve drawer backdrop
  let navBackdrop = document.querySelector('.nav-drawer-backdrop');
  if (!navBackdrop) {
    navBackdrop = document.createElement('div');
    navBackdrop.className = 'nav-drawer-backdrop';
    document.body.appendChild(navBackdrop);
  }

  function updateHamburgerIcon(isOpen) {
    const hbIcon = document.getElementById('hamburgerIcon');
    const closeIcon = document.getElementById('hamburgerCloseIcon');
    if (hbIcon && closeIcon) {
      hbIcon.style.display = isOpen ? 'none' : 'block';
      closeIcon.style.display = isOpen ? 'block' : 'none';
    }
  }

  function openMobileMenu() {
    if (!navMenu) return;
    if (siteHeader) {
      siteHeader.classList.remove('header-hidden');
      siteHeader.classList.add('menu-open');
    }
    navMenu.classList.add('mobile-open');
    if (mobileToggle) mobileToggle.classList.add('active');
    if (navBackdrop) navBackdrop.classList.add('active');
    document.body.classList.add('menu-drawer-locked');
    document.documentElement.classList.add('menu-open');
    
    // Explicitly hide floating action CTA so it NEVER collides with drawer buttons
    const floatingCta = document.querySelector('.genesis-floating-cta');
    if (floatingCta) {
      floatingCta.style.setProperty('display', 'none', 'important');
    }

    updateHamburgerIcon(true);
    // CRITICAL: Pause background canvas immediately to guarantee zero lag in menu
    if (window.pauseBluexCanvas) {
      window.pauseBluexCanvas();
    }
  }

  function closeMobileMenu() {
    if (!navMenu) return;
    navMenu.classList.remove('mobile-open');
    if (siteHeader) siteHeader.classList.remove('menu-open');
    if (mobileToggle) mobileToggle.classList.remove('active');
    if (navBackdrop) navBackdrop.classList.remove('active');
    document.body.classList.remove('menu-drawer-locked');
    document.documentElement.classList.remove('menu-open');

    // Restore floating action CTA
    const floatingCta = document.querySelector('.genesis-floating-cta');
    if (floatingCta) {
      floatingCta.style.removeProperty('display');
    }

    updateHamburgerIcon(false);
    // Resume background canvas smoothly
    if (window.resumeBluexCanvas) {
      window.resumeBluexCanvas();
    }
  }

  if (mobileToggle && navMenu) {
    let lastToggleTime = 0;
    function handleMenuToggle(e) {
      const now = Date.now();
      if (now - lastToggleTime < 300) {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        return;
      }
      lastToggleTime = now;
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (navMenu.classList.contains('mobile-open')) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    }

    // Bind pointerup, touchend, and click with debounce for instant response on all mobile engines
    mobileToggle.addEventListener('pointerup', handleMenuToggle);
    mobileToggle.addEventListener('touchend', handleMenuToggle, { passive: false });
    mobileToggle.addEventListener('click', handleMenuToggle);

    if (navBackdrop) {
      navBackdrop.addEventListener('pointerup', (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeMobileMenu();
      });
      navBackdrop.addEventListener('touchend', (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeMobileMenu();
      }, { passive: false });
      navBackdrop.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeMobileMenu();
      });
    }

    document.addEventListener('click', (e) => {
      if (e.target.closest('#navDrawerCloseBtn')) {
        e.preventDefault();
        closeMobileMenu();
      }
    });
    document.addEventListener('touchend', (e) => {
      if (e.target.closest('#navDrawerCloseBtn')) {
        e.preventDefault();
        closeMobileMenu();
      }
    }, { passive: false });

    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href) {
          closeMobileMenu();
          return;
        }

        const currentPath = window.location.pathname.replace(/\/$/, '');
        const isCurrentIndex = currentPath === '' || currentPath.endsWith('index.html');
        const targetsIndex = href === 'index.html' || href.startsWith('index.html#') || href === '/index.html' || href.startsWith('/index.html#');

        // Navigating from a subpage (e.g. smc-genesis.html) to index.html
        if (!isCurrentIndex && targetsIndex) {
          closeMobileMenu();
          window.location.href = href;
          return;
        }

        // On index page with hash link
        if (isCurrentIndex && href.startsWith('#')) {
          const targetEl = document.querySelector(href);
          if (targetEl) {
            e.preventDefault();
            closeMobileMenu();
            setTimeout(() => {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            }, 60);
            return;
          }
        }

        // Standard link close with small delay so click event finishes dispatch
        setTimeout(() => {
          closeMobileMenu();
        }, 80);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('mobile-open')) {
        closeMobileMenu();
      }
    });
  }

  // ========================================================
  // 1B. CLICK LOGO TO SMOOTH SCROLL TO TOP OR NAVIGATE HOME
  // ========================================================
  const logoTriggers = document.querySelectorAll('.logo, .nav-logo-3d-img, a[href="#top"], a[href="#hero"]');
  logoTriggers.forEach(el => {
    el.addEventListener('click', (e) => {
      const anchor = el.closest('a') || (el.tagName === 'A' ? el : null);
      const href = anchor ? anchor.getAttribute('href') : null;
      const currentPath = window.location.pathname.replace(/\/$/, '');
      const isIndex = currentPath === '' || currentPath.endsWith('index.html');

      // If on index (or root) and link points to top/hero or has no href
      if (isIndex) {
        if (!href || href === '#top' || href === '#hero' || href === '#' || href === 'index.html' || href === 'index.html#top' || href === 'index.html#hero') {
          e.preventDefault();
          window.scrollTo({
            top: 0,
            behavior: 'smooth'
          });
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, null, window.location.pathname + window.location.search);
          }
          closeMobileMenu();
        }
      } else {
        // On subpage (smc-genesis.html, knowledge.html)
        if (href && (href === 'index.html' || href.startsWith('index.html') || href === '/' || href.startsWith('/index.html'))) {
          closeMobileMenu();
          window.location.href = href;
          return;
        }
        if (href === '#top' || href === '#') {
          e.preventDefault();
          window.scrollTo({
            top: 0,
            behavior: 'smooth'
          });
          closeMobileMenu();
        }
      }
    });
  });


  // Safe LocalStorage helpers for file:// and sandboxed iframe environments
  function safeGetStorage(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeSetStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  let currentLang = safeGetStorage('bluex_lang', 'en');

  // ========================================================
  // GLOBAL TOAST NOTIFICATION ENGINE
  // ========================================================
  let toastNoticeEl = null;
  let toastMsgEl = null;
  let toastTimer = null;

  function showToast(message) {
    if (!toastNoticeEl) {
      toastNoticeEl = document.getElementById('toastNotice');
      if (!toastNoticeEl) {
        toastNoticeEl = document.createElement('div');
        toastNoticeEl.id = 'toastNotice';
        toastNoticeEl.className = 'toast-notice';
        toastMsgEl = document.createElement('span');
        toastMsgEl.id = 'toastMessage';
        toastNoticeEl.appendChild(toastMsgEl);
        document.body.appendChild(toastNoticeEl);
      } else {
        toastMsgEl = document.getElementById('toastMessage') || toastNoticeEl;
      }
    }
    if (!toastMsgEl) {
      toastMsgEl = document.getElementById('toastMessage') || toastNoticeEl;
    }
    toastMsgEl.textContent = message;
    toastNoticeEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastNoticeEl.classList.remove('show');
    }, 4000);
  }
  window.showToast = showToast;

  // ========================================================
  // 2. LIGHT & DARK MODE THEME TOGGLE
  // ========================================================
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const sunIcon = document.getElementById('sunIcon');
  const moonIcon = document.getElementById('moonIcon');

  function applyTheme(theme) {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      if (sunIcon) sunIcon.style.display = 'none';
      if (moonIcon) moonIcon.style.display = 'block';
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (sunIcon) sunIcon.style.display = 'block';
      if (moonIcon) moonIcon.style.display = 'none';
    }
    safeSetStorage('bluex_theme', theme);
  }

  const savedTheme = safeGetStorage('bluex_theme', 'dark');
  applyTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      applyTheme(newTheme);
    });
  }

  // ========================================================
  // 2B. EFFECTS FREEZE & PERFORMANCE LITE ENGINE (SMOOTH MOBILE 60FPS)
  // ========================================================
  const fxToggleBtn = document.getElementById('fxToggleBtn');
  const fxToggleDrawerBtn = document.getElementById('fxToggleDrawerBtn') || document.getElementById('fxToggleBtnDrawer');
  const fxNavIcon = document.getElementById('fxNavIcon');
  const fxBtnText = document.getElementById('fxBtnText');
  const fxDrawerIcon = document.getElementById('fxDrawerIcon');
  const fxDrawerText = document.getElementById('fxDrawerText');

  function updateFxButtonTexts() {
    const isFrozen = document.documentElement.classList.contains('effects-frozen');
    if (isFrozen) {
      if (fxToggleBtn) {
        fxToggleBtn.classList.add('fx-frozen');
        fxToggleBtn.setAttribute('aria-checked', 'false');
        fxToggleBtn.setAttribute('title', currentLang === 'km' ? 'ចលនា: ផ្អាក (ចុចដើម្បីបើក)' : 'Art Mode: OFF (Click to Resume)');
      }
      if (fxDrawerText) {
        fxDrawerText.textContent = currentLang === 'km' ? 'ចលនា: ផ្អាក (ចុចដើម្បីបើក)' : 'Art Mode: OFF (Tap to Resume)';
      }
      if (fxToggleDrawerBtn) {
        fxToggleDrawerBtn.classList.add('fx-frozen');
        fxToggleDrawerBtn.setAttribute('aria-checked', 'false');
      }
    } else {
      if (fxToggleBtn) {
        fxToggleBtn.classList.remove('fx-frozen');
        fxToggleBtn.setAttribute('aria-checked', 'true');
        fxToggleBtn.setAttribute('title', currentLang === 'km' ? 'ចលនា: បើក (ចុចដើម្បីផ្អាក)' : 'Art Mode: ON (Click to Freeze)');
      }
      if (fxDrawerText) {
        fxDrawerText.textContent = currentLang === 'km' ? 'ចលនា: បើក (ចុចដើម្បីផ្អាក)' : 'Art Mode: ON (Tap to Freeze)';
      }
      if (fxToggleDrawerBtn) {
        fxToggleDrawerBtn.classList.remove('fx-frozen');
        fxToggleDrawerBtn.setAttribute('aria-checked', 'true');
      }
    }
  }

  function applyFxMode(isFrozen, triggerToast = false) {
    if (isFrozen) {
      document.documentElement.classList.add('effects-frozen');
      safeSetStorage('bluex_fx_mode', 'off');
      updateFxButtonTexts();
      if (triggerToast) {
        showToast(currentLang === 'km' ? '❄️ បានផ្អាកចលនា — ដំណើរការលឿនរលូន (Smooth 60FPS)' : '❄️ Effects Frozen — Smooth Performance Mode');
      }
    } else {
      document.documentElement.classList.remove('effects-frozen');
      safeSetStorage('bluex_fx_mode', 'on');
      updateFxButtonTexts();
      if (triggerToast) {
        showToast(currentLang === 'km' ? '⚡ ចលនាត្រូវបានបើកដំណើរការឡើងវិញ' : '⚡ Visual Effects Resumed');
      }
      if (typeof window.resumeBluexCanvas === 'function') {
        window.resumeBluexCanvas();
      }
    }
  }

  function toggleFxMode() {
    if (fxToggleBtn) {
      fxToggleBtn.classList.add('fx-clicked');
      setTimeout(() => fxToggleBtn.classList.remove('fx-clicked'), 500);
    }

    const isCurrentlyFrozen = document.documentElement.classList.contains('effects-frozen');
    applyFxMode(!isCurrentlyFrozen, true);
  }

  if (fxToggleBtn) {
    fxToggleBtn.addEventListener('click', toggleFxMode);
  }
  if (fxToggleDrawerBtn) {
    fxToggleDrawerBtn.addEventListener('click', toggleFxMode);
  }

  const savedFxMode = safeGetStorage('bluex_fx_mode', 'on');
  if (savedFxMode === 'off') {
    applyFxMode(true, false);
  } else {
    applyFxMode(false, false);
  }


  // ========================================================
  // 3. COMPLETE KHMER (ខ្មែរ) & ENGLISH I18N DICTIONARY & ENGINE
  // ========================================================
  const translations = {
    en: {
      // Nav
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.brokers': 'Brokers',
      'nav.courses': 'Courses',
      'nav.genesis': '<span class="genesis-pulse-dot"></span> SMC Genesis <span class="nav-new-badge">NEW</span>',
      'nav.hedging': '<span class="nav-label-full">Gold</span>&nbsp;Hedging',
      'nav.ib': '<span class="ib-pulse-dot"></span> IB Partner <span class="nav-vip-badge">VIP</span>',
      'nav.ibPartner': 'IB Partner VIP Desk',
      'nav.games': '<span class="games-pulse-dot"></span> Games <span class="nav-arcade-badge">ARCADE</span>',
      'nav.gamesTitle': 'BlueX Development Arcade • ក្រក Infinite 5-in-a-Row',
      'ib.pageTitle': 'BlueX IB Partner • Institutional Broker Partnership',
      'ib.badge': 'Institutional Broker Partnership • Multi-Tier Rebate Engine',
      'ib.title': 'Scale Your Forex &amp; Gold Brokerage as an <span class="gold-accent">Official BlueX IB Partner</span>',
      'ib.subtitle': 'Direct STP Liquidity, Multi-Tier Raw Rebates from $6 up to $11/Lot (scaling higher with institutional volume), Custom Brokerage Infrastructure, and Real-Time Rebate Settlements.',
      'ib.calcHeading': 'Interactive IB Commission &amp; Volume Forecaster',
      'nav.drawerBrand': 'BLUEX TERMINAL',
      'nav.spotlightDesc': 'Pure Supply & Demand (S&D) Framework',
      'nav.drawerDm': 'Register Now — Direct DM (@Le_Bluue)',
      'nav.capital': 'Strategy',
      'nav.calculator': 'Calculator',
      'nav.knowledge': 'Knowledge',
      'nav.pillars': 'Pillars',
      'nav.media': 'Media',
      'nav.faq': 'FAQ',
      'nav.connect': 'Connect',
      'nav.telegram': 'Telegram',
      'nav.register': 'Register Now',
      'nav.registerNow': 'Register Now',
      'nav.fx': 'FX',
      'nav.fxDrawer': 'Effects: Active (Tap to Freeze)',
      'nav.fxDrawerOff': 'Effects: Frozen (Tap to Resume)',

      // Hero
      'hero.hey': 'Hey',
      'hero.imBluex': "I'm BlueX",
      'hero.roleMentor': 'Study Course (Live Teaching) & Portfolio Strategy',
      'hero.sagfxPartner': '★ SuperFin Official Partner',
      'hero.title': 'Master Your <span class="serif-accent">Ego.</span><br>Master Your <span class="gold-accent">Trades.</span>',
      'hero.subRole1': 'Disciplined Trading',
      'hero.subRole2': 'Study Course',
      'hero.subRole3': 'Portfolio Strategy',
      'hero.btnCourse': 'Study Course (Live Teaching)',
      'hero.btnCapital': 'Private Portfolio Strategy ↗',
      'hero.offeringsTitle': 'Core Offerings',
      'hero.offering1': 'Study Course & Live Teaching',
      'hero.offering2': 'Private Portfolio Strategy',
      'hero.offering3': 'SuperFin, Mega Fusion & GTC GO',
      'hero.offering4': 'Institutional Liquidity',
      'hero.offering5': 'Strategic Risk Control',
      'hero.offering6': 'Trading Psychology & Ego',
      'hero.bioSnippet': 'Passionate senior trader and mentor committed to building high-probability trading discipline, institutional risk architecture, and long-term capital preservation.',

      // About
      'about.mentorBadge': 'BlueX • Senior Mentor',
      'about.availableTag': 'Available for Mentorship',
      'about.signatureMotto': '"Master Your Ego.<br><span>Master Your Trades.</span>"',
      'about.signatureRole': 'Senior Trader & Private Mentor',
      'about.leadText': 'I\'m a passionate trader and mentor committed to building opportunities through <span style="color:var(--color-gold);">disciplined execution</span>, strategic risk management, and a long-term market perspective.',
      'about.p1': 'I believe that <strong>successful investing is driven by consistency, patience, and sound decision making</strong> — not emotion or speculation. My focus is on creating sustainable value while navigating the markets with <strong>professionalism, transparency, and integrity</strong>.',
      'about.p2': 'Whether you\'re an experienced investor or an ambitious trader looking to eliminate psychological sabotage and achieve true consistency, <strong>I welcome individuals who share a long-term vision</strong> and appreciate a disciplined approach to capital management.',
      'about.sagfxNote': 'Primary broker partnerships via <a href="https://my.superfin.global/register/Ab5h2LJcjG" target="_blank" rel="noopener noreferrer" style="color: #30cc8b; font-weight: 700; text-decoration: underline;">SuperFin</a> and institutional affiliate inquiries are available upon direct request.',
      'about.btnExplore': 'Explore Study Course',

      // Study Course
      'course.badge': 'Selective Admission • Direct Live Coaching',
      'course.title': 'Study Course with BlueX:<br><span class="highlight">Interactive Live Teaching.</span>',
      'course.leadPitch': 'Direct, interactive live teaching sessions where we dissect real-time market structure together. Every concept is taught live, verified on real-time charts, and tailored to build disciplined institutional execution.',
      'course.standardsTitle': 'Curriculum Standards & Prerequisites',
      'course.standardsSub': 'We uphold selective admission standards to ensure high-conviction execution.',
      'course.std1Title': 'Capital Preservation First',
      'course.std1Desc': 'Must commit to zero-tolerance risk management (0.5%–1.0% per trade). Gamblers seeking "get-rich-quick" signals are not admitted.',
      'course.std2Title': 'Rule-Based Mechanical Execution',
      'course.std2Desc': 'Dedication to objective setups: liquidity sweeps, market structure shifts, and imbalances rather than emotional guessing.',
      'course.std3Title': 'Trade Journaling & Review Discipline',
      'course.std3Desc': 'Active maintenance of trade logs, statistical tracking, and execution checklists to eradicate psychological errors.',
      'course.std4Title': 'Commitment to Live Sessions & Practice',
      'course.std4Desc': 'Active participation in live chart sessions, disciplined note-taking, and systematic simulation before deploying live capital.',
      'course.liveBarTitle': 'Direct Live Screen-Sharing Sessions',
      'course.liveBarSub': 'Interactive Real-Time Execution',
      'course.bodyText': 'Most retail traders burn through accounts not because they lack passion, but because they have never been taught how institutional Supply & Demand operates, nor how to conquer the emotional sabotage of fear, greed, and ego. In my Study Course, everything is taught through live, real-time chart breakdowns — covering market liquidity sweeps, displacement imbalances, asymmetric 1:3+ risk-to-reward architecture, and live execution checklists. You receive real-time guidance to eliminate hesitation, master your ego, and build an enduring, profitable career in financial markets.',
      'course.card1Title': 'Interactive Live Teaching',
      'course.card1Desc': 'Real-time live sessions covering institutional Supply & Demand, liquidity sweeps, and high-probability mechanical setups.',
      'course.card2Title': 'Asymmetric Risk Control',
      'course.card2Desc': 'Zero-tolerance capital preservation with minimum 1:3 risk-to-reward ratios and strict drawdown mitigation.',
      'course.card3Title': 'Ego & Psychology Mastery',
      'course.card3Desc': 'Dedicated psychology curriculum to dismantle revenge trading, FOMO, overleveraging, and emotional bias.',
      'course.card4Title': 'Real-Time Chart Breakdowns',
      'course.card4Desc': 'Hands-on live market analysis, setup reviews, and direct 1-on-1 Q&A to master your execution discipline.',
      'course.btnEnroll': 'Apply via Direct Telegram (@Le_Bluue)',
      'course.btnInquire': 'Submit Study Course Inquiry Below',
      'course.genesisBannerTitle': '⚡ SMC GENESIS • BEYOND THE CHARTS — Official Institutional Masterclass ➔',
      'course.genesisBannerSub': 'Master Gold (XAU/USD) with pure Supply & Demand (S&D), mechanical BOS confirmations, liquidity sweeps, and disciplined risk management.',
      'course.genesisBannerBtn': 'Explore SMC Genesis ➔',

      // Capital & Portfolio Strategy
      'capital.badge': 'Private Capital & Portfolio Strategy • Negotiable Terms',
      'capital.title': 'Private Capital & Portfolio Strategy for <span class="gold-accent">Qualified Partners.</span>',
      'capital.leadText': 'Systematic portfolio execution and disciplined risk architecture. Bespoke terms negotiable for qualified partners — 100% segregated client custody with zero pooled risk.',
      'capital.p1Title': 'Segregated Custody & Account Sovereignty',
      'capital.p1Desc': 'Capital remains strictly in the client\'s own segregated account via institutional broker API, PAMM, or MAM architecture. No pooled retail funds; you retain 100% custodial ownership.',
      'capital.p2Title': 'Negotiable Risk & Drawdown Frameworks',
      'capital.p2Desc': 'Risk parameters, stop-out boundaries, and performance hurdles are established through bilateral negotiation to align precisely with your capital preservation goals.',
      'capital.p3Title': 'Strict Legal & Regulatory Compliance',
      'capital.p3Desc': 'Conducted privately with accredited partners in full adherence to applicable financial laws and SERC non-public solicitation standards.',
      'capital.btnInquire': 'Inquire via Direct Telegram (@Le_Bluue) ↗',
      'capital.confidentialNote': 'Confidential 1-on-1 Consultation',
      'capital.overlayBadge': 'Institutional Execution Active',
      'capital.targetModel': 'Target Risk Model:',
      'capital.govTitle': 'Private Portfolio Strategy Architecture',
      'capital.govSub': 'Direct API / PAMM / MAM Integration',
      'capital.custodyLabel': 'Custody',
      'capital.custodyVal': '100% Client Held',
      'capital.structureLabel': 'Structure',
      'capital.structureVal': 'Bilateral Negotiable',
      'capital.riskGateLabel': 'Risk Gate',
      'capital.riskGateVal': 'Predefined Stop',
      'capital.propBadge': 'Prop Firm & Capital Mandate',
      'capital.propTag': 'Quantitative Framework',
      'capital.propChip1': '⚡ High Watermark Execution',
      'capital.propChip2': '🛡️ Fixed Risk Mandates',
      'capital.propChip3': '🎯 Scaled Allocation',

      // Calculator
      'calc.badge': 'Risk Architecture • Position Sizing',
      'calc.title': 'Forex & Gold <span class="gold-accent">Lot Size Calculator</span>',
      'calc.desc': 'Calculate your exact mathematical position size before every market entry. Protect your equity by adhering strictly to BlueX\'s disciplined 0.5%–1.0% risk rule.',
      'calc.ruleLabel': 'BlueX Rule 01',
      'calc.ruleVal': 'Never Risk > 1.0% Per Trade',
      'calc.pairLabel': 'Select Instrument / Pair',
      'calc.balanceLabel': 'Account Balance ($)',
      'calc.stopLossLabel': 'Stop Loss (Pips)',
      'calc.riskPercentLabel': 'Risk Percentage (%)',
      'calc.riskCashLabel': 'Risk Cash Amount ($)',
      'calc.resultsTag': 'Recommended Position Size',
      'calc.safeRisk': 'Disciplined Risk',
      'calc.lotsUnit': 'Standard Lots',
      'calc.cashRiskLabel': 'Max Cash Loss',
      'calc.pipValLabel': 'Point / Pip Value',
      'calc.contractUnitsLabel': 'Contract Volume',
      'calc.targetRewardLabel': '1:3 Target Profit',
      'calc.mottoQuote': '"Master your ego. Never risk capital beyond your rule-based edge." — BlueX',

      // Brokers Header
      'broker.sectionSubtitle': 'Partner Infrastructure',
      'broker.sectionTitle': 'Official <span class="italic">Broker Partners</span>',

      // Brokers (GTC GO)
      'broker.tag': 'Recommended Broker Platform',
      'broker.title': 'Trade with <span class="cyan-accent">GTC GO</span>',
      'broker.subDesc': 'Institutional multi-asset trading infrastructure with deep liquidity, ultra-fast STP execution, and advanced charting tools.',
      'broker.trust1': '✓ Tier-1 Regulated',
      'broker.trust2': '✓ Fast Deposit & Withdrawal',
      'broker.trust3': '✓ Raw Interbank Liquidity',
      'broker.tier1Badge': 'Standard Account',
      'broker.tier1Chip': 'Zero Commission',
      'broker.tier1Title': 'Standard STP Account',
      'broker.tier1Desc': 'Direct market STP execution with zero trading commission. Optimized for active intraday traders and disciplined risk execution.',
      'broker.tier1Check1': 'Zero deposit & withdrawal fees',
      'broker.tier1Check2': 'Ultra-low latency STP routing',
      'broker.tier1Check3': 'Full access to Gold, FX, & Indices',
      'broker.tier2Badge': 'Low Spread Account',
      'broker.tier2Chip': 'Zero Markup',
      'broker.tier2Title': 'Raw Spread Interbank Tier',
      'broker.tier2Desc': 'Direct interbank spreads and institutional zero markup. Ideal for institutional swing traders and precision limit entries.',
      'broker.tier2Check1': 'Raw interbank institutional spreads',
      'broker.tier2Check2': 'Zero markup on market spreads',
      'broker.tier2Check3': 'Maximum precision for institutional setups',
      'broker.registerBtn': 'Register here',

      // Brokers (LIRUNEX)
      'lirunex.tag': 'Recommended Broker Platform',
      'lirunex.title': 'Trade with <span class="gold-accent">LIRUNEX</span>',
      'lirunex.subDesc': 'Multi-regulated global STP/ECN brokerage with raw interbank spreads from 0.0 pips, rapid execution, and advanced MT4/MT5 trading infrastructure.',
      'lirunex.trust1': '✓ Multi-Regulated (CySEC & LFSA)',
      'lirunex.trust2': '✓ Fast Deposit & Withdrawal',
      'lirunex.trust3': '✓ Raw Interbank STP / ECN',
      'lirunex.tier1Badge': 'Standard Account',
      'lirunex.tier1Chip': 'Zero Commission',
      'lirunex.tier1Title': 'Standard STP Account',
      'lirunex.tier1Desc': 'Direct market STP execution with zero trading commission. Optimized for active intraday traders and disciplined trade execution.',
      'lirunex.tier1Check1': 'Zero deposit & withdrawal fees',
      'lirunex.tier1Check2': 'Ultra-low latency STP routing',
      'lirunex.tier1Check3': 'Full access to Gold (XAU/USD), FX & Indices',
      'lirunex.tier2Badge': 'Low Spread Account',
      'lirunex.tier2Chip': 'Raw 0.0 Pips',
      'lirunex.tier2Title': 'Prime ECN Interbank Tier',
      'lirunex.tier2Desc': 'Direct interbank spreads starting from 0.0 pips and raw institutional liquidity. Ideal for precision limit entries, algorithmic execution, and swing setups.',
      'lirunex.tier2Check1': 'Raw interbank spreads from 0.0 pips',
      'lirunex.tier2Check2': 'Direct ECN liquidity & depth of market',
      'lirunex.tier2Check3': 'Maximum precision for institutional setups',

      // SuperFin Broker (#1 Primary Partner)
      'superfin.tag': '★ #1 Primary Recommended Broker Partner',
      'superfin.title': 'Trade with <span class="emerald-accent">SUPERFIN</span>',
      'superfin.subDesc': 'Global ECN/STP multi-asset brokerage offering raw spreads from 0.0 pips, ultra-fast MT5 execution, deep institutional liquidity across Gold (XAU/USD), Forex & Indices, and rapid deposits/withdrawals.',
      'superfin.trust1': '✓ Global ECN / MT5',
      'superfin.trust2': '✓ Fast Deposit & Withdrawal',
      'superfin.trust3': '✓ Raw Interbank Liquidity',
      'superfin.tier1Badge': 'Standard Account',
      'superfin.tier1Chip': 'Zero Commission',
      'superfin.tier1Title': 'Standard ECN Account',
      'superfin.tier1Desc': 'Direct ECN market execution with zero trading commission. Built for active intraday traders, swing setups, and disciplined capital management.',
      'superfin.tier1Check1': 'Fast & seamless deposit & withdrawal processing',
      'superfin.tier1Check2': 'Ultra-low latency MT5 institutional routing',
      'superfin.tier1Check3': 'Full access to Gold (XAU/USD), FX, Indices & Commodities',
      'superfin.tier2Badge': 'Raw ECN Account',
      'superfin.tier2Chip': 'Raw 0.0 Pips',
      'superfin.tier2Title': 'Raw Spread ECN Pro Tier',
      'superfin.tier2Desc': 'Raw interbank spreads starting from 0.0 pips with deep institutional order books. Engineered for precision XAU/USD scalpers, SMC entries, and tight stop-loss execution.',
      'superfin.tier2Check1': 'Raw interbank spreads from 0.0 pips on XAU/USD & FX',
      'superfin.tier2Check2': 'Direct ECN market depth & institutional liquidity',
      'superfin.tier2Check3': 'Maximum precision for tight stop-loss & hedging execution',

      // Mega Fusion Broker
      'treno.tag': 'Recommended Broker Platform',
      'treno.title': 'Trade with <span class="cyan-accent">MEGA FUSION</span>',
      'treno.subDesc': 'Next-generation multi-asset brokerage powered by MetaTrader 5 (MT5), ultra-fast market routing, tight interbank spreads, and instant deposit/withdrawal execution.',
      'treno.trust1': '✓ MetaTrader 5 (MT5)',
      'treno.trust2': '✓ Fast Deposit & Withdrawal',
      'treno.trust3': '✓ Deep Interbank Liquidity',
      'treno.tier1Badge': 'Standard Account',
      'treno.tier1Chip': 'Zero Commission',
      'treno.tier1Title': 'Standard MT5 Account',
      'treno.tier1Desc': 'Direct market execution with zero trading commission. Designed for active swing traders, trend execution, and disciplined risk management.',
      'treno.tier1Check1': 'Zero deposit & withdrawal processing fees',
      'treno.tier1Check2': 'Ultra-fast MT5 execution routing',
      'treno.tier1Check3': 'Full access to Gold, FX, Indices & Commodities',
      'treno.tier2Badge': 'Low Spread Account',
      'treno.tier2Chip': 'Raw 0.0 Pips',
      'treno.tier2Title': 'Raw Spread ECN Tier',
      'treno.tier2Desc': 'Direct interbank spreads starting from 0.0 pips with raw depth-of-market liquidity. Engineered for scalpers, algorithmic traders, and precision entries.',
      'treno.tier2Check1': 'Raw interbank spreads from 0.0 pips',
      'treno.tier2Check2': 'Direct market depth & institutional routing',
      'treno.tier2Check3': 'Maximum precision for tight stop-loss executions',

      // Knowledge & Must-Read Books
      'knowledge.badge': 'Proven Market Wisdom • Curated Library',
      'knowledge.title': 'Knowledge I Learned & <span class="gold-accent">Must-Read Books</span>',
      'knowledge.subDesc': 'Hard-earned market principles, psychological truths, and timeless books on trading, money, and emotional mastery that shaped my disciplined edge.',
      'knowledge.tabAll': 'All Resources',
      'knowledge.tabLessons': 'Lessons Learned',
      'knowledge.tabBooks': 'Popular Books',
      'knowledge.lessonsHeading': 'Core Lessons Learned in the Real Market',
      'knowledge.booksHeading': 'Must-Read Books: Trading, Money & Psychology',
      'knowledge.openPageBtn': 'Open Full Knowledge Vault ↗',

      // Lessons
      'knowledge.l1Tag': 'Market Structure & Liquidity',
      'knowledge.l1Title': 'Liquidity Sweeps Over Blind Patterns',
      'knowledge.l1Text': 'Retail traders memorize static chart patterns like double tops and trendlines. Institutions view these exact patterns as liquidity pools to sweep before moving price. Never enter until retail stops have been triggered and market structure confirms institutional directional alignment.',
      'knowledge.l1Rule': '“Wait for the liquidity sweep before committing capital. Without a sweep, you are the liquidity.”',

      'knowledge.l2Tag': 'Risk & Survival Math',
      'knowledge.l2Title': 'Capital Preservation is Your Only Lifeline',
      'knowledge.l2Text': 'A trader with a 40% win rate and a 1:3 Risk-to-Reward ratio will exponentially outperform a 90% scalper with no stop loss. Always calculate your exact lot size based on dollar risk (1% to 2% max per trade) and the distance to invalidation—never on emotion.',
      'knowledge.l2Rule': '“Define your dollar risk before you even consider potential reward. Survive first, compound second.”',

      'knowledge.l3Tag': 'Trading Psychology & Ego',
      'knowledge.l3Title': 'Ego is the Greatest Account Destroyer',
      'knowledge.l3Text': 'The market has no memory and zero personal interest in you. Losses are operating business expenses, not personal insults. Revenge trading is ego demanding to be right. Elite trading is executing a probabilistic edge with complete emotional detachment.',
      'knowledge.l3Rule': '“Master your ego. If a loss makes you angry, your position size was too big for your nervous system.”',

      'knowledge.l4Tag': 'Process & Daily Routine',
      'knowledge.l4Title': 'Consistency is Built in the Unseen Habits',
      'knowledge.l4Text': 'Professional trading is a high-performance mental sport. Consistency is not created during the trade; it is forged through pre-market session reviews, trade journaling, emotional check-ins, and strict adherence to personal non-negotiables.',
      'knowledge.l4Rule': '“A trade outside your rules is a losing trade, even if it ended in profit. Process is everything.”',

      // Books
      'knowledge.b1Genre': 'Psychology & Probabilities',
      'knowledge.b1Title': 'Trading in the Zone',
      'knowledge.b1Author': 'By Mark Douglas',
      'knowledge.b1Desc': 'The definitive masterwork on eliminating fear, accepting unavoidable market risk, and thinking in statistical probabilities.',
      'knowledge.b1Quote': '“When you genuinely accept the risks, you will be at peace with any outcome.”',
      'knowledge.b1Why': 'Essential for: Overcoming fear of losing & trade execution paralysis.',

      'knowledge.b2Genre': 'Money & Wealth Mindset',
      'knowledge.b2Title': 'The Psychology of Money',
      'knowledge.b2Author': 'By Morgan Housel',
      'knowledge.b2Desc': 'Timeless lessons on how behavioral discipline, staying humble, and long-term compounding surpass raw technical intelligence.',
      'knowledge.b2Quote': '“Doing well with money has a little to do with how smart you are and a lot to do with how you behave.”',
      'knowledge.b2Why': 'Essential for: Capital longevity & managing wealth without reckless greed.',

      'knowledge.b3Genre': 'Emotional Discipline',
      'knowledge.b3Title': 'The Disciplined Trader',
      'knowledge.b3Author': 'By Mark Douglas',
      'knowledge.b3Desc': 'Deep psychological roadmap detailing how internal beliefs and fear of being wrong sabotage traders, and how to construct rigid mental boundaries.',
      'knowledge.b3Quote': '“Ninety-five percent of trading errors stem from fear—fear of being wrong, losing money, and missing out.”',
      'knowledge.b3Why': 'Essential for: Eradicating emotional tilt and impulsive overtrading.',

      'knowledge.b4Genre': 'Market History & Tape',
      'knowledge.b4Title': 'Reminiscences of a Stock Operator',
      'knowledge.b4Author': 'By Edwin Lefèvre',
      'knowledge.b4Desc': 'The legendary fictionalized biography of Jesse Livermore. Unmatched insights on sitting through winning trends and respecting price action.',
      'knowledge.b4Quote': '“It was never my thinking that made the big money for me. It was always my sitting.”',
      'knowledge.b4Why': 'Essential for: Developing immense patience & letting winning trades run.',

      'knowledge.b5Genre': 'Master Strategies',
      'knowledge.b5Title': 'Market Wizards',
      'knowledge.b5Author': 'By Jack D. Schwager',
      'knowledge.b5Desc': 'Legendary interviews with top institutional traders proving that divergent methodologies all share one bedrock: ruthless risk management.',
      'knowledge.b5Quote': '“Risk control is the single most important factor shared by all great traders.”',
      'knowledge.b5Why': 'Essential for: Understanding how real institutional winners think and operate.',

      'knowledge.b6Genre': 'Habits & Routine',
      'knowledge.b6Title': 'Atomic Habits',
      'knowledge.b6Author': 'By James Clear',
      'knowledge.b6Desc': 'Practical guide to building systematic routines, eliminating friction in positive habits, and compounding 1% daily process improvements.',
      'knowledge.b6Quote': '“You do not rise to the level of your goals. You fall to the level of your systems.”',
      'knowledge.b6Why': 'Essential for: Creating daily pre-market preparation & journaling discipline.',

      'knowledge.b7Genre': 'Decision Under Pressure',
      'knowledge.b7Title': 'Thinking, Fast and Slow',
      'knowledge.b7Author': 'By Daniel Kahneman',
      'knowledge.b7Desc': 'Nobel laureate breakdown of System 1 (emotional intuition) vs System 2 (analytical logic), exposing dangerous cognitive biases.',
      'knowledge.b7Quote': '“We are prone to overestimate how much we understand and underestimate the role of chance.”',
      'knowledge.b7Why': 'Essential for: Recognizing cognitive bias and eliminating impulsive gambling.',

      'knowledge.b8Genre': 'Margin of Safety',
      'knowledge.b8Title': 'The Intelligent Investor',
      'knowledge.b8Author': 'By Benjamin Graham',
      'knowledge.b8Desc': 'The foundational bible of investment discipline. Teaches emotional detachment from market swings and the vital concept of risk margins.',
      'knowledge.b8Quote': '“The essence of investment management is the management of risks, not returns.”',
      'knowledge.b8Why': 'Essential for: High-level risk valuation & swing trading perspective.',

      // Pillars
      'knowledge.readingTag': 'Recommended Sequence',
      'knowledge.readingTitle': 'BlueX Suggested Reading Order',
      'knowledge.readingDesc': 'How to structure your reading for maximum psychological transformation.',
      'knowledge.readingBtn': 'Study Course Live Coaching ↗',
      'knowledge.step1Num': 'Step 01 • Foundation',
      'knowledge.step1Title': 'Psychology & Risk',
      'knowledge.step1Desc': 'Start with <strong>Trading in the Zone</strong> and <strong>The Psychology of Money</strong> to conquer ego and internalize risk neutrality.',
      'knowledge.step2Num': 'Step 02 • Habit Loop',
      'knowledge.step2Title': 'Daily Execution Routine',
      'knowledge.step2Desc': 'Read <strong>Atomic Habits</strong> to construct a bulletproof daily journaling, chart review, and pre-market preparation routine.',
      'knowledge.step3Num': 'Step 03 • Market Wisdom',
      'knowledge.step3Title': 'Tape & History',
      'knowledge.step3Desc': 'Study <strong>Reminiscences of a Stock Operator</strong> to master the patience of sitting with winning positions.',
      'knowledge.step4Num': 'Step 04 • Mastery',
      'knowledge.step4Title': 'Master Mindsets',
      'knowledge.step4Desc': 'Dive into <strong>Market Wizards</strong> and <strong>Thinking, Fast and Slow</strong> to think with the statistical precision of top hedge funds.',
      'knowledge.booksHeading': 'Must-Read Books: Trading, Money & Psychology',
      'knowledge.booksCount': '8 Curated Classics',
      'knowledge.lessonsCount': '4 Foundations',
      'knowledge.filterAll': '📚 All Resources',
      'knowledge.filterLessons': '🧠 Lessons Learned',
      'knowledge.filterBooks': '📖 Popular Books',
      'genesis.commTag': 'Direct Communication Channels',
      'genesis.commTitle': 'Connect with BlueX on Telegram',
      'genesis.commDesc': 'Choose the channel that fits your goals: direct messaging with BlueX on Telegram (@Le_Bluue) for course inquiries and questions, or joining our active community group for daily market collaboration.',
      'genesis.dmBadge': '⚡ Personal Telegram Contact',
      'genesis.dmTitle': 'Direct Telegram DM',
      'genesis.dmDesc': 'Reach out directly to BlueX on Telegram for course inquiries, setup discussions, chart consultation, and private feedback.',
      'genesis.dmBtn': 'Direct DM BlueX: @Le_Bluue ↗',
      'genesis.groupBadge': '👥 Official Trader Community',
      'genesis.groupTitle': 'BlueX Trading Community Group',
      'genesis.groupDesc': 'Join hundreds of dedicated traders in our public community group. Discuss market structure, observe daily institutional bias breakdowns, and share ideas.',
      'genesis.groupBtn': 'Join Community: t.me/bluexacademy ↗',
      'genesis.brokerSuperfinDesc': 'Global ECN liquidity, raw spreads from 0.0 pips, and institutional trade routing optimal for precision XAU/USD and lower-timeframe SMC entries.',
      'genesis.brokerSuperfinBtn': 'Open SuperFin Account ↗',
      'genesis.brokerTrenoDesc': 'Raw spread liquidity, lightning-fast order routing, and institutional trade execution optimal for precise lower-timeframe SMC entries.',
      'genesis.brokerTrenoBtn': 'Open Mega Fusion Account ↗',
      'genesis.brokerGtcDesc': 'Globally regulated STP broker with deep institutional FX and precious metals liquidity, segregated accounts, and ultra-reliable uptime.',
      'genesis.brokerGtcBtn': 'Open GTC GO Account ↗',
      'genesis.brokerLirunexDesc': 'Tier-1 licensed broker with competitive spreads, rapid deposit/withdrawal options, and robust MetaTrader 4/5 infrastructure.',
      'genesis.brokerLirunexBtn': 'Open Lirunex Account ↗',
      'hedging.guideHeader': '3-Step Cambodian Bullion Hedging Guide',
      'hedging.guideStep1Title': 'Step 1: Select Buy or Sell Direction',
      'hedging.guideStep1Desc': 'Choose Gold (XAU) or Silver (XAG) and input your shop physical inventory weight in Damlung (37.5g), Chi (3.75g), Kilograms, Grams, or Troy Ounces.',
      'hedging.guideStep2Title': 'Step 2: Check Cambodian Counter Valuation',
      'hedging.guideStep2Desc': 'The desk calculates exact counter price per Damlung, per Chi, and total USD inventory cash value at local shop rates in real time.',
      'hedging.guideStep3Title': 'Step 3: Open Digital Protection Ticket',
      'hedging.guideStep3Desc': 'Execute recommended contract lot size on MT4/MT5 via SuperFin to lock in 100% price protection against macro market drops.',
      'hedging.specSpreadLabel': 'Spread on XAU/USD:',
      'hedging.specSwapLabel': 'Swap on Gold:',
      'hedging.specLeverageLabel': 'Clearing Leverage:',
      'hedging.specPlatformLabel': 'Trading Platform:',
      'hedging.specSpeedLabel': 'Execution Speed:',
      'pillars.subtitle': 'Trading Philosophy',
      'pillars.title': 'The Three Pillars of <span class="italic">Consistent Success</span>',
      'pillars.quoteHead': 'Master Your Ego. Master Your Trades.',
      'pillars.quoteSub': 'Calm execution, zero emotional interference, and mechanical edge in financial markets.',
      'pillars.p1Num': 'Pillar 01',
      'pillars.p1Title': 'Disciplined Execution & Risk Management',
      'pillars.p1Desc': 'Every position is backed by strict position sizing, predefined stop levels, and systematic risk-to-reward parameters. Protecting capital is the prerequisite to growing capital.',
      'pillars.p2Num': 'Pillar 02',
      'pillars.p2Title': 'Ego Mastery & Emotional Control',
      'pillars.p2Desc': '"Master Your Ego. Master Your Trades." Overcoming FOMO, greed, and impulsive speculation. We trade with patience and sound decision-making driven by data and probabilistic edges.',
      'pillars.p3Num': 'Pillar 03',
      'pillars.p3Title': 'Long-Term Vision & Market Literacy',
      'pillars.p3Desc': 'Continuous education and deep understanding of global financial markets. Building trusted partnerships, sustainable value, and growing with purpose alongside dedicated traders.',

      // Media
      'media.subtitle': 'Watch & Learn',
      'media.title': 'Latest Breakdowns & <span class="italic">Media Feed</span>',
      'media.ytBadge': 'Featured YouTube Video',
      'media.latestUpload': 'Latest Upload',
      'media.ytSubscribe': 'Subscribe on YouTube',
      'media.watchDirect': 'Watch on YouTube',
      'media.tiktokTitle': 'TikTok Daily Shorts',
      'media.tt1Title': 'Why 95% of Traders Lose Money (The Ego Trap Explained)',
      'media.tt2Title': 'How Banks Hunt Retail Stop Losses Before Big Moves',
      'media.fbTitle': 'Facebook Insights',
      'media.fbPostMeta': 'Recent Market Update • Public',
      'media.fbPostText': '"Patience is your greatest edge in volatile markets. Never chase green candles out of fear of missing out. True professionals wait for their rules to align and execute with zero hesitation."',
      'media.fbView': 'View Discussions on Facebook',

      // FAQ
      'faq.subtitle': 'Frequently Asked Questions',
      'faq.title': 'Clear Answers for <span class="italic">Disciplined Traders</span>',
      'faq.desc': 'Everything you need to know about our trading curriculum, mentorship framework, risk models, and regulatory compliance.',
      'faq.q1': 'Who are the trading courses and mentorship programs designed for?',
      'faq.a1': 'The curriculum is engineered for developing and intermediate traders who are frustrated with inconsistent results, arbitrary chart clutter, or emotional trading sabotage. Whether you are seeking structured foundational market literacy or transitioning to institutional Supply & Demand and disciplined capital execution, the program delivers clear, repeatable frameworks.',
      'faq.q2': 'What trading methodology and markets do you cover?',
      'faq.a2': 'We specialize in institutional Supply & Demand, liquidity sweeps, supply-and-demand imbalances, and asymmetric risk architecture. Our primary focus is centered on high-liquidity global markets including major Forex currency pairs, Gold (XAU/USD), and benchmark indices. We do not engage in erratic speculation or low-liquidity gambling.',
      'faq.q3': 'How is the Study Course structured and delivered?',
      'faq.a3': 'All education is delivered through direct, interactive live teaching sessions with BlueX. Every concept is taught live on real-time market charts with screen sharing, direct voice interaction, real-time trade breakdowns, and hands-on execution coaching tailored to eliminate your psychological mistakes.',
      'faq.q4': 'What is your strict approach to risk management?',
      'faq.a4': 'Risk mitigation is our primary core pillar: <em>protect capital before seeking yield</em>. Every position sizing model adheres strictly to predefined account risk (typically 0.5% to 1.0% per trade) and targets asymmetric reward-to-risk ratios of minimum 1:3. We enforce strict stop losses and explicitly reject high-risk martingale or grid tactics.',
      'faq.q5': 'What is BlueX\'s relationship with partner brokers like SuperFin & Mega Fusion?',
      'faq.a5': 'SuperFin is our #1 primary verified global affiliate broker partner (alongside Mega Fusion and GTC GO), providing Tier-1 ECN liquidity infrastructure, raw institutional spreads, and segregated client capital accounts. Participation with any third-party broker or platform is entirely voluntary and conducted independently at the trader\'s discretion.',
      'faq.q6': 'How is BlueX compliant with Cambodian financial regulations (SERC)?',
      'faq.a6': 'In strict adherence to the regulatory standards set forth by the Securities and Exchange Regulator of Cambodia (SERC) and the Law on Non-Government Securities, all content, study courses, live teaching sessions, and market analysis frameworks provided by BlueX are <strong>100% educational, analytical, and informational</strong>. BlueX does not solicit, accept, pool, or manage public funds, nor act as an unlicensed derivative broker in the Kingdom of Cambodia. All trading activity is strictly self-directed by the individual.',
      'faq.q7': 'How can I enroll in the Study Course or get in touch?',
      'faq.a7': 'You can reach out directly via personal Telegram DM (<a href="https://t.me/Le_Bluue" target="_blank" rel="noopener noreferrer" style="color:var(--color-gold); font-weight:700;">@Le_Bluue</a>), join our official Community Telegram group (<a href="https://t.me/bluexacademy" target="_blank" rel="noopener noreferrer" style="color:var(--color-cyan); font-weight:700;">t.me/bluexacademy</a>), or complete the direct inquiry form on this site. We will promptly provide complete program details and schedule availability.',

      // Connect
      'connect.heading': 'Follow & Connect with <span class="gold">BlueX</span>.',
      'connect.desc': 'Follow my official social channels for daily trade breakdowns, market psychology insights, mentorship announcements, and live market updates.',
      'connect.nameLabel': 'Your Full Name',
      'connect.emailLabel': 'Your Email Address',
      'connect.messageLabel': 'Message / Mentorship Inquiry',
      'connect.btnSubmit': 'Send Direct Inquiry',
      'hero.btnRegisterDm': 'Register Now • DM @Le_Bluue',
      'nav.registerFloating': 'Register Now • DM @Le_Bluue',
      'nav.perfMode': 'FX Visuals',
      'nav.fxOn': 'FX On',
      'genesis.specsTag': 'CORE SYSTEM SPECIFICATIONS',
      'connect.dmBadge': 'INSTANT 1-CLICK PERSONAL CONTACT',
      'connect.dmTitle': 'Register Now Directly with <span class=\"gold-scheming-glow\">@Le_Bluue</span>',
      'connect.dmDesc': 'Skip third-party queues and retail delay. Initiate 1-on-1 private enrollment for BlueX Study Course (Live Teaching), private capital discussions, or partner broker verification.',
      'connect.dmPerk1': 'Direct Personal Contact DM (@Le_Bluue)',
      'connect.dmPerk2': 'Instant Study Course & SMC Genesis Class Registration',
      'connect.dmPerk3': 'Private Portfolio Strategy & Partner Broker Onboarding',
      'connect.btnOneClickDm': 'Register Now • 1-Click DM (@Le_Bluue)',
      'connect.btnCommunityJoin': '👥 Join Official Telegram Community (t.me/bluexacademy) ↗',
      'hedging.execDirective': 'DIGITAL EXECUTION DIRECTIVE',
      'hedging.dispatchTicket': 'Dispatch Hedge Ticket to Mongsay',
      'hedging.capitalAdvisoryTitle': 'Capital & Balance Advisory',
      'hedging.userBalanceLabel': 'Your Current Trading Account Balance ()',
      'hedging.recDepositBanner': 'RECOMMENDED DEPOSIT (Safe Capital Buffer):',

      // Compliance
      'compliance.flagBadge': 'Cambodia Regulatory Framework',
      'compliance.title': 'Legal & Regulatory Compliance Statement',
      'compliance.sercBadge': 'SERC Guidance • Law on Non-Government Securities',
      'compliance.item1Title': '100% Educational & Analytical Purpose',
      'compliance.item1Desc': 'All study courses, live teaching sessions, and market commentary presented on this website are provided strictly for educational and academic purposes. BlueX does not provide personalized investment advice, financial advisory services, or trade execution signals.',
      'compliance.item2Title': 'No Public Fund Management or Capital Pooling',
      'compliance.item2Desc': 'In strict compliance with the laws of the Kingdom of Cambodia, BlueX does NOT solicit, pool, receive, or manage collective funds or public investment capital. No managed accounts, collective investment schemes (CIS), or profit-sharing fund arrangements are offered to retail investors.',
      'compliance.item3Title': 'Independent Education, Not an Unlicensed Broker',
      'compliance.item3Desc': 'BlueX operates as an independent private educator and mentor, NOT as an unlicensed securities firm, broker-dealer, or derivatives broker in Cambodia. References to partner brokers such as SuperFin, Mega Fusion, or GTC GO are strictly limited to optional affiliate trading infrastructure.',
      'compliance.item4Title': 'Self-Directed Execution & Capital Risk Notice',
      'compliance.item4Desc': 'Trading foreign exchange, CFDs, and financial derivatives carries substantial risk of capital loss and is not suitable for all individuals. Market participants are strictly self-directed and must practice sound risk management according to their own financial capacity.',
      'compliance.exactDisclaimer': '<strong>Official Disclaimer:</strong> Disclaimer: This content is for educational purposes only and does not constitute financial or investment advice. Trading in financial markets involves risk. Always conduct your own research and trade responsibly.',

      // SMC Genesis Institutional Portal
      'genesis.badge': 'SMC GENESIS • BEYOND THE CHARTS',
      'genesis.heroTitle': 'SMC Genesis • Beyond The Charts<br><span class="highlight">Simple Supply & Demand & Market Structure.</span>',
      'genesis.heroSub': 'A clean, mechanical approach to Gold (XAU/USD) using pure Supply & Demand (S&D)—built on clear market structure, liquidity sweeps, and disciplined capital management.',
      'genesis.metric1Val': 'Pure S&D',
      'genesis.metric1Label': 'Supply & Demand Base Formations',
      'genesis.metric2Val': 'BOS • iBOS',
      'genesis.metric2Label': 'Mechanical Market Structure',
      'genesis.metric3Val': '0.5% – 1.0%',
      'genesis.metric3Label': 'Strict Capital Risk Per Setup',
      'genesis.metric4Val': '1:3 to 1:10+',
      'genesis.metric4Label': 'Asymmetric Risk-to-Reward Profile',
      'genesis.heroApplyBtn': 'Register Now • DM @Le_Bluue',
      'genesis.heroCurriculumBtn': 'Class Details & Telegram ➔',
      'genesis.heroCommunityBtn': '👥 Join Community Telegram (t.me/bluexacademy)',
      'genesis.heroBrokerBtn': 'Execute on Low-Latency Raw Spreads →',
      'genesis.tenet1Title': 'MINDSET',
      'genesis.tenet1Desc': 'Probabilistic thinking, emotional neutrality & controlled risk acceptance',
      'genesis.tenet2Title': 'RULES',
      'genesis.tenet2Desc': '100% mechanical checklist discipline — no confirmation, no execution',
      'genesis.tenet3Title': 'CONSISTENT',
      'genesis.tenet3Desc': 'Long-term durability where Profit = Knowledge + Repeatable Skill',
      'genesis.specAssetLabel': 'ASSET FOCUS',
      'genesis.specAssetVal': 'XAU/USD (Gold) & Majors',
      'genesis.specStructLabel': 'STRUCTURE LAW',
      'genesis.specStructVal': 'Bos iBos',
      'genesis.specBaseLabel': 'BASE FORMATION',
      'genesis.specBaseVal': 'Supply & Demand',
      'genesis.specMtfLabel': 'TIMEFRAME',
      'genesis.specMtfVal': '3M no M1',
      'genesis.specRiskLabel': 'CAPITAL DISCIPLINE',
      'genesis.specRiskVal': '0.5% – 1.0% Risk • Min 1:3 RR',
      'genesis.introTag': 'THE TRADING APPROACH • KEEP IT SIMPLE',
      'genesis.introTitle': 'Clean Supply & Demand for Gold (XAU/USD)',
      'genesis.introP1': 'Trading does not need to be complicated with dozens of lines or textbook clutter. We keep everything lowkey and simple: identify high-displacement Supply & Demand zones, wait for retail liquidity to get swept, and execute with disciplined limits.',
      'genesis.introP2': 'SMC Genesis is a straightforward mechanical framework built by BlueX. We focus on pure price action, clear Supply & Demand base formations, and strict 0.5%–1.0% risk—giving you the patience and clarity to trade without emotional guesswork.',
      'genesis.charter1': 'Routine & Chart Practice: Theory alone builds zero skill. Keep a clean chart routine, log setups, and focus on daily consistency.',
      'genesis.charter2': 'Simple Mechanical Rules: Break of Structure (BOS) is confirmed ONLY by a full candle-body close past major swing points. No guessing.',
      'genesis.charter3': 'Direct Class Guidance: Practical chart reviews, daily setups, and 1-on-1 feedback directly with mentor BlueX on Telegram (@Le_Bluue).',
      'genesis.wisdom1Tag': 'INSTITUTIONAL WISDOM',
      'genesis.wisdom2Tag': 'DISCIPLINE OVER EMOTION',
      'genesis.creedText': 'SMC GENESIS: ធ្វើគឺដើម្បីទាំងអស់គ្នា ទាំងអស់គ្នាគឺធ្វើដើម្បីខ្លួនឯង!',
      'genesis.creedSub': 'Built for the collective • Mastered through personal discipline',
      'genesis.shiftBadge': 'The Paradigm Shift • Institutional vs Retail',
      'genesis.shiftTitle': 'Why 95% of Retail Traders Are Simply Liquidity',
      'genesis.shiftDesc': 'Retail technical analysis teaches traders to place stops right where smart money algorithms look to fill massive institutional orders. SMC Genesis teaches you to identify the engineered traps and execute alongside institutional capital.',
      'genesis.retailColTitle': 'The Common Retail Pitfalls',
      'genesis.instColTitle': 'The SMC Genesis Institutional Edge',
      'genesis.shiftR1': 'Chasing late breakout signals after the displacement move has already occurred.',
      'genesis.shiftI1': 'Reading institutional liquidity sweeps and high-displacement Supply & Demand base formations.',
      'genesis.shiftR2': 'Buying breakouts above resistance, becoming instant liquidity for institutional sell orders.',
      'genesis.shiftI2': 'Waiting for liquidity sweeps and entering on structural shifts into fresh Supply & Demand zones.',
      'genesis.shiftR3': 'Poor 1:1 or 1:1.5 risk-to-reward requiring a fragile 70%+ win rate to avoid blowouts.',
      'genesis.shiftI3': 'Asymmetric 1:3+ to 1:5+ risk architecture where a 40% win rate yields substantial compound growth.',
      'genesis.shiftR4': 'Emotional revenge trading, widening stops, and guessing arbitrary tops and bottoms.',
      'genesis.shiftI4': 'Clear institutional invalidation points, predefined risk management, and structured execution routines.',
      'genesis.matrixBadge': 'Multi-Timeframe Synchronization',
      'genesis.matrixTitle': 'Timeframe Execution Matrix: HTF Bias to LTF Refinement',
      'genesis.matrixSub': 'How institutional capital transfers data across timeframes to eliminate retail noise and filter high-conviction entries.',
      'genesis.matrixHtfTier': 'HTF (H4 / D1)',
      'genesis.matrixHtfRole': 'Macro Directional Bias & Major BOS',
      'genesis.matrixHtfDesc': 'Identifies primary institutional macro structural trend and establishes high-probability macro extreme zones.',
      'genesis.matrixMtfTier': 'MTF (M15 / H1)',
      'genesis.matrixMtfRole': 'S&D Zones & Pullback IBOS',
      'genesis.matrixMtfDesc': 'Extracts institutional footprint zones and filters internal structural pullbacks to pinpoint real reversal points.',
      'genesis.matrixLtfTier': 'LTF (3M)',
      'genesis.matrixLtfRole': 'Surgical 3M Trigger & Tight SL (RR ≥ 1:3)',
      'genesis.matrixLtfDesc': 'Confirms refined 3M structural shifts, delivering surgical limit entries with minimal drawdown and maximum yield.',
      'genesis.curriculumBadge': 'Institutional Curriculum Topics',
      'genesis.curriculumTitle': 'Master Topics & Core Institutional Pillars',
      'genesis.curriculumSub': 'A comprehensive introduction to the foundational topics taught inside SMC Genesis. Designed to equip serious traders with the algorithmic mechanics needed to navigate financial markets alongside smart money.',
      'genesis.m1Num': 'Module 01',
      'genesis.m1Title': 'Institutional Mindset & TradingView Setup',
      'genesis.m1Desc': 'The foundational operating philosophy: probabilistic thinking, emotional neutrality, and mechanical checklist discipline. Complete TradingView chart configuration, trendline templates, and zone styling.',
      'genesis.m2Num': 'Module 02',
      'genesis.m2Title': 'Market Structure Foundations (BOS, IBOS, FTS)',
      'genesis.m2Desc': 'The mechanical grammar of price action: distinguishing between Major Trend Continuation (BOS), Internal Retracement Pullbacks (IBOS), and Fractal Structural Shifts (FTS) with strict candle-body confirmation.',
      'genesis.m3Num': 'Module 03',
      'genesis.m3Title': 'Multi-Timeframe Matrix & Data Transfer Theory',
      'genesis.m3Desc': 'How institutions transfer data across timeframes: High Timeframe (H4/D1) macro bias synchronized with Middle Timeframe (M15/H1) structural pullbacks and Low Timeframe (3M) surgical execution triggers.',
      'genesis.m4Num': 'Module 04',
      'genesis.m4Title': 'The 4 Supply & Demand Extraction Models',
      'genesis.m4Desc': 'Moving beyond basic support/resistance into institutional footprints: Range-Based, Pivot-Based, Single-Candle Extreme Order Block, and Fractal Wick S&D at high-displacement structural origins.',
      'genesis.m5Num': 'Module 05',
      'genesis.m5Title': 'Mitigation Lifecycle & Last Defender (LDD)',
      'genesis.m5Desc': 'The 3-phase institutional zone lifecycle: Zone Creation, Continuation Model, and Reversal Shift. Tracking unmitigated fresh zones, break-even settlements, and the Last Defender Demand/Supply protocol.',
      'genesis.m6Num': 'Module 06',
      'genesis.m6Title': 'Liquidity Anatomy & The 5 Core Retail Traps',
      'genesis.m6Desc': 'How smart money engineers liquidity pools: Buy-Side & Sell-Side pools, the 5 Visual Traps (Swing stops, Double structures, Trendline inducement, Range purges), BCC sweeps vs. Liquidity RUN, and BIO Theory.',
      'genesis.m7Num': 'Module 07',
      'genesis.m7Title': 'Sweep Taxonomy, BCC & BIO Theory',
      'genesis.m7Desc': 'Deep dive into Wick Sweeps vs. Body Candle Closed (BCC) traps. Applying By Independent Objective (BIO) Theory where BOS confirms BOS, IBOS confirms IBOS, and FT confirms FT to prevent false validation.',
      'genesis.m8Num': 'Module 08',
      'genesis.m8Title': 'Canonical Liquidity Sweeps (Cases 1, 2 & 3)',
      'genesis.m8Desc': 'Surgical execution rules for Candlestick Closed In (-X-) notation: Case 1 (BOS sweep requiring IBOS shift), Case 2 (IBOS sweep requiring FT shift), and Case 3 (Fractal sweep requiring structural validation).',
      'genesis.m9Num': 'Module 09',
      'genesis.m9Title': 'The 3 Execution Scenarios (Counter, Pro & Momentum)',
      'genesis.m9Desc': 'Standard operating procedures: Scenario 1 (Counter-Trend Exhaustion at major zones), Scenario 2 (Pro-Trend Refinement Types 1, 2, 3), and Scenario 3 (Instant Momentum Breakout without deep pullback).',
      'genesis.m10Num': 'Module 10',
      'genesis.m10Title': 'Institutional Trade & Risk Management',
      'genesis.m10Desc': 'Defending capital with mathematical rigor: 2-3 Pip Stop Loss Padding against spread spikes, mechanical Break-Even rules, asymmetric 1:3 to 1:10+ RR targets, and strict 0.5%–1.0% risk limits.',
      'genesis.tabPillars': 'The Learning Experience',
      'genesis.tabLiquidity': '1. Core Structure & S&D',
      'genesis.tabCommunity': '2. Liquidity & Sweeps',
      'genesis.tabOB': '3. Execution Scenarios',
      'genesis.tabRisk': '4. Class Community & Risk',
      'genesis.tabLqHeading': 'Market Structure & Institutional S&D Architecture',
      'genesis.tabLqText': 'Master the foundational grammar of institutional trading: mapping major BOS, internal IBOS pullbacks, and extracting high-displacement Supply & Demand base formations with extreme vs. decisional precision.',
      'genesis.tabLqRule': 'Structure Law: BOS is confirmed ONLY by a full candle-body close past major swing points.',
      'genesis.tabCommunityHeading': 'Liquidity Engineering & The 5 Core Retail Traps',
      'genesis.tabCommunityText': 'Deconstruct how smart money engineers liquidity to fill massive orders. Learn to identify the 5 visual traps, distinguish between BCC (Body Candle Closed) and wick sweeps, and apply BIO Theory to navigate market runs.',
      'genesis.tabCommunityRule': 'Liquidity Law: Never enter at retail support/resistance. Wait for the sweep of liquidity first.',
      'genesis.tabObHeading': 'The 3 High-Probability Execution Scenarios',
      'genesis.tabObText': 'Execute with precision using the 3 mechanical scenario models developed in SMC Genesis: Counter-Trend Sweep (Scenario 1), Pro-Trend Pullback Refinement (Scenario 2), and Clean Expansion Breakout (Scenario 3).',
      'genesis.tabObRule': 'Execution Law: Select your entry model based on market data collection, never emotional anticipation.',
      'genesis.tabRiskHeading': 'Capital Preservation & BlueX Trader Community',
      'genesis.tabRiskText': 'Institutional success requires unbreakable risk discipline and a focused learning environment. Adhere to our strict 0.5%–1.0% risk rule and collaborate with fellow disciplined traders inside our official group (t.me/bluexacademy).',
      'genesis.tabRiskRule': 'Capital Philosophy: Keep risk strictly at 0.5%–1.0% per trade. Let asymmetric math create long-term compound growth.',
      'genesis.admissionBadge': '🎓 5-Pillar Mastery Framework • Official Institutional Class',
      'genesis.admissionTitle': 'Institutional Class: The 5-Pillar Mastery Framework',
      'genesis.admissionSub': 'A structured curriculum designed to build professional competence across market structure, supply and demand extraction, liquidity traps, execution scenarios, and capital allocation:',
      'genesis.std1Title': 'Pillar 01: Market Structure Mechanics (BOS, IBOS, FTS)',
      'genesis.std1Desc': 'Master Swing High/Low mechanics, distinguishing between Major BOS (continuation), IBOS (internal pullbacks), and Fractal Structural Shifts (FTS).',
      'genesis.std1Outcome': 'Applied Outcome: Map swing flow & synchronized multi-timeframe matrix with clarity.',
      'genesis.std2Title': 'Pillar 02: Institutional Supply & Demand Architecture',
      'genesis.std2Desc': 'Learn the 4 core institutional base formations: Rally-Base-Drop, Drop-Base-Rally, Rally-Base-Rally, and Drop-Base-Drop with Extreme vs. Decisional mitigation mapping.',
      'genesis.std2Outcome': 'Applied Outcome: Accurately mark high-displacement base formations and mitigation chains.',
      'genesis.std3Title': 'Pillar 03: Liquidity Sweeps & Trap Exploitation',
      'genesis.std3Desc': 'Unpack the 5 core retail liquidity traps: Swing pools, Double structure liquidity, Trendline traps, Range sweeps, and Inducement mechanics.',
      'genesis.std3Outcome': 'Applied Outcome: Detect stop-hunts, liquidity magnets, and inducement traps in advance.',
      'genesis.std4Title': 'Pillar 04: Precision Execution Scenarios (Scenarios 1, 2, 3)',
      'genesis.std4Desc': 'Understand high-probability scenario execution: Counter-Trend Exhaustion, Structure Refinement Pro-Trend, and Instant Momentum Expansion.',
      'genesis.std4Outcome': 'Applied Outcome: Confidently execute order scenarios with refined triggers and tight stops.',
      'genesis.std5Title': 'Pillar 05: Asymmetric Capital Allocation (0.5%–1.0% Rule)',
      'genesis.std5Desc': 'Defend trading capital through disciplined position sizing (0.5%–1.0%), dynamic break-even progression, and targeting asymmetric RR ≥ 1:3.',
      'genesis.std5Outcome': 'Applied Outcome: Safeguard capital longevity through mathematical asymmetric expectancy.',
      'genesis.quoteText': '"Trading success is not built on never taking a loss, but on unwavering discipline and defending your capital at all costs."',
      'genesis.quoteAuthor': '— SMC Genesis Institutional Blueprint • BlueX',
      'genesis.applyTelegramBtn': 'Message BlueX on Telegram (Direct DM: @Le_Bluue)',
      'genesis.communityTelegramBtn': 'Join Official Community Group (t.me/bluexacademy)',
      'genesis.announcementBadge': '🔥 Admissions Open',
      'genesis.announcementText': 'SMC Genesis Class — Master Gold (XAU/USD) Market Structure & S&D with BlueX',
      'genesis.announcementBtn': 'Enroll in Class via Telegram →',
      'genesis.spotlightBadge': '🎯 Official SMC Genesis Class',
      'genesis.spotlightTitle': 'Study Direct with BlueX: Simple Supply & Demand',
      'genesis.spotlightSub': 'Keep trading simple. Master high-probability Supply & Demand zones, clean BOS confirmations, and how to protect capital with lowkey discipline.',
      'genesis.spotlightStatus': '● Study Open • Direct DM Access',
      'genesis.spotlightPerk1Title': 'Direct 1-on-1 Mentorship',
      'genesis.spotlightPerk1Desc': 'Direct Telegram access to mentor Limeng Sovann (@Le_Bluue) for chart reviews, setup auditing, and practical feedback.',
      'genesis.spotlightPerk2Title': 'Pure S&D Playbook',
      'genesis.spotlightPerk2Desc': 'Clear mechanical rules for body-close BOS and iBOS, Supply & Demand base formations, and refined 3M limit entries.',
      'genesis.spotlightPerk3Title': 'Live Chart Analysis',
      'genesis.spotlightPerk3Desc': 'Analyze live Gold (XAU/USD) market structure before high-volume sessions. See how institutional zones are identified in real time.',
      'genesis.spotlightPerk4Title': 'BlueX Trader Community',
      'genesis.spotlightPerk4Desc': 'Lifetime access to our community group (t.me/bluexacademy) for daily chart setups, discussions, and ongoing growth.',
      'genesis.spotlightActionTitle': 'Ready to Master Institutional Trading?',
      'genesis.spotlightActionDesc': 'Limited seats per class intake to ensure high-conviction student execution and focused learning.',
      'genesis.spotlightActionBtn': '⚡ Inquire for Class: DM @Le_Bluue',
      'genesis.floatingCta': '⚡ Register Now - DM @Le_Bluue',
      'genesis.brokerBadge': 'Execution Speed & Raw Liquidity',
      'genesis.brokerTitle': 'Recommended Brokers for SMC Execution',
      'genesis.brokerDesc': 'Smart Money Concepts execution requires ultra-low latency, tightest raw spreads, deep order books, and zero artificial slippage. We recommend the following tier-1 regulated partners:',
      'genesis.brokerSuperfinNote': '#1 Primary Partner • Raw ECN Spreads • Ultra-Low Latency',
      'genesis.brokerTrenoNote': 'Partner • Raw Spreads • Ultra-Low Latency',
      'genesis.brokerGtcNote': 'Global Multi-Regulated • Institutional Liquidity',
      'genesis.brokerLirunexNote': 'Regulated STP Broker • Deep Forex & Gold Liquidity',
      'genesis.faqBadge': 'Frequently Asked Questions',
      'genesis.faqTitle': 'Everything You Need to Know About SMC Genesis',
      'genesis.faq1Q': 'What makes SMC Genesis fundamentally different from retail technical analysis?',
      'genesis.faq1A': 'Retail analysis relies on arbitrary chart patterns and retail trendlines that smart money routinely sweeps for liquidity. SMC Genesis teaches you how institutions actually move price, where stop loss pools accumulate, and how to execute strictly after liquidity sweeps into refined Supply & Demand zones.',
      'genesis.faq2Q': 'Can beginners learn SMC Genesis, or is prior experience required?',
      'genesis.faq2A': 'Beginners often excel faster because they start directly with clean institutional principles. SMC Genesis starts from the absolute bedrock of market liquidity and builds up step-by-step into advanced multi-timeframe execution.',
      'genesis.faq3Q': 'Which financial instruments work best with SMC Genesis?',
      'genesis.faq3A': 'SMC Genesis is a universal institutional Supply & Demand framework. It applies seamlessly to Gold (XAUUSD), major Forex pairs (EURUSD, GBPUSD, USDJPY), equity indices (US30, NAS100), and liquid cryptocurrencies (BTC, ETH).',
      'genesis.faq4Q': 'What kind of risk-to-reward ratios can I expect from this strategy?',
      'genesis.faq4A': 'SMC setups target asymmetric profiles starting from 1:3 up to 1:5+. Because entries are refined on lower timeframes at pristine imbalance zones, stop losses are tight and structural, maximizing your capital efficiency.',
      'genesis.faq5Q': 'How can I enroll in the class or contact BlueX directly?',
      'genesis.faq5A': 'To enroll in the class or ask questions, send a direct Telegram message (DM) to BlueX at @Le_Bluue. To join the public discussion and daily market outlooks, join our official Community Telegram group at t.me/bluexacademy.',
      'genesis.ctaTitle': 'Ready to Step Into the Institutional Flow?',
      'genesis.ctaSub': 'Stop donating retail liquidity to algorithms. Connect directly with BlueX or join our growing trader community.',

      // ========================================================
      // Gold Hedging Protocol (English)
      // ========================================================
      'hedging.heroBadge': 'Delta-Neutral Bullion & Treasury Architecture',
      'hedging.heroSubBadge': 'XAU/USD Physical Shop Integration',
      'hedging.heroTitle': 'Gold Hedging <span class="gold-accent">Protocol</span>',
      'hedging.heroDesc': 'Eliminate directional market exposure for jewelry stores, physical bullion vaults, and bullion custodians. Seamlessly translate Cambodian Damlung (តម្លឹង), Chi (ជី), and Grams into exact MT4/MT5 digital spot positions to lock in 100% of retail spread and fabrication margins.',
      'hedging.btnCalc': '⚡ Launch Hedging Calculator',
      'hedging.btnArch': 'Delta-Neutral Mechanics ➔',
      'hedging.ribbonDelta': 'Delta-Neutral Equilibrium',
      'hedging.ribbonConversion': 'Precision Standard Lot Conversion',
      'hedging.ribbonProfit': 'Retail Spread & Fabrication Margin Protected',
      'hedging.calcBadge': 'Real-Time Treasury Tool',
      'hedging.calcTitle': 'Physical-to-Digital <span class="gold-accent">Hedging Calculator</span>',
      'hedging.calcSubtitle': 'Calculate the exact mathematical counter-order, required initial margin, and safe fluctuation buffer required to keep your business delta-neutral.',
      'hedging.ribbonStep1Title': '1. Shop Counter Inflow',
      'hedging.ribbonStep1Sub': 'Customer exchanges physical gold at local counter rate',
      'hedging.ribbonStep2Title': '2. Open Hedge on MT5 (10s)',
      'hedging.ribbonStep2Sub': 'Place the exact Lot size calculated by the engine',
      'hedging.ribbonStep3Title': '3. Zero Price Risk',
      'hedging.ribbonStep3Sub': '100% of retail spread and fabrication profit secured',
      'hedging.assetSelectLabel': '1. Select Precious Metal',
      'hedging.metalGoldName': 'Gold (XAU/USD)',
      'hedging.metalSilverName': 'Silver (XAG/USD)',
      'hedging.btnRefresh': 'Refresh',
      'hedging.step1Label': '2. Physical Inventory Flow',
      'hedging.inputStep1Title': 'Physical Counter Inflow',
      'hedging.inputStep1Desc': 'Select shop inventory direction and exact physical weight',
      'hedging.dirBuyTitle': 'Shop Buys Metal',
      'hedging.dirBuySub': 'Inventory UP (+Weight) ➔ Need Digital SHORT',
      'hedging.dirSellTitle': 'Shop Sells Metal',
      'hedging.dirSellSub': 'Inventory DOWN (-Weight) ➔ Need Digital LONG',
      'hedging.presetsCaption': 'Quick Presets (Standard Sizes):',
      'hedging.fieldWeight': 'Physical Weight',
      'hedging.fieldUnit': 'Unit',
      'hedging.localRateLabel': '3. Cambodian Physical Shop Cash Price (Outside Digital)',
      'hedging.btnSyncSpot': 'Auto-Sync Spot',
      'hedging.damlungRateLabel': 'Local Cash / Damlung (USD / 1 Damlung)',
      'hedging.chiRateLabel': 'Equivalent per Chi (USD / 1 Chi)',
      'hedging.localRateHelp': 'Physical counter cash rate quoted in Cambodian shops. 1 Damlung = 10 Chi = 37.5g ≈ 1.20565 Troy Ounces.',
      'hedging.step2Label': '4. Physical Quantity & Unit',
      'hedging.shopPresetsTitle': 'Shop Standard Presets (Relatable Unit Sizes):',
      'hedging.inputStep2Title': 'Broker Capital & Safety Buffer',
      'hedging.inputStep2Desc': 'Set adequate equity buffer to guarantee zero stop-out risk',
      'hedging.paramSpot': 'Digital Spot Price ($/oz)',
      'hedging.paramLeverage': 'Broker Leverage',
      'hedging.accountBalanceLabel': '5. Your Broker Account Balance ($ USD Equity)',
      'hedging.btnAutoFillBalance': 'Auto-Fill Safe Target',
      'hedging.balanceHelperNote': 'How much to deposit: Enter your account equity to verify if your capital buffer safely covers adverse market swings or if more capital is needed.',
      'hedging.paramBuffer': 'Adverse Price Swing Buffer ($/oz)',
      'hedging.bufferHelp': 'Capital reserve held in broker equity to absorb market moves against your hedge without triggering a stop-out before physical inventory is settled.',
      'hedging.btnCopyOrder': 'Copy Trade',
      'hedging.cashCounterBadge': 'COUNTER CASH & LOCKED SPREAD PROFIT',
      'hedging.counterCashLabel': 'Physical Counter Cash Paid/Received:',
      'hedging.digitalSpotLabel': 'Digital Hedge Spot Value:',
      'hedging.lockedSpreadLabel': '🔒 Locked Counter Margin Profit:',
      'hedging.resBrokerLots': 'Standard Broker Lots',
      'hedging.resResidual': 'Unhedged Micro-Residual',
      'hedging.resNotional': 'Physical Inventory Value',
      'hedging.resMargin': 'Initial Margin Required',
      'hedging.stopOutRisk': 'Stop-Out Invalidation Spot',
      'hedging.safeCapBadge': 'RECOMMENDED BROKER CAPITAL',
      'hedging.safeCapTag': 'Zero Stop-Out Architecture',
      'hedging.healthStatusLabel': 'Account Capital Status:',
      'hedging.fastSopTitle': '⚡ 30-Second Cashier Action:',
      'hedging.fastStep1': 'Settle customer cash at shop counter',
      'hedging.fastStep2': 'Open broker app & place',
      'hedging.fastStep3': 'Market risk is eliminated. Retail spread profit is 100% secured.',
      'hedging.toggleDetails': '▼ Show Advanced Arithmetic & Residuals',
      'hedging.hideDetails': '▲ Hide Advanced Arithmetic',
      'hedging.userBalanceRow': 'Your Input Balance:',
      'hedging.capRowMargin': 'Initial Margin (Broker Lock):',
      'hedging.capRowBuffer': 'Adverse Swing Buffer (+$100/oz):',
      'hedging.balanceStatusLabel': 'Buffer Surplus / Shortfall:',
      'hedging.sopHeader': 'Practical Cashier Execution (How Every Shop Uses It)',
      'hedging.step1Title': 'Client Arrives at Shop Counter',
      'hedging.step1Desc': 'Weigh physical metal (Damlung/Chi) ➔ Pay/receive local counter cash.',
      'hedging.step2Title': 'Open Broker App on Phone/PC (10 Seconds)',
      'hedging.step2Desc': 'Place the exact digital hedge lot size displayed by the calculator.',
      'hedging.step3Title': 'Complete • Zero Gold Price Risk',
      'hedging.step3Desc': 'Whether gold moves $100-$300 up or down, your shop profit is 100% protected.',
      'hedging.proofTitle': 'Institutional Conversion Formulation',
      'hedging.simTitle': 'Market Crash Simulator: <span class="gold-accent">See How Hedging Protects Your Money</span>',
      'hedging.simSubtitle': 'What happens to your shop\'s capital if global gold prices move right now? Click any scenario below to run an instant real-time stress test on your physical inventory:',
      'hedging.balanceStatusLabel': 'Buffer Surplus / Shortfall:',
      'hedging.sopHeader': 'Practical Cashier Execution (How Every Shop Uses It)',
      'hedging.step1Title': 'Client Arrives at Shop Counter',
      'hedging.step1Desc': 'Weigh physical metal (Damlung/Chi) ➔ Pay/receive local counter cash.',
      'hedging.step2Title': 'Open Broker App on Phone/PC (10 Seconds)',
      'hedging.step2Desc': 'Place the exact digital hedge lot size displayed by the calculator.',
      'hedging.step3Title': 'Complete • Zero Gold Price Risk',
      'hedging.step3Desc': 'Whether gold moves $100-$300 up or down, your shop profit is 100% protected.',
      'hedging.proofTitle': 'Institutional Conversion Formulation',
      'hedging.archBadge': 'Dealer Principles',
      'hedging.archTitle': 'The Mechanics of <span class="gold-accent">Delta-Neutral Equilibrium</span>',
      'hedging.archSubtitle': 'Physical gold shops generate consistent profit from retail spreads, fabrication premiums, and minting markups. Holding naked directional risk gambles your business equity against global macroeconomic volatility.',
      'hedging.unhedgedTag': 'TRADITIONAL UNHEDGED SHOP',
      'hedging.unhedgedTitle': 'Naked Inventory Exposure',
      'hedging.unhedgedDesc': 'A shop buys 100 Damlung ($274,000) of gold from walk-in retail clients. Over the weekend, gold drops $120/oz on global macroeconomic news.',
      'hedging.hedgedTag': 'BLUEX DELTA-NEUTRAL PROTOCOL',
      'hedging.hedgedTitle': 'Pure Delta Equilibrium (Δ = 0)',
      'hedging.hedgedDesc': 'The shop logs 100 Damlung into BlueX Terminal and opens a 1.21 Lot XAU/USD digital short immediately upon receiving physical gold.',
      'hedging.protocolBadge': 'SOP Protocol',
      'hedging.protocolTitle': 'The 4-Step <span class="gold-accent">Dealer Operating SOP</span>',
      'hedging.protocolSubtitle': 'Mechanical procedures executed by cashiers, vault managers, and bullion treasurers to guarantee zero slippage and flawless balance.',
      'hedging.sop1Title': 'Physical Inflow & Verification',
      'hedging.sop1Desc': 'Weigh incoming jewelry or bullion bars on certified scales. Log exact Damlung, Chi, or grams into the shop register. Confirm purity (99.99% or 24K).',
      'hedging.sop2Title': 'Instant Counter-Order Execution',
      'hedging.sop2Desc': 'Open your dedicated hedging terminal (MT4/MT5). Execute the exact calculated Lot counter-order. If physical gold was bought, place a Market Short. If sold, place a Market Long.',
      'hedging.sop3Title': 'Physical Resale & Digital Unwind',
      'hedging.sop3Desc': 'When the physical gold is sold to retail customers or dispatched to a refinery, simultaneously close the corresponding digital position on MT4/MT5.',
      'hedging.sop4Title': 'Financing & Swap-Free Discipline',
      'hedging.sop4Desc': 'Bullion inventory cycles often span days or weeks. Standard retail accounts charge overnight swap fees that slowly erode profits. Always utilize a Swap-Free institutional account.',
      'hedging.matrixBadge': 'Conversion Matrix',
      'hedging.matrixTitle': 'Institutional <span class="gold-accent">Weight Standards</span>',
      'hedging.matrixSubtitle': 'Mathematical equivalence between traditional Cambodian gold units, metric mass, international Troy Ounces, and digital spot lots.',
      'hedging.colUnit': 'Gold Unit',
      'hedging.colKhmer': 'Traditional Name',
      'hedging.colGrams': 'Metric Grams',
      'hedging.colOunces': 'Troy Ounces (oz)',
      'hedging.colLots': 'MT4/MT5 Standard Lots',
      'hedging.colEquiv': 'Equivalence',
      'hedging.brokerBadge': '★ #1 Institutional Infrastructure Partner',
      'hedging.brokerTitle': 'Zero-Spread Execution via <span class="emerald-accent">SuperFin</span>',
      'hedging.brokerDesc': 'Hedging thin physical margins requires ultra-tight institutional conditions. SuperFin (#1 Primary Partner) provides raw ECN liquidity spreads (0.0 pips on XAU/USD), swap-free holding accounts, and sub-millisecond execution to ensure zero basis slippage on counter-orders.',
      'hedging.brokerCta': 'Open Institutional Account on SuperFin ➔',
      'hedging.faqBadge': 'Frequently Answered',
      'hedging.faqTitle': 'Institutional <span class="gold-accent">Hedging FAQ</span>',
      'hedging.q1Title': 'Why should our shop hedge when gold generally rises in the long term?',
      'hedging.q1Answer': 'As a gold retailer, your profit engine is the spread between your buying price and selling price plus fabrication markup. You are in the business of high-turnover retail trading, not long-term speculative investing. Sudden 3%–5% intra-week market drops can completely wipe out months of retail profits if your vault inventory remains unhedged.',
      'hedging.q2Title': 'What happens if gold spikes while we have an open Short hedge?',
      'hedging.q2Answer': 'If the gold spot price surges, your digital short position will show a floating loss. However, the physical gold in your shop\'s vault appreciates by the exact same dollar amount. That is why holding our recommended Safe Capital Buffer ($100/oz adverse reserve) is essential: it ensures your broker account comfortably absorbs the temporary digital drawdown while your physical bullion gains value.',
      'hedging.q3Title': 'How do we handle odd weights smaller than 0.01 lot (31.1g)?',
      'hedging.q3Answer': 'Standard MT4/MT5 brokers execute in minimum increments of 0.01 lot (1 Troy Ounce = 31.10g ≈ 0.83 Damlung). For fractional transactions below 1 Troy Ounce, the calculator identifies your exact unhedged micro-residual. You simply accumulate minor retail purchases until reaching the 0.01 lot threshold, maintaining over 98% portfolio hedging efficiency.',
      'hedging.q4Title': 'Can we hedge other metals like Silver or Platinum?',
      'hedging.q4Answer': 'Yes. The mathematical delta-neutral principles remain identical across Silver (XAG/USD) and Platinum (XPT/USD), adjusting only for standard contract sizes (5,000 oz per standard Silver lot). BlueX Terminal provides custom formulas for multi-metal treasury desks.',
      'hedging.floatingCta': 'Consult Treasury Setup • DM @Le_Bluue',

      // Real Phnom Penh Case Study (English)
      'hedging.caseBadge': '📍 REAL PHNOM PENH CASE STUDY',
      'hedging.caseTitle': 'How Heng Dara Jewelry (Phsar Thmey) Saved <span class="gold-accent">$3,375.00</span> Over a Weekend',
      'hedging.caseCol1Title': 'The Saturday Inflow',
      'hedging.caseCol1Desc': 'On Saturday afternoon, retail clients sold <strong>20 Damlung (750.00g)</strong> of gold jewelry to the shop. The cashier paid <strong>$96,000 USD</strong> physical cash at $4,800/Damlung. Spot was $3,948/oz.',
      'hedging.caseCol2Title': 'The 10-Second Action',
      'hedging.caseCol2Desc': 'Instead of praying gold wouldn\'t crash over Sunday, the treasurer opened BlueX Terminal and placed a <strong>0.24 Lot XAU/USD Short</strong> on MT5, locking in a $789.80 counter spread profit.',
      'hedging.caseCol3Title': 'The Monday Market Shock',
      'hedging.caseCol3Desc': 'Monday 6:00 AM: Global geopolitical news breaks, gold plunges <strong>-$140.00/oz</strong>. An unhedged shop lost $3,375 on inventory. Heng Dara shop\'s MT5 position gained +$3,360, neutralizing the drop completely. Net loss: <strong>$0.00</strong>.',

      // Crash & Rally Simulator (English)
      'hedging.simBadge': 'CRASH & RALLY SCENARIO SIMULATOR',
      'hedging.simTitle': 'Stress-Test Inventory vs. Digital Short',
      'hedging.simSubtitle': 'See what happens to a 10 Damlung jewelry purchase if market crashes -$100/oz vs surges +$100/oz.',
      'hedging.simShockLabel': 'Select Market Shock Move:',
      'hedging.simUnhedgedBadge': 'TRADITIONAL UNHEDGED SHOP (ហាងគ្មាន HEDGING)',
      'hedging.simUnhedgedTitle': 'Exposed Directional Loss',
      'hedging.simRowStockDeval': 'Physical Stock Devaluation:',
      'hedging.simRowDigitalProtect': 'Broker Digital Protection:',
      'hedging.simRowNetLoss': 'Net Market P&L:',
      'hedging.simHedgedBadge': 'BLUEX DELTA-NEUTRAL PROTOCOL (ហាងមាន HEDGING)',
      'hedging.simHedgedTitle': 'Protected Equilibrium Result',
      'hedging.simRowDigitalGain': 'MT5 Short Hedge Gain:',
      'hedging.simRowNetFluct': 'Net Market Fluctuation:',

      // Progressive 3-Step Navigation (English)
      'hedging.tab1': '1. Physical Counter Inflow',
      'hedging.tab2': '2. Broker Safety & Capital',
      'hedging.tab3': '3. Execution Ticket',
      'hedging.btnNextStep2': 'Next: Safety Buffer & Capital ➔',
      'hedging.btnBackStep1': '← Back to Counter Inflow',
      'hedging.btnNextStep3': 'View Execution Ticket ➔',

      // Footer
      'footer.copy': '© 2026 BlueX. Master Your Ego. Master Your Trades. All rights reserved.'
    },

    km: {
      // Nav
      'nav.home': 'ទំព័រដើម',
      'nav.about': 'អំពី BlueX',
      'nav.brokers': 'ឈ្មួញកណ្តាល',
      'nav.courses': 'វគ្គសិក្សា',
      'nav.genesis': '<span class="genesis-pulse-dot"></span> SMC Genesis <span class="nav-new-badge">ថ្មី</span>',
      'nav.hedging': 'Hedging<span class="nav-label-full"> មាស</span>',
      'nav.ib': '<span class="ib-pulse-dot"></span> ដៃគូ IB <span class="nav-vip-badge">VIP</span>',
      'nav.ibPartner': 'ផ្នែកដៃគូ IB VIP',
      'nav.games': '<span class="games-pulse-dot"></span> ហ្គេម <span class="nav-arcade-badge">ក្រក</span>',
      'nav.gamesTitle': 'BlueX Development Arcade • ក្រក Infinite 5-in-a-Row',
      'ib.pageTitle': 'ដៃគូ BlueX IB • កិច្ចសហការឈ្មួញកណ្តាលកម្រិតស្ថាប័ន',
      'ib.badge': 'កិច្ចសហការដៃគូ IB • ប្រព័ន្ធ Rebate កម្រិតខ្ពស់',
      'ib.title': 'ពង្រីកបណ្តាញអតិថិជន និងចំណូល Brokerage ជាមួយ <span class="gold-accent">BlueX IB Partner</span>',
      'ib.subtitle': 'សន្ទុះសាច់ប្រាក់ STP ផ្ទាល់, កម្រៃជើងសារ Rebate ចាប់ពី $6 ដល់ $11/Lot (អាចកើនឡើងបន្ថែមតាមបរិមាណ Volume ជាក់ស្តែង) និងប្រព័ន្ធទូទាត់កម្រៃជើងសារភ្លាមៗ។',
      'ib.calcHeading': 'ប្រព័ន្ធគណនាប្រាក់ចំណូល Rebate &amp; បរិមាណជួញដូរ',
      'nav.drawerBrand': 'បណ្តាញ BLUEX TERMINAL',
      'nav.spotlightDesc': 'ប្រព័ន្ធ Supply & Demand (S&D) ជាក់ស្តែង',
      'nav.drawerDm': 'ចុះឈ្មោះឥឡូវនេះ — ផ្ញើសារផ្ទាល់ (@Le_Bluue)',
      'nav.capital': 'យុទ្ធសាស្ត្រ',
      'nav.calculator': 'គណនា Lot',
      'nav.knowledge': 'ចំណេះដឹង',
      'nav.pillars': 'គោលការណ៍គ្រឹះ',
      'nav.media': 'មេឌា',
      'nav.faq': 'សំណួរ-ចម្លើយ',
      'nav.connect': 'ទំនាក់ទំនង',
      'nav.telegram': 'តេឡេក្រាម',
      'nav.register': 'ចុះឈ្មោះ',
      'nav.registerNow': 'ចុះឈ្មោះ',
      'nav.fx': 'FX',
      'nav.fxDrawer': 'ចលនា: បើក (ចុចដើម្បីផ្អាក)',
      'nav.fxDrawerOff': 'ចលនា: ផ្អាក (ចុចដើម្បីបើក)',

      // Hero
      'hero.hey': 'សួស្តី',
      'hero.imBluex': 'ខ្ញុំគឺ BlueX',
      'hero.roleMentor': 'វគ្គសិក្សា (បង្រៀនផ្ទាល់) & យុទ្ធសាស្ត្រផលប័ត្រ',
      'hero.sagfxPartner': '★ ដៃគូផ្លូវការ SuperFin',
      'hero.title': 'គ្រប់គ្រងអហំការ (Ego) របស់អ្នក។<br>គ្រប់គ្រងការជួញដូររបស់អ្នក។',
      'hero.subRole1': 'ការជួញដូរប្រកបដោយវិន័យ',
      'hero.subRole2': 'វគ្គសិក្សាផ្ទាល់',
      'hero.subRole3': 'យុទ្ធសាស្ត្រផលប័ត្រ',
      'hero.btnCourse': 'វគ្គសិក្សា (បង្រៀនផ្ទាល់)',
      'hero.btnCapital': 'យុទ្ធសាស្ត្រផលប័ត្រឯកជន ↗',
      'hero.offeringsTitle': 'សេវាកម្មចម្បង',
      'hero.offering1': 'វគ្គសិក្សា & ការបង្រៀនផ្ទាល់',
      'hero.offering2': 'យុទ្ធសាស្ត្រផលប័ត្រឯកជន (ចរចាលក្ខខណ្ឌបាន)',
      'hero.offering3': 'ឈ្មួញកណ្តាលដៃគូ SuperFin, Mega Fusion & GTC GO',
      'hero.offering4': 'ស្វែងយល់ពី Liquidity ស្ថាប័ន',
      'hero.offering5': 'យុទ្ធសាស្ត្រគ្រប់គ្រងហានិភ័យ',
      'hero.offering6': 'ចិត្តវិទ្យាជួញដូរ & ការគ្រប់គ្រង Ego',
      'hero.bioSnippet': 'ជា Trader និងគ្រូបង្វឹកផ្ទាល់ ដែលផ្តោតលើការកសាងវិន័យជួញដូរឱ្យមានប្រសិទ្ធភាពខ្ពស់ ការគ្រប់គ្រងហានិភ័យបែបស្ថាប័ន និងការការពារដើមទុនឱ្យគង់វង្សរយៈពេលវែង។',

      // About
      'about.mentorBadge': 'BlueX • គ្រូបង្វឹកជាន់ខ្ពស់',
      'about.availableTag': 'បើកទទួលការបង្វឹកផ្ទាល់',
      'about.signatureMotto': '"គ្រប់គ្រងអហំការរបស់អ្នក។<br><span>គ្រប់គ្រងការជួញដូររបស់អ្នក។</span>"',
      'about.signatureRole': 'Senior Trader & គ្រូបង្វឹកឯកជន',
      'about.leadText': 'ខ្ញុំជា Trader និងជាអ្នកបង្ហាត់បង្រៀនផ្ទាល់ ដែលជឿជាក់លើ<span style="color:var(--color-gold);">ការជួញដូរប្រកបដោយវិន័យម៉ឺងម៉ាត់</span> ការគ្រប់គ្រងហានិភ័យច្បាស់លាស់ និងការមើលឃើញទីផ្សារក្នុងរយៈពេលវែង។',
      'about.p1': 'ខ្ញុំជឿជាក់ថា <strong>ការជួញដូរដែលជោគជ័យ និងមានស្ថិរភាព គឺកើតចេញពីការអត់ធ្មត់ វិន័យ និងការសម្រេចចិត្តផ្អែកលើក្បួនច្បាប់</strong> — មិនមែនកើតចេញពីអារម្មណ៍ ឬការស្មាននោះឡើយ។ គោលដៅរបស់ខ្ញុំគឺបង្កើតតម្លៃពិតប្រាកដ និងយូរអង្វែង តាមរយៈ<strong>វិជ្ជាជីវៈ តម្លាភាព និងភាពស្មោះត្រង់</strong>។',
      'about.p2': 'មិនថាអ្នកជាវិនិយោគិន ឬជា Trader ដែលចង់កម្ចាត់បញ្ហាផ្លូវចិត្តដើម្បីសម្រេចបានលទ្ធផលថិតថេរនោះទេ <strong>ខ្ញុំស្វាគមន៍អ្នកដែលមានការគិតវែងឆ្ងាយ</strong> និងឱ្យតម្លៃខ្ពស់លើការគ្រប់គ្រងហានិភ័យ និងការការពារដើមទុន។',
      'about.sagfxNote': 'ដៃគូឈ្មួញកណ្តាលចម្បងតាមរយៈ <a href="https://my.superfin.global/register/Ab5h2LJcjG" target="_blank" rel="noopener noreferrer" style="color: #30cc8b; font-weight: 700; text-decoration: underline;">SuperFin</a> និងការសាកសួរភាពជាដៃគូស្ថាប័ន អាចសាកសួរបានតាមការស្នើសុំផ្ទាល់។',
      'about.btnExplore': 'ស្វែងយល់ពីវគ្គសិក្សា',

      // Study Course
      'course.badge': 'ទទួលចំនួនកំណត់ • បង្រៀនផ្ទាល់ (Live 1-on-1 / Group)',
      'course.title': 'វគ្គសិក្សាផ្ទាល់ជាមួយ BlueX:<br><span class="highlight">Interactive Live Teaching (បង្រៀនលើក្រាហ្វិកផ្ទាល់)</span>',
      'course.leadPitch': 'ការបង្រៀនផ្ទាល់តាមរយៈការចែករំលែកអេក្រង់ (Share Screen) ដោយយើងវិភាគរចនាសម្ព័ន្ធទីផ្សារជាក់ស្តែងជាមួយគ្នា។ គ្មានវីដេអូចាស់ថតទុកឡើយ — រាល់មេរៀនទាំងអស់គឺបង្រៀនផ្ទាល់ ផ្ទៀងផ្ទាត់លើក្រាហ្វិក Real-Time និងផ្តោតលើការអនុវត្តជាក់ស្តែង។',
      'course.standardsTitle': 'លក្ខខណ្ឌតម្រូវក្នុងការចូលរៀន',
      'course.standardsSub': 'យើងកំណត់ស្តង់ដារច្បាស់លាស់ ដើម្បីធានាថាអ្នករៀនពិតជាទទួលបានលទ្ធផលពិតប្រាកដ។',
      'course.std1Title': 'ផ្តល់អាទិភាពលើការការពារដើមទុនជាចម្បង',
      'course.std1Desc': 'ត្រូវតែប្តេជ្ញាគ្រប់គ្រងហានិភ័យយ៉ាងតឹងរ៉ឹង (0.5%–1.0% ក្នុងមួយ Trade)។ មិនទទួលអ្នកដែលចង់លេងល្បែង ឬរំពឹងចង់មានបានលឿនតាមសញ្ញា (Signals) ឡើយ។',
      'course.std2Title': 'ជួញដូរតាមក្បួនច្បាប់ច្បាស់លាស់',
      'course.std2Desc': 'រៀនពី Setup ស្ថាប័នពិតប្រាកដ៖ Liquidity Sweeps, Market Structure Shifts, និង Imbalances មិនមែនស្មានតាមចិត្តឡើយ។',
      'course.std3Title': 'កត់ត្រាកំណត់ហេតុ (Trade Journal) គ្រប់ Trade',
      'course.std3Desc': 'តាមដានស្ថិតិ និងប្រើប្រាស់ Checklist មុនចូលផ្សារ ដើម្បីលុបបំបាត់កំហុសផ្លូវចិត្ត និងការជួញដូរតាមអារម្មណ៍។',
      'course.std4Title': 'ប្តេជ្ញាចិត្តចូលរួមរៀន និងអនុវត្តផ្ទាល់',
      'course.std4Desc': 'ចូលរួមរៀនលើ Live Chart យ៉ាងសកម្ម កត់ត្រាមេរៀន និងអនុវត្តលើគណនី Demo/Simulation ឱ្យស្ទាត់ជំនាញសិន មុននឹងប្រើប្រាស់លុយពិត។',
      'course.liveBarTitle': 'វគ្គចែករំលែកអេក្រង់បង្រៀនផ្ទាល់ (Live Screen-Share)',
      'course.liveBarSub': 'វិភាគ និងអនុវត្តលើទីផ្សារជាក់ស្តែង',
      'course.bodyText': 'Trader ភាគច្រើនខាតបង់គណនី មិនមែនដោយសារពួកគេខ្វះការតាំងចិត្តនោះទេ ប៉ុន្តែដោយសារពួកគេមិនយល់ពីរបៀបដែលស្ថាប័នធំៗជួញដូរ (Supply & Demand) និងមិនអាចគ្រប់គ្រងអារម្មណ៍ភ័យខ្លាច លោភលន់ និង Ego របស់ខ្លួនបាន។ នៅក្នុងវគ្គសិក្សារបស់ខ្ញុំ អ្វីៗទាំងអស់ត្រូវបានបង្រៀនផ្ទាល់តាមរយៈការវិភាគក្រាហ្វិក Real-Time — គ្របដណ្តប់លើ Liquidity Sweeps, Supply & Demand Imbalances, សមាមាត្រចំណេញធៀបការខាត 1:3+ និង Checklist ត្រួតពិនិត្យមុនចូលផ្សារ។ អ្នកនឹងទទួលបានការបង្ហាត់បង្ហាញផ្ទាល់ដើម្បីបំបាត់ការស្ទាក់ស្ទើរ គ្រប់គ្រង Ego និងកសាងអាជីពជួញដូរដែលទទួលបានផលចំណេញយូរអង្វែង។',
      'course.card1Title': 'ការបង្រៀនផ្ទាល់ Interactive Live',
      'course.card1Desc': 'បង្រៀនផ្ទាល់លើក្រាហ្វិកជាក់ស្តែង យល់ដឹងពី Institutional Supply & Demand, Liquidity Sweeps និង Setup ដែលមានភាគរយឈ្នះខ្ពស់។',
      'course.card2Title': 'ការគ្រប់គ្រងហានិភ័យ Asymmetric 1:3+',
      'course.card2Desc': 'ការពារដើមទុនជាចម្បង ជាមួយសមាមាត្រចំណេញធៀបហានិភ័យយ៉ាងតិច 1:3 និងការគ្រប់គ្រង Drawdown យ៉ាងម៉ឺងម៉ាត់។',
      'course.card3Title': 'គ្រប់គ្រង Ego & ចិត្តវិទ្យាជួញដូរ',
      'course.card3Desc': 'កម្ចាត់ការជួញដូរបែបសងសឹកទីផ្សារ (Revenge Trading), FOMO, ការ Overtrade និងភាពភ័យខ្លាចពេលចូលផ្សារ។',
      'course.card4Title': 'វិភាគក្រាហ្វិកទីផ្សារជាក់ស្តែង',
      'course.card4Desc': 'វិភាគទីផ្សារផ្ទាល់ ពិនិត្យ Setup ជាមួយគ្នា និងសួរសំណួរដេញដោលផ្ទាល់មាត់ ដើម្បីពង្រឹងការអនុវត្តជាក់ស្តែង។',
      'course.btnEnroll': 'ចុះឈ្មោះ / ផ្ញើសារផ្ទាល់ទៅកាន់ BlueX (@Le_Bluue)',
      'course.btnInquire': 'ផ្ញើសំណួរសាកសួរខាងក្រោម',
      'course.genesisBannerTitle': '⚡ SMC GENESIS • BEYOND THE CHARTS — វគ្គសិក្សាស្ថាបត្យកម្មស្ថាប័នផ្លូវការ ➔',
      'course.genesisBannerSub': 'រៀនជួញដូរមាស (XAU/USD) ជាមួយប្រព័ន្ធ Supply & Demand (S&D) សុទ្ធសាធ, ការបញ្ជាក់ BOS ដោយតួទៀន, Liquidity Sweeps និងការគ្រប់គ្រងដើមទុនប្រកបដោយវិន័យ។',
      'course.genesisBannerBtn': 'ស្វែងយល់ SMC Genesis ➔',

      // Capital & Portfolio Strategy
      'capital.badge': 'យុទ្ធសាស្ត្រដើមទុន & ផលប័ត្រឯកជន • លក្ខខណ្ឌអាចចរចាបាន',
      'capital.title': 'យុទ្ធសាស្ត្រដើមទុន & ផលប័ត្រសម្រាប់ <span class="gold-accent">ដៃគូវិនិយោគ</span>',
      'capital.leadText': 'ការអនុវត្តជួញដូរផលប័ត្រជាប្រព័ន្ធ និងការគ្រប់គ្រងហានិភ័យយ៉ាងម៉ឺងម៉ាត់។ យើងអាចជួបពិភាក្សាចរចាលក្ខខណ្ឌផ្ទាល់ខ្លួន ដោយអនុលោមតាមច្បាប់ហិរញ្ញវត្ថុយ៉ាងតឹងរ៉ឹង — អតិថិជនរក្សាកម្មសិទ្ធិ ១០០% លើគណនីផ្ទាល់ខ្លួន គ្មានការប្រមូលប្រាក់រួមឡើយ។',
      'capital.p1Title': 'អតិថិជនកាន់កាប់គណនីផ្ទាល់ខ្លួន ១០០% (Segregated Custody)',
      'capital.p1Desc': 'ដើមទុនស្ថិតនៅក្នុងគណនីផ្ទាល់ខ្លួនរបស់អតិថិជននៅឯ Broker ស្ថាប័ន តាមរយៈប្រព័ន្ធ API, PAMM ឬ MAM។ គ្មានការប្រមូលលុយរួមឡើយ — អ្នកមានសិទ្ធិកាន់កាប់ និងដកប្រាក់គ្រប់ពេលវេលា។',
      'capital.p2Title': 'អាចចរចាកម្រិតហានិភ័យ & Drawdown បាន',
      'capital.p2Desc': 'កម្រិតហានិភ័យ កម្រិត Stop-Out និងគោលដៅប្រាក់ចំណេញ អាចជួបពិភាក្សាចរចាគ្នាជាលក្ខណៈឯកជន ដើម្បីឆ្លើយតបទៅនឹងគោលដៅការពារដើមទុនរបស់អ្នក។',
      'capital.p3Title': 'អនុលោមតាមច្បាប់ & បទដ្ឋាន SERC យ៉ាងតឹងរ៉ឹង',
      'capital.p3Desc': 'ធ្វើឡើងជាលក្ខណៈឯកជនជាមួយដៃគូដែលមានលក្ខណៈសម្បត្តិគ្រប់គ្រាន់ ដោយគោរពតាមបទប្បញ្ញត្តិហិរញ្ញវត្ថុ និងគោលការណ៍មិនកៀរគរទុនសាធារណៈរបស់និយ័តករមូលបត្រកម្ពុជា (SERC)។',
      'capital.btnInquire': 'សាកសួរតាម Telegram ផ្ទាល់ (@Le_Bluue) ↗',
      'capital.confidentialNote': 'ការពិគ្រោះយោបល់ឯកជន ១ ទល់នឹង ១',
      'capital.overlayBadge': 'ការគ្រប់គ្រងផលប័ត្រកំពុងដំណើរការ',
      'capital.targetModel': 'ម៉ូដែលគ្រប់គ្រងហានិភ័យ:',
      'capital.govTitle': 'រចនាសម្ព័ន្ធយុទ្ធសាស្ត្រផលប័ត្រឯកជន',
      'capital.govSub': 'ភ្ជាប់តាមរយៈ Direct API / PAMM / MAM',
      'capital.custodyLabel': 'ការកាន់កាប់គណនី',
      'capital.custodyVal': 'អតិថិជនកាន់កាប់ ១០០%',
      'capital.structureLabel': 'លក្ខខណ្ឌ',
      'capital.structureVal': 'ចរចាជាឯកជនទ្វេភាគី',
      'capital.riskGateLabel': 'កម្រិតការពារ',
      'capital.riskGateVal': 'កំណត់ Stop-Out ដាច់ខាត',
      'capital.propBadge': 'Prop Firm & យុទ្ធសាស្ត្រដើមទុន',
      'capital.propTag': 'រចនាសម្ព័ន្ធគណិតវិទ្យា',
      'capital.propChip1': '⚡ ប្រតិបត្តិការ High Watermark',
      'capital.propChip2': '🛡️ កំណត់ហានិភ័យថេរ',
      'capital.propChip3': '🎯 បែងចែកដើមទុនជាជំហាន',

      // Calculator
      'calc.badge': 'ការគ្រប់គ្រងហានិភ័យ • ការគណនាទំហំ Lot',
      'calc.title': 'កម្មវិធីគណនា <span class="gold-accent">ទំហំ Lot មាស & Forex</span>',
      'calc.desc': 'គណនាទំហំ Position របស់អ្នកតាមរូបមន្តច្បាស់លាស់ មុនពេលចូលផ្សារនីមួយៗ។ ការពារដើមទុនរបស់អ្នកដោយប្រកាន់ខ្ជាប់នូវច្បាប់ហានិភ័យ 0.5%–1.0% របស់ BlueX។',
      'calc.ruleLabel': 'ច្បាប់ BlueX ទី ០១',
      'calc.ruleVal': 'កុំប្រថុយលើសពី ១.០% ក្នុងមួយ Trade',
      'calc.pairLabel': 'ជ្រើសរើសគូរូបិយប័ណ្ណ / មាស',
      'calc.balanceLabel': 'សមតុល្យគណនី ($)',
      'calc.stopLossLabel': 'Stop Loss (Pips)',
      'calc.riskPercentLabel': 'ភាគរយហានិភ័យ (%)',
      'calc.riskCashLabel': 'ចំនួនទឹកប្រាក់ហានិភ័យ ($)',
      'calc.resultsTag': 'ទំហំ Lot ដែលត្រូវចូល',
      'calc.safeRisk': 'ហានិភ័យមានវិន័យ',
      'calc.lotsUnit': 'Standard Lots',
      'calc.cashRiskLabel': 'ការខាតបង់ជាសាច់ប្រាក់អតិបរមា',
      'calc.pipValLabel': 'តម្លៃក្នុង ១ Point / Pip',
      'calc.contractUnitsLabel': 'បរិមាណកិច្ចសន្យា',
      'calc.targetRewardLabel': 'គោលដៅចំណេញ ១:៣',
      'calc.mottoQuote': '«គ្រប់គ្រងអហំការរបស់អ្នក។ កុំប្រថុយដើមទុនលើសពីច្បាប់ដែលអ្នកបានកំណត់ឱ្យសោះ។» — BlueX',

      // Brokers Header
      'broker.sectionSubtitle': 'ដៃគូហេដ្ឋារចនាសម្ព័ន្ធ',
      'broker.sectionTitle': 'ដៃគូ <span class="italic">ឈ្មួញកណ្តាលផ្លូវការ</span>',

      // Brokers (GTC GO)
      'broker.tag': 'ឈ្មួញកណ្តាលដែលបានណែនាំ',
      'broker.title': 'ជួញដូរជាមួយ <span class="cyan-accent">GTC GO</span>',
      'broker.subDesc': 'ប្រព័ន្ធជួញដូរកម្រិតស្ថាប័ន មានសន្ទុះសាច់ប្រាក់ជ្រៅ ការបញ្ជូនបញ្ជា STP ល្បឿនលឿន និងឧបករណ៍វិភាគទាន់សម័យ។',
      'broker.trust1': '✓ គ្រប់គ្រងដោយអាជ្ញាប័ណ្ណ Tier-1',
      'broker.trust2': '✓ ដាក់ & ដកប្រាក់រហ័សទាន់ចិត្ត',
      'broker.trust3': '✓ សន្ទុះសាច់ប្រាក់ Interbank ផ្ទាល់',
      'broker.tier1Badge': 'គណនី Standard',
      'broker.tier1Chip': 'គ្មានកម្រៃជើងសារ (Zero Commission)',
      'broker.tier1Title': 'គណនី Standard STP',
      'broker.tier1Desc': 'ការអនុវត្តបញ្ជា STP ផ្ទាល់ទៅកាន់ទីផ្សារ ដោយគ្មានកម្រៃជើងសារបន្ថែម។ ស័ក្តិសមបំផុតសម្រាប់ Trader ដែលជួញដូរប្រចាំថ្ងៃ។',
      'broker.tier1Check1': 'គ្មានកម្រៃលើការដាក់ & ដកប្រាក់',
      'broker.tier1Check2': 'ការបញ្ជូនបញ្ជា STP ល្បឿនលឿនបំផុត',
      'broker.tier1Check3': 'ជួញដូរមាស, Forex និងសន្ទស្សន៍សកលពេញលេញ',
      'broker.tier2Badge': 'គណនី Spread ទាប',
      'broker.tier2Chip': 'Spread ដើមពីផ្សារ (Zero Markup)',
      'broker.tier2Title': 'គណនី Raw Spread Interbank',
      'broker.tier2Desc': 'Spread ដើមផ្ទាល់ពីទីផ្សារ Interbank ដោយគ្មានការបន្ថែម Markup ឡើយ។ ស័ក្តិសមសម្រាប់ Swing Trader និងការចូលផ្សារច្បាស់លាស់។',
      'broker.tier2Check1': 'Spread កម្រិតស្ថាប័នផ្ទាល់ពី Interbank',
      'broker.tier2Check2': 'គ្មានការបន្ថែម Markup លើ Spread ទីផ្សារឡើយ',
      'broker.tier2Check3': 'ភាពជាក់លាក់ខ្ពស់បំផុតសម្រាប់ Setup ស្ថាប័ន',
      'broker.registerBtn': 'Register here',

      // Brokers (LIRUNEX)
      'lirunex.tag': 'ឈ្មួញកណ្តាលដែលបានណែនាំ',
      'lirunex.title': 'ជួញដូរជាមួយ <span class="gold-accent">LIRUNEX</span>',
      'lirunex.subDesc': 'ឈ្មួញកណ្តាល STP/ECN សកលដែលគ្រប់គ្រងដោយអាជ្ញាប័ណ្ណអន្តរជាតិ ផ្តល់ជូន Spread ចាប់ពី 0.0 pips ការបញ្ជាទិញរហ័ស និងប្រព័ន្ធ MT4/MT5 ទំនើប។',
      'lirunex.trust1': '✓ គ្រប់គ្រងដោយអាជ្ញាប័ណ្ណ (CySEC & LFSA)',
      'lirunex.trust2': '✓ ដាក់ & ដកប្រាក់រហ័សទាន់ចិត្ត',
      'lirunex.trust3': '✓ សន្ទុះសាច់ប្រាក់ Interbank STP / ECN',
      'lirunex.tier1Badge': 'គណនី Standard',
      'lirunex.tier1Chip': 'គ្មានកម្រៃជើងសារ (Zero Commission)',
      'lirunex.tier1Title': 'គណនី Standard STP',
      'lirunex.tier1Desc': 'ការអនុវត្តបញ្ជា STP ផ្ទាល់ទៅកាន់ទីផ្សារ ដោយគ្មានកម្រៃជើងសារបន្ថែម។ ស័ក្តិសមបំផុតសម្រាប់ Trader ដែលជួញដូរប្រចាំថ្ងៃ។',
      'lirunex.tier1Check1': 'គ្មានកម្រៃលើការដាក់ & ដកប្រាក់',
      'lirunex.tier1Check2': 'ការបញ្ជូនបញ្ជា STP ល្បឿនលឿន',
      'lirunex.tier1Check3': 'ជួញដូរមាស (XAU/USD), Forex & សន្ទស្សន៍ពេញលេញ',
      'lirunex.tier2Badge': 'គណនី Spread ទាប',
      'lirunex.tier2Chip': 'Raw ចាប់ពី 0.0 Pips',
      'lirunex.tier2Title': 'គណនី Prime ECN Interbank',
      'lirunex.tier2Desc': 'Spread ផ្ទាល់ពីទីផ្សារ Interbank ចាប់ពី 0.0 pips និងសន្ទុះសាច់ប្រាក់កម្រិតស្ថាប័ន។ ស័ក្តិសមសម្រាប់ការចូលផ្សារច្បាស់លាស់ និងការជួញដូរ Swing។',
      'lirunex.tier2Check1': 'Spread ផ្ទាល់ពី Interbank ចាប់ពី 0.0 pips',
      'lirunex.tier2Check2': 'សន្ទុះសាច់ប្រាក់ ECN ផ្ទាល់ & ជម្រៅទីផ្សារជ្រៅ',
      'lirunex.tier2Check3': 'ភាពជាក់លាក់ខ្ពស់បំផុតសម្រាប់ Setup ស្ថាប័ន',

      // SuperFin Broker (#1 Primary Partner)
      'superfin.tag': '★ ឈ្មួញកណ្តាលដៃគូកំពូលលេខ #១',
      'superfin.title': 'ជួញដូរជាមួយ <span class="emerald-accent">SUPERFIN</span>',
      'superfin.subDesc': 'ឈ្មួញកណ្តាល ECN/STP សកលលំដាប់កំពូល ផ្តល់ជូន Raw Spread ចាប់ពី 0.0 pips ការប្រតិបត្តិការ MT5 ល្បឿនលឿនបំផុត សន្ទុះសាច់ប្រាក់ជ្រៅលើមាស (XAU/USD), Forex & សន្ទស្សន៍ និងការដាក់/ដកប្រាក់រហ័សទាន់ចិត្ត។',
      'superfin.trust1': '✓ ប្រព័ន្ធ Global ECN / MT5',
      'superfin.trust2': '✓ ដាក់ & ដកប្រាក់រហ័សទាន់ចិត្ត',
      'superfin.trust3': '✓ សន្ទុះសាច់ប្រាក់ Interbank ដើម',
      'superfin.tier1Badge': 'គណនី Standard',
      'superfin.tier1Chip': 'គ្មានកម្រៃជើងសារ (Zero Commission)',
      'superfin.tier1Title': 'គណនី Standard ECN',
      'superfin.tier1Desc': 'ការអនុវត្តបញ្ជា ECN ផ្ទាល់ទៅកាន់ទីផ្សារដោយគ្មានកម្រៃជើងសារ។ ស័ក្តិសមបំផុតសម្រាប់ Trader ជួញដូរប្រចាំថ្ងៃ និងការគ្រប់គ្រងដើមទុនប្រកបដោយវិន័យ។',
      'superfin.tier1Check1': 'ការដាក់ & ដកប្រាក់រហ័ស និងគ្មានភាពស្មុគស្មាញ',
      'superfin.tier1Check2': 'ការបញ្ជូនបញ្ជា MT5 កម្រិតស្ថាប័នល្បឿនលឿនបំផុត',
      'superfin.tier1Check3': 'ជួញដូរមាស (XAU/USD), Forex, សន្ទស្សន៍ & ទំនិញពេញលេញ',
      'superfin.tier2Badge': 'គណនី Raw ECN',
      'superfin.tier2Chip': 'Raw ចាប់ពី 0.0 Pips',
      'superfin.tier2Title': 'គណនី Raw Spread ECN Pro',
      'superfin.tier2Desc': 'Spread ផ្ទាល់ពីទីផ្សារ Interbank ចាប់ពី 0.0 pips និងសន្ទុះសាច់ប្រាក់ស្ថាប័នជ្រៅ។ បង្កើតឡើងសម្រាប់ការជួញដូរមាស XAU/USD, ចំណុចចូល SMC និង Stop-Loss តូចបំផុត។',
      'superfin.tier2Check1': 'Spread ផ្ទាល់ពី Interbank ចាប់ពី 0.0 pips លើ XAU/USD & FX',
      'superfin.tier2Check2': 'ជម្រៅទីផ្សារ ECN ផ្ទាល់ & សន្ទុះសាច់ប្រាក់ស្ថាប័ន',
      'superfin.tier2Check3': 'ភាពជាក់លាក់ខ្ពស់បំផុតសម្រាប់ Stop-Loss តូច & ការ Hedging',

      // Mega Fusion Broker
      'treno.tag': 'ឈ្មួញកណ្តាលដែលបានណែនាំ',
      'treno.title': 'ជួញដូរជាមួយ <span class="cyan-accent">MEGA FUSION</span>',
      'treno.subDesc': 'ឈ្មួញកណ្តាលពហុទ្រព្យសកម្មជំនាន់ថ្មី ដំណើរការលើ MetaTrader 5 (MT5) ជាមួយល្បឿនបញ្ជូនបញ្ជាលឿនបំផុត Spread ស្តើងពីទីផ្សារ និងការដាក់/ដកប្រាក់រហ័សទាន់ចិត្ត។',
      'treno.trust1': '✓ ដំណើរការលើ MetaTrader 5 (MT5)',
      'treno.trust2': '✓ ដាក់ & ដកប្រាក់រហ័សទាន់ចិត្ត',
      'treno.trust3': '✓ សន្ទុះសាច់ប្រាក់ Interbank ជ្រៅ',
      'treno.tier1Badge': 'គណនី Standard',
      'treno.tier1Chip': 'គ្មានកម្រៃជើងសារ (Zero Commission)',
      'treno.tier1Title': 'គណនី Standard MT5',
      'treno.tier1Desc': 'ការអនុវត្តបញ្ជាផ្ទាល់ទៅកាន់ទីផ្សារដោយគ្មានកម្រៃជើងសារ។ ស័ក្តិសមបំផុតសម្រាប់អ្នកជួញដូរប្រចាំថ្ងៃ និងការគ្រប់គ្រងហានិភ័យប្រកបដោយវិន័យ។',
      'treno.tier1Check1': 'គ្មានកម្រៃលើការដាក់ & ដកប្រាក់',
      'treno.tier1Check2': 'ការបញ្ជូនបញ្ជា MT5 ល្បឿនលឿនបំផុត',
      'treno.tier1Check3': 'ជួញដូរមាស (XAU/USD), Forex, សន្ទស្សន៍ & ទំនិញពេញលេញ',
      'treno.tier2Badge': 'គណនី Spread ទាប',
      'treno.tier2Chip': 'Raw ចាប់ពី 0.0 Pips',
      'treno.tier2Title': 'គណនី Raw Spread ECN',
      'treno.tier2Desc': 'Spread ផ្ទាល់ពីទីផ្សារ Interbank ចាប់ពី 0.0 pips និងជម្រៅទីផ្សារជ្រៅ។ បង្កើតឡើងសម្រាប់ Scalper, ការជួញដូរតាមប្រព័ន្ធ Algo និងចំណុចចូលច្បាស់លាស់។',
      'treno.tier2Check1': 'Spread ផ្ទាល់ពី Interbank ចាប់ពី 0.0 pips',
      'treno.tier2Check2': 'សន្ទុះសាច់ប្រាក់កម្រិតស្ថាប័ន & ជម្រៅទីផ្សារ',
      'treno.tier2Check3': 'ភាពជាក់លាក់ខ្ពស់បំផុតសម្រាប់ Stop-Loss តូចបំផុត',

      // Knowledge & Must-Read Books
      'knowledge.badge': 'ចំណេះដឹងពិតពីទីផ្សារ • បណ្ណាល័យសៀវភៅល្អៗ',
      'knowledge.title': 'ចំណេះដឹងដែលខ្ញុំបានរៀន & <span class="gold-accent">សៀវភៅល្អៗគួរអាន</span>',
      'knowledge.subDesc': 'គោលការណ៍ទីផ្សារដែលឆ្លងកាត់ការអនុវត្តផ្ទាល់ ចិត្តវិទ្យាពិត និងសៀវភៅល្បីៗលើពិភពលោកស្តីពីការជួញដូរ លុយកាក់ និងការគ្រប់គ្រងចិត្ត។',
      'knowledge.tabAll': 'ទាំងអស់',
      'knowledge.tabLessons': 'មេរៀនដែលបានរៀន',
      'knowledge.tabBooks': 'សៀវភៅពេញនិយម',
      'knowledge.lessonsHeading': 'មេរៀនគ្រឹះដែលខ្ញុំបានរៀនពីទីផ្សារជាក់ស្តែង',
      'knowledge.booksHeading': 'សៀវភៅពេញនិយមបំផុត៖ ការជួញដូរ លុយកាក់ & ចិត្តវិទ្យា',
      'knowledge.openPageBtn': 'ចូលមើលទំព័របណ្ណាល័យពេញលេញ ↗',

      // Lessons Khmer
      'knowledge.l1Tag': 'ទម្រង់ទីផ្សារ & Liquidity',
      'knowledge.l1Title': 'ការបោសសម្អាត Liquidity សំខាន់ជាង Pattern',
      'knowledge.l1Text': 'Trader ទូទៅតែងចាំ Chart Pattern បែបស្តង់ដារ ប៉ុន្តែស្ថាប័នធនាគារធំៗមើលឃើញ Pattern ទាំងនោះជាកន្លែង Stop Loss របស់គេ។ កុំប្រញាប់ចូលផ្សាររហូតដល់ទីផ្សារបោសសម្អាត Liquidity រួចរាល់ ហើយ Supply & Demand បញ្ជាក់ច្បាស់លាស់។',
      'knowledge.l1Rule': '«រង់ចាំទីផ្សារ Sweep Liquidity សិនមុននឹងចូលបញ្ជា។ បើគ្មានការ Sweep ទេ អ្នកហើយគឺជា Liquidity របស់ទីផ្សារ។»',

      'knowledge.l2Tag': 'ការគ្រប់គ្រងហានិភ័យ & ការរស់រាន',
      'knowledge.l2Title': 'ការការពារដើមទុន គឺជាជីវិតតែមួយគត់របស់អ្នក',
      'knowledge.l2Text': 'Trader ដែលមាន Win Rate ត្រឹម 40% ជាមួយសមាមាត្រ Risk-to-Reward 1:3 អាចបង្កើតប្រាក់ចំណេញបានច្រើនជាង Scalper ដែលមាន Win Rate 90% តែគ្មាន Stop Loss។ គណនាទំហំ Lot Size ជាក់លាក់ជានិច្ច មិនលើសពី 1% ទៅ 2% ក្នុង ១ Trade ឡើយ។',
      'knowledge.l2Rule': '«កំណត់ហានិភ័យរបស់អ្នកឱ្យច្បាស់លាស់ មុនពេលគិតដល់ប្រាក់ចំណេញ។ ការពារដើមទុនជាចម្បង។»',

      'knowledge.l3Tag': 'ចិត្តវិទ្យា & ការគ្រប់គ្រងអហំការ',
      'knowledge.l3Title': 'អហំការ (Ego) គឺជាអ្នកបំផ្លាញគណនីធំបំផុត',
      'knowledge.l3Text': 'ទីផ្សារមិនដែលចាំអ្នក ឬខ្វល់ពីអារម្មណ៍អ្នកឡើយ។ ការខាតបង់គឺជាថ្លៃដើមអាជីវកម្ម មិនមែនជាការប្រមាថលើខ្លួនអ្នកទេ។ ការជួញដូរបែបសងសឹក គឺជាការចង់ឈ្នះទីផ្សារ។ Trader អាជីពជួញដូរលើប្រូបាប៊ីលីតេ ដោយគ្មានអារម្មណ៍លោភលន់ ឬភ័យខ្លាច។',
      'knowledge.l3Rule': '«គ្រប់គ្រងអហំការរបស់អ្នក។ បើការខាតធ្វើឱ្យអ្នកខឹង មានន័យថាទំហំ Lot របស់អ្នកធំជ្រុលហួសកម្រិត។»',

      'knowledge.l4Tag': 'វិន័យ & ទម្លាប់ប្រចាំថ្ងៃ',
      'knowledge.l4Title': 'ភាពស្ថិតស្ថេរកើតចេញពីទម្លាប់រៀបចំទុកជាមុន',
      'knowledge.l4Text': 'ការជួញដូរគឺជាកីឡាផ្លូវចិត្តកម្រិតខ្ពស់។ ភាពជោគជ័យមិនមែនកើតឡើងពេលកំពុងចុច Trade ទេ គឺកើតចេញពីការវិភាគទុកជាមុន ការកត់ត្រា Journal គ្រប់ Trade និងការប្រកាន់ខ្ជាប់នូវច្បាប់របស់ខ្លួនយ៉ាងម៉ឺងម៉ាត់។',
      'knowledge.l4Rule': '«Trade ណាដែលចូលខុសពីផែនការ គឺជា Trade ខាត ទោះបីជាទទួលបានប្រាក់ចំណេញក៏ដោយ។ ដំណើរការត្រឹមត្រូវសំខាន់ជាងអ្វីៗទាំងអស់។»',

      // Books Khmer
      'knowledge.b1Genre': 'ចិត្តវិទ្យា & ប្រូបាប៊ីលីតេ',
      'knowledge.b1Title': 'Trading in the Zone',
      'knowledge.b1Author': 'និពន្ធដោយ Mark Douglas',
      'knowledge.b1Desc': 'សៀវភៅគ្រឹះដ៏ល្បីល្បាញបំផុតលើពិភពលោកស្តីពីការលុបបំបាត់ការភ័យខ្លាច ការទទួលយកហានិភ័យ និងការគិតលើប្រូបាប៊ីលីតេ។',
      'knowledge.b1Quote': '«នៅពេលដែលអ្នកទទួលយកហានិភ័យដោយស្មោះស្ម័គ្រ ចិត្តរបស់អ្នកនឹងមានសេចក្តីស្ងប់ចំពោះគ្រប់លទ្ធផល។»',
      'knowledge.b1Why': 'ចាំបាច់សម្រាប់៖ ការលុបបំបាត់ការភ័យខ្លាច និងការស្ទាក់ស្ទើរពេលចូលផ្សារ។',

      'knowledge.b2Genre': 'ផ្នត់គំនិតលុយកាក់',
      'knowledge.b2Title': 'The Psychology of Money',
      'knowledge.b2Author': 'និពន្ធដោយ Morgan Housel',
      'knowledge.b2Desc': 'មេរៀនមិនចេះចាស់ស្តីពីឥរិយាបថក្នុងការគ្រប់គ្រងលុយ ភាពរាបទាប និងការបង្កើតទ្រព្យសម្បត្តិដោយនិរន្តរភាព។',
      'knowledge.b2Quote': '«ការជោគជ័យជាមួយលុយ អាស្រ័យលើភាពឆ្លាតវៃបន្តិចបន្តួចប៉ុណ្ណោះ តែអាស្រ័យលើឥរិយាបថរបស់អ្នកស្ទើរតែទាំងស្រុង។»',
      'knowledge.b2Why': 'ចាំបាច់សម្រាប់៖ ការរក្សាដើមទុន និងការគ្រប់គ្រងទ្រព្យសម្បត្តិដោយមិនលោភលន់។',

      'knowledge.b3Genre': 'ការគ្រប់គ្រងអារម្មណ៍',
      'knowledge.b3Title': 'The Disciplined Trader',
      'knowledge.b3Author': 'និពន្ធដោយ Mark Douglas',
      'knowledge.b3Desc': 'ពន្យល់លម្អិតអំពីជំនឿផ្ទៃក្នុងដែលធ្វើឱ្យ Trader បរាជ័យ និងវិធីសាស្ត្រកសាងវិន័យផ្លូវចិត្តរឹងមាំក្នុងការជួញដូរ។',
      'knowledge.b3Quote': '«កំហុស ៩៥% ក្នុងការជួញដូរកើតចេញពីការភ័យខ្លាច—ខ្លាចខុស ខ្លាចបាត់បង់លុយ និងខ្លាចខកខានឱកាស (FOMO)។»',
      'knowledge.b3Why': 'ចាំបាច់សម្រាប់៖ ការបញ្ឈប់ការជួញដូរតាមអារម្មណ៍ និងការ Overtrade។',

      'knowledge.b4Genre': 'ប្រវត្តិទីផ្សារ & Tape Reading',
      'knowledge.b4Title': 'Reminiscences of a Stock Operator',
      'knowledge.b4Author': 'និពន្ធដោយ Edwin Lefèvre',
      'knowledge.b4Desc': 'ជីវប្រវត្តិបែបប្រលោមលោករបស់ស្តេចជួញដូរ Jesse Livermore បង្ហាញពីការអត់ធ្មត់ក្នុងការរង់ចាំឱកាស និងការបណ្តោយឱ្យចំណេញរត់ទៅមុខ។',
      'knowledge.b4Quote': '«វាមិនមែនជាការគិតច្រើនរបស់ខ្ញុំដែលរកលុយបានច្រើននោះទេ ប៉ុន្តែគឺការចេះអង្គុយរង់ចាំដោយអត់ធ្មត់។»',
      'knowledge.b4Why': 'ចាំបាច់សម្រាប់៖ ការបណ្តុះការអត់ធ្មត់ខ្ពស់ និងការមិនប្រញាប់កាត់ចំណេញ។',

      'knowledge.b5Genre': 'យុទ្ធសាស្ត្រស្ថាប័នកំពូល',
      'knowledge.b5Title': 'Market Wizards',
      'knowledge.b5Author': 'និពន្ធដោយ Jack D. Schwager',
      'knowledge.b5Desc': 'កិច្ចសម្ភាសន៍ជាក់ស្តែងជាមួយកំពូល Trader និងអ្នកគ្រប់គ្រងមូលនិធិធំៗលើពិភពលោក ដែលសុទ្ធសឹងប្រកាន់ខ្ជាប់នូវការគ្រប់គ្រងហានិភ័យ។',
      'knowledge.b5Quote': '«ការគ្រប់គ្រងហានិភ័យ គឺជាកត្តាសំខាន់បំផុតដែលកំពូល Trader ទាំងអស់ប្រកាន់ខ្ជាប់ដូចគ្នា។»',
      'knowledge.b5Why': 'ចាំបាច់សម្រាប់៖ ការយល់ដឹងពីផ្នត់គំនិតរបស់ Trader អាជីពកំពូល ១%។',

      'knowledge.b6Genre': 'ទម្លាប់ & វិន័យ',
      'knowledge.b6Title': 'Atomic Habits',
      'knowledge.b6Author': 'និពន្ធដោយ James Clear',
      'knowledge.b6Desc': 'ការកសាងប្រព័ន្ធទម្លាប់តូចៗ ១% ជារៀងរាល់ថ្ងៃ ដែលជួយបង្កើតវិន័យជាប់លាប់ក្នុងការរៀបចំផែនការ និងការកត់ត្រា Journal។',
      'knowledge.b6Quote': '«អ្នកមិនអាចឈានដល់កម្រិតនៃគោលដៅរបស់អ្នកទេ ប៉ុន្តែអ្នកនឹងធ្លាក់មកត្រឹមកម្រិតនៃប្រព័ន្ធទម្លាប់របស់អ្នក។»',
      'knowledge.b6Why': 'ចាំបាច់សម្រាប់៖ ការបង្កើតទម្លាប់ត្រៀមខ្លួនមុនទីផ្សារបើក និងការកត់ត្រាទិន្នន័យ។',

      'knowledge.b7Genre': 'ការសម្រេចចិត្តក្រោមសម្ពាធ',
      'knowledge.b7Title': 'Thinking, Fast and Slow',
      'knowledge.b7Author': 'និពន្ធដោយ Daniel Kahneman',
      'knowledge.b7Desc': 'ការស្រាវជ្រាវកម្រិតរង្វាន់ណូបែលអំពីការគិតបែបអារម្មណ៍ទាន់ហន់ (System 1) និងការគិតបែបវិភាគស៊ីជម្រៅ (System 2) ក្នុងទីផ្សារ។',
      'knowledge.b7Quote': '«មនុស្សយើងច្រើនតែវាយតម្លៃខ្ពស់លើការយល់ដឹងរបស់ខ្លួន ហើយវាយតម្លៃទាបលើតួនាទីនៃប្រូបាប៊ីលីតេ។»',
      'knowledge.b7Why': 'ចាំបាច់សម្រាប់៖ ការដឹងទាន់នូវភាពលំអៀងនៃការគិត និងការបញ្ឈប់ការភ្នាល់ដោយងងឹតងងល់។',

      'knowledge.b8Genre': 'Margin of Safety',
      'knowledge.b8Title': 'The Intelligent Investor',
      'knowledge.b8Author': 'និពន្ធដោយ Benjamin Graham',
      'knowledge.b8Desc': 'សៀវភៅគ្រឹះដ៏ល្បីស្តីពីការវិនិយោគដោយវិន័យ ការមិនតក់ស្លុតតាមទីផ្សារ (Mr. Market) និងការការពារហានិភ័យជាចម្បង។',
      'knowledge.b8Quote': '«ខ្លឹមសារនៃការគ្រប់គ្រងការវិនិយោគ គឺជាការគ្រប់គ្រងហានិភ័យ មិនមែនជាការគ្រប់គ្រងប្រាក់ចំណេញនោះទេ។»',
      'knowledge.b8Why': 'ចាំបាច់សម្រាប់៖ ការយល់ដឹងពីតម្លៃហានិភ័យ និងការជួញដូរបែប Swing Trading។',

      // Pillars
      'knowledge.readingTag': 'លំដាប់លំដោយដែលបានណែនាំ',
      'knowledge.readingTitle': 'លំដាប់លំដោយនៃការអានសៀវភៅណែនាំដោយ BlueX',
      'knowledge.readingDesc': 'របៀបរៀបចំការអានរបស់អ្នក ដើម្បីការផ្លាស់ប្តូរផ្នត់គំនិតចិត្តសាស្ត្រជួញដូរឱ្យមានប្រសិទ្ធភាពខ្ពស់បំផុត។',
      'knowledge.readingBtn': 'វគ្គសិក្សាគ្រូបង្វឹកផ្ទាល់ ↗',
      'knowledge.step1Num': 'ជំហាន ០១ • គ្រឹះដំបូង',
      'knowledge.step1Title': 'ចិត្តសាស្ត្រ & ការគ្រប់គ្រងហានិភ័យ',
      'knowledge.step1Desc': 'ចាប់ផ្តើមជាមួយសៀវភៅ <strong>Trading in the Zone</strong> និង <strong>The Psychology of Money</strong> ដើម្បីគ្រប់គ្រង Ego និងបង្កើតផ្នត់គំនិតទទួលស្គាល់ហានិភ័យ។',
      'knowledge.step2Num': 'ជំហាន ០២ • ទម្លាប់ប្រចាំថ្ងៃ',
      'knowledge.step2Title': 'វិន័យប្រតិបត្តិការប្រចាំថ្ងៃ',
      'knowledge.step2Desc': 'អានសៀវភៅ <strong>Atomic Habits</strong> ដើម្បីកសាងទម្លាប់កត់ត្រា Journal ពិនិត្យក្រាហ្វ និងរៀបចំផែនការមុនពេលទីផ្សារបើក។',
      'knowledge.step3Num': 'ជំហាន ០៣ • បទពិសោធន៍ទីផ្សារ',
      'knowledge.step3Title': 'ប្រវត្តិសាស្ត្រ & ការអានទីផ្សារ',
      'knowledge.step3Desc': 'សិក្សាសៀវភៅ <strong>Reminiscences of a Stock Operator</strong> ដើម្បីរៀនពីភាពអត់ធ្មត់ក្នុងការកាន់កាប់ Position ដែលកំពុងចំណេញ។',
      'knowledge.step4Num': 'ជំហាន ០៤ • ភាពស្ទាត់ជំនាញ',
      'knowledge.step4Title': 'ផ្នត់គំនិតកំពូលស្ថាប័ន',
      'knowledge.step4Desc': 'ស្វែងយល់ស៊ីជម្រៅពី <strong>Market Wizards</strong> និង <strong>Thinking, Fast and Slow</strong> ដើម្បីគិតប្រកបដោយភាពច្បាស់លាស់តាមបែបស្ថិតិនៃស្ថាប័ន Hedge Fund។',
      'knowledge.booksHeading': 'សៀវភៅដែលត្រូវតែអាន៖ ការជួញដូរ លុយកាក់ & ចិត្តសាស្ត្រ',
      'knowledge.booksCount': '៨ សៀវភៅបុរាណជ្រើសរើស',
      'knowledge.lessonsCount': '៤ គ្រឹះសំខាន់',
      'knowledge.filterAll': '📚 ធនធានទាំងអស់',
      'knowledge.filterLessons': '🧠 មេរៀនទីផ្សារពិត',
      'knowledge.filterBooks': '📖 សៀវភៅល្បីៗ',
      'genesis.commTag': 'បណ្តាញទំនាក់ទំនងផ្ទាល់ផ្លូវការ',
      'genesis.commTitle': 'ភ្ជាប់ទំនាក់ទំនងជាមួយ BlueX តាម Telegram',
      'genesis.commDesc': 'ជ្រើសរើសបណ្តាញដែលស័ក្តិសមនឹងគោលដៅរបស់អ្នក៖ ផ្ញើសារផ្ទាល់ជាមួយ BlueX តាម Telegram (@Le_Bluue) សម្រាប់ការសាកសួរព័ត៌មានវគ្គសិក្សា ឬចូលរួមក្រុមសហគមន៍សកម្មសម្រាប់កិច្ចសហការទីផ្សារប្រចាំថ្ងៃ។',
      'genesis.dmBadge': '⚡ ទំនាក់ទំនងផ្ទាល់តាម Telegram',
      'genesis.dmTitle': 'ផ្ញើសារផ្ទាល់តាម Telegram',
      'genesis.dmDesc': 'ទាក់ទងផ្ទាល់ទៅកាន់ BlueX តាម Telegram សម្រាប់ការសាកសួរវគ្គសិក្សា ការពិភាក្សា Setup គំនូសតារាង និងមតិកែលម្អផ្ទាល់ខ្លួន។',
      'genesis.dmBtn': 'ផ្ញើសារផ្ទាល់ទៅ BlueX: @Le_Bluue ↗',
      'genesis.groupBadge': '👥 សហគមន៍ពាណិជ្ជករផ្លូវការ',
      'genesis.groupTitle': 'ក្រុមសហគមន៍ជួញដូរ BlueX',
      'genesis.groupDesc': 'ចូលរួមជាមួយពាណិជ្ជកររាប់រយនាក់ក្នុងក្រុមសាធារណៈរបស់យើង។ ពិភាក្សាអំពីរចនាសម្ព័ន្ធទីផ្សារ តាមដានការវិភាគទិសដៅស្ថាប័នប្រចាំថ្ងៃ និងចែករំលែកបទពិសោធន៍។',
      'genesis.groupBtn': 'ចូលរួមសហគមន៍: t.me/bluexacademy ↗',
      'genesis.brokerSuperfinDesc': 'សន្ទនីយភាព ECN សកល, Raw Spread ចាប់ពី 0.0 pips និងការបញ្ជូនបញ្ជាកម្រិតស្ថាប័ន ស័ក្តិសមបំផុតសម្រាប់មាស XAU/USD និងចំណុចចូល SMC លើ Timeframe តូចៗ។',
      'genesis.brokerSuperfinBtn': 'បើកគណនី SuperFin ↗',
      'genesis.brokerTrenoDesc': 'សន្ទនីយភាព Spread ដើម ដំណើរការបញ្ជាល្បឿនលឿន និងការប្រតិបត្តិការជួញដូរកម្រិតស្ថាប័ន ស័ក្តិសមបំផុតសម្រាប់ចំណុចចូល SMC លើ Timeframe តូចៗ។',
      'genesis.brokerTrenoBtn': 'បើកគណនី Mega Fusion ↗',
      'genesis.brokerGtcDesc': 'ឈ្មួញកណ្តាល STP លំដាប់សកល ជាមួយនឹងសន្ទនីយភាព FX និងលោហៈធាតុមានតម្លៃកម្រិតស្ថាប័ន គណនីដាច់ដោយឡែក និងស្ថេរភាពខ្ពស់បំផុត។',
      'genesis.brokerGtcBtn': 'បើកគណនី GTC GO ↗',
      'genesis.brokerLirunexDesc': 'ឈ្មួញកណ្តាលមានអាជ្ញាប័ណ្ណ Tier-1 ជាមួយ Spread ប្រកួតប្រជែង ការដាក់/ដកប្រាក់រហ័ស និងហេដ្ឋារចនាសម្ព័ន្ធ MetaTrader 4/5 ដ៏រឹងមាំ។',
      'genesis.brokerLirunexBtn': 'បើកគណនី Lirunex ↗',
      'hedging.guideHeader': 'របៀបប្រើប្រាស់សម្រាប់ហាងមាសកម្ពុជា (៣-ជំហាន)',
      'hedging.guideStep1Title': 'ជំហាន ១: ជ្រើសរើសទិញ ឬ លក់',
      'hedging.guideStep1Desc': 'ជ្រើសរើសមាស (XAU) ឬ ប្រាក់ (XAG) ហើយបញ្ចូលទម្ងន់គិតជាតម្លឹង (Damlung) ឬ ជី (Chi) ដែលមាននៅក្នុងហាង។',
      'hedging.guideStep2Title': 'ជំហាន ២: ពិនិត្យតម្លៃផ្សារកម្ពុជា',
      'hedging.guideStep2Desc': 'ប្រព័ន្ធគណនាតម្លៃមាស ១តម្លឹង/ជី និងតម្លៃសរុបសាច់ប្រាក់ជា USD តាមផ្សារក្នុងស្រុកជាក់ស្តែង។',
      'hedging.guideStep3Title': 'ជំហាន ៣: បើកបញ្ជាការពារហានិភ័យ',
      'hedging.guideStep3Desc': 'អនុវត្តតាមបញ្ជា Lots លើ MT4/MT5 តាមរយៈ SuperFin ដើម្បីការពារតម្លៃធ្លាក់ចុះ ១០០% មិនឱ្យខាតបង់ពេលមាសធ្លាក់ថ្លៃ។',
      'hedging.specSpreadLabel': 'កម្រៃ Spread លើ XAU/USD:',
      'hedging.specSwapLabel': 'ការប្រាក់ Swap លើមាស:',
      'hedging.specLeverageLabel': 'សមាមាត្រ Leverage:',
      'hedging.specPlatformLabel': 'កម្មវិធីជួញដូរ:',
      'hedging.specSpeedLabel': 'ល្បឿនប្រតិបត្តិការបញ្ជា:',
      'pillars.subtitle': 'ទស្សនវិជ្ជាជួញដូរ',
      'pillars.title': 'គោលការណ៍គ្រឹះ ៣ នៃ <span class="italic">ភាពជោគជ័យយូរអង្វែង</span>',
      'pillars.quoteHead': 'គ្រប់គ្រងអហំការរបស់អ្នក។ គ្រប់គ្រងការជួញដូររបស់អ្នក។',
      'pillars.quoteSub': 'ជួញដូរដោយចិត្តស្ងប់ គ្មានការរំខានពីអារម្មណ៍ និងប្រកាន់ខ្ជាប់នូវក្បួនច្បាប់ច្បាស់លាស់។',
      'pillars.p1Num': 'គោលការណ៍គ្រឹះ ០១',
      'pillars.p1Title': 'ការអនុវត្តប្រកបដោយវិន័យ & ការគ្រប់គ្រងហានិភ័យ',
      'pillars.p1Desc': 'រាល់ការចូលផ្សារទាំងអស់ត្រូវមានទំហំ Position ច្បាស់លាស់ កម្រិត Stop Loss កំណត់ជាមុន និងសមាមាត្រចំណេញធៀបហានិភ័យជាប្រព័ន្ធ។ ការការពារដើមទុន គឺជាកាតព្វកិច្ចចម្បង មុននឹងគិតដល់ការបង្កើនប្រាក់ចំណេញ។',
      'pillars.p2Num': 'គោលការណ៍គ្រឹះ ០២',
      'pillars.p2Title': 'ការគ្រប់គ្រង Ego & អារម្មណ៍',
      'pillars.p2Desc': '«គ្រប់គ្រងអហំការរបស់អ្នក។ គ្រប់គ្រងការជួញដូររបស់អ្នក។» យកឈ្នះ FOMO ការលោភលន់ និងការជួញដូរតាមអារម្មណ៍។ យើងជួញដូរដោយការអត់ធ្មត់ និងធ្វើការសម្រេចចិត្តផ្អែកលើទិន្នន័យ និងប្រូបាប៊ីលីតេ។',
      'pillars.p3Num': 'គោលការណ៍គ្រឹះ ០៣',
      'pillars.p3Title': 'ទស្សនវិស័យវែងឆ្ងាយ & ការរៀនសូត្រជាប្រចាំ',
      'pillars.p3Desc': 'ការរៀនសូត្រជាបន្ត និងការយល់ដឹងស៊ីជម្រៅអំពីទីផ្សារហិរញ្ញវត្ថុសកល។ កសាងទំនុកចិត្ត បង្កើតតម្លៃយូរអង្វែង និងរីកចម្រើនជាមួយគ្នាប្រកបដោយចក្ខុវិស័យវែងឆ្ងាយ។',

      // Media
      'media.subtitle': 'ទស្សនា & រៀនសូត្រ',
      'media.title': 'វីដេអូវិភាគចុងក្រោយ & <span class="italic">បណ្តាញសង្គម</span>',
      'media.ytBadge': 'វីដេអូ YouTube ពិសេស',
      'media.latestUpload': 'វីដេអូចុងក្រោយ',
      'media.ytSubscribe': 'ជាវ (Subscribe) លើ YouTube',
      'media.watchDirect': 'មើលលើ YouTube',
      'media.tiktokTitle': 'TikTok វីដេអូខ្លីប្រចាំថ្ងៃ',
      'media.tt1Title': 'មូលហេតុ 95% នៃ Trader ខាតបង់ប្រាក់ (អន្ទាក់ Ego)',
      'media.tt2Title': 'របៀបដែលធនាគារ Sweep Stop Loss មុនពេលទីផ្សាររត់ធំ',
      'media.fbTitle': 'ការចែករំលែកលើ Facebook',
      'media.fbPostMeta': 'ការអាប់ដេតទីផ្សារថ្មីៗ • សាធារណៈ',
      'media.fbPostText': '«ការអត់ធ្មត់គឺជាប្រៀបខ្លាំងបំផុតរបស់អ្នកក្នុងទីផ្សារប្រែប្រួល។ កុំដេញចាប់ទៀនបៃតងដោយសារតែខ្លាចខកខានឱកាស (FOMO)។ អ្នកជំនាញពិតប្រាកដតែងតែរង់ចាំ Setup របស់ខ្លួនឱ្យស្របតាមក្បួនច្បាស់លាស់ ទើបចូលផ្សារដោយគ្មានភាពស្ទាក់ស្ទើរ។»',
      'media.fbView': 'មើលការពិភាក្សាលើ Facebook',

      // FAQ
      'faq.subtitle': 'សំណួរដែលសួរញឹកញាប់',
      'faq.title': 'ចម្លើយច្បាស់លាស់សម្រាប់ <span class="italic">Trader ប្រកបដោយវិន័យ</span>',
      'faq.desc': 'អ្វីៗដែលអ្នកគួរដឹងអំពីកម្មវិធីសិក្សា ការបង្រៀនផ្ទាល់ ម៉ូដែលហានិភ័យ និងអនុលោមភាពច្បាប់។',
      'faq.q1': 'តើវគ្គសិក្សា និងកម្មវិធីបង្វឹកនេះស័ក្តិសមសម្រាប់អ្នកណា?',
      'faq.a1': 'កម្មវិធីសិក្សានេះរៀបចំឡើងសម្រាប់ Trader កម្រិតដំបូង និងមធ្យម ដែលមិនទាន់ទទួលបានលទ្ធផលថិតថេរ ឬកំពុងវង្វេងជាមួយការវិភាគស្មានៗ ឬជួញដូរតាមអារម្មណ៍។ មិនថាអ្នកចង់យល់ដឹងពីមូលដ្ឋានគ្រឹះទីផ្សារ ឬចង់ប្តូរមកជួញដូរបែប Institutional Supply & Demand នោះទេ កម្មវិធីនេះផ្តល់ជូននូវក្បួនច្បាប់ច្បាស់លាស់ និងអាចអនុវត្តជាក់ស្តែងបាន។',
      'faq.q2': 'តើអ្នកបង្រៀនលើវិធីសាស្ត្រជួញដូរ និងទីផ្សារណាខ្លះ?',
      'faq.a2': 'យើងមានជំនាញលើ Institutional Supply & Demand, Liquidity Sweeps, Supply & Demand Imbalances និង Asymmetric Risk Architecture។ យើងផ្តោតលើទីផ្សារដែលមានសន្ទុះសាច់ប្រាក់ខ្ពស់ រួមមានគូរូបិយប័ណ្ណសំខាន់ៗ មាស (XAU/USD) និងសន្ទស្សន៍សកល។ យើងមិនជួញដូរតាមការស្មាន ឬទីផ្សារដែលគ្មានសាច់ប្រាក់នោះឡើយ។',
      'faq.q3': 'តើវគ្គសិក្សា Study Course ត្រូវបានរៀបចំ និងបង្រៀនយ៉ាងដូចម្តេច?',
      'faq.a3': 'រាល់ការបង្រៀនទាំងអស់គឺធ្វើឡើងតាមរយៈការ Live បង្រៀនផ្ទាល់ជាមួយ BlueX (Share Screen)។ រាល់ទ្រឹស្តីទាំងអស់ត្រូវបានបង្រៀនផ្ទាល់លើក្រាហ្វិកជាក់ស្តែង Real-Time ជជែកសួរដេញដោលផ្ទាល់មាត់ វិភាគ Trade ផ្ទាល់ និងកែតម្រូវកំហុសផ្លូវចិត្តរបស់អ្នកភ្លាមៗ។',
      'faq.q4': 'តើវិធីសាស្ត្រគ្រប់គ្រងហានិភ័យរបស់អ្នកមានលក្ខណៈដូចម្តេច?',
      'faq.a4': 'ការគ្រប់គ្រងហានិភ័យគឺជាបេះដូងចម្បង៖ <em>ការពារដើមទុនជាមុនសិន មុននឹងស្វែងរកផលចំណេញ</em>។ ការកំណត់ទំហំ Position ត្រូវតែគោរពតាមហានិភ័យដែលបានកំណត់ (0.5% ទៅ 1.0% ក្នុងមួយ Trade) និងកំណត់គោលដៅចំណេញធៀបហានិភ័យយ៉ាងហោចណាស់ 1:3។ យើងប្រើប្រាស់ Stop Loss ដាច់ខាត និងមិនប្រើប្រាស់យុទ្ធសាស្ត្រ Martingale ឬ Grid ដែលប្រថុយប្រថានឡើយ។',
      'faq.q5': 'តើទំនាក់ទំនងរវាង BlueX និងឈ្មួញកណ្តាលដៃគូដូចជា SuperFin & Mega Fusion គឺជាអ្វី?',
      'faq.a5': 'SuperFin គឺជាឈ្មួញកណ្តាលដៃគូ Affiliate កំពូលលេខ #១ របស់យើង (រួមជាមួយ Mega Fusion និង GTC GO) ដែលផ្តល់ហេដ្ឋារចនាសម្ព័ន្ធ ECN កម្រិតស្ថាប័ន, Raw Spread និងគណនីរក្សាទុនដាច់ដោយឡែក។ ការចូលរួមជាមួយ Broker ឬវេទិកាភាគីទីបីណាមួយ គឺជាការស្ម័គ្រចិត្ត និងការសម្រេចចិត្តផ្ទាល់ខ្លួនរបស់ Trader ម្នាក់ៗ។',
      'faq.q6': 'តើ BlueX អនុវត្តស្របតាមបទប្បញ្ញត្តិហិរញ្ញវត្ថុកម្ពុជា (SERC) យ៉ាងដូចម្តេច?',
      'faq.a6': 'ដើម្បីគោរពតាមបទប្បញ្ញត្តិរបស់និយ័តករមូលបត្រកម្ពុជា (SERC) និងច្បាប់ស្តីពីមូលបត្រមិនមែនរដ្ឋ រាល់មាតិកា វគ្គសិក្សា ការបង្រៀនផ្ទាល់ និងការវិភាគទីផ្សារដែលផ្តល់ដោយ BlueX គឺសម្រាប់គោលបំណង<strong>អប់រំ និងការវិភាគ ១០០%</strong>។ BlueX មិនកៀរគរ ទទួល ឬគ្រប់គ្រងមូលនិធិសាធារណៈឡើយ ហើយមិនមែនជាឈ្មួញកណ្តាលឧបករណ៍ហិរញ្ញវត្ថុដែលគ្មានអាជ្ញាប័ណ្ណនៅកម្ពុជាឡើយ។ រាល់សកម្មភាពជួញដូរទាំងអស់គឺជាការសម្រេចចិត្តដោយខ្លួនឯងរបស់បុគ្គលម្នាក់ៗ។',
      'faq.q7': 'តើខ្ញុំអាចចុះឈ្មោះចូលរៀន ឬទាក់ទងដោយរបៀបណា?',
      'faq.a7': 'អ្នកអាចទាក់ទងមកកាន់ Telegram ផ្ទាល់របស់ BlueX (<a href="https://t.me/Le_Bluue" target="_blank" rel="noopener noreferrer" style="color:var(--color-gold); font-weight:700;">@Le_Bluue</a>) ឬចូលរួមក្នុងក្រុម Telegram សហគមន៍ផ្លូវការ (<a href="https://t.me/bluexacademy" target="_blank" rel="noopener noreferrer" style="color:var(--color-cyan); font-weight:700;">t.me/bluexacademy</a>) ឬបំពេញទម្រង់សាកសួរនៅលើគេហទំព័រនេះ។ ខ្ញុំនឹងផ្តល់ជូននូវព័ត៌មានលម្អិត និងកាលវិភាគជូនអ្នក។',

      // Connect
      'connect.heading': 'តាមដាន & ទំនាក់ទំនងជាមួយ <span class="gold">BlueX</span>',
      'connect.desc': 'តាមដានបណ្តាញសង្គមផ្លូវការរបស់ខ្ញុំ ដើម្បីទទួលបានការវិភាគទីផ្សារប្រចាំថ្ងៃ ចិត្តវិទ្យាជួញដូរ ការប្រកាសវគ្គសិក្សា និងការអាប់ដេតទីផ្សារផ្ទាល់។',
      'connect.nameLabel': 'ឈ្មោះពេញរបស់អ្នក',
      'connect.emailLabel': 'អ៊ីមែលរបស់អ្នក',
      'connect.messageLabel': 'សារ / ការសាកសួរព័ត៌មានវគ្គសិក្សា',
      'connect.btnSubmit': 'ផ្ញើសារសាកសួរផ្ទាល់',
      'hero.btnRegisterDm': 'ចុះឈ្មោះឥឡូវនេះ • ផ្ញើសារផ្ទាល់ @Le_Bluue',
      'nav.registerFloating': 'ចុះឈ្មោះឥឡូវនេះ • ផ្ញើសារផ្ទាល់ @Le_Bluue',
      'nav.perfMode': 'ចលនា FX',
      'nav.fxOn': 'បើក FX',
      'genesis.specsTag': 'លក្ខណៈបច្ចេកទេសស្ថាប័នផ្លូវការ',
      'connect.dmBadge': 'ទំនាក់ទំនងផ្ទាល់ ១-ចុច ភ្លាមៗ',
      'connect.dmTitle': 'ចុះឈ្មោះផ្ទាល់ឥឡូវនេះជាមួយ <span class=\"gold-scheming-glow\">@Le_Bluue</span>',
      'connect.dmDesc': 'លុបបំបាត់ការរង់ចាំ និងភាពយឺតយ៉ាវ។ ចុះឈ្មោះផ្ទាល់ ១ ទល់នឹង ១ សម្រាប់វគ្គសិក្សា BlueX (បង្រៀនផ្ទាល់), ការពិភាក្សាយុទ្ធសាស្ត្រដើមទុនឯកជន ឬការផ្ទៀងផ្ទាត់គណនីឈ្មួញកណ្តាលដៃគូ។',
      'connect.dmPerk1': 'ផ្ញើសារផ្ទាល់ទៅកាន់ BlueX (@Le_Bluue)',
      'connect.dmPerk2': 'ចុះឈ្មោះចូលរៀនវគ្គសិក្សាផ្ទាល់ & ថ្នាក់ SMC Genesis ភ្លាមៗ',
      'connect.dmPerk3': 'យុទ្ធសាស្ត្រផលប័ត្រឯកជន & ការតភ្ជាប់ឈ្មួញកណ្តាលដៃគូ',
      'connect.btnOneClickDm': 'ចុះឈ្មោះឥឡូវនេះ • ១-ចុច ផ្ញើសារ (@Le_Bluue)',
      'connect.btnCommunityJoin': '👥 ចូលរួមសហគមន៍តេឡេក្រាមផ្លូវការ (t.me/bluexacademy) ↗',
      'hedging.execDirective': 'ការណែនាំបញ្ជាប្រតិបត្តិការឌីជីថល',
      'hedging.dispatchTicket': 'ផ្ញើសំបុត្របញ្ជា Hedging ទៅកាន់ Mongsay',
      'hedging.capitalAdvisoryTitle': 'ការណែនាំអំពីដើមទុន & ទឹកប្រាក់គណនី',
      'hedging.userBalanceLabel': 'សមតុល្យគណនីជួញដូរបច្ចុប្បន្នរបស់អ្នក ()',
      'hedging.recDepositBanner': 'ប្រាក់តម្កល់សុវត្ថិភាពដែលបានណែនាំ:',

      // Compliance
      'compliance.flagBadge': 'ក្របខ័ណ្ឌបទប្បញ្ញត្តិកម្ពុជា',
      'compliance.title': 'សេចក្តីថ្លែងការណ៍ស្តីពីអនុលោមភាពច្បាប់ & បទប្បញ្ញត្តិ',
      'compliance.sercBadge': 'គោលការណ៍ណែនាំ SERC • ច្បាប់ស្តីពីមូលបត្រមិនមែនរដ្ឋ',
      'compliance.item1Title': 'គោលបំណងអប់រំ & ការវិភាគ ១០០%',
      'compliance.item1Desc': 'រាល់វគ្គសិក្សា ការបង្រៀនផ្ទាល់ និងការវិភាគទីផ្សារនៅលើគេហទំព័រនេះ គឺផ្តល់ជូនក្នុងគោលបំណងអប់រំតែប៉ុណ្ណោះ។ BlueX មិនផ្តល់ដំបូន្មានវិនិយោគផ្ទាល់ខ្លួន សេវាប្រឹក្សាហិរញ្ញវត្ថុ ឬផ្តល់សញ្ញាជួញដូរ (Signals) ឡើយ។',
      'compliance.item2Title': 'មិនមានការកៀរគរទុន ឬគ្រប់គ្រងមូលនិធិសាធារណៈឡើយ',
      'compliance.item2Desc': 'ដើម្បីអនុលោមតាមច្បាប់នៃព្រះរាជាណាចក្រកម្ពុជា BlueX មិនកៀរគរ ប្រមូល ទទួល ឬគ្រប់គ្រងមូលនិធិរួម ឬដើមទុនវិនិយោគសាធារណៈឡើយ។ មិនមានការផ្តល់ជូននូវគណនីគ្រប់គ្រង ឬគម្រោងវិនិយោគរួម (CIS) ដល់វិនិយោគិនទូទៅឡើយ។',
      'compliance.item3Title': 'ជាអ្នកបណ្តុះបណ្តាលឯករាជ្យ មិនមែនជាឈ្មួញកណ្តាលគ្មានអាជ្ញាប័ណ្ណ',
      'compliance.item3Desc': 'BlueX ដំណើរការជាគ្រូបង្វឹក និងជាអ្នកអប់រំឯករាជ្យ មិនមែនជាក្រុមហ៊ុនមូលបត្រ ឬឈ្មួញកណ្តាលឧបករណ៍ហិរញ្ញវត្ថុដែលគ្មានអាជ្ញាប័ណ្ណនៅកម្ពុជាឡើយ។ ការលើកឡើងអំពីឈ្មួញកណ្តាលដៃគូដូចជា SuperFin, Mega Fusion ឬ GTC GO គឺកំណត់ត្រឹមតែជាហេដ្ឋារចនាសម្ព័ន្ធដៃគូ Affiliate ស្រេចចិត្តតែប៉ុណ្ណោះ។',
      'compliance.item4Title': 'ការជួញដូរដោយខ្លួនឯង & សេចក្តីជូនដំណឹងអំពីហានិភ័យ',
      'compliance.item4Desc': 'ការជួញដូររូបិយប័ណ្ណបរទេស (Forex), CFD និងឧបករណ៍ហិរញ្ញវត្ថុដេរីវេទីវ មានហានិភ័យខ្ពស់នៃការខាតបង់ដើមទុន ហើយមិនស័ក្តិសមសម្រាប់មនុស្សគ្រប់គ្នានោះទេ។ អ្នកចូលរួមទីផ្សារត្រូវតែសម្រេចចិត្តដោយខ្លួនឯង និងអនុវត្តការគ្រប់គ្រងហានិភ័យស្របតាមលទ្ធភាពហិរញ្ញវត្ថុផ្ទាល់ខ្លួន។',
      'compliance.exactDisclaimer': '<strong>សេចក្តីប្រកាសបដិសេធជាផ្លូវការ៖</strong> មាតិកានេះគឺសម្រាប់គោលបំណងអប់រំតែប៉ុណ្ណោះ ហើយមិនមែនជាការណែនាំផ្នែកហិរញ្ញវត្ថុ ឬការវិនិយោគឡើយ។ ការជួញដូរក្នុងទីផ្សារហិរញ្ញវត្ថុមានហានិភ័យ។ សូមស្រាវជ្រាវដោយខ្លួនឯង និងជួញដូរប្រកបដោយការទទួលខុសត្រូវជានិច្ច។',

      // SMC Genesis Institutional Portal
      'genesis.badge': 'SMC GENESIS • BEYOND THE CHARTS',
      'genesis.heroTitle': 'SMC Genesis • Beyond The Charts<br><span class="highlight">ការជួញដូរតាមតំបន់ Supply & Demand និងរចនាសម្ព័ន្ធទីផ្សារសាមញ្ញ។</span>',
      'genesis.heroSub': 'វិធីសាស្ត្រជួញដូរមាស (XAU/USD) បែបសាមញ្ញ និងមានវិន័យច្បាស់លាស់ ដោយប្រើប្រាស់ Supply & Demand (S&D) សុទ្ធសាធ — ផ្តោតលើរចនាសម្ព័ន្ធទីផ្សារពិតប្រាកដ, Liquidity Sweeps និងការគ្រប់គ្រងដើមទុនយ៉ាងម៉ឺងម៉ាត់។',
      'genesis.metric1Val': 'Pure S&D',
      'genesis.metric1Label': 'ទម្រង់មូលដ្ឋាន Supply & Demand (S&D)',
      'genesis.metric2Val': 'BOS • iBOS',
      'genesis.metric2Label': 'រចនាសម្ព័ន្ធទីផ្សារមេកានិច',
      'genesis.metric3Val': '0.5% – 1.0%',
      'genesis.metric3Label': 'កម្រិតហានិភ័យដើមទុនក្នុងមួយ Trade',
      'genesis.metric4Val': '1:3 ដល់ 1:10+',
      'genesis.metric4Label': 'សមាមាត្រហានិភ័យធៀបផលចំណេញ (R:R)',
      'genesis.heroApplyBtn': '⚡ ចុះឈ្មោះចូលរៀន • DM @Le_Bluue',
      'genesis.heroCurriculumBtn': 'ព័ត៌មានថ្នាក់រៀន & Telegram ➔',
      'genesis.heroCommunityBtn': '👥 ចូលរួម Community Telegram (t.me/bluexacademy)',
      'genesis.heroBrokerBtn': 'ជួញដូរលើ Raw Spreads ល្បឿនលឿន →',
      'genesis.tenet1Title': 'ផ្នត់គំនិត (MINDSET)',
      'genesis.tenet1Desc': 'ការគិតតាមប្រូបាប៊ីលីតេ គ្មានអារម្មណ៍លម្អៀង និងទទួលស្គាល់ការខាតបង់ដែលបានគ្រប់គ្រង',
      'genesis.tenet2Title': 'វិន័យច្បាប់ (RULES)',
      'genesis.tenet2Desc': 'គោរពច្បាប់ Checklists 100% — គ្មាន Confirmation គឺមិនចុច Order ដាច់ខាត',
      'genesis.tenet3Title': 'ស្ថិរភាព (CONSISTENT)',
      'genesis.tenet3Desc': 'ស្ថិរភាពយូរអង្វែងដែល ចំណេញ = ចំណេះ + ជំនាញអនុវត្តដដែលៗ',
      'genesis.specAssetLabel': 'ទ្រព្យសកម្មចម្បង',
      'genesis.specAssetVal': 'XAU/USD (មាស) & រូបិយប័ណ្ណសំខាន់ៗ',
      'genesis.specStructLabel': 'STRUCTURE LAW',
      'genesis.specStructVal': 'Bos iBos',
      'genesis.specBaseLabel': 'BASE FORMATION',
      'genesis.specBaseVal': 'Supply & Demand',
      'genesis.specMtfLabel': 'TIMEFRAME',
      'genesis.specMtfVal': '3M no M1',
      'genesis.specRiskLabel': 'ការគ្រប់គ្រងដើមទុន',
      'genesis.specRiskVal': 'ហានិភ័យ 0.5% – 1.0% • អប្បបរមា 1:3 RR',
      'genesis.introTag': 'វិធីសាស្ត្រជួញដូរ • សាមញ្ញ & ច្បាស់លាស់',
      'genesis.introTitle': 'Supply & Demand យ៉ាងសាមញ្ញសម្រាប់មាស (XAU/USD)',
      'genesis.introP1': 'ការជួញដូរមិនចាំបាច់មានភាពស្មុគស្មាញ ដោយគូសខ្សែញ៉េរញ៉ៃច្រើននោះទេ។ យើងរក្សាអ្វីៗឱ្យសាមញ្ញ និងច្បាស់លាស់: សម្គាល់តំបន់ Supply & Demand ដែលមានកម្លាំងខ្លាំង, រង់ចាំឱ្យមានការបោសសម្អាត Liquidity និងប្រតិបត្តិការ Trade តាមច្បាប់កំណត់។',
      'genesis.introP2': 'SMC Genesis គឺជាក្បួនច្បាប់ជួញដូរជាក់ស្តែងបង្កើតឡើងដោយ BlueX។ យើងផ្តោតលើ Price Action ពិតប្រាកដ, ទម្រង់ Supply & Demand Base ងាយស្រួលយល់ និងកំណត់ហានិភ័យត្រឹម 0.5%–1.0% — ផ្តល់ឱ្យអ្នកនូវភាពស្ងប់ចិត្ត និងការសម្រេចចិត្តប្រកបដោយទំនុកចិត្ត។',
      'genesis.charter1': '<strong>ទម្លាប់ & ការហ្វឹកហាត់លើ Chart:</strong> ទ្រឹស្តីតែមួយមុខមិនអាចបង្កើតជំនាញបានឡើយ។ ត្រូវរក្សាទម្លាប់តាមដាន Chart ឱ្យស្អាត កត់ត្រា Setup និងអនុវត្តឱ្យបានខ្ជាប់ខ្ជួន។',
      'genesis.charter2': '<strong>ក្បួនច្បាប់សាមញ្ញច្បាស់លាស់:</strong> ការបំបែករចនាសម្ព័ន្ធ (BOS) ត្រូវបានទទួលស្គាល់លុះត្រាតែមានតួទៀនពេញបិទផុត Swing Point។ គ្មានការស្មានដោយអារម្មណ៍ឡើយ។',
      'genesis.charter3': '<strong>ការណែនាំផ្ទាល់ក្នុងថ្នាក់:</strong> ការពិនិត្យ Chart ជាក់ស្តែង, Setup ប្រចាំថ្ងៃ និងការផ្តល់យោបល់ 1-on-1 ផ្ទាល់ជាមួយគ្រូ BlueX លើ Telegram (@Le_Bluue)។',
      'genesis.wisdom1Tag': 'ទស្សនវិជ្ជាស្ថាប័ន',
      'genesis.wisdom2Tag': 'វិន័យឈ្នះលើអារម្មណ៍',
      'genesis.creedText': 'SMC GENESIS: ធ្វើគឺដើម្បីទាំងអស់គ្នា ទាំងអស់គ្នាគឺធ្វើដើម្បីខ្លួនឯង!',
      'genesis.creedSub': 'កសាងឡើងសម្រាប់ទាំងអស់គ្នា • សម្រេចបានដោយវិន័យផ្ទាល់ខ្លួន',
      'genesis.shiftBadge': 'ការផ្លាស់ប្តូរផ្នត់គំនិត • ស្ថាប័នធំ vs Retail',
      'genesis.shiftTitle': 'ហេតុអ្វី Trader រាយ 95% គ្រាន់តែជា Liquidity ឱ្យទីផ្សារ?',
      'genesis.shiftDesc': 'ការវិភាគបច្ចេកទេសបែប Retail បង្រៀនឱ្យ Trader ដាក់ Stop Loss នៅចំកន្លែងដែលស្ថាប័នធំៗត្រូវការបំពេញ Order ដ៏ច្រើនសន្ធឹកសន្ធាប់។ SMC Genesis បង្រៀនអ្នកឱ្យស្គាល់អន្ទាក់ទាំងនេះ និងចូលរួមជួញដូរស្របតាមលំហូរស្ថាប័ន។',
      'genesis.retailColTitle': 'ភាពខ្វះខាតទូទៅរបស់ Retail',
      'genesis.instColTitle': 'ឧត្តមភាពនៃប្រព័ន្ធស្ថាប័ន SMC Genesis',
      'genesis.shiftR1': 'ដេញតាម Signal បំបែកធ្លាយ (Breakout) យឺតយ៉ាវ ក្រោយពេលចលនាតម្លៃរត់ផុតទៅហើយ។',
      'genesis.shiftI1': 'វិភាគការបោសសម្អាត Liquidity និងទម្រង់បង្កើតតំបន់ Supply & Demand ស្ថាប័នពិតប្រាកដ។',
      'genesis.shiftR2': 'ទិញតាម Breakout លើ Resistance ក្លាយជា Liquidity ឱ្យការ Sell របស់ស្ថាប័នភ្លាមៗ។',
      'genesis.shiftI2': 'រង់ចាំការសម្អាត Liquidity និងចូល Trade នៅពេលរចនាសម្ព័ន្ធផ្លាស់ប្តូរចូលក្នុងតំបន់ Supply & Demand ស្រស់ៗ។',
      'genesis.shiftR3': 'សមាមាត្រ R:R ទាបត្រឹម 1:1 ឬ 1:1.5 ដែលទាមទារ Win Rate ខ្ពស់ពេកដើម្បីរស់។',
      'genesis.shiftI3': 'សមាមាត្រ Asymmetric 1:3+ ដល់ 1:5+ ដែល Win Rate ត្រឹម 40% ក៏បង្កើតប្រាក់ចំណេញនិរន្តរភាពបាន។',
      'genesis.shiftR4': 'ជួញដូរតាមអារម្មណ៍ខឹងខ្នាញ់ ពង្រីក Stop Loss និងស្មានកំពូលបាតដោយគ្មានមូលដ្ឋាន។',
      'genesis.shiftI4': 'ចំណុចកំណត់ខុសច្បាស់លាស់ ការគ្រប់គ្រងទុនជាមុន និងមានលំដាប់លំដោយក្នុងការអនុវត្ត។',
      'genesis.matrixBadge': 'ការតម្រឹមពហុកាលវេលា',
      'genesis.matrixTitle': 'ម៉ាទ្រីសប្រតិបត្តិការ: ពី HTF ធំរហូតដល់ LTF តូច',
      'genesis.matrixSub': 'របៀបដែលទុនស្ថាប័នផ្ទេរទិន្នន័យឆ្លងកាត់ Timeframe ដើម្បីលុបបំបាត់ភាពរញ៉េរញ៉ៃ និងចម្រាញ់យក Setup គុណភាពខ្ពស់។',
      'genesis.matrixHtfTier': 'HTF (H4 / D1)',
      'genesis.matrixHtfRole': 'ទិសដៅម៉ាក្រូ & BOS រចនាសម្ព័ន្ធធំ',
      'genesis.matrixHtfDesc': 'កំណត់ទិសដៅរចនាសម្ព័ន្ធធំរបស់ស្ថាប័ន និងសម្គាល់តំបន់ Extreme សំខាន់ៗ។',
      'genesis.matrixMtfTier': 'MTF (M15 / H1)',
      'genesis.matrixMtfRole': 'តំបន់ S&D & ចលនាទាញថយ IBOS',
      'genesis.matrixMtfDesc': 'ស្រង់តំបន់ស្នាមជើងស្ថាប័ន និងច្រោះយករលកទាញថយខាងក្នុង ដើម្បីស្វែងរកចំណុចត្រឡប់ទិសពិត។',
      'genesis.matrixLtfTier': 'LTF (3M)',
      'genesis.matrixLtfRole': 'ចំណុចកេះ 3M ចូល Order & SL តូច (RR ≥ 1:3)',
      'genesis.matrixLtfDesc': 'បញ្ជាក់ការប្តូររចនាសម្ព័ន្ធ 3M ច្បាស់លាស់ ផ្តល់ការចូល Trade បែបវះកាត់ ហានិភ័យទាបបំផុត ផលចំណេញខ្ពស់។',
      'genesis.curriculumBadge': 'ប្រធានបទមេរៀនស្ថាប័ន',
      'genesis.curriculumTitle': 'អ្វីដែលយើងបង្រៀន: កម្មវិធីសិក្សាផ្លូវការ & សសរស្តម្ភគ្រឹះ',
      'genesis.curriculumSub': 'ការណែនាំលម្អិតអំពីប្រធានបទគ្រឹះដែលត្រូវបានបង្រៀនក្នុង SMC Genesis។ រៀបចំឡើងដើម្បីបំពាក់បំប៉ន Trader ឱ្យយល់ដឹងពីក្បួនច្បាប់ស្ថាប័នពិតប្រាកដ។',
      'genesis.m1Num': 'ម៉ូឌុល ០១',
      'genesis.m1Title': 'ផ្នត់គំនិតស្ថាប័ន & ការរៀបចំ TradingView',
      'genesis.m1Desc': 'ទស្សនវិជ្ជាជួញដូរគ្រឹះ: ការគិតតាមប្រូបាប៊ីលីតេ គ្មានអារម្មណ៍លម្អៀង និងវិន័យ Checklist ១០០%។ ការកំណត់ Trendline និងតំបន់ Zone លើ TradingView Setup។',
      'genesis.m2Num': 'ម៉ូឌុល ០២',
      'genesis.m2Title': 'គ្រឹះរចនាសម្ព័ន្ធទីផ្សារ (BOS, IBOS, FTS)',
      'genesis.m2Desc': 'ស្ថាបត្យកម្មនៃទីផ្សារហិរញ្ញវត្ថុ: ការបែងចែកដាច់រវាងការបន្តទិសដៅធំ (BOS), រលកទាញថយខាងក្នុង (IBOS), និងការប្តូររចនាសម្ព័ន្ធតូច (FTS) ដោយផ្អែកលើការបិទតួទៀនពេញច្បាស់លាស់។',
      'genesis.m3Num': 'ម៉ូឌុល ០៣',
      'genesis.m3Title': 'ទំនាក់ទំនងពហុពេលវេលា & ការផ្ទេរទិន្នន័យ (Data Transfer)',
      'genesis.m3Desc': 'យល់ដឹងពីយន្តការ Data Transfer: របៀបដែលរលកទាញថយលើ HTF ធំ បង្កើតជារចនាសម្ព័ន្ធលើ MTF កណ្តាល និងកន្លែងដែល LTF តូចបញ្ជាក់ការបញ្ចប់ដើម្បីបន្តទិសដៅធំ។',
      'genesis.m4Num': 'ម៉ូឌុល ០៤',
      'genesis.m4Title': 'វិធីស្រង់តំបន់ Supply & Demand ទាំង ៤ ប្រភេទ',
      'genesis.m4Desc': 'ឈានផុតពី Support/Resistance ធម្មតា ទៅកាន់ស្នាមជើងស្ថាប័ន: Range-Based, Pivot-Based, Single-Candle Extreme Order Block, និង Fractal Wick S&D នៅតំបន់ Displacement ខ្លាំង។',
      'genesis.m5Num': 'ម៉ូឌុល ០៥',
      'genesis.m5Title': 'វដ្តនៃតំបន់ និងការកាត់បន្ថយបន្ទុក (Mitigation & LDD)',
      'genesis.m5Desc': 'ដំណាក់កាលទាំង ៣ នៃតំបន់ស្ថាប័ន: Zone Creation, Continuation Model, និង Reversal Shift។ ស្គាល់ច្បាស់ពីតំបន់ Fresh Unmitigated និងបន្ទាយរឹងមាំ Last Defender Demand/Supply។',
      'genesis.m6Num': 'ម៉ូឌុល ០៦',
      'genesis.m6Title': 'កាយវិភាគវិទ្យានៃសាច់ប្រាក់ & អន្ទាក់ទាំង ៥ របស់ Retail',
      'genesis.m6Desc': 'របៀបដែលស្ថាប័នបង្កើត Liquidity: Buy-Side & Sell-Side Liquidity, អន្ទាក់ទាំង ៥ (Swing stops, Double structures, Trendline inducement, Range purges), និង Liquidity RUN។',
      'genesis.m7Num': 'ម៉ូឌុល ០៧',
      'genesis.m7Title': 'យន្តការ Sweep, BCC & ទ្រឹស្តី BIO Theory',
      'genesis.m7Desc': 'ការយល់ដឹងស៊ីជម្រៅអំពី Wick Sweep ធៀបនឹង Body Candle Closed (BCC)។ ទ្រឹស្តី BIO (By Independent Objective) BOS confirm ដោយ BOS, iBOS confirm ដោយ iBOS, FT confirm ដោយ FT។',
      'genesis.m8Num': 'ម៉ូឌុល ០៨',
      'genesis.m8Title': 'យន្តការ Canonical Liquidity Sweep (ករណី 1, 2 & 3)',
      'genesis.m8Desc': 'រូបមន្តជាក់ស្តែង Candlestick Closed In (-X-): ករណីទី ១ (BOS sweep រង់ចាំ iBOS shift), ករណីទី ២ (iBOS sweep រង់ចាំ FT shift), និង ករណីទី ៣ (Fractal sweep បញ្ជាក់លើ M3)។',
      'genesis.m9Num': 'ម៉ូឌុល ០៩',
      'genesis.m9Title': 'រូបមន្តប្រតិបត្តិការចូលទីផ្សារទាំង ៣ សេណារីយ៉ូ',
      'genesis.m9Desc': 'រូបមន្តប្រតិបត្តិការស្តង់ដារ: Scenario 1 (Counter-Trend Exhaustion នៅ Major Zone), Scenario 2 (Pro-Trend Refinement Types 1, 2, 3), និង Scenario 3 (Instant Momentum Breakout)។',
      'genesis.m10Num': 'ម៉ូឌុល ១០',
      'genesis.m10Title': 'ការគ្រប់គ្រងហានិភ័យ & វិន័យស្ថាប័ន (Trade Management)',
      'genesis.m10Desc': 'ការការពារទុនតាមបែបគណិតវិទ្យា: ដាក់ SL Padding 2-3 Pips ការពារ Spread, ច្បាប់រំកិល Break-Even ត្រឹមត្រូវ, គោលដៅ RR 1:3 ដល់ 1:10+ និងកំណត់ Risk ត្រឹម 0.5%–1.0%។',
      'genesis.tabPillars': 'បទពិសោធន៍នៃការសិក្សា',
      'genesis.tabLiquidity': '១. រចនាសម្ព័ន្ធ & S&D',
      'genesis.tabCommunity': '២. Liquidity & អន្ទាក់',
      'genesis.tabOB': '៣. រូបមន្តចូលផ្សារ Scenarios',
      'genesis.tabRisk': '៤. សហគមន៍ & វិន័យទុន',
      'genesis.tabLqHeading': 'រចនាសម្ព័ន្ធទីផ្សារ & ស្ថាបត្យកម្ម Supply/Demand ស្ថាប័ន',
      'genesis.tabLqText': 'ស្ទាត់ជំនាញភាសាគ្រឹះនៃការជួញដូរបែបស្ថាប័ន: ការកំណត់ BOS ធំ, រលកទាញថយ IBOS និងការស្រង់យកទម្រង់ Supply & Demand Base ទាំង Extreme និង Decisional ដោយសុក្រឹតភាពខ្ពស់។',
      'genesis.tabLqRule': 'ច្បាប់រចនាសម្ព័ន្ធ: BOS ត្រូវបានបញ្ជាក់លុះត្រាតែមាន Candle-Body បិទផុត Swing Point យ៉ាងពេញលេញ។',
      'genesis.tabCommunityHeading': 'យន្តការ Liquidity & អន្ទាក់ទាំង ៥ របស់ Retail',
      'genesis.tabCommunityText': 'ស្វែងយល់ពីរបៀបដែលស្ថាប័នធំៗរៀបចំ Liquidity ដើម្បីបំពេញទំហំ Order ដ៏ធំ។ រៀនសម្គាល់អន្ទាក់ទាំង ៥, ការបែងចែកដាច់រវាង BCC Sweep និង Wick Sweep, ព្រមទាំងទ្រឹស្តី BIO Theory។',
      'genesis.tabCommunityRule': 'ច្បាប់ Liquidity: កុំចូល Trade នៅ Support/Resistance ធម្មតា។ ត្រូវរង់ចាំឱ្យមានការ Sweep Liquidity សិន។',
      'genesis.tabObHeading': 'រូបមន្តប្រតិបត្តិការចូលផ្សារទាំង ៣ (Execution Scenarios)',
      'genesis.tabObText': 'អនុវត្តការចូល Trade ប្រកបដោយភាពច្បាស់លាស់តាមរយៈរូបមន្តទាំង ៣ ក្នុង SMC Genesis: Counter-Trend Sweep (Scenario 1), Pro-Trend Pullback Refinement (Scenario 2), និង Clean Expansion Breakout (Scenario 3)។',
      'genesis.tabObRule': 'ច្បាប់ប្រតិបត្តិការ: ជ្រើសរើសរូបមន្តចូលផ្សារផ្អែកលើទិន្នន័យទីផ្សារជាក់ស្តែង មិនមែនតាមអារម្មណ៍ស្មានឡើយ។',
      'genesis.tabRiskHeading': 'ការការពារដើមទុន & សហគមន៍សិស្សផ្លូវការ',
      'genesis.tabRiskText': 'ភាពជោគជ័យយូរអង្វែងទាមទារវិន័យគ្រប់គ្រងហានិភ័យម៉ឺងម៉ាត់ និងបរិយាកាសសិក្សាត្រឹមត្រូវ។ អនុវត្តច្បាប់ហានិភ័យ 0.5%–1.0% និងពិភាក្សាជាមួយមិត្តរួមថ្នាក់ក្នុងក្រុម Telegram ផ្លូវការ (t.me/bluexacademy)។',
      'genesis.tabRiskRule': 'ច្បាប់គ្រប់គ្រងទុន: រក្សាហានិភ័យត្រឹម 0.5%–1.0% ក្នុងមួយ trade។ ការពារដើមទុនជាចម្បងមុនស្វែងរកផលចំណេញ។',
      'genesis.admissionBadge': '🎓 ក្របខ័ណ្ឌជំនាញ ៥ សសរស្តម្ភ • ថ្នាក់បង្រៀនផ្លូវការ',
      'genesis.admissionTitle': 'ថ្នាក់សិក្សាស្ថាប័ន: ក្របខ័ណ្ឌជំនាញ ៥ សសរស្តម្ភ',
      'genesis.admissionSub': 'កម្មវិធីសិក្សាជាប្រព័ន្ធដើម្បីកសាងសមត្ថភាពវិជ្ជាជីវៈលើរចនាសម្ព័ន្ធទីផ្សារ, Supply & Demand, អន្ទាក់ Liquidity, រូបមន្តចូលផ្សារ និងការគ្រប់គ្រងដើមទុន:',
      'genesis.std1Title': 'សសរស្តម្ភ ០១: មេកានិចរចនាសម្ព័ន្ធទីផ្សារ (BOS, IBOS, FTS)',
      'genesis.std1Desc': 'ស្ទាត់ជំនាញ Swing High/Low, ការបែងចែកដាច់រវាង Major BOS (បន្តទិសដៅ), IBOS (រលកទាញថយ) និង FTS (ការប្តូររចនាសម្ព័ន្ធតូច)។',
      'genesis.std1Outcome': 'លទ្ធផលអនុវត្ត: កំណត់ទិសដៅរចនាសម្ព័ន្ធ និងតម្រឹម Timeframe ច្បាស់លាស់។',
      'genesis.std2Title': 'សសរស្តម្ភ ០២: ស្ថាបត្យកម្ម Supply & Demand ស្ថាប័ន',
      'genesis.std2Desc': 'សិក្សាទម្រង់ Base ទាំង ៤ របស់ស្ថាប័ន: Rally-Base-Drop, Drop-Base-Rally, Rally-Base-Rally, និង Drop-Base-Drop ជាមួយការតាមដាន Extreme vs Decisional។',
      'genesis.std2Outcome': 'លទ្ធផលអនុវត្ត: គូសវាសតំបន់ Base ស្ថាប័ន និងខ្សែសង្វាក់ Mitigation បានត្រឹមត្រូវ។',
      'genesis.std3Title': 'សសរស្តម្ភ ០៣: ការបោសសម្អាត Liquidity & ការទាញផលពីអន្ទាក់',
      'genesis.std3Desc': 'ស្វែងយល់អន្ទាក់ទាំង ៥ របស់ Retail: Swing pools, Double structures, Trendline traps, Range sweeps, និងយន្តការ Inducement។',
      'genesis.std3Outcome': 'លទ្ធផលអនុវត្ត: មើលឃើញ Stop-Hunt និងអន្ទាក់ទុនរាយមុនពេលតម្លៃចេញដំណើរ។',
      'genesis.std4Title': 'សសរស្តម្ភ ០៤: រូបមន្តចូលផ្សារសុក្រឹត (Scenarios 1, 2, 3)',
      'genesis.std4Desc': 'យល់ច្បាស់ពីការចូល Trade តាមកាលៈទេសៈ: Counter-Trend Exhaustion, Structure Refinement Pro-Trend, និង Instant Momentum Expansion។',
      'genesis.std4Outcome': 'លទ្ធផលអនុវត្ត: យល់ច្បាស់ពី Scenarios 1, 2, និង 3 ក្នុងការប្រតិបត្តិការ Trade Order ជាក់ស្តែង។',
      'genesis.std5Title': 'សសរស្តម្ភ ០៥: ការបែងចែកទុនបែប Asymmetric (ច្បាប់ 0.5%–1.0%)',
      'genesis.std5Desc': 'ការពារដើមទុនតាមទំហំ Lot អាជីព (0.5%–1.0%) ការរំកិល Break-Even និងការចាប់យកផលចំណេញ RR ≥ 1:3 ឡើងទៅ។',
      'genesis.std5Outcome': 'លទ្ធផលអនុវត្ត: ការពារដើមទុនតាមរូបមន្ត Risk-to-Reward (RR ≥ 1:3 ឡើងទៅ)។',
      'genesis.quoteText': '"ជោគជ័យក្នុងការជួញដូរ មិនមែនកើតឡើងដោយសារអ្នកមិនដែលខាតនោះទេ ប៉ុន្តែ កើតចេញពីការរក្សាវិន័យ និងការការពារដើមទុនរបស់អ្នកឱ្យបានល្អបំផុត។"',
      'genesis.quoteAuthor': '— ប្លង់មេស្ថាប័ន SMC Genesis • BlueX',
      'genesis.applyTelegramBtn': 'ផ្ញើសារផ្ទាល់ទៅកាន់ BlueX លើ Telegram (DM: @Le_Bluue)',
      'genesis.communityTelegramBtn': 'ចូលរួមក្រុមសហគមន៍ផ្លូវការ (t.me/bluexacademy)',
      'genesis.announcementBadge': '🔥 បើកទទួលសិស្សចូលរៀន',
      'genesis.announcementText': 'ថ្នាក់បង្រៀន SMC Genesis — រៀនជួញដូរមាស (XAU/USD) តាមក្បួនស្ថាប័នជាមួយ BlueX',
      'genesis.announcementBtn': 'ចុះឈ្មោះចូលរៀនតាម Telegram →',
      'genesis.spotlightBadge': '🎯 ថ្នាក់បង្រៀនផ្លូវការ SMC Genesis',
      'genesis.spotlightTitle': 'ចុះឈ្មោះចូលរៀនថ្នាក់ស្ថាប័ន SMC Genesis',
      'genesis.spotlightSub': 'យើងបំបាត់ចោលការស្មានបែប Retail ដើម្បីបង្រៀនអ្នកពីភាពសុក្រឹតក្នុងការជួញដូរស្របតាមស្ថាប័ន។ ទទួលបានទំនុកចិត្ត ច្បាប់វិន័យ និងទម្លាប់ជួញដូររបស់ Trader អាជីព។',
      'genesis.spotlightStatus': '● បើកទទួលសិស្ស • ចំនួនកំណត់ក្នុងមួយថ្នាក់',
      'genesis.spotlightPerk1Title': 'កម្មវិធីសិក្សាជាប្រព័ន្ធក្នុងថ្នាក់',
      'genesis.spotlightPerk1Desc': 'ការបង្រៀនផ្ទាល់ពី Master Trader BlueX តាមរយៈមេរៀននីមួយៗ ការពន្យល់លើ Chart ជាក់ស្តែង និងការឆ្លើយសំណួរក្នុងថ្នាក់។',
      'genesis.spotlightPerk2Title': 'ក្បួនច្បាប់ប្រតិបត្តិការសុក្រឹត',
      'genesis.spotlightPerk2Desc': 'គ្មានការស្មានដោយអារម្មណ៍។ ច្បាប់ច្បាស់លាស់សម្រាប់ Body-Close BOS, ទម្រង់ S&D ទាំង ៤ និងរូបមន្តចូលផ្សារទាំង ៣។',
      'genesis.spotlightPerk3Title': 'ការវិភាគលើ Chart មាសផ្ទាល់',
      'genesis.spotlightPerk3Desc': 'វិភាគរចនាសម្ព័ន្ធទីផ្សារមាស (XAU/USD) មុនពេល Session សំខាន់ៗបើកដំណើរការ។ មើលឃើញការកំណត់តំបន់ស្ថាប័នជាក់ស្តែង។',
      'genesis.spotlightPerk4Title': 'សហគមន៍សិស្សផ្លូវការ',
      'genesis.spotlightPerk4Desc': 'សិទ្ធិចូលរួមក្នុងក្រុមសហគមន៍សិស្ស (t.me/bluexacademy) ដើម្បីតាមដានការវិភាគទិសដៅប្រចាំថ្ងៃ និងបង្កើនសមត្ថភាពជាបន្តបន្ទាប់។',
      'genesis.spotlightActionTitle': 'ត្រៀមខ្លួនរួចរាល់ហើយឬនៅដើម្បីក្លាយជា Trader ស្ថាប័ន?',
      'genesis.spotlightActionDesc': 'កំណត់ចំនួនសិស្សក្នុងមួយថ្នាក់ដើម្បីធានាការយល់ដឹងស៊ីជម្រៅ និងការអនុវត្តប្រកបដោយប្រសិទ្ធភាព។',
      'genesis.spotlightActionBtn': '⚡ សាកសួរចុះឈ្មោះចូលរៀន: DM @Le_Bluue',
      'genesis.floatingCta': '⚡ ចុះឈ្មោះចូលរៀន: DM @Le_Bluue',
      'genesis.brokerBadge': 'ល្បឿនប្រតិបត្តិការ & សាច់ប្រាក់ស្ថាប័ន',
      'genesis.brokerTitle': 'Broker ដៃគូដែលណែនាំសម្រាប់អនុវត្ត SMC',
      'genesis.brokerDesc': 'ការអនុវត្ត Smart Money Concepts ទាមទារល្បឿនលឿនបំផុត, Spreads ទាបបំផុត, សាច់ប្រាក់ជ្រៅ និងគ្មាន Slippage សិប្បនិម្មិត។ យើងសូមណែនាំដៃគូដែលមានអាជ្ញាប័ណ្ណលំដាប់កំពូលដូចខាងក្រោម:',
      'genesis.brokerSuperfinNote': 'ដៃគូកំពូលលេខ #១ • Raw ECN Spreads • ល្បឿនលឿនបំផុត',
      'genesis.brokerTrenoNote': 'ដៃគូផ្លូវការ • Raw Spreads • ល្បឿនលឿនបំផុត',
      'genesis.brokerGtcNote': 'អាជ្ញាប័ណ្ណសកលច្រើន • សាច់ប្រាក់កម្រិតស្ថាប័ន',
      'genesis.brokerLirunexNote': 'Broker STP មានអាជ្ញាប័ណ្ណ • សាច់ប្រាក់ Forex & មាសជ្រៅ',
      'genesis.faqBadge': 'សំណួរដែលសួរញឹកញាប់',
      'genesis.faqTitle': 'អ្វីៗទាំងអស់ដែលអ្នកត្រូវដឹងអំពី SMC Genesis',
      'genesis.faq1Q': 'តើអ្វីដែលធ្វើឱ្យ SMC Genesis ខុសប្លែកទាំងស្រុងពីការវិភាគបច្ចេកទេសទូទៅ?',
      'genesis.faq1A': 'ការវិភាគបែប Retail ពឹងផ្អែកលើទម្រង់ក្រាហ្វិកស្មានៗ និង Trendline ធម្មតា ដែលស្ថាប័នធំៗតែងតែរុញឱ្យបុកដើម្បីយក Liquidity។ SMC Genesis បង្រៀនអ្នកពីរបៀបដែលស្ថាប័នរុញតម្លៃពិតប្រាកដ កន្លែងដែល Stop ប្រមូលផ្តុំ និងរបៀបចូល Trade ក្រោយការបោសសម្អាតរួចរាល់នៅតំបន់ Supply & Demand។',
      'genesis.faq2Q': 'តើអ្នកទើបចាប់ផ្តើមអាចរៀន SMC Genesis បានទេ ឬត្រូវការបទពិសោធន៍ពីមុន?',
      'genesis.faq2A': 'តាមពិតទៅ អ្នកទើបចាប់ផ្តើមច្រើនតែយល់បានលឿនជាង ព្រោះពួកគេចាប់ផ្តើមផ្ទាល់ជាមួយគោលការណ៍គ្រឹះស្ថាប័នច្បាស់លាស់។ SMC Genesis ចាប់ផ្តើមពីមូលដ្ឋានគ្រឹះនៃ Liquidity ទីផ្សារ ហើយកសាងឡើងមួយជំហានម្តងៗរហូតដល់ការអនុវត្តកម្រិតខ្ពស់។',
      'genesis.faq3Q': 'តើឧបករណ៍ហិរញ្ញវត្ថុណាខ្លះដែលដំណើរការល្អបំផុតជាមួយ SMC Genesis?',
      'genesis.faq3A': 'SMC Genesis គឺជាក្របខ័ណ្ឌ Supply & Demand សកល។ វាដំណើរការយ៉ាងល្អឥតខ្ចោះលើមាស (XAUUSD), គូរូបិយប័ណ្ណសំខាន់ៗ (EURUSD, GBPUSD, USDJPY), សន្ទស្សន៍ភាគហ៊ុន (US30, NAS100) និងរូបិយប័ណ្ណឌីជីថល (BTC, ETH)។',
      'genesis.faq4Q': 'តើខ្ញុំអាចរំពឹងទទួលបានសមាមាត្រ R:R កម្រិតណាពីយុទ្ធសាស្ត្រនេះ?',
      'genesis.faq4A': 'Setup របស់ SMC ផ្តោតលើផលចំណេញ Asymmetric ចាប់ពី 1:3 ដល់ 1:5+។ ដោយសារចំណុចចូលត្រូវបានសម្រិតសម្រាំងលើ Timeframe តូចនៅតំបន់ Imbalance ច្បាស់លាស់ Stop Loss គឺតូច និងមានសុវត្ថិភាពខ្ពស់។',
      'genesis.faq5Q': 'តើខ្ញុំអាចចុះឈ្មោះចូលរៀនថ្នាក់នេះ ឬទាក់ទងមកកាន់ BlueX ដោយផ្ទាល់ដោយរបៀបណា?',
      'genesis.faq5A': 'ដើម្បីចុះឈ្មោះចូលរៀន ឬសាកសួរព័ត៌មាន សូមផ្ញើសារផ្ទាល់ (DM) ទៅកាន់ Telegram របស់ BlueX: @Le_Bluue។ ហើយដើម្បីចូលរួមការពិភាក្សា និងមើលការវិភាគទីផ្សារប្រចាំថ្ងៃ សូមចូលរួមក្នុងក្រុម Telegram សហគមន៍: t.me/bluexacademy។',
      'genesis.ctaTitle': 'ត្រៀមខ្លួនរួចរាល់ហើយឬនៅដើម្បីឈានជើងចូលក្នុងលំហូរស្ថាប័ន?',
      'genesis.ctaSub': 'បញ្ឈប់ការផ្តល់ប្រាក់ឱ្យទីផ្សារដោយងងឹតងងល់។ ទំនាក់ទំនងផ្ទាល់ជាមួយ BlueX ឬចូលរួមក្នុងសហគមន៍ Trader របស់យើង។',

      // ========================================================
      // Gold Hedging Protocol (Khmer)
      // ========================================================
      'hedging.heroBadge': 'ស្ថាបត្យកម្មរតនាគារ & Delta-Neutral មាសសុទ្ធ',
      'hedging.heroSubBadge': 'ការតភ្ជាប់រវាងហាងមាសរូបវន្ត និង XAU/USD Digital',
      'hedging.heroTitle': 'ពិធីការការពារហានិភ័យមាស <span class="gold-accent">Gold Hedging</span>',
      'hedging.heroDesc': 'លុបបំបាត់ហានិភ័យការប្រែប្រួលថ្លៃមាសសម្រាប់ហាងមាស ហាងលក់គ្រឿងអលង្ការ និងឃ្លាំងស្តុកមាស។ បម្លែងឯកតាមាសខ្មែរដូចជា តម្លឹង ជី និងក្រាម ទៅជាទំហំកិច្ចសន្យាឌីជីថល (Lots) លើ MT4/MT5 យ៉ាងជាក់លាក់ ដើម្បីការពារចំណេញពីថ្លៃឈ្នួល និងគម្លាតថ្លៃទិញ-លក់បាន ១០០%។',
      'hedging.btnCalc': '⚡ បើកម៉ាស៊ីនគណនា Hedging',
      'hedging.btnArch': 'យន្តការ Delta-Neutral ➔',
      'hedging.ribbonDelta': 'លំនឹង Delta-Neutral ស្មើ ០',
      'hedging.ribbonConversion': 'បម្លែងទំហំ Lot ស្តង់ដារសុក្រឹត',
      'hedging.ribbonProfit': 'ការពារប្រាក់ចំណេញពីគម្លាតថ្លៃ និងឈ្នួល ១០០%',
      'hedging.calcBadge': 'ឧបករណ៍រតនាគារតាមពេលវេលាជាក់ស្តែង',
      'hedging.calcTitle': 'ម៉ាស៊ីនគណនា <span class="gold-accent">Hedging មាសរូបវន្តទៅឌីជីថល</span>',
      'hedging.calcSubtitle': 'គណនាបញ្ជាការពារហានិភ័យតាមគណិតវិទ្យាសុក្រឹត ប្រាក់តម្កល់ Margin និងទុនបម្រុងសុវត្ថិភាពដើម្បីរក្សាតុល្យភាព Delta-Neutral។',
      'hedging.ribbonStep1Title': '១. ថ្លឹងទម្ងន់ & ទូទាត់ប្រាក់រូបវន្ត',
      'hedging.ribbonStep1Sub': 'អតិថិជនដោះដូរមាសនៅតុហាងតាមតម្លៃក្នុងស្រុក',
      'hedging.ribbonStep2Title': '២. បើកបញ្ជា Hedge (១០ វិនាទី)',
      'hedging.ribbonStep2Sub': 'ចុច Sell/Buy តាមទំហំ Lot ដែលម៉ាស៊ីនបង្ហាញ',
      'hedging.ribbonStep3Title': '៣. ហានិភ័យស្មើ 0%',
      'hedging.ribbonStep3Sub': 'ការពារប្រាក់ចំណេញពីគម្លាតថ្លៃ និងឈ្នួល ១០០%',
      'hedging.assetSelectLabel': '១. ជ្រើសរើសលោហៈធាតុដ៏មានតម្លៃ',
      'hedging.metalGoldName': 'មាស (XAU/USD)',
      'hedging.metalSilverName': 'ប្រាក់ (XAG/USD)',
      'hedging.btnRefresh': 'ទាញតម្លៃថ្មី',
      'hedging.step1Label': '២. ចរន្តស្តុកមាសរូបវន្តក្នុងហាង',
      'hedging.inputStep1Title': 'ចរន្តស្តុកមាសរូបវន្ត (តុហាងមាសរបស់អ្នក)',
      'hedging.inputStep1Desc': 'ជ្រើសរើសចរន្តស្តុក និងទម្ងន់មាសជាក់ស្តែងដែលអតិថិជនដោះដូរ',
      'hedging.dirBuyTitle': 'ហាងទិញមាសចូល',
      'hedging.dirBuySub': 'ស្តុកមាសកើន (+ទម្ងន់) ➔ ត្រូវបើក Digital SHORT',
      'hedging.dirSellTitle': 'ហាងលក់មាសចេញ',
      'hedging.dirSellSub': 'ស្តុកមាសថយ (-ទម្ងន់) ➔ ត្រូវបើក Digital LONG',
      'hedging.presetsCaption': 'ទំហំស្តង់ដារហាងមាស (Quick Presets):',
      'hedging.fieldWeight': 'ទម្ងន់ជាក់ស្តែង',
      'hedging.fieldUnit': 'ឯកតា',
      'hedging.localRateLabel': '៣. ថ្លៃទីផ្សារប្រាក់រូបវន្តជាក់ស្តែងនៅកម្ពុជា (ក្រៅ Digital)',
      'hedging.btnSyncSpot': 'ទាញតាម Spot',
      'hedging.damlungRateLabel': 'ថ្លៃក្នុង ១ តម្លឹង (ដុល្លារ / ១ តម្លឹង)',
      'hedging.chiRateLabel': 'គិតជា ១ ជី (ដុល្លារ / ១ ជី)',
      'hedging.localRateHelp': 'តម្លៃប្រាក់រូបវន្តជាក់ស្តែងដែលទិញ-លក់នៅតុហាងមាស។ ១ តម្លឹង = ១០ ជី = ៣៧.៥ ក្រាម ≈ ១.២០៥៦៥ Troy Ounces។',
      'hedging.step2Label': '៤. ទម្ងន់មាសរូបវន្ត និងឯកតា',
      'hedging.shopPresetsTitle': 'ទំហំស្តង់ដារហាងមាស (Quick Presets):',
      'hedging.inputStep2Title': 'ដើមទុនគណនី & ទុនបម្រុងសុវត្ថិភាព',
      'hedging.inputStep2Desc': 'កំណត់ចំនួនទុនដើម្បីធានាថាគណនីមិនដែលរងការ Stop-Out',
      'hedging.paramSpot': 'ថ្លៃមាសពិភពលោក Spot ($/oz)',
      'hedging.paramLeverage': 'Leverage ឈ្មួញកណ្តាល',
      'hedging.accountBalanceLabel': '៥. ចំនួនដើមទុនក្នុងគណនី Broker (សមតុល្យ $ USD)',
      'hedging.btnAutoFillBalance': 'បំពេញទុនសុវត្ថិភាពស្វ័យប្រវត្តិ',
      'hedging.balanceHelperNote': 'តើគួរដាក់ទុនប៉ុន្មាន៖ បញ្ចូលទុនរបស់អ្នកដើម្បីផ្ទៀងផ្ទាត់ថាតើទុនបម្រុងរបស់អ្នកអាចទប់ទល់នឹងការប្រែប្រួលហាងឆេងទីផ្សារដោយសុវត្ថិភាព ឬត្រូវបន្ថែមទុន។',
      'hedging.paramBuffer': 'ទុនបម្រុងការប្រែប្រួលថ្លៃ ($/oz)',
      'hedging.bufferHelp': 'ទុនបម្រុងសុវត្ថិភាពក្នុងគណនី Broker ដើម្បីការពារកុំឱ្យ Stop-Out នៅពេលទីផ្សារប្រែប្រួលរហ័ស មុនពេលស្តុកមាសត្រូវបានទូទាត់។',
      'hedging.btnCopyOrder': 'ចម្លងបញ្ជាជួញដូរ',
      'hedging.cashCounterBadge': 'ប្រាក់រូបវន្តនៅតុហាង & ប្រាក់ចំណេញគម្លាតដែលបានចាក់សោ',
      'hedging.counterCashLabel': 'ប្រាក់រូបវន្តទូទាត់នៅតុហាង:',
      'hedging.digitalSpotLabel': 'តម្លៃ Spot ឌីជីថល (Hedge):',
      'hedging.lockedSpreadLabel': '🔒 ប្រាក់ចំណេញសុទ្ធដែលបានការពារ:',
      'hedging.resBrokerLots': 'ទំហំ Lot ស្តង់ដារលើ Broker',
      'hedging.resResidual': 'ទម្ងន់នៅសល់មិនទាន់ Hedged',
      'hedging.resNotional': 'តម្លៃសរុបនៃស្តុកមាសរូបវន្ត',
      'hedging.resMargin': 'ប្រាក់តម្កល់ Margin ដំបូង',
      'hedging.stopOutRisk': 'កម្រិត Spot ដែលប្រឈមនឹង Stop-Out',
      'hedging.safeCapBadge': 'ទុនគណនីសុវត្ថិភាពដែលណែនាំ',
      'hedging.safeCapTag': 'ស្ថាបត្យកម្មគ្មាន Stop-Out',
      'hedging.healthStatusLabel': 'ស្ថានភាពដើមទុនគណនី:',
      'hedging.fastSopTitle': '⚡ សកម្មភាព ៣០ វិនាទីសម្រាប់បេឡាករ:',
      'hedging.fastStep1': 'ទូទាត់ប្រាក់ជាមួយអតិថិជននៅតុហាង',
      'hedging.fastStep2': 'បើក App MT5 & ដាក់បញ្ជាទំហំ',
      'hedging.fastStep3': 'ហានិភ័យត្រូវបានលុបបំបាត់។ ប្រាក់ចំណេញត្រូវបានការពារ ១០០%។',
      'hedging.toggleDetails': '▼ បង្ហាញរូបមន្តគណិតវិទ្យា & ទម្ងន់នៅសល់',
      'hedging.hideDetails': '▲ លាក់ព័ត៌មានលម្អិត',
      'hedging.userBalanceRow': 'ទុនដែលអ្នកបានបញ្ចូល:',
      'hedging.capRowMargin': 'Margin តម្កល់ (Broker ចាក់សោ):',
      'hedging.capRowBuffer': 'ទុនបម្រុងប្រែប្រួលថ្លៃ (+$100/oz):',
      'hedging.balanceStatusLabel': 'ស្ថានភាពទុនបម្រុងសុវត្ថិភាព:',
      'hedging.sopHeader': 'របៀបប្រើប្រាស់ជាក់ស្តែងនៅតុហាងមាស (How Every Shop Uses It)',
      'hedging.step1Title': 'អតិថិជនមកដោះដូរមាសនៅតុហាង',
      'hedging.step1Desc': 'ថ្លឹងទម្ងន់មាស (តម្លឹង/ជី) ➔ គណនាប្រាក់រូបវន្តជូនអតិថិជនតាមតម្លៃតុហាង។',
      'hedging.step2Title': 'បើក App MT5 / Broker រយៈពេល ១០ វិនាទី',
      'hedging.step2Desc': 'ចុច Sell/Buy តាមទំហំ Lots ដែលម៉ាស៊ីនបង្ហាញខាងលើ។',
      'hedging.step3Title': 'រួចរាល់ • ហានិភ័យមាសចុះថ្លៃស្មើ 0%',
      'hedging.step3Desc': 'ទោះមាសឡើងឬចុះ $100-$300 ក៏ប្រាក់ចំណេញហាងត្រូវបានការពារ ១០០%។',
      'hedging.proofTitle': 'រូបមន្តបម្លែងតាមកម្រិតស្ថាប័ន',
      'hedging.simTitle': 'សាកល្បងតេស្តហាងឆេងទីផ្សារធ្លាក់ចុះ៖ <span class="gold-accent">មើលជាក់ស្តែងពីរបៀបដែល Hedging ការពារប្រាក់របស់អ្នក</span>',
      'hedging.simSubtitle': 'តើមានអ្វីកើតឡើងចំពោះដើមទុនហាងរបស់អ្នក ប្រសិនបើតម្លៃមាសពិភពលោកប្រែប្រួលភ្លាមៗ? ចុចជ្រើសរើសស្ថានភាពខាងក្រោមដើម្បីតេស្តភ្លាមៗលើស្តុកមាសរបស់អ្នក៖',
      'hedging.balanceStatusLabel': 'ស្ថានភាពទុនបម្រុងសុវត្ថិភាព:',
      'hedging.sopHeader': 'របៀបប្រើប្រាស់ជាក់ស្តែងនៅតុហាងមាស (How Every Shop Uses It)',
      'hedging.step1Title': 'អតិថិជនមកដោះដូរមាសនៅតុហាង',
      'hedging.step1Desc': 'ថ្លឹងទម្ងន់មាស (តម្លឹង/ជី) ➔ គណនាប្រាក់រូបវន្តជូនអតិថិជនតាមតម្លៃតុហាង។',
      'hedging.step2Title': 'បើក App MT5 / Broker រយៈពេល ១០ វិនាទី',
      'hedging.step2Desc': 'ចុច Sell/Buy តាមទំហំ Lots ដែលម៉ាស៊ីនបង្ហាញខាងលើ។',
      'hedging.step3Title': 'រួចរាល់ • ហានិភ័យមាសចុះថ្លៃស្មើ 0%',
      'hedging.step3Desc': 'ទោះមាសឡើងឬចុះ $100-$300 ក៏ប្រាក់ចំណេញហាងត្រូវបានការពារ ១០០%។',
      'hedging.proofTitle': 'រូបមន្តបម្លែងតាមកម្រិតស្ថាប័ន',
      'hedging.archBadge': 'គោលការណ៍សម្រាប់អាជីវកម្មមាស',
      'hedging.archTitle': 'យន្តការនៃ <span class="gold-accent">លំនឹង Delta-Neutral</span>',
      'hedging.archSubtitle': 'ហាងមាសរូបវន្តបង្កើតប្រាក់ចំណេញជាប់លាប់ពីគម្លាតថ្លៃទិញ-លក់ និងថ្លៃឈ្នួលកែច្នៃ។ ការទុកឱ្យស្តុកមាសប្រឈមនឹងទីផ្សារដោយគ្មាន Hedging គឺជាការយកទុនអាជីវកម្មទៅលេងល្បែងជាមួយទីផ្សារពិភពលោក។',
      'hedging.unhedgedTag': 'ហាងមាសបុរាណដែលមិនបាន Hedging',
      'hedging.unhedgedTitle': 'ស្តុកមាសប្រឈមហានិភ័យ ១០០%',
      'hedging.unhedgedDesc': 'ហាងទិញមាស ១០០ តម្លឹង ($២៧៤,០០០) ពីអតិថិជន។ ឆ្លងចុងសប្តាហ៍ ថ្លៃមាសពិភពលោកធ្លាក់ចុះ $១២០/oz ដោយសារព័ត៌មានម៉ាក្រូសេដ្ឋកិច្ច។',
      'hedging.hedgedTag': 'ពិធីការ BLUEX DELTA-NEUTRAL',
      'hedging.hedgedTitle': 'លំនឹង Delta ស្មើ ០ សុក្រឹត (Δ = 0)',
      'hedging.hedgedDesc': 'ហាងកត់ត្រា ១០០ តម្លឹងក្នុង BlueX Terminal ហើយបើកបញ្ជា Short ១.២១ Lot XAU/USD ភ្លាមៗពេលទទួលមាសរូបវន្ត។',
      'hedging.protocolBadge': 'ពិធីការស្តង់ដារប្រតិបត្តិការ (SOP)',
      'hedging.protocolTitle': 'នីតិវិធីប្រតិបត្តិការ ៤ ជំហាន <span class="gold-accent">Dealer SOP</span>',
      'hedging.protocolSubtitle': 'នីតិវិធីដែលអនុវត្តដោយបេឡាធិការ នាយកឃ្លាំង និងអ្នកគ្រប់គ្រងរតនាគារ ដើម្បីលុបបំបាត់ Slippage និងរក្សាតុល្យភាព។',
      'hedging.sop1Title': 'ការថ្លឹងទម្ងន់ & ផ្ទៀងផ្ទាត់មាសចូល',
      'hedging.sop1Desc': 'ថ្លឹងគ្រឿងអលង្ការ ឬមាសដុំលើជញ្ជីងស្តង់ដារ។ កត់ត្រាចំនួនតម្លឹង ជី ឬក្រាមចូលក្នុងបញ្ជីហាងឱ្យបានច្បាស់លាស់ និងបញ្ជាក់កម្រិតទឹកមាស (៩៩.៩៩% ឬ ២៤K)។',
      'hedging.sop2Title': 'ការបើកបញ្ជាការពារហានិភ័យភ្លាមៗ',
      'hedging.sop2Desc': 'បើកកម្មវិធី Hedging (MT4/MT5) ហើយដាក់បញ្ជា Lot តាមការគណនា។ ប្រសិនបើហាងទិញមាសចូល ត្រូវដាក់ Market Short។ ប្រសិនបើហាងលក់មាសចេញ ត្រូវដាក់ Market Long។',
      'hedging.sop3Title': 'ការលក់មាសរូបវន្តចេញ & បិទបញ្ជាឌីជីថល',
      'hedging.sop3Desc': 'នៅពេលមាសរូបវន្តត្រូវបានលក់ទៅឱ្យអតិថិជនរាយ ឬបញ្ជូនទៅរោងចក្រចម្រាញ់ ត្រូវបិទបញ្ជាឌីជីថលដែលត្រូវគ្នានៅលើ MT4/MT5 ភ្លាមៗ។',
      'hedging.sop4Title': 'វិន័យ Swap-Free & ការគ្រប់គ្រងហិរញ្ញវត្ថុ',
      'hedging.sop4Desc': 'វដ្តស្តុកមាសជារឿយៗអូសបន្លាយច្រើនថ្ងៃ ឬសប្តាហ៍។ គណនីទូទៅកាត់ថ្លៃ Swap ពេលកាន់រំលងយប់ដែលធ្វើឱ្យបាត់ចំណេញ។ ត្រូវតែប្រើប្រាស់គណនី Swap-Free ស្ថាប័នជាដាច់ខាត។',
      'hedging.matrixBadge': 'តារាងបម្លែងខ្នាត',
      'hedging.matrixTitle': 'ស្តង់ដារទម្ងន់ <span class="gold-accent">កម្រិតស្ថាប័ន</span>',
      'hedging.matrixSubtitle': 'សមមូលគណិតវិទ្យារវាងឯកតាមាសប្រពៃណីខ្មែរ ទម្ងន់ម៉ែត្រ ឯកតាអន្តរជាតិ Troy Ounces និងកិច្ចសន្យាឌីជីថល Lots។',
      'hedging.colUnit': 'ឯកតាមាស',
      'hedging.colKhmer': 'ឈ្មោះប្រពៃណីខ្មែរ',
      'hedging.colGrams': 'ទម្ងន់គិតជាក្រាម (g)',
      'hedging.colOunces': 'Troy Ounces (oz)',
      'hedging.colLots': 'Lots ស្តង់ដារ MT4/MT5',
      'hedging.colEquiv': 'សមមូល',
      'hedging.brokerBadge': '★ ដៃគូហេដ្ឋារចនាសម្ព័ន្ធស្ថាប័នលេខ #១',
      'hedging.brokerTitle': 'ការអនុវត្តបញ្ជាគ្មាន Spread ជាមួយ <span class="emerald-accent">SuperFin</span>',
      'hedging.brokerDesc': 'ការការពារហានិភ័យលើស្តុកមាសទាមទារលក្ខខណ្ឌស្ថាប័នយ៉ាងតឹងរ៉ឹង។ SuperFin (ដៃគូកំពូលលេខ #១) ផ្តល់ Raw ECN Spread (0.0 pips លើ XAU/USD), គណនី Swap-Free និងល្បឿនបញ្ជូនបញ្ជាលឿនបំផុតក្រោម ១៥ មិល្លីវិនាទី។',
      'hedging.brokerCta': 'បើកគណនីស្ថាប័នលើ SuperFin ➔',
      'hedging.faqBadge': 'សំណួរដែលសួរញឹកញាប់',
      'hedging.faqTitle': 'សំណួរ-ចម្លើយអំពី <span class="gold-accent">Gold Hedging</span>',
      'hedging.q1Title': 'ហេតុអ្វីបានជាហាងយើងខ្ញុំត្រូវ Hedging បើមាសឡើងថ្លៃជានិច្ចក្នុងរយៈពេលវែង?',
      'hedging.q1Answer': 'ក្នុងនាមជាអ្នកលក់មាស ប្រភពចំណេញរបស់អ្នកគឺគម្លាតថ្លៃទិញ-លក់ និងថ្លៃឈ្នួលកែច្នៃ។ អ្នកកំពុងប្រកបអាជីវកម្មលក់រាយដែលទាមទារចរន្តលឿន មិនមែនជាការវិនិយោគទុករយៈពេលវែងឡើយ។ ការធ្លាក់ចុះ ៣%–៥% ភ្លាមៗក្នុងមួយសប្តាហ៍អាចលេបយកប្រាក់ចំណេញរាប់ខែរបស់អ្នក ប្រសិនបើស្តុកមាសមិនត្រូវបានការពារ។',
      'hedging.q2Title': 'តើមានអ្វីកើតឡើងប្រសិនបើមាសឡើងថ្លៃខ្លាំង ពេលដែលយើងកំពុងកាន់ Short Hedging?',
      'hedging.q2Answer': 'ប្រសិនបើថ្លៃមាសឡើងខ្ពស់ បញ្ជាឌីជីថល Short របស់អ្នកនឹងបង្ហាញការខាតបង់បណ្តោះអាសន្ន។ ប៉ុន្តែស្តុកមាសរូបវន្តនៅក្នុងទូហាងរបស់អ្នកបានឡើងថ្លៃក្នុងចំនួនទឹកប្រាក់ស្មើគ្នាបេះបិទ។ នេះហើយជាមូលហេតុដែលការរក្សាទុនបម្រុងសុវត្ថិភាព Safe Capital ($100/oz) មានសារៈសំខាន់បំផុត ដើម្បីធានាថាគណនីមិនរងការ Stop-Out។',
      'hedging.q3Title': 'តើយើងគ្រប់គ្រងទម្ងន់តូចៗក្រោម ០.០១ Lot (៣១.១ក្រាម) ដោយរបៀបណា?',
      'hedging.q3Answer': 'Broker MT4/MT5 អនុញ្ញាតឱ្យបើកបញ្ជាអប្បបរមា ០.០១ Lot (១ Troy Ounce = ៣១.១០ ក្រាម ≈ ០.៨៣ តម្លឹង)។ សម្រាប់ទម្ងន់តូចៗ ម៉ាស៊ីនគណនានឹងបង្ហាញទម្ងន់នៅសល់ (Micro-Residual)។ អ្នកគ្រាន់តែប្រមូលការទិញរាយតូចៗរហូតដល់គ្រប់ ០.០១ Lot ដើម្បីបើកបញ្ជា ដោយរក្សាប្រសិទ្ធភាព Hedging បានជាង ៩៨%។',
      'hedging.q4Title': 'តើយើងអាច Hedging លោហៈធាតុផ្សេងទៀតដូចជា ប្រាក់ ឬប្លាទីនបានទេ?',
      'hedging.q4Answer': 'បាន។ គោលការណ៍គណិតវិទ្យា Delta-Neutral គឺដូចគ្នាសម្រាប់ប្រាក់ (XAG/USD) និងប្លាទីន (XPT/USD) ដោយគ្រាន់តែកែសម្រួលទំហំកិច្ចសន្យាស្តង់ដារ (៥,០០០ oz ក្នុងមួយ Lot ប្រាក់)។ BlueX Terminal ផ្តល់រូបមន្តជាក់លាក់សម្រាប់តុរតនាគារពហុលោហៈ។',
      'hedging.floatingCta': 'ពិគ្រោះយោបល់រៀបចំរតនាគារ • DM @Le_Bluue',

      // Real Phnom Penh Case Study (Khmer)
      'hedging.caseBadge': '📍 ឧទាហរណ៍ជាក់ស្តែងនៅភ្នំពេញ',
      'hedging.caseTitle': 'របៀបដែលហាងមាស ហេង ដារ៉ា (ផ្សារធំថ្មី) ការពារមិនឱ្យខាត <span class="gold-accent">$3,375.00</span> ក្នុងចុងសប្តាហ៍',
      'hedging.caseCol1Title': 'លំហូរចូលថ្ងៃសៅរ៍ (ទិញមាសចូល)',
      'hedging.caseCol1Desc': 'នៅរសៀលថ្ងៃសៅរ៍ អតិថិជនបានលក់មាសគ្រឿងចំនួន <strong>២០ តម្លឹង (៧៥០.០០ ក្រាម)</strong> មកឱ្យហាង។ បេឡាករបានទូទាត់ប្រាក់សុទ្ធ <strong>$96,000 USD</strong> ក្នុងតម្លៃ $4,800/តម្លឹង (Spot ពិភពលោក $3,948/oz)។',
      'hedging.caseCol2Title': 'សកម្មភាព ១០ វិនាទី (Hedging)',
      'hedging.caseCol2Desc': 'ជំនួសឱ្យការបារម្ភខ្លាចមាសធ្លាក់ថ្លៃថ្ងៃអាទិត្យ ម្ចាស់ហាងបានបើក BlueX Terminal ហើយចុច <strong>Sell 0.24 Lot XAU/USD</strong> លើ MT5 ដើម្បីចាក់សោប្រាក់ចំណេញកម្រៃជើងសារ $789.80។',
      'hedging.caseCol3Title': 'ទីផ្សារធ្លាក់ចុះថ្ងៃចន្ទ (ការពារ ១០០%)',
      'hedging.caseCol3Desc': 'ព្រឹកថ្ងៃចន្ទ ម៉ោង ៦:០០៖ ព័ត៌មានអន្តរជាតិផ្ទុះឡើង តម្លៃមាសពិភពលោកធ្លាក់ចុះយ៉ាងគំហុក <strong>-$140.00/oz</strong>។ ហាងដែលមិនបាន Hedge ខាតបង់លើស្តុក $3,375។ ចំណែកហាង ហេង ដារ៉ា ទទួលបានប្រាក់ចំណេញពី MT5 +$3,360 ដែលទូទាត់ការខាតបង់ស្មើគ្នាទាំងស្រុង។ ការខាតបង់សុទ្ធ៖ <strong>$0.00</strong>។',

      // Crash & Rally Simulator (Khmer)
      'hedging.simBadge': 'ម៉ាស៊ីនពិសោធន៍ការប្រែប្រួលទីផ្សារគំហុក',
      'hedging.simTitle': 'ពិសោធន៍ស្តុកមាសជាក់ស្តែងធៀបនឹងកិច្ចសន្យាឌីជីថល',
      'hedging.simSubtitle': 'ពិនិត្យមើលផលប៉ះពាល់លើការទិញមាស ១០ តម្លឹង ប្រសិនបើតម្លៃមាសពិភពលោកធ្លាក់ចុះ -$100/oz ឬហក់ឡើង +$100/oz',
      'hedging.simShockLabel': 'ជ្រើសរើសទំហំរលាក់ទីផ្សារ:',
      'hedging.simUnhedgedBadge': 'ហាងបុរាណដែលមិនបាន HEDGE (រងហានិភ័យពេញលេញ)',
      'hedging.simUnhedgedTitle': 'ការខាតបង់លើស្តុកជាក់ស្តែង',
      'hedging.simRowStockDeval': 'ការថយចុះតម្លៃស្តុកមាសរូបវន្ត:',
      'hedging.simRowDigitalProtect': 'ការការពារពីកិច្ចសន្យាឌីជីថល:',
      'hedging.simRowNetLoss': 'លទ្ធផលចំណេញ/ខាតសុទ្ធ:',
      'hedging.simHedgedBadge': 'ពិធីការ BLUEX DELTA-NEUTRAL (ហាងមាន HEDGING)',
      'hedging.simHedgedTitle': 'លទ្ធផលមានលំនឹងសុវត្ថិភាព ១០០%',
      'hedging.simRowDigitalGain': 'ប្រាក់ចំណេញពី MT5 Short Hedge:',
      'hedging.simRowNetFluct': 'ការប្រែប្រួលសុទ្ធ:',

      // Progressive 3-Step Navigation (Khmer)
      'hedging.tab1': '១. លំហូរទិញ-លក់នៅតុហាង',
      'hedging.tab2': '២. ដើមទុន & ទុនបម្រុងសុវត្ថិភាព',
      'hedging.tab3': '៣. សំបុត្របញ្ជា MT4/MT5',
      'hedging.btnNextStep2': 'បន្ទាប់៖ ទុនបម្រុងសុវត្ថិភាព ➔',
      'hedging.btnBackStep1': '← ត្រឡប់ទៅលំហូរទិញ-លក់',
      'hedging.btnNextStep3': 'មើលសំបុត្របញ្ជា MT5 ➔',

      // Footer
      'footer.copy': '© 2026 BlueX. គ្រប់គ្រងអហំការរបស់អ្នក។ គ្រប់គ្រងការជួញដូររបស់អ្នក។ រក្សាសិទ្ធិគ្រប់យ៉ាង។'
    }
  };

  // ========================================================
  // 4. FOREX & GOLD LOT SIZE & RISK CALCULATOR ENGINE
  // ========================================================
  const calcPairSelect = document.getElementById('calcPair');
  const calcBalanceInput = document.getElementById('calcBalance');
  const calcStopLossInput = document.getElementById('calcStopLoss');
  const calcRiskPercentInput = document.getElementById('calcRiskPercent');
  const calcRiskInputLabel = document.getElementById('calcRiskInputLabel');
  const calcRiskPrefix = document.getElementById('calcRiskPrefix');
  const calcRiskSuffix = document.getElementById('calcRiskSuffix');
  const calcModeCashBtn = document.getElementById('calcModeCashBtn');
  const calcModePctBtn = document.getElementById('calcModePctBtn');
  const calcPresetBtnsContainer = document.getElementById('calcPresetBtns');
  const calcStopLossLabel = document.getElementById('calcStopLossLabel');
  const calcStopLossUnit = document.getElementById('calcStopLossUnit');
  const presetBtns = document.querySelectorAll('.preset-btn');

  // Outputs
  const calcLotOutput = document.getElementById('calcLotOutput');
  const calcRiskCashDisplay = document.getElementById('calcRiskCashDisplay');
  const calcCashLossVal = document.getElementById('calcCashLossVal');
  const calcPipVal = document.getElementById('calcPipVal');
  const calcRewardVal = document.getElementById('calcRewardVal');
  const riskSafetyBadge = document.getElementById('riskSafetyBadge');

  // Risk Mode state: 'percent' or 'cash'
  let calcRiskMode = 'percent';

  // Instrument specifications
  // pipValPerLot = cash value per 1 pip of stop loss for 1 standard lot
  const instruments = {
    XAUUSD: { name: 'Gold', unitName: 'oz Gold', slUnit: 'pips', pipValPerLot: 10, contractSize: 100, defaultSL: 30 },
    EURUSD: { name: 'EUR/USD', unitName: 'units', slUnit: 'pips', pipValPerLot: 10, contractSize: 100000, defaultSL: 25 },
    GBPUSD: { name: 'GBP/USD', unitName: 'units', slUnit: 'pips', pipValPerLot: 10, contractSize: 100000, defaultSL: 25 },
    USDJPY: { name: 'USD/JPY', unitName: 'units', slUnit: 'pips', pipValPerLot: 6.70, contractSize: 100000, defaultSL: 25 },
    AUDUSD: { name: 'AUD/USD', unitName: 'units', slUnit: 'pips', pipValPerLot: 10, contractSize: 100000, defaultSL: 20 },
    USDCAD: { name: 'USD/CAD', unitName: 'units', slUnit: 'pips', pipValPerLot: 7.30, contractSize: 100000, defaultSL: 25 },
    GBPJPY: { name: 'GBP/JPY', unitName: 'units', slUnit: 'pips', pipValPerLot: 6.70, contractSize: 100000, defaultSL: 35 },
    BTCUSD: { name: 'Bitcoin', unitName: 'BTC', slUnit: '$ move', pipValPerLot: 1, contractSize: 1, defaultSL: 500 }
  };

  currentLang = safeGetStorage('bluex_lang', 'en');
  const langToggleBtn = document.getElementById('langToggleBtn');
  const langBtnText = document.getElementById('langBtnText');

  function updateRiskModeUI() {
    if (calcModeCashBtn) calcModeCashBtn.classList.toggle('active', calcRiskMode === 'cash');
    if (calcModePctBtn) calcModePctBtn.classList.toggle('active', calcRiskMode === 'percent');

    if (calcRiskMode === 'cash') {
      if (calcRiskPrefix) calcRiskPrefix.style.display = 'block';
      if (calcRiskSuffix) calcRiskSuffix.style.display = 'none';
      if (calcRiskPercentInput) {
        calcRiskPercentInput.step = '10';
        calcRiskPercentInput.min = '1';
        calcRiskPercentInput.max = '100000';
        calcRiskPercentInput.placeholder = '100';
      }
      if (calcRiskInputLabel) {
        calcRiskInputLabel.textContent = currentLang === 'km' ? 'ចំនួនទឹកប្រាក់ហានិភ័យ ($)' : 'Risk Cash Amount ($)';
      }
      if (calcPresetBtnsContainer) {
        calcPresetBtnsContainer.style.display = 'none';
      }
    } else {
      if (calcRiskPrefix) calcRiskPrefix.style.display = 'none';
      if (calcRiskSuffix) calcRiskSuffix.style.display = 'block';
      if (calcRiskPercentInput) {
        calcRiskPercentInput.step = '0.1';
        calcRiskPercentInput.min = '0.1';
        calcRiskPercentInput.max = '10';
        calcRiskPercentInput.placeholder = '1.0';
      }
      if (calcRiskInputLabel) {
        calcRiskInputLabel.textContent = currentLang === 'km' ? 'ភាគរយហានិភ័យ (%)' : 'Risk Percentage (%)';
      }
      if (calcPresetBtnsContainer) {
        calcPresetBtnsContainer.style.display = 'flex';
      }
    }
  }

  function setRiskMode(mode) {
    if (calcRiskMode === mode) return;
    const balance = Math.max(1, parseFloat(calcBalanceInput ? calcBalanceInput.value : '10000') || 10000);
    const curVal = parseFloat(calcRiskPercentInput ? calcRiskPercentInput.value : '1') || 1;

    if (mode === 'cash') {
      // Transition from % to $: Cash = Balance * (% / 100)
      const cashVal = Math.round((balance * (curVal / 100)) * 100) / 100;
      calcRiskMode = 'cash';
      updateRiskModeUI();
      if (calcRiskPercentInput) calcRiskPercentInput.value = cashVal > 0 ? cashVal : 100;
    } else {
      // Transition from $ to %: % = (Cash / Balance) * 100
      const pctVal = Math.round(((curVal / balance) * 100) * 10) / 10;
      calcRiskMode = 'percent';
      updateRiskModeUI();
      if (calcRiskPercentInput) calcRiskPercentInput.value = pctVal > 0 ? pctVal : 1.0;
      // sync preset buttons
      presetBtns.forEach(b => {
        b.classList.toggle('active', parseFloat(b.getAttribute('data-risk')) === pctVal);
      });
    }
    calculateLotSize();
  }

  function updatePairSpecs() {
    const pair = calcPairSelect ? calcPairSelect.value : 'XAUUSD';
    const spec = instruments[pair] || instruments.XAUUSD;

    if (calcStopLossUnit) {
      calcStopLossUnit.textContent = spec.slUnit;
    }
    if (calcStopLossLabel) {
      calcStopLossLabel.textContent = currentLang === 'km' 
        ? `Stop Loss (${spec.slUnit})` 
        : `Stop Loss (${spec.slUnit.charAt(0).toUpperCase() + spec.slUnit.slice(1)})`;
    }
    updateRiskModeUI();
  }

  function calculateLotSize() {
    if (!calcBalanceInput || !calcStopLossInput || !calcRiskPercentInput) return;

    const balance = Math.max(1, parseFloat(calcBalanceInput.value) || 0);
    const stopLoss = Math.max(0.1, parseFloat(calcStopLossInput.value) || 0);
    const rawRiskVal = Math.max(0.01, parseFloat(calcRiskPercentInput.value) || 0);
    const pair = calcPairSelect ? calcPairSelect.value : 'XAUUSD';
    const spec = instruments[pair] || instruments.XAUUSD;

    // 1. Calculate maximum allowed cash loss & effective percentage
    let cashRisk = 0;
    let effectiveRiskPercent = 0;

    if (calcRiskMode === 'cash') {
      cashRisk = rawRiskVal;
      effectiveRiskPercent = (cashRisk / balance) * 100;
    } else {
      effectiveRiskPercent = rawRiskVal;
      cashRisk = balance * (effectiveRiskPercent / 100);
    }

    // 2. Calculate standard lot size: CashRisk / (SL * PipValuePerLot)
    let calculatedLots = cashRisk / (stopLoss * spec.pipValPerLot);
    
    // Clamp to minimum 0.01 lot
    if (calculatedLots < 0.01) {
      calculatedLots = 0.01;
    }

    // Format lot size
    const lotDisplay = calculatedLots >= 10 ? calculatedLots.toFixed(1) : calculatedLots.toFixed(2);
    if (calcLotOutput) calcLotOutput.textContent = lotDisplay;

    // 3. Update cash risk display
    if (calcRiskCashDisplay) {
      const pctFormatted = effectiveRiskPercent.toFixed(2);
      calcRiskCashDisplay.textContent = `$${cashRisk.toFixed(2)} ${currentLang === 'km' ? 'ហានិភ័យសាច់ប្រាក់' : 'cash risk'} (${pctFormatted}%)`;
    }

    // 4. Max Cash Loss
    const actualCashLoss = calculatedLots * stopLoss * spec.pipValPerLot;
    if (calcCashLossVal) {
      calcCashLossVal.textContent = `$${actualCashLoss.toFixed(2)}`;
    }

    // 5. Point / Pip Value for this specific position
    const totalPipVal = calculatedLots * spec.pipValPerLot;
    if (calcPipVal) {
      calcPipVal.textContent = `$${totalPipVal.toFixed(2)}`;
    }

    // 6. Asymmetric 1:3 Target Profit (Rule of Thumb)
    const targetReward = actualCashLoss * 3;
    if (calcRewardVal) {
      calcRewardVal.textContent = `+$${targetReward.toFixed(2)}`;
    }

    // 7. Risk Safety Badge Logic
    if (riskSafetyBadge) {
      if (effectiveRiskPercent <= 1.0) {
        riskSafetyBadge.innerHTML = `
          <span class="badge-dot green"></span>
          <span>${currentLang === 'km' ? 'ហានិភ័យមានវិន័យ' : 'Disciplined Risk'}</span>
        `;
        riskSafetyBadge.style.borderColor = 'rgba(212, 255, 0, 0.4)';
        riskSafetyBadge.style.background = 'rgba(212, 255, 0, 0.08)';
        riskSafetyBadge.style.color = '#d4ff00';
      } else if (effectiveRiskPercent <= 2.0) {
        riskSafetyBadge.innerHTML = `
          <span class="badge-dot" style="background:#ffb800; box-shadow:0 0 10px #ffb800;"></span>
          <span>${currentLang === 'km' ? 'ហានិភ័យកម្រិតមធ្យម' : 'Moderate Risk'}</span>
        `;
        riskSafetyBadge.style.borderColor = 'rgba(255, 184, 0, 0.4)';
        riskSafetyBadge.style.background = 'rgba(255, 184, 0, 0.08)';
        riskSafetyBadge.style.color = '#ffb800';
      } else {
        riskSafetyBadge.innerHTML = `
          <span class="badge-dot" style="background:#ef4444; box-shadow:0 0 10px #ef4444;"></span>
          <span>${currentLang === 'km' ? 'ហានិភ័យខ្ពស់ - ខុសក្បួន' : 'High Risk Violation'}</span>
        `;
        riskSafetyBadge.style.borderColor = 'rgba(239, 68, 68, 0.4)';
        riskSafetyBadge.style.background = 'rgba(239, 68, 68, 0.08)';
        riskSafetyBadge.style.color = '#ef4444';
      }
    }
  }

  // ========================================================
  // 3. COMPLETE KHMER & ENGLISH LOCALIZATION ENGINE
  // ========================================================
  function switchLanguage(lang) {
    currentLang = lang;
    document.documentElement.setAttribute('lang', lang);

    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key] !== undefined) {
        el.innerHTML = translations[lang][key];
      }
    });

    if (langBtnText) {
      langBtnText.textContent = lang === 'km' ? 'English' : 'ខ្មែរ';
    }
    const langFlagEl = langToggleBtn ? langToggleBtn.querySelector('.lang-flag') : null;
    if (langFlagEl) {
      langFlagEl.textContent = lang === 'km' ? 'EN' : 'KH';
    }

    if (typeof updateFxButtonTexts === 'function') {
      updateFxButtonTexts();
    }

    // Update calculator dynamic labels/status
    updatePairSpecs();
    calculateLotSize();
    if (typeof window.recalcGoldHedging === 'function') {
      window.recalcGoldHedging();
    }

    safeSetStorage('bluex_lang', lang);
  }

  // Apply initial language
  switchLanguage(currentLang);

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      const nextLang = currentLang === 'en' ? 'km' : 'en';
      switchLanguage(nextLang);
    });
  }

  // Preset Buttons Event Listeners (0.5%, 1.0%, 2.0%)
  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      presetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const riskVal = btn.getAttribute('data-risk');
      if (calcRiskMode === 'cash') {
        setRiskMode('percent');
      }
      if (calcRiskPercentInput) {
        calcRiskPercentInput.value = riskVal;
      }
      calculateLotSize();
    });
  });

  // Risk Mode Switch Buttons ($ Cash vs % Percent)
  if (calcModeCashBtn) {
    calcModeCashBtn.addEventListener('click', () => setRiskMode('cash'));
  }
  if (calcModePctBtn) {
    calcModePctBtn.addEventListener('click', () => setRiskMode('percent'));
  }

  // Input listeners
  if (calcPairSelect) {
    calcPairSelect.addEventListener('change', () => {
      const pair = calcPairSelect.value;
      const spec = instruments[pair];
      if (spec && calcStopLossInput) {
        calcStopLossInput.value = spec.defaultSL;
      }
      updatePairSpecs();
      calculateLotSize();
    });
  }

  if (calcBalanceInput) calcBalanceInput.addEventListener('input', calculateLotSize);
  if (calcStopLossInput) calcStopLossInput.addEventListener('input', calculateLotSize);
  if (calcRiskPercentInput) {
    calcRiskPercentInput.addEventListener('input', () => {
      if (calcRiskMode === 'percent') {
        const cur = parseFloat(calcRiskPercentInput.value);
        presetBtns.forEach(b => {
          if (parseFloat(b.getAttribute('data-risk')) === cur) {
            b.classList.add('active');
          } else {
            b.classList.remove('active');
          }
        });
      }
      calculateLotSize();
    });
  }

  // Initial Calculation Run
  updatePairSpecs();
  calculateLotSize();

  // ========================================================
  // 4B. GOLD & SILVER HEDGING PROTOCOL REAL-TIME CALCULATOR ENGINE
  // ========================================================
  function initGoldHedgingCalculator() {
    const hedgeWeightInput = document.getElementById('hedgeWeightInput');
    const hedgeWeightSlider = document.getElementById('hedgeWeightSlider');
    const hedgeUnitSelect = document.getElementById('hedgeUnitSelect');
    const hedgeSpotInput = document.getElementById('hedgeSpotInput');
    const hedgeLeverageSelect = document.getElementById('hedgeLeverageSelect');
    const hedgeBufferSelect = document.getElementById('hedgeBufferSelect');
    const localPremiumInput = document.getElementById('localPremiumInput');
    const hedgeAccountBalanceInput = document.getElementById('hedgeAccountBalanceInput');
    const dirBuyGold = document.getElementById('dirBuyGold');
    const dirSellGold = document.getElementById('dirSellGold');
    const metalSwitchGold = document.getElementById('metalSwitchGold');
    const metalSwitchSilver = document.getElementById('metalSwitchSilver');
    const btnRefreshSpot = document.getElementById('btnRefreshSpot');
    const btnDepositGuide = document.getElementById('btnDepositGuide');
    const deskUnitBtns = document.querySelectorAll('.desk-unit-btn');
    const deskChipPresets = document.querySelectorAll('.desk-chip-preset');
    const simScenarioBtns = document.querySelectorAll('.sim-scenario-btn');

    if (!hedgeWeightInput || !hedgeSpotInput || !hedgeLeverageSelect) return;

    let currentHedgeMetal = 'XAU';
    let currentHedgeDirection = 'BUY_PHYSICAL';
    let currentHedgeBuffer = 100;
    let currentSimDelta = -150;

    const cachedLivePrices = {
      XAU: 3937.05,
      XAG: 50.15
    };

    // Gram conversion factors
    const gramsPerUnit = {
      damlung: 37.5,
      chi: 3.75,
      grams: 1.0,
      ounces: 31.1034768,
      kilograms: 1000.0
    };

    const unitNamesKhmer = {
      damlung: 'តម្លឹង',
      chi: 'ជី',
      grams: 'ក្រាម',
      ounces: 'Troy Ounces',
      kilograms: 'គីឡូ'
    };

    // 1. Live Market Spot Price Fetcher
    async function fetchLiveSpotPrice(metal = currentHedgeMetal, isUserClick = false) {
      if (btnRefreshSpot && isUserClick) btnRefreshSpot.classList.add('loading');

      try {
        let spotPrice = null;
        const apiUrl = `https://api.gold-api.com/price/${metal}`;
        
        try {
          const res = await fetch(apiUrl, { cache: 'no-store' });
          if (res.ok) {
            const data = await res.json();
            if (data && typeof data.price === 'number') {
              spotPrice = data.price;
            }
          }
        } catch (apiErr) {
          console.warn('[BlueX Hedging] Primary gold-api failed, testing fallback...', apiErr);
        }

        // Fallback for Gold: Binance PAXGUSDT
        if (!spotPrice && metal === 'XAU') {
          try {
            const binanceRes = await fetch('https://api.binance.com/api/v3/ticker/price?symbol=PAXGUSDT', { cache: 'no-store' });
            if (binanceRes.ok) {
              const binanceData = await binanceRes.json();
              if (binanceData && binanceData.price) {
                spotPrice = parseFloat(binanceData.price);
              }
            }
          } catch (binanceErr) {
            console.warn('[BlueX Hedging] Binance fallback failed:', binanceErr);
          }
        }

        if (spotPrice && !isNaN(spotPrice) && spotPrice > 0) {
          cachedLivePrices[metal] = spotPrice;
          if (currentHedgeMetal === metal) {
            hedgeSpotInput.value = spotPrice.toFixed(2);
            const livePriceDisplay = document.getElementById('liveSpotPriceDisplay');
            if (livePriceDisplay) {
              livePriceDisplay.textContent = `$${spotPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
            }
          }
        }
      } catch (err) {
        console.error('[BlueX Hedging] Spot fetch error:', err);
      } finally {
        if (btnRefreshSpot) btnRefreshSpot.classList.remove('loading');
        calculateGoldHedging();
      }
    }

    // 2. Main Institutional Hedging Math Execution Engine
    function calculateGoldHedging() {
      const weight = parseFloat(hedgeWeightInput.value) || 0;
      const unit = (hedgeUnitSelect ? hedgeUnitSelect.value : 'damlung') || 'damlung';
      const spot = parseFloat(hedgeSpotInput.value) || cachedLivePrices[currentHedgeMetal];
      const leverage = parseFloat(hedgeLeverageSelect.value) || 100;
      const buffer = hedgeBufferSelect ? (parseFloat(hedgeBufferSelect.value) || currentHedgeBuffer) : currentHedgeBuffer;
      const premium = localPremiumInput ? (parseFloat(localPremiumInput.value) || 0) : 30;
      const userBalance = hedgeAccountBalanceInput ? (parseFloat(hedgeAccountBalanceInput.value) || 0) : 10000;

      // Metal specifications
      const isXAU = currentHedgeMetal === 'XAU';
      const contractSize = isXAU ? 100 : 5000;
      const metalSymbol = isXAU ? 'XAU/USD' : 'XAG/USD';
      const metalLabelKhmer = isXAU ? 'មាស' : 'ប្រាក់';
      const metalLabelEn = isXAU ? 'Gold' : 'Silver';
      const isBuy = currentHedgeDirection === 'BUY_PHYSICAL';

      // Weight conversions
      const totalGrams = weight * (gramsPerUnit[unit] || 37.5);
      const troyOunces = totalGrams / 31.1034768;
      const exactLots = troyOunces / contractSize;
      let brokerLots = Math.round(exactLots * 100) / 100;
      if (brokerLots === 0 && exactLots > (isXAU ? 0.005 : 0.0002)) {
        brokerLots = 0.01;
      }

      // Local Cambodian Counter Valuations
      const damlungMultiplier = 37.5 / 31.1034768; // 1.205653 Troy Oz per Damlung
      const baseDamlungSpot = spot * damlungMultiplier;
      const pricePerDamlung = baseDamlungSpot + (isXAU ? premium : (premium / 15));
      const pricePerChi = pricePerDamlung / 10;
      const totalDamlungCount = totalGrams / 37.5;
      const totalShopPhysicalValue = totalDamlungCount * pricePerDamlung;

      // Update Local Cambodian Card
      const elPricePerDamlung = document.getElementById('dispPricePerDamlung');
      const elPricePerChi = document.getElementById('dispPricePerChi');
      const elTroyOunces = document.getElementById('dispTroyOunces');
      const elTotalPhysicalValue = document.getElementById('dispTotalPhysicalValue');

      if (elPricePerDamlung) elPricePerDamlung.textContent = `$${pricePerDamlung.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      if (elPricePerChi) elPricePerChi.textContent = `$${pricePerChi.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      if (elTroyOunces) elTroyOunces.textContent = `${troyOunces.toFixed(2)} oz`;
      if (elTotalPhysicalValue) elTotalPhysicalValue.textContent = `$${totalShopPhysicalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

      // Financial Valuations
      const marginUSD = brokerLots > 0 ? ((brokerLots * contractSize * spot) / leverage) : 0;
      const bufferUSD = brokerLots * contractSize * buffer;
      const safeCapitalUSD = marginUSD + bufferUSD;

      // Update Left Column Dynamic Header
      const elUnitHeader = document.getElementById('dispUnitHeaderName');
      const elQuantityVal = document.getElementById('dispQuantityValText');
      if (elUnitHeader) {
        elUnitHeader.textContent = `${metalSymbol} ${unit.toUpperCase()} / ${weight} ${unitNamesKhmer[unit] || unit}`;
      }
      if (elQuantityVal) {
        elQuantityVal.textContent = `${weight} ${unit.charAt(0).toUpperCase() + unit.slice(1)}`;
      }

      // Update Right Column Directive
      const netPill = document.getElementById('directiveNetPill');
      const headline = document.getElementById('hedgeActionHeadline');
      const reason = document.getElementById('hedgeActionReason');
      const elLots = document.getElementById('resStandardLots');
      const elMargin = document.getElementById('dispMarginRequired');
      const elSafeCap = document.getElementById('cardSafeCapital');
      const elWeight = document.getElementById('dispConvertedWeight');
      const elMathProof = document.getElementById('mathProofSteps');
      const btnTicket = document.getElementById('btnDispatchTicket');

      if (netPill) {
        if (isBuy) {
          netPill.className = 'directive-net-pill long';
          netPill.textContent = `NET ${metalSymbol} INVENTORY: LONG`;
        } else {
          netPill.className = 'directive-net-pill short';
          netPill.textContent = `NET ${metalSymbol} INVENTORY: SHORT`;
        }
      }

      if (headline) {
        if (isBuy) {
          headline.className = 'hero-cmd-text text-danger';
          headline.textContent = `SELL ${brokerLots.toFixed(2)} LOTS ${metalSymbol}`;
        } else {
          headline.className = 'hero-cmd-text text-cyan';
          headline.textContent = `BUY ${brokerLots.toFixed(2)} LOTS ${metalSymbol}`;
        }
      }

      if (reason) {
        if (isBuy) {
          reason.textContent = `Shop holds physical ${metalLabelEn.toLowerCase()} in showcase/safe. Open Digital Short to neutralize spot market price drops.`;
        } else {
          reason.textContent = `Physical ${metalLabelEn.toLowerCase()} sold from showcase/safe. Open Digital Long to protect replenishment inventory purchase.`;
        }
      }

      if (elLots) elLots.textContent = `${brokerLots.toFixed(2)} Lots`;
      if (elMargin) elMargin.textContent = `$${marginUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      if (elSafeCap) elSafeCap.textContent = `$${safeCapitalUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      if (elWeight) elWeight.textContent = `${totalGrams.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} g / ${troyOunces.toFixed(2)} oz`;

      if (elMathProof) {
        const damlungDivisor = (contractSize / damlungMultiplier).toFixed(2);
        elMathProof.textContent = `Lots = ${weight} ${unit.charAt(0).toUpperCase() + unit.slice(1)} ÷ ${damlungDivisor} = ${exactLots.toFixed(4)} Lots → ${brokerLots.toFixed(2)} Lots MT4/MT5 (${metalSymbol})`;
      }

      if (btnTicket) {
        btnTicket.href = 'https://mongsay.com/hedging';
      }

      // Update Bottom Advisory Card
      const elRecDeposit = document.getElementById('dispAdvisoryRecDeposit');
      const elDiagPill = document.getElementById('cardAccountDiagPill');
      const elDiagText = document.getElementById('diagnosticExplanationText');

      if (elRecDeposit) {
        elRecDeposit.textContent = `$${safeCapitalUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      }

      if (elDiagPill && elDiagText) {
        if (userBalance >= safeCapitalUSD) {
          elDiagPill.className = 'account-diagnostic-pill';
          elDiagPill.textContent = 'CAPITAL FULLY PROTECTED';
          elDiagText.textContent = `🟢 Safe Capital: Your balance safely covers required margin plus more than $${buffer}/oz market swing against your hedge. Zero liquidation risk.`;
        } else if (userBalance >= marginUSD) {
          const shortfall = safeCapitalUSD - userBalance;
          elDiagPill.className = 'account-diagnostic-pill status-tight';
          elDiagPill.textContent = 'TIGHT MARGIN BUFFER';
          elDiagText.textContent = `🟡 Tight Buffer: Position can open, but buffer is slim. Deposit $${shortfall.toFixed(2)} more to reach full ±$${buffer}/oz protection.`;
        } else {
          elDiagPill.className = 'account-diagnostic-pill status-danger';
          elDiagPill.textContent = 'INSUFFICIENT BALANCE';
          elDiagText.textContent = `🔴 Insufficient Capital: Cannot execute ${brokerLots.toFixed(2)} Lots. Minimum initial margin required is $${marginUSD.toFixed(2)} USD.`;
        }
      }

      // Re-run crash test simulator
      runCrashSimulation(currentSimDelta);
    }

    // 3. Dynamic Market Volatility Stress-Test Simulator Engine
    function runCrashSimulation(deltaPrice) {
      currentSimDelta = deltaPrice;
      const weight = parseFloat(hedgeWeightInput.value) || 0;
      const unit = (hedgeUnitSelect ? hedgeUnitSelect.value : 'damlung') || 'damlung';
      const isXAU = currentHedgeMetal === 'XAU';
      const contractSize = isXAU ? 100 : 5000;
      const isBuy = currentHedgeDirection === 'BUY_PHYSICAL';
      const currentLang = document.documentElement.getAttribute('lang') || 'en';

      const totalGrams = weight * (gramsPerUnit[unit] || 37.5);
      const troyOunces = totalGrams / 31.1034768;
      const exactLots = troyOunces / contractSize;
      let brokerLots = Math.round(exactLots * 100) / 100;
      if (brokerLots === 0 && exactLots > (isXAU ? 0.005 : 0.0002)) brokerLots = 0.01;

      // Physical gold value delta
      const physicalDiff = troyOunces * deltaPrice;

      // Digital hedge trade delta
      const digitalDiff = isBuy ? (brokerLots * contractSize * (-deltaPrice)) : (brokerLots * contractSize * deltaPrice);

      // Net impact
      const unhedgedNet = physicalDiff;
      const hedgedNet = physicalDiff + digitalDiff;

      const elSimUnhedgedPhysical = document.getElementById('simUnhedgedPhysicalDiff');
      const elSimUnhedgedNet = document.getElementById('simUnhedgedNet');
      const elSimHedgedPhysical = document.getElementById('simHedgedPhysicalDiff');
      const elSimHedgedDigital = document.getElementById('simHedgedDigitalDiff');
      const elSimHedgedNet = document.getElementById('simHedgedNet');
      const elSimUnhedgedVerdict = document.getElementById('simUnhedgedVerdict');
      const elSimHedgedVerdict = document.getElementById('simHedgedVerdict');

      if (elSimUnhedgedPhysical) {
        elSimUnhedgedPhysical.textContent = (physicalDiff >= 0 ? '+' : '-') + `$${Math.abs(physicalDiff).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        elSimUnhedgedPhysical.className = physicalDiff >= 0 ? 'text-success' : 'text-danger';
      }

      if (elSimUnhedgedNet) {
        elSimUnhedgedNet.textContent = (unhedgedNet >= 0 ? '+' : '-') + `$${Math.abs(unhedgedNet).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        elSimUnhedgedNet.className = unhedgedNet >= 0 ? 'text-success' : 'text-danger';
      }

      if (elSimHedgedPhysical) {
        elSimHedgedPhysical.textContent = (physicalDiff >= 0 ? '+' : '-') + `$${Math.abs(physicalDiff).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      }

      if (elSimHedgedDigital) {
        elSimHedgedDigital.textContent = (digitalDiff >= 0 ? '+' : '-') + `$${Math.abs(digitalDiff).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        elSimHedgedDigital.className = digitalDiff >= 0 ? 'text-success' : 'text-danger';
      }

      if (elSimHedgedNet) {
        elSimHedgedNet.textContent = `$${Math.abs(hedgedNet).toFixed(2)} Net Difference (${currentLang === 'km' ? 'ការពារ ១០០%' : '100% Protected'})`;
      }

      if (elSimUnhedgedVerdict && elSimHedgedVerdict) {
        if (deltaPrice < 0) {
          elSimUnhedgedVerdict.textContent = currentLang === 'km'
            ? `ការធ្លាក់ចុះ ${Math.abs(deltaPrice)}/oz បានលេបត្របាក់ប្រាក់ចំណេញ Counter Spread និងធ្វើឱ្យខាតបង់ដើមទុនស្នូលចំនួន ${Math.abs(unhedgedNet).toFixed(2)} USD របស់ហាង!`
            : `The $${Math.abs(deltaPrice)}/oz drop wiped out your retail spread profit and destroyed $${Math.abs(unhedgedNet).toFixed(2)} USD of core business capital!`;
          elSimHedgedVerdict.innerHTML = currentLang === 'km'
            ? `គ្មានការខាតបង់! ការបើក MT5 Short បានបង្កើតប្រាក់ចំណេញ <strong>+$${Math.abs(digitalDiff).toFixed(2)} USD</strong> ដើម្បីទូទាត់ការធ្លាក់ចុះនៃតម្លៃមាស។ ប្រាក់ចំណេញ Counter របស់អ្នកមានសុវត្ថិភាព ១០០% ក្នុងគណនីធនាគារ! 🏆`
            : `Zero loss! The digital short generated <strong>+$${Math.abs(digitalDiff).toFixed(2)} USD</strong> to offset the physical drop dollar-for-dollar. Your counter profit is 100% secure in your bank account! 🏆`;
        } else {
          elSimUnhedgedVerdict.textContent = currentLang === 'km'
            ? `មាសឡើងថ្លៃ ${deltaPrice}/oz ប៉ុន្តែការទិញមាសបំពេញស្តុកត្រូវចំណាយប្រាក់ច្រើនជាងមុន ${Math.abs(physicalDiff).toFixed(2)} USD!`
            : `Gold gained $${deltaPrice}/oz, but replenishing sold inventory now costs $${Math.abs(physicalDiff).toFixed(2)} USD more out of pocket!`;
          elSimHedgedVerdict.innerHTML = currentLang === 'km'
            ? `តុល្យភាព Delta-Neutral បានទូទាត់ថ្លៃទិញបំពេញស្តុក ១០០% ដោយគ្មានហានិភ័យប្រែប្រួលថ្លៃ! 🏆`
            : `Delta-Neutral balance neutralized replenishment cost perfectly. Total price risk = $0.00! 🏆`;
        }
      }
    }

    // 4. Bind Interactive Event Listeners
    if (hedgeWeightSlider && hedgeWeightInput) {
      hedgeWeightInput.addEventListener('input', () => {
        hedgeWeightSlider.value = hedgeWeightInput.value;
        calculateGoldHedging();
      });
      hedgeWeightSlider.addEventListener('input', () => {
        hedgeWeightInput.value = hedgeWeightSlider.value;
        calculateGoldHedging();
      });
    }

    if (dirBuyGold) {
      dirBuyGold.addEventListener('click', () => {
        currentHedgeDirection = 'BUY_PHYSICAL';
        dirBuyGold.classList.add('active');
        if (dirSellGold) dirSellGold.classList.remove('active');
        calculateGoldHedging();
      });
    }

    if (dirSellGold) {
      dirSellGold.addEventListener('click', () => {
        currentHedgeDirection = 'SELL_PHYSICAL';
        dirSellGold.classList.add('active');
        if (dirBuyGold) dirBuyGold.classList.remove('active');
        calculateGoldHedging();
      });
    }

    if (metalSwitchGold) {
      metalSwitchGold.addEventListener('click', () => {
        currentHedgeMetal = 'XAU';
        metalSwitchGold.classList.add('active');
        if (metalSwitchSilver) metalSwitchSilver.classList.remove('active');
        const liveSpotSymbol = document.getElementById('liveSpotSymbol');
        if (liveSpotSymbol) liveSpotSymbol.textContent = 'XAU/USD';
        fetchLiveSpotPrice('XAU', true);
      });
    }

    if (metalSwitchSilver) {
      metalSwitchSilver.addEventListener('click', () => {
        currentHedgeMetal = 'XAG';
        metalSwitchSilver.classList.add('active');
        if (metalSwitchGold) metalSwitchGold.classList.remove('active');
        const liveSpotSymbol = document.getElementById('liveSpotSymbol');
        if (liveSpotSymbol) liveSpotSymbol.textContent = 'XAG/USD';
        fetchLiveSpotPrice('XAG', true);
      });
    }

    deskUnitBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        deskUnitBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const unit = btn.getAttribute('data-unit');
        if (hedgeUnitSelect) hedgeUnitSelect.value = unit;
        calculateGoldHedging();
      });
    });

    deskChipPresets.forEach(chip => {
      chip.addEventListener('click', () => {
        const val = parseFloat(chip.getAttribute('data-val')) || 10;
        hedgeWeightInput.value = val;
        if (hedgeWeightSlider) hedgeWeightSlider.value = val;
        calculateGoldHedging();
      });
    });

    if (localPremiumInput) localPremiumInput.addEventListener('input', calculateGoldHedging);
    if (hedgeSpotInput) hedgeSpotInput.addEventListener('input', calculateGoldHedging);
    if (hedgeLeverageSelect) hedgeLeverageSelect.addEventListener('change', calculateGoldHedging);
    if (hedgeBufferSelect) hedgeBufferSelect.addEventListener('change', calculateGoldHedging);
    if (hedgeAccountBalanceInput) hedgeAccountBalanceInput.addEventListener('input', calculateGoldHedging);

    if (btnRefreshSpot) {
      btnRefreshSpot.addEventListener('click', () => fetchLiveSpotPrice(currentHedgeMetal, true));
    }

    if (btnDepositGuide) {
      btnDepositGuide.addEventListener('click', () => {
        const el = document.getElementById('hedgeAccountBalanceInput');
        if (el) { el.focus(); el.select(); }
      });
    }

    simScenarioBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        simScenarioBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const scenarioDelta = parseFloat(btn.getAttribute('data-scenario')) || -150;
        runCrashSimulation(scenarioDelta);
      });
    });

    // Expose recalculate globally for language switcher
    window.recalcGoldHedging = calculateGoldHedging;

    // Initial spot fetch & execution
    fetchLiveSpotPrice(currentHedgeMetal, false);

    // Auto-refresh spot every 60 seconds
    setInterval(() => {
      if (!document.hidden) {
        fetchLiveSpotPrice(currentHedgeMetal, false);
      }
    }, 60000);
  }

  // Initialize Hedging Calculator
  initGoldHedgingCalculator();

  

  // 5. YOUTUBE VIDEO SHOWCASE SWITCHER & AUTO-UPDATE ENGINE
  // ========================================================
  const mainYouTubeIframe = document.getElementById('mainYouTubeIframe');
  const ytVideoSwitcher = document.querySelector('.yt-video-switcher');
  const ytPlayerTitle = document.getElementById('ytPlayerTitle');
  const ytPlayerDesc = document.getElementById('ytPlayerDesc');
  const ytDirectWatchBtn = document.getElementById('ytDirectWatchBtn');

  function bindYtSwitcherButton(btn) {
    btn.addEventListener('click', () => {
      const vid = btn.getAttribute('data-vid');
      const title = btn.getAttribute('data-title');
      const desc = btn.getAttribute('data-desc');

      document.querySelectorAll('.yt-switch-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (mainYouTubeIframe && vid) {
        mainYouTubeIframe.src = `https://www.youtube-nocookie.com/embed/${vid}?rel=0&enablejsapi=1&autoplay=1`;
      }
      if (ytDirectWatchBtn && vid) {
        ytDirectWatchBtn.href = `https://www.youtube.com/watch?v=${vid}`;
      }
      if (ytPlayerTitle && title) {
        ytPlayerTitle.textContent = title;
      }
      if (ytPlayerDesc && desc) {
        ytPlayerDesc.textContent = desc;
      }
    });
  }

  // Bind existing static buttons
  document.querySelectorAll('.yt-switch-btn').forEach(bindYtSwitcherButton);

  // Auto-Sync: Fetch live YouTube RSS feed for channel UCxFno7M7BjWlh-L5HNi4WAA (@bluextrader)
  // Keeps website automatically up to date immediately when a new video is published
  function initAutoYouTubeSync() {
    if (!ytVideoSwitcher || !mainYouTubeIframe) return;

    const CHANNEL_ID = 'UCxFno7M7BjWlh-L5HNi4WAA';
    const RSS_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
    const API_URL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(RSS_URL)}`;
    const CACHE_KEY = 'bluex_yt_feed_v1';
    const CACHE_TIME_KEY = 'bluex_yt_feed_time_v1';
    const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes cache in browser

    function renderFeed(items) {
      if (!Array.isArray(items) || items.length === 0) return;

      const videos = [];
      for (const it of items) {
        let vid = null;
        if (it.link) {
          const m = it.link.match(/v=([a-zA-Z0-9_-]+)/);
          if (m) vid = m[1];
        }
        if (!vid && it.guid) {
          const m = it.guid.match(/([a-zA-Z0-9_-]{11})$/);
          if (m) vid = m[1];
        }
        if (vid) {
          videos.push({
            id: vid,
            title: it.title || 'BlueX Video',
            desc: (it.description || it.title || '').replace(/<[^>]*>/g, '').replace(/[\r\n]+/g, ' ').trim().slice(0, 180)
          });
        }
      }

      if (videos.length === 0) return;

      const currentFirstBtn = ytVideoSwitcher.querySelector('.yt-switch-btn');
      const latestVid = videos[0].id;

      // If already up to date, retain current DOM
      if (currentFirstBtn && currentFirstBtn.getAttribute('data-vid') === latestVid) {
        return;
      }

      // Rebuild switcher buttons dynamically with latest uploads
      ytVideoSwitcher.innerHTML = '';
      videos.slice(0, 4).forEach((v, index) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `yt-switch-btn ${index === 0 ? 'active' : ''}`;
        btn.setAttribute('data-vid', v.id);
        btn.setAttribute('data-title', v.title);
        btn.setAttribute('data-desc', v.desc);

        let shortLabel = v.title;
        if (shortLabel.length > 28) {
          shortLabel = shortLabel.slice(0, 26) + '…';
        }

        btn.innerHTML = `
          <span class="yt-dot"></span>
          <span>${shortLabel}</span>
        `;

        bindYtSwitcherButton(btn);
        ytVideoSwitcher.appendChild(btn);
      });

      // Update primary player to latest video
      const top = videos[0];
      mainYouTubeIframe.src = `https://www.youtube-nocookie.com/embed/${top.id}?rel=0&enablejsapi=1`;
      if (ytDirectWatchBtn) ytDirectWatchBtn.href = `https://www.youtube.com/watch?v=${top.id}`;
      if (ytPlayerTitle) ytPlayerTitle.textContent = top.title;
      if (ytPlayerDesc) ytPlayerDesc.textContent = top.desc;
    }

    // Check localStorage cache
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      const cacheTime = localStorage.getItem(CACHE_TIME_KEY);
      if (cached && cacheTime && (Date.now() - Number(cacheTime) < CACHE_DURATION)) {
        renderFeed(JSON.parse(cached));
        return;
      }
    } catch (e) {}

    // Fetch live feed from RSS-to-JSON bridge
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        if (data && data.status === 'ok' && Array.isArray(data.items)) {
          renderFeed(data.items);
          try {
            localStorage.setItem(CACHE_KEY, JSON.stringify(data.items));
            localStorage.setItem(CACHE_TIME_KEY, String(Date.now()));
          } catch (e) {}
        }
      })
      .catch(() => {
        // Fallback: static HTML buttons remain intact
      });
  }

  initAutoYouTubeSync();


  // ========================================================
  // 6. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
  // ========================================================
  const revealElements = document.querySelectorAll('.reveal-on-scroll, .reveal-left, .reveal-right, .reveal-scale');
  revealElements.forEach(el => el.classList.add('is-visible'));
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, {
      root: null,
      threshold: 0.05,
      rootMargin: '0px 0px 50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }


  // ========================================================
  // 7. PIN 3: ZSEARCH.AI 3D STEPPED GLASS FOLDER CASCADE (FAQ)
  // ========================================================
  const zsearchCards = document.querySelectorAll('.zsearch-folder-card');
  const zsearchInput = document.getElementById('zsearchFaqInput');
  const zsearchChips = document.querySelectorAll('.zsearch-chip');

  if (zsearchCards.length > 0) {
    zsearchCards.forEach(card => {
      card.addEventListener('click', () => {
        const isActive = card.classList.contains('active');
        // Close other cards
        zsearchCards.forEach(c => {
          if (c !== card) c.classList.remove('active');
        });
        // Toggle current card
        if (isActive) {
          card.classList.remove('active');
        } else {
          card.classList.add('active');
        }
      });
    });

    // Live search filtering
    if (zsearchInput) {
      zsearchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        zsearchCards.forEach(card => {
          const title = (card.querySelector('.zsearch-folder-title')?.textContent || '').toLowerCase();
          const answer = (card.querySelector('.zsearch-answer-text')?.textContent || '').toLowerCase();
          const category = (card.getAttribute('data-category') || '').toLowerCase();

          if (!query || title.includes(query) || answer.includes(query) || category.includes(query)) {
            card.classList.remove('search-hidden');
            if (query && (title.includes(query) || answer.includes(query))) {
              card.classList.add('search-match');
            } else {
              card.classList.remove('search-match');
            }
          } else {
            card.classList.add('search-hidden');
            card.classList.remove('search-match');
          }
        });
      });

      // Clear search on Escape key
      zsearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          zsearchInput.value = '';
          zsearchCards.forEach(c => {
            c.classList.remove('search-hidden');
            c.classList.remove('search-match');
          });
          zsearchInput.blur();
        }
      });
    }

    // Category filter chips
    if (zsearchChips.length > 0) {
      zsearchChips.forEach(chip => {
        chip.addEventListener('click', () => {
          zsearchChips.forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          const filter = chip.getAttribute('data-faq-filter');

          zsearchCards.forEach(card => {
            const cardCat = card.getAttribute('data-category') || '';
            if (filter === 'all' || cardCat === filter) {
              card.classList.remove('search-hidden');
            } else {
              card.classList.add('search-hidden');
            }
          });
        });
      });
    }
  }

  // Fallback for classic FAQ items if present
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (questionBtn && answer) {
      questionBtn.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherAnswer = otherItem.querySelector('.faq-answer');
            if (otherAnswer) otherAnswer.style.maxHeight = null;
          }
        });
        if (isOpen) {
          item.classList.remove('active');
          answer.style.maxHeight = null;
        } else {
          item.classList.add('active');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    }
  });


  // ========================================================
  // 8. CONTACT FORM SUBMISSION & TOAST NOTIFICATION
  // ========================================================
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('senderName');
      const emailInput = document.getElementById('senderEmail');
      const messageInput = document.getElementById('senderMessage');

      if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
        showToast(currentLang === 'km' ? '⚠️ សូមបំពេញព័ត៌មានដែលត្រូវការទាំងអស់។' : '⚠️ Please complete all required fields.');
        return;
      }

      showToast(currentLang === 'km' 
        ? '🚀 សូមអរគុណ ' + nameInput.value + '! សាររបស់អ្នកត្រូវបានផ្ញើជូន BlueX រួចរាល់ហើយ។' 
        : '🚀 Thank you ' + nameInput.value + '! Your inquiry has been delivered directly to BlueX.');
      contactForm.reset();
    });
  }


  // ========================================================
  // 9. PIN 2: FEY.COM EXPANDING SLITS ACCORDION CONTROLLER
  // ========================================================
  const feyFilterBtns = document.querySelectorAll('.fey-filter-btn');
  const feyLessonsTrack = document.getElementById('feyLessonsTrack');
  const feyBooksTrack = document.getElementById('feyBooksTrack');

  if (feyFilterBtns.length > 0) {
    feyFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        feyFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.getAttribute('data-fey-target');

        if (target === 'lessons') {
          if (feyLessonsTrack) feyLessonsTrack.style.display = 'flex';
          if (feyBooksTrack) feyBooksTrack.style.display = 'none';
        } else if (target === 'books') {
          if (feyLessonsTrack) feyLessonsTrack.style.display = 'none';
          if (feyBooksTrack) feyBooksTrack.style.display = 'flex';
        }
      });
    });
  }

  // Slit card hover & click activation
  const feySlitCards = document.querySelectorAll('.fey-slit-card');
  if (feySlitCards.length > 0) {
    feySlitCards.forEach(card => {
      // Activate on click
      card.addEventListener('click', () => {
        const parentTrack = card.closest('.fey-slits-track');
        if (parentTrack) {
          parentTrack.querySelectorAll('.fey-slit-card').forEach(c => c.classList.remove('active'));
        }
        card.classList.add('active');
      });

      // Also activate on desktop hover for fluid Fey sensation
      card.addEventListener('mouseenter', () => {
        if (window.innerWidth > 840) {
          const parentTrack = card.closest('.fey-slits-track');
          if (parentTrack) {
            parentTrack.querySelectorAll('.fey-slit-card').forEach(c => c.classList.remove('active'));
          }
          card.classList.add('active');
        }
      });
    });
  }

  // Classic knowledge tab support fallback
  const knowledgeTabs = document.querySelectorAll('.knowledge-tab-btn');
  const lessonsBlock = document.getElementById('knowledgeLessonsBlock');
  const booksBlock = document.getElementById('knowledgeBooksBlock');
  if (knowledgeTabs.length > 0) {
    knowledgeTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        knowledgeTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const filter = tab.getAttribute('data-filter');
        if (filter === 'all') {
          if (lessonsBlock) lessonsBlock.style.display = 'block';
          if (booksBlock) booksBlock.style.display = 'block';
        } else if (filter === 'lessons') {
          if (lessonsBlock) lessonsBlock.style.display = 'block';
          if (booksBlock) booksBlock.style.display = 'none';
        } else if (filter === 'books') {
          if (lessonsBlock) lessonsBlock.style.display = 'none';
          if (booksBlock) booksBlock.style.display = 'block';
        }
      });
    });
  }


  // ========================================================
  // 9B. SMC GENESIS INTERACTIVE CONCEPT TABS
  // ========================================================
  const genesisConceptTabs = document.querySelectorAll('.genesis-concept-tab');
  const genesisConceptCards = document.querySelectorAll('.genesis-concept-card');
  if (genesisConceptTabs.length > 0) {
    genesisConceptTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        genesisConceptTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.getAttribute('data-concept');
        genesisConceptCards.forEach(card => {
          if (card.getAttribute('data-concept') === target) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // ========================================================
  // 9C. CAMPIONE 3D PERSPECTIVE SPECIFICATION FAN DECK
  // ========================================================
  const fanDeckContainer = document.getElementById('smcFanDeckContainer');
  const fanDeck = document.getElementById('smcFanDeck');
  const fanCards = document.querySelectorAll('.smc-fan-card');

  if (fanDeckContainer && fanDeck && fanCards.length > 0) {
    let fanFrame = null;

    // Mousemove 3D subtle tilt on the whole deck (Campione spatial tracking)
    fanDeckContainer.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 960) return;
      if (document.documentElement.classList.contains('effects-frozen')) return;
      if (fanFrame) return;

      fanFrame = requestAnimationFrame(() => {
        const rect = fanDeckContainer.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const normX = (e.clientX - centerX) / (rect.width / 2);
        const normY = (e.clientY - centerY) / (rect.height / 2);

        // Subtle tilt clamped for elegant depth
        const tiltY = (normX * 5).toFixed(2);
        const tiltX = (-normY * 3.5).toFixed(2);

        fanDeck.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
        fanFrame = null;
      });
    }, { passive: true });

    fanDeckContainer.addEventListener('mouseleave', () => {
      if (fanFrame) cancelAnimationFrame(fanFrame);
      fanFrame = null;
      fanDeck.style.transform = '';
    });

    // Touch & Click / Tab support: elevates active card
    fanCards.forEach((card) => {
      const activate = () => {
        fanCards.forEach(c => {
          c.classList.remove('active');
          c.setAttribute('aria-expanded', 'false');
        });
        card.classList.add('active');
        card.setAttribute('aria-expanded', 'true');
      };

      card.addEventListener('mouseenter', activate);
      card.addEventListener('click', activate);
      card.addEventListener('focus', activate);
    });
  }



  // ========================================================
  // 10. SUBTLE AMBIENT CARD SPOTLIGHT GLOW (R-A-F THROTTLED)
  // ========================================================
  const cards = document.querySelectorAll('.smc-fan-card, .pillar-card, .mentorship-card-main, .about-portrait-card, .capital-card-main, .calculator-card-main, .brokers-card-main, .broker-tier-box, .course-standards-box, .compliance-card, .social-direct-box, .knowledge-card-main, .lesson-card, .book-card, .genesis-module-card, .genesis-compare-col, .genesis-concept-card, .genesis-metric-card, .course-genesis-banner');
  let cardHoverFrame = null;
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      if (cardHoverFrame) return;
      cardHoverFrame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
        cardHoverFrame = null;
      });
    }, { passive: true });
  });



  // ========================================================
  // 11. LUXURY STARLIGHT BEAMING & TWILIGHT CONSTELLATION ENGINE (SILKY 60FPS)
  // ========================================================
  function initBluexStarlightCanvas() {
    const canvas = document.getElementById('bluexStarlightCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    const isMobile = window.innerWidth <= 768;
    const particleCount = isMobile ? 10 : 26;
    let shootingStar = null;
    let animFrameId = null;
    let isPaused = false;
    let isScrolling = false;
    let scrollStopTimer = null;
    let mouse = { x: -1000, y: -1000 };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      mouse.x = -1000;
      mouse.y = -1000;
    }, { passive: true });

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize, { passive: true });
    resize();

    class CosmicParticle {
      constructor() {
        this.reset(true);
      }
      reset(initial = false) {
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : height + 10;
        this.vy = -(Math.random() * 0.35 + 0.1);
        this.vx = (Math.random() - 0.5) * 0.16;
        this.size = Math.random() * 1.8 + 0.7;
        this.baseAlpha = Math.random() * 0.45 + 0.2;
        this.alpha = this.baseAlpha;
        this.phase = Math.random() * Math.PI * 2;
        this.twinkleSpeed = Math.random() * 0.025 + 0.01;
        const rand = Math.random();
        this.colorType = rand > 0.52 ? 'gold' : (rand > 0.22 ? 'cyan' : 'white');
        this.isStar = Math.random() > 0.72;
      }
      update() {
        this.y += this.vy;
        this.x += this.vx;
        this.phase += this.twinkleSpeed;
        this.alpha = this.baseAlpha + Math.sin(this.phase) * 0.16;

        // Interactive Starlight Cursor Physics (Squared distance optimization for 0ms CPU cost)
        if (!isMobile && mouse.x > 0 && mouse.y > 0) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 10000 && distSq > 0) { // 100px deflection halo
            const dist = Math.sqrt(distSq);
            const force = (100 - dist) / 100;
            this.x += (dx / dist) * force * 1.6;
            this.y += (dy / dist) * force * 1.6;
          }
        }

        if (this.y < -15 || this.x < -15 || this.x > width + 15) {
          this.reset();
        }
      }
      draw(isLight) {
        const currentAlpha = Math.max(0.08, Math.min(0.9, this.alpha));
        const color = this.colorType === 'cyan'
          ? (isLight ? `rgba(56, 189, 248, ${currentAlpha * 0.85})` : `rgba(0, 255, 224, ${currentAlpha * 0.9})`)
          : (this.colorType === 'white'
            ? (isLight ? `rgba(226, 232, 240, ${currentAlpha * 0.78})` : `rgba(255, 255, 255, ${currentAlpha})`)
            : (isLight ? `rgba(125, 211, 252, ${currentAlpha * 0.85})` : `rgba(255, 184, 0, ${currentAlpha})`));

        if (this.isStar) {
          // Sleek 4-point diamond star sparkle
          const s = this.size * 2.1;
          ctx.save();
          ctx.translate(this.x, this.y);
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.quadraticCurveTo(0, 0, s, 0);
          ctx.quadraticCurveTo(0, 0, 0, s);
          ctx.quadraticCurveTo(0, 0, -s, 0);
          ctx.quadraticCurveTo(0, 0, 0, -s);
          ctx.fill();

          ctx.strokeStyle = color;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(-s * 1.5, 0);
          ctx.lineTo(s * 1.5, 0);
          ctx.moveTo(0, -s * 1.5);
          ctx.lineTo(0, s * 1.5);
          ctx.stroke();
          ctx.restore();
        } else {
          // Circular stardust ember
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
        }
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new CosmicParticle());
    }

    // Periodic Twilight Shooting Star / Meteor Spawner
    function spawnShootingStar() {
      if (shootingStar || isPaused || isScrolling || document.documentElement.classList.contains('effects-frozen')) return;
      const startX = Math.random() * (width * 0.7);
      const startY = Math.random() * (height * 0.35);
      shootingStar = {
        x: startX,
        y: startY,
        vx: 7 + Math.random() * 4,
        vy: 3.5 + Math.random() * 2.5,
        life: 1.0,
        decay: 0.022
      };
    }
    const meteorInterval = setInterval(spawnShootingStar, 7500);

    function render() {
      if (document.documentElement.classList.contains('effects-frozen') || isPaused || isScrolling) {
        animFrameId = null;
        return;
      }
      if (document.hidden) {
        animFrameId = requestAnimationFrame(render);
        return;
      }
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';

      // Constellation Connecting Beams (Twilight Celestial Web)
      if (!isMobile) {
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 7225) { // 85px max link distance
              const dist = Math.sqrt(distSq);
              const beamAlpha = (isLight ? 0.11 : 0.075) * (1 - dist / 85);
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = particles[i].colorType === 'cyan'
                ? (isLight ? `rgba(2, 132, 199, ${beamAlpha})` : `rgba(0, 255, 224, ${beamAlpha})`)
                : (isLight ? `rgba(180, 83, 9, ${beamAlpha})` : `rgba(255, 184, 0, ${beamAlpha})`);
              ctx.lineWidth = 0.55;
              ctx.stroke();
            }
          }
        }
      }

      // Draw and update celestial particles
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw(isLight);
      }

      // Draw Twilight Meteor Streak
      if (shootingStar) {
        const tailX = shootingStar.x - shootingStar.vx * 13;
        const tailY = shootingStar.y - shootingStar.vy * 13;
        const grad = ctx.createLinearGradient(shootingStar.x, shootingStar.y, tailX, tailY);
        grad.addColorStop(0, isLight ? `rgba(15, 23, 42, ${shootingStar.life})` : `rgba(255, 255, 255, ${shootingStar.life})`);
        grad.addColorStop(0.35, isLight ? `rgba(180, 83, 9, ${shootingStar.life * 0.75})` : `rgba(255, 184, 0, ${shootingStar.life * 0.8})`);
        grad.addColorStop(0.7, isLight ? `rgba(2, 132, 199, ${shootingStar.life * 0.4})` : `rgba(0, 255, 224, ${shootingStar.life * 0.5})`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(shootingStar.x, shootingStar.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? `rgba(15, 23, 42, ${shootingStar.life})` : `rgba(255, 255, 255, ${shootingStar.life})`;
        ctx.fill();

        shootingStar.x += shootingStar.vx;
        shootingStar.y += shootingStar.vy;
        shootingStar.life -= shootingStar.decay;

        if (shootingStar.life <= 0 || shootingStar.x > width + 40 || shootingStar.y > height + 40) {
          shootingStar = null;
        }
      }

      animFrameId = requestAnimationFrame(render);
    }
    render();

    // Auto-pause canvas during active scrolling to free 100% GPU for buttery 60+ FPS scroll
    window.addEventListener('scroll', () => {
      isScrolling = true;
      clearTimeout(scrollStopTimer);
      scrollStopTimer = setTimeout(() => {
        isScrolling = false;
        if (!animFrameId && !isPaused && !document.documentElement.classList.contains('effects-frozen')) {
          animFrameId = requestAnimationFrame(render);
        }
      }, 100);
    }, { passive: true });

    window.pauseBluexCanvas = function() {
      isPaused = true;
    };

    window.resumeBluexCanvas = function() {
      if (isPaused) {
        isPaused = false;
        if (!animFrameId && !document.documentElement.classList.contains('effects-frozen')) {
          animFrameId = requestAnimationFrame(render);
        }
      }
    };
  }
  initBluexStarlightCanvas();

  // ========================================================
  
  // ========================================================
  // 9D. PINTEREST 965811082600638023 SYNAPTIC DATA STREAM LOOP & 3D BG
  // ========================================================
  
  // Part A: 3D Floating Score Cards Loop Background (Hero Canvas)
  const loopBgCanvas = document.getElementById('smcGenesisLoopBgCanvas');
  if (loopBgCanvas) {
    const ctx = loopBgCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    let animId = null;
    let isBgPaused = false;

    const cardsData = [
      { score: '98/100', badge: 'HOT', tag: 'BOS iBOS', color: '#00ffe0' },
      { score: '94/100', badge: 'HOT', tag: '15M S&D', color: '#b6f332' },
      { score: '91/100', badge: 'A+', tag: '3M ENTRY', color: '#00ffe0' },
      { score: '88/100', badge: 'WARM', tag: '4H BIAS', color: '#f59e0b' },
      { score: '96/100', badge: 'HOT', tag: '1:4.5 RR', color: '#ffd700' },
      { score: '92/100', badge: 'A+', tag: 'DISCIPLINE', color: '#00ffe0' },
      { score: '89/100', badge: 'WARM', tag: 'BASE S&D', color: '#b6f332' },
      { score: '97/100', badge: 'HOT', tag: '0.5% RISK', color: '#ffd700' },
      { score: '93/100', badge: 'A+', tag: 'NO M1', color: '#00ffe0' },
      { score: '86/100', badge: 'WARM', tag: 'MACRO FLOW', color: '#f59e0b' },
    ];

    const cardEntities = cardsData.map((d, i) => {
      return {
        ...d,
        x: 0.15 + (i % 5) * 0.18 + (Math.random() * 0.08 - 0.04),
        y: 0.2 + (Math.floor(i / 2) % 4) * 0.2 + (Math.random() * 0.1 - 0.05),
        z: 150 + i * 110 + Math.random() * 50,
        speed: 0.65 + Math.random() * 0.45,
        w: 180,
        h: 58
      };
    });

    function resizeCanvas() {
      const parent = loopBgCanvas.parentElement;
      if (!parent) return;
      width = parent.offsetWidth;
      height = parent.offsetHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      loopBgCanvas.width = width * dpr;
      loopBgCanvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    function render3DLoop() {
      if (document.documentElement.classList.contains('effects-frozen') || isBgPaused) {
        animId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const isLight = document.documentElement.getAttribute('data-theme') === 'light';

      // Ambient radial glow orbs
      const time = Date.now() * 0.0008;
      const glowGrad = ctx.createRadialGradient(
        width * 0.5 + Math.sin(time) * 120, height * 0.4 + Math.cos(time * 0.8) * 80, 10,
        width * 0.5, height * 0.4, width * 0.6
      );
      if (isLight) {
        glowGrad.addColorStop(0, 'rgba(2, 132, 199, 0.06)');
        glowGrad.addColorStop(0.5, 'rgba(180, 83, 9, 0.025)');
        glowGrad.addColorStop(1, 'transparent');
      } else {
        glowGrad.addColorStop(0, 'rgba(0, 255, 224, 0.055)');
        glowGrad.addColorStop(0.5, 'rgba(182, 243, 50, 0.025)');
        glowGrad.addColorStop(1, 'transparent');
      }
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, width, height);

      // Sort by depth (farthest first)
      cardEntities.sort((a, b) => b.z - a.z);

      const fov = 480;
      const cx = width * 0.5;
      const cy = height * 0.45;

      for (let i = 0; i < cardEntities.length; i++) {
        const c = cardEntities[i];
        c.z -= c.speed;
        if (c.z < -100) {
          c.z = 1100 + Math.random() * 80;
          c.x = 0.12 + Math.random() * 0.76;
          c.y = 0.15 + Math.random() * 0.7;
        }

        const scale = fov / (fov + c.z);
        if (scale <= 0) continue;

        const posX = cx + (c.x * width - cx) * scale;
        const posY = cy + (c.y * height - cy) * scale;

        // Alpha calculation based on distance
        let alpha = 1;
        if (c.z > 800) {
          alpha = (1100 - c.z) / 300;
        } else if (c.z < 120) {
          alpha = (c.z + 100) / 220;
        }
        alpha = Math.max(0, Math.min(1, alpha)) * 0.65;
        if (posX > width * 0.22 && posX < width * 0.78 && posY < height * 0.42) {
          alpha *= 0.12;
        }
        if (alpha <= 0.02) continue;

        const cw = c.w * scale;
        const ch = c.h * scale;
        const cr = 10 * scale;

        ctx.save();
        ctx.globalAlpha = alpha;

        // Card frosted glass background
        if (isLight) {
          ctx.fillStyle = 'rgba(20, 32, 52, 0.84)';
          ctx.strokeStyle = c.color === '#00ffe0' ? '#38bdf8' : (c.color === '#b6f332' ? '#34d399' : c.color);
          ctx.lineWidth = 1.1 * scale;
          ctx.shadowColor = 'rgba(56, 189, 248, 0.2)';
          ctx.shadowBlur = 8 * scale;
        } else {
          ctx.fillStyle = 'rgba(10, 16, 28, 0.75)';
          ctx.strokeStyle = c.color;
          ctx.lineWidth = 1 * scale;
          ctx.shadowColor = c.color;
          ctx.shadowBlur = 12 * scale;
        }

        ctx.beginPath();
        ctx.roundRect(posX - cw * 0.5, posY - ch * 0.5, cw, ch, cr);
        ctx.fill();
        ctx.stroke();

        // Avatar dot / icon
        ctx.shadowBlur = 0;
        ctx.fillStyle = isLight && c.color === '#00ffe0' ? '#38bdf8' : c.color;
        ctx.beginPath();
        ctx.arc(posX - cw * 0.35, posY, 6 * scale, 0, Math.PI * 2);
        ctx.fill();

        // Score text
        ctx.font = `800 ${14 * scale}px Outfit, sans-serif`;
        ctx.fillStyle = isLight ? '#e2e8f0' : '#ffffff';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(c.score, posX - cw * 0.22, posY - 2 * scale);

        // Badge pill
        const bw = 40 * scale;
        const bh = 14 * scale;
        const bx = posX + cw * 0.22;
        const by = posY;
        ctx.fillStyle = c.color + '22';
        ctx.strokeStyle = c.color + '88';
        ctx.lineWidth = 0.8 * scale;
        ctx.beginPath();
        ctx.roundRect(bx - bw * 0.5, by - bh * 0.5, bw, bh, 4 * scale);
        ctx.fill();
        ctx.stroke();

        ctx.font = `700 ${8 * scale}px "JetBrains Mono", monospace`;
        ctx.fillStyle = c.color;
        ctx.textAlign = 'center';
        ctx.fillText(c.badge, bx, by);

        ctx.restore();
      }

      animId = requestAnimationFrame(render3DLoop);
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isBgPaused = !entry.isIntersecting;
        if (entry.isIntersecting && !animId) {
          animId = requestAnimationFrame(render3DLoop);
        }
      });
    }, { threshold: 0.05 });
    observer.observe(loopBgCanvas);

    animId = requestAnimationFrame(render3DLoop);
  }


  // Part B: Interactive Synaptic Convergence Component Loop
  const synapticBox = document.getElementById('smcSynapticEngineBox');
  if (synapticBox) {
    const nodes = synapticBox.querySelectorAll('.synaptic-node');
    const filaments = synapticBox.querySelectorAll('.synaptic-filament');
    const photon = document.getElementById('synapticPhoton');
    const photonMotion = document.getElementById('photonMotion');
    const hubScoreNum = document.getElementById('hubScoreNum');
    const hubScoreBadgeText = document.getElementById('hubScoreBadgeText');
    const hubStatusMsg = document.getElementById('hubStatusMsg');
    const checkItems = synapticBox.querySelectorAll('.hub-check-item');
    const hubCard = document.getElementById('synapticHubCard');

    const stagesData = [
      {
        score: 88,
        badge: 'MACRO BIAS ALIGNED',
        msg: 'Stage 01 synchronized • 4H Directional bias confirmed',
        path: 'M 0,36 C 80,36 80,180 160,180',
        color: '#00ffe0'
      },
      {
        score: 92,
        badge: 'S&D ORIGIN FORMED',
        msg: 'Stage 02 synchronized • 15M High-displacement base located',
        path: 'M 0,108 C 80,108 80,180 160,180',
        color: '#f59e0b'
      },
      {
        score: 96,
        badge: '3M BOS BODY-CLOSE',
        msg: 'Stage 03 synchronized • Structural shift confirmed (No M1)',
        path: 'M 0,180 C 80,180 80,180 160,180',
        color: '#b6f332'
      },
      {
        score: 98,
        badge: '1:4.8 ASYMMETRIC RR',
        msg: 'Mathematical edge active • Minimum 1:3 to 1:10+ profile',
        path: 'M 0,252 C 80,252 80,180 160,180',
        color: '#ffd700'
      },
      {
        score: 100,
        badge: 'DISCIPLINE LOCKED',
        msg: 'Capital defense active • Exactly 0.5% – 1.0% account risk',
        path: 'M 0,324 C 80,324 80,180 160,180',
        color: '#00ffe0'
      }
    ];

    let currentStage = 0;
    let cycleTimer = null;
    let manualHold = false;
    const svgEl = document.getElementById('synapticSvg');
    const hubPort = document.getElementById('synapticHubPort');

    function recalcSynapticGeometry() {
      if (!svgEl || !hubCard || nodes.length === 0) return;
      const svgRect = svgEl.getBoundingClientRect();
      if (svgRect.height < 20) return;
      const hubRect = hubCard.getBoundingClientRect();
      const yHub = ((hubRect.top + hubRect.height * 0.5 - svgRect.top) / svgRect.height) * 360;
      const clampedYHub = Math.max(40, Math.min(320, yHub));

      if (hubPort) {
        hubPort.setAttribute('cx', '160');
        hubPort.setAttribute('cy', clampedYHub.toFixed(1));
      }

      nodes.forEach((node, idx) => {
        const nRect = node.getBoundingClientRect();
        const yNode = ((nRect.top + nRect.height * 0.5 - svgRect.top) / svgRect.height) * 360;
        const clampedY = Math.max(12, Math.min(348, yNode));
        const dPath = `M 0,${clampedY.toFixed(1)} C 80,${clampedY.toFixed(1)} 80,${clampedYHub.toFixed(1)} 160,${clampedYHub.toFixed(1)}`;
        if (filaments[idx]) {
          filaments[idx].setAttribute('d', dPath);
        }
        if (stagesData[idx]) {
          stagesData[idx].path = dPath;
        }
      });

      if (photonMotion && stagesData[currentStage]) {
        photonMotion.setAttribute('path', stagesData[currentStage].path);
      }
    }

    function activateStage(index) {
      currentStage = index;
      recalcSynapticGeometry();
      const data = stagesData[index];

      // Update Nodes
      nodes.forEach((n, i) => {
        if (i === index) n.classList.add('active');
        else n.classList.remove('active');
      });

      // Update Filaments
      filaments.forEach((f, i) => {
        if (i === index) f.classList.add('active');
        else f.classList.remove('active');
      });

      // Update SVG Photon & Hub Port
      if (photonMotion) {
        photonMotion.setAttribute('path', data.path);
      }
      if (photon) {
        photon.setAttribute('cx', '0');
        photon.setAttribute('cy', '0');
        photon.setAttribute('fill', data.color);
      }
      if (hubPort) {
        hubPort.setAttribute('fill', data.color);
      }

      // Animate Score Counter
      if (hubScoreNum) {
        const startScore = parseInt(hubScoreNum.textContent) || 88;
        const targetScore = data.score;
        let count = startScore;
        const step = targetScore > startScore ? 1 : -1;
        const counterInt = setInterval(() => {
          if (count === targetScore) {
            clearInterval(counterInt);
          } else {
            count += step;
            hubScoreNum.textContent = count;
          }
        }, 30);
      }

      // Update Badge & Status
      if (hubScoreBadgeText) hubScoreBadgeText.textContent = data.badge;
      if (hubStatusMsg) hubStatusMsg.textContent = data.msg;

      // Update Checklist items
      checkItems.forEach((item, i) => {
        if (i === index) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });

      // Pulse Card border
      if (hubCard) {
        hubCard.style.borderColor = data.color + 'aa';
        setTimeout(() => {
          if (hubCard) hubCard.style.borderColor = 'rgba(0, 255, 224, 0.3)';
        }, 600);
      }
    }

    function startCycle() {
      if (cycleTimer) clearInterval(cycleTimer);
      cycleTimer = setInterval(() => {
        if (manualHold || document.documentElement.classList.contains('effects-frozen')) return;
        const next = (currentStage + 1) % stagesData.length;
        activateStage(next);
      }, 3200);
    }

    nodes.forEach(node => {
      node.addEventListener('click', () => {
        const idx = parseInt(node.getAttribute('data-index')) || 0;
        activateStage(idx);
        manualHold = true;
        clearTimeout(node._holdTimer);
        node._holdTimer = setTimeout(() => { manualHold = false; }, 6000);
      });

      node.addEventListener('mouseenter', () => {
        const idx = parseInt(node.getAttribute('data-index')) || 0;
        activateStage(idx);
      });
    });

    window.addEventListener('resize', recalcSynapticGeometry, { passive: true });
    setTimeout(recalcSynapticGeometry, 120);
    activateStage(0);
    startCycle();
  }


  
  // ========================================================
  // 9E. PINTEREST mbMf2q6ku (GATESFX) DICHOTOMY BACKGROUND ENGINE
  // ========================================================
  const gatesfxCanvas = document.getElementById('gatesfxShiftCanvas');
  if (gatesfxCanvas) {
    const ctx = gatesfxCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    let animId = null;
    let isPaused = false;
    let mouseX = 0;
    let mouseY = 0;

    function resizeGatesfx() {
      const parent = gatesfxCanvas.parentElement;
      if (!parent) return;
      width = parent.offsetWidth;
      height = parent.offsetHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      gatesfxCanvas.width = width * dpr;
      gatesfxCanvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    }

    resizeGatesfx();
    window.addEventListener('resize', resizeGatesfx, { passive: true });

    // Track mouse over parent card for volumetric light tilt
    const cardParent = gatesfxCanvas.parentElement;
    if (cardParent) {
      cardParent.addEventListener('mousemove', (e) => {
        const rect = cardParent.getBoundingClientRect();
        mouseX = (e.clientX - rect.left) / rect.width;
        mouseY = (e.clientY - rect.top) / rect.height;
      }, { passive: true });
    }

    // Profit ticker value rotation (matching GatesFX numbers)
    const profitValEl = document.getElementById('gatesfxProfitVal');
    const profitSequence = ['+457,951', '+553,357', '+648,763', '+744,170'];
    let profitIndex = 0;
    setInterval(() => {
      if (document.documentElement.classList.contains('effects-frozen') || isPaused) return;
      profitIndex = (profitIndex + 1) % profitSequence.length;
      if (profitValEl) {
        profitValEl.textContent = profitSequence[profitIndex];
      }
    }, 2400);

    // Draw lens star flare
    function drawLensStar(cx, cy, r, color) {
      ctx.save();
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 18;

      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.35, 0, Math.PI * 2);
      ctx.fill();

      // Horizontal ray
      ctx.beginPath();
      ctx.moveTo(cx - r * 2.2, cy);
      ctx.lineTo(cx + r * 2.2, cy);
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = color;
      ctx.stroke();

      // Vertical ray
      ctx.beginPath();
      ctx.moveTo(cx, cy - r * 2.2);
      ctx.lineTo(cx, cy + r * 2.2);
      ctx.stroke();

      ctx.restore();
    }

    let frameCount = 0;

    function renderGatesfx() {
      if (document.documentElement.classList.contains('effects-frozen') || isPaused) {
        animId = null;
        return;
      }

      frameCount++;
      const time = frameCount * 0.02;

      ctx.clearRect(0, 0, width, height);

      // 1. LEFT SIDE: Retail Ominous Crimson Aura & Jagged Drawdown Line
      const leftCenterX = width * 0.25;
      const leftCenterY = height * 0.55;

      const crimsonAura = ctx.createRadialGradient(
        leftCenterX, leftCenterY, 20,
        leftCenterX, leftCenterY, width * 0.35
      );
      crimsonAura.addColorStop(0, 'rgba(239, 68, 68, 0.08)');
      crimsonAura.addColorStop(0.6, 'rgba(239, 68, 68, 0.02)');
      crimsonAura.addColorStop(1, 'transparent');
      ctx.fillStyle = crimsonAura;
      ctx.fillRect(0, 0, width * 0.5, height);

      // Jagged descending drawdown line
      ctx.save();
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.28)';
      ctx.lineWidth = 1.5;
      ctx.shadowColor = 'rgba(239, 68, 68, 0.6)';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      const points = 7;
      const lineStartX = width * 0.08;
      const lineEndX = width * 0.44;
      const lineYBase = height * 0.35;
      ctx.moveTo(lineStartX, lineYBase);
      for (let p = 1; p <= points; p++) {
        const px = lineStartX + (lineEndX - lineStartX) * (p / points);
        const py = lineYBase + (p * 22) + Math.sin(time + p) * 12;
        ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();


      // 2. RIGHT SIDE: Volumetric Emerald Laser Pyramid & Apex Flare (GatesFX Scene 3)
      const rightApexX = width * 0.75 + (mouseX - 0.5) * 30;
      const rightApexY = height * 0.22;
      const baseLeftX = width * 0.58;
      const baseRightX = width * 0.92;
      const baseY = height * 0.98;

      ctx.save();
      const laserGrad = ctx.createLinearGradient(rightApexX, rightApexY, rightApexX, baseY);
      laserGrad.addColorStop(0, 'rgba(0, 255, 224, 0.45)');
      laserGrad.addColorStop(0.3, 'rgba(16, 185, 129, 0.22)');
      laserGrad.addColorStop(0.7, 'rgba(0, 255, 224, 0.08)');
      laserGrad.addColorStop(1, 'transparent');

      ctx.fillStyle = laserGrad;
      ctx.beginPath();
      ctx.moveTo(rightApexX, rightApexY);
      ctx.lineTo(baseLeftX, baseY);
      ctx.lineTo(baseRightX, baseY);
      ctx.closePath();
      ctx.fill();

      // Laser Cone Edge Glows
      ctx.strokeStyle = 'rgba(0, 255, 224, 0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(rightApexX, rightApexY);
      ctx.lineTo(baseLeftX, baseY);
      ctx.moveTo(rightApexX, rightApexY);
      ctx.lineTo(baseRightX, baseY);
      ctx.stroke();

      // Apex Star Lens Flare
      const starRadius = 14 + Math.sin(time * 2.5) * 4;
      drawLensStar(rightApexX, rightApexY, starRadius, '#00ffe0');

      // Floating Profit Widget (GatesFX Scene 3)
      const pW = 145;
      const pH = 44;
      const pX = rightApexX;
      const pY = rightApexY - 34;

      ctx.fillStyle = 'rgba(8, 14, 24, 0.8)';
      ctx.strokeStyle = 'rgba(0, 255, 224, 0.45)';
      ctx.lineWidth = 1;
      ctx.shadowColor = 'rgba(0, 255, 224, 0.4)';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.roundRect(pX - pW * 0.5, pY - pH * 0.5, pW, pH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.fillStyle = '#64748b';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('DISCIPLINE EXPECTANCY', pX - pW * 0.42, pY - 8);

      ctx.font = '800 15px "JetBrains Mono", monospace';
      ctx.fillStyle = '#00ffe0';
      ctx.fillText(profitSequence[profitIndex], pX - pW * 0.42, pY + 10);

      ctx.restore();


      // 3. FLOATING GLASS CHART HUD (GatesFX Scene 1)
      const hudX = width * 0.72 + Math.cos(time * 0.6) * 10;
      const hudY = height * 0.65 + Math.sin(time * 0.8) * 8;
      const hudW = 160;
      const hudH = 95;

      ctx.save();
      ctx.fillStyle = 'rgba(12, 18, 30, 0.55)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(hudX - hudW * 0.5, hudY - hudH * 0.5, hudW, hudH, 10);
      ctx.fill();
      ctx.stroke();

      // Glowing top-left corner bracket
      ctx.strokeStyle = '#00ffe0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(hudX - hudW * 0.5 + 16, hudY - hudH * 0.5);
      ctx.lineTo(hudX - hudW * 0.5, hudY - hudH * 0.5);
      ctx.lineTo(hudX - hudW * 0.5, hudY - hudH * 0.5 + 16);
      ctx.stroke();

      // Mini bouncing coordinate grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 0.5;
      for (let gx = -hudW * 0.4; gx < hudW * 0.4; gx += 20) {
        ctx.beginPath();
        ctx.moveTo(hudX + gx, hudY - hudH * 0.4);
        ctx.lineTo(hudX + gx, hudY + hudH * 0.4);
        ctx.stroke();
      }

      // Glowing ascending line chart
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 1.6;
      ctx.shadowColor = '#10b981';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.moveTo(hudX - hudW * 0.38, hudY + hudH * 0.25);
      ctx.lineTo(hudX - hudW * 0.15, hudY + hudH * 0.05);
      ctx.lineTo(hudX, hudY + hudH * 0.15);
      ctx.lineTo(hudX + hudW * 0.2, hudY - hudH * 0.1);
      ctx.lineTo(hudX + hudW * 0.38, hudY - hudH * 0.28);
      ctx.stroke();

      ctx.restore();

      animId = requestAnimationFrame(renderGatesfx);
    }

    const gatesfxObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isPaused = !entry.isIntersecting;
        if (entry.isIntersecting && !animId) {
          animId = requestAnimationFrame(renderGatesfx);
        }
      });
    }, { threshold: 0.05 });
    gatesfxObserver.observe(gatesfxCanvas);

    animId = requestAnimationFrame(renderGatesfx);
  }


  // 11B. CONCISE KHMER NAVBAR LABELS TO PREVENT TOOLBAR OVERFLOW
  // ========================================================
  if (translations && translations.km) {
    translations.km['nav.about'] = 'អំពីយើង';
    translations.km['nav.brokers'] = 'Brokers';
    translations.km['nav.capital'] = 'យុទ្ធសាស្ត្រ';
    translations.km['nav.pillars'] = 'គោលការណ៍';
    translations.km['nav.faq'] = 'សំណួរ';
    translations.km['nav.connect'] = 'ទាក់ទង';
    if (currentLang === 'km') {
      switchLanguage('km');
    }
  }

  // ========================================================
  // 12. SMART TOOLBAR: HIDE ON SCROLL DOWN, SHOW ON SCROLL UP
  // ========================================================
  let lastScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
  let scrollTicking = false;

  function handleHeaderScrollDirection() {
    if (!siteHeader) return;
    // CRITICAL: NEVER hide header or close menu while mobile menu is open
    if (navMenu && navMenu.classList.contains('mobile-open')) {
      siteHeader.classList.remove('header-hidden');
      return;
    }
    const currentScrollY = Math.max(0, window.pageYOffset || document.documentElement.scrollTop || 0);
    const delta = currentScrollY - lastScrollY;

    if (currentScrollY <= 55) {
      siteHeader.classList.remove('header-hidden');
      lastScrollY = currentScrollY;
    } else if (delta > 8 && currentScrollY > 70) {
      siteHeader.classList.add('header-hidden');
      lastScrollY = currentScrollY;
    } else if (delta < -4) {
      siteHeader.classList.remove('header-hidden');
      lastScrollY = currentScrollY;
    }
    scrollTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(handleHeaderScrollDirection);
      scrollTicking = true;
    }
  }, { passive: true });

  // ========================================================
  // 13. PIN 143PauHRM: "TRADING VS GAMBLING" STRATEGY MOTION THEATER
  // ========================================================
  function initDisciplineTheater() {
    const theater = document.getElementById('disciplineMotionTheater');
    if (!theater) return;

    const scenes = theater.querySelectorAll('.theater-scene');
    const chips = theater.querySelectorAll('.theater-scene-chip');
    const stageLabel = document.getElementById('theaterStageLabel');
    const progressBar = document.getElementById('theaterProgressBar');
    const playPauseBtn = document.getElementById('theaterPlayPauseBtn');
    const pauseIcon = document.getElementById('theaterPauseIcon');
    const playIcon = document.getElementById('theaterPlayIcon');
    const balanceAmount = document.getElementById('theaterBalanceAmount');
    const balanceTicker = document.getElementById('theaterBalanceTicker');
    const scene2Caption = document.getElementById('scene2Caption');
    const scene2Sub = document.getElementById('scene2Sub');
    const collapseAvatarWrap = document.getElementById('collapseAvatarWrap');
    const canvas = document.getElementById('theaterCanvas');

    const sceneTitles = [
      '01 // The Crowd',
      '02 // The Gamble',
      '03 // The Collapse',
      '04 // The Fulcrum',
      '05 // The Law'
    ];

    let currentScene = 0;
    let isPlaying = true;
    let sceneStartTime = performance.now();
    const SCENE_DURATION = 4600; // 4.6s per scene
    let animFrame = null;
    let isHovered = false;
    let balanceCollapsed = false;

    // Background Canvas Particles
    let ctx = null;
    let particles = [];
    if (canvas) {
      ctx = canvas.getContext('2d');
      const resizeCanvas = () => {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
      };
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);

      for (let i = 0; i < 22; i++) {
        particles.push({
          x: Math.random() * (canvas.width || 400),
          y: Math.random() * (canvas.height || 300),
          vx: (Math.random() - 0.5) * 0.4,
          vy: -0.2 - Math.random() * 0.4,
          r: 1 + Math.random() * 2,
          color: Math.random() > 0.5 ? 'rgba(0, 255, 224, ' : 'rgba(245, 158, 11, ',
          alpha: 0.15 + Math.random() * 0.35
        });
      }
    }

    function renderTheaterCanvas() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < 0) {
          p.y = canvas.height;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + p.alpha + ')';
        ctx.fill();
      }
    }

    function setScene(index) {
      currentScene = (index + scenes.length) % scenes.length;
      sceneStartTime = performance.now();
      balanceCollapsed = false;

      // Update Scenes
      scenes.forEach((s, idx) => {
        if (idx === currentScene) {
          s.classList.add('active');
        } else {
          s.classList.remove('active');
        }
      });

      // Update Scrubber Chips
      chips.forEach((c, idx) => {
        if (idx === currentScene) {
          c.classList.add('active');
        } else {
          c.classList.remove('active');
        }
      });

      // Update Stage Label
      if (stageLabel) {
        stageLabel.textContent = sceneTitles[currentScene] || ('0' + (currentScene + 1) + ' // Stage');
      }

      // Reset Scene 2 (Collapse) state if switching away or returning
      if (currentScene === 2) {
        if (balanceAmount) {
          balanceAmount.textContent = '$9,297';
          balanceAmount.classList.remove('collapsed');
        }
        if (balanceTicker) {
          balanceTicker.textContent = '+34.2% Peak Surge';
          balanceTicker.classList.remove('collapsed');
        }
        if (scene2Caption) scene2Caption.textContent = 'with no plan,';
        if (scene2Sub) {
          scene2Sub.textContent = 'and hoping.';
          scene2Sub.classList.remove('warning-glow');
        }
        if (collapseAvatarWrap) collapseAvatarWrap.style.display = 'none';
      }
    }

    let theaterVisible = false;
    let lastTheaterDraw = 0;

    function loop(time) {
      if (!theaterVisible) {
        animFrame = null;
        return;
      }
      if (time - lastTheaterDraw >= 32) {
        lastTheaterDraw = time;
        renderTheaterCanvas();
      }

      if (isPlaying && !isHovered && !document.documentElement.classList.contains('effects-frozen')) {
        const elapsed = time - sceneStartTime;
        const progress = Math.min(100, (elapsed / SCENE_DURATION) * 100);

        if (progressBar) {
          progressBar.style.width = progress + '%';
        }

        // Special timing for Scene 2 (Collapse): crash after 1.4s
        if (currentScene === 2 && elapsed >= 1400 && !balanceCollapsed) {
          balanceCollapsed = true;
          if (balanceAmount) {
            balanceAmount.textContent = '$2,776';
            balanceAmount.classList.add('collapsed');
          }
          if (balanceTicker) {
            balanceTicker.textContent = '-70.1% Max Drawdown';
            balanceTicker.classList.add('collapsed');
          }
          if (scene2Caption) scene2Caption.textContent = 'and hoping...';
          if (scene2Sub) {
            scene2Sub.textContent = 'ACCOUNT WIPED OUT.';
            scene2Sub.classList.add('warning-glow');
          }
          if (collapseAvatarWrap) collapseAvatarWrap.style.display = 'block';
        }

        if (elapsed >= SCENE_DURATION) {
          setScene(currentScene + 1);
        }
      }

      animFrame = requestAnimationFrame(loop);
    }

    // Play/Pause button handler
    if (playPauseBtn) {
      playPauseBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        if (pauseIcon && playIcon) {
          pauseIcon.style.display = isPlaying ? 'block' : 'none';
          playIcon.style.display = isPlaying ? 'none' : 'block';
        }
        if (isPlaying) {
          sceneStartTime = performance.now();
        }
      });
    }

    // Scrubber chip click handlers
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        const targetScene = parseInt(chip.getAttribute('data-scene'), 10);
        if (!isNaN(targetScene)) {
          setScene(targetScene);
        }
      });
    });

    // Pause on mouse hover for comfortable reading
    theater.addEventListener('mouseenter', () => {
      isHovered = true;
    });
    theater.addEventListener('mouseleave', () => {
      isHovered = false;
      const curPct = (progressBar && progressBar.style.width) ? parseFloat(progressBar.style.width) : 0;
      sceneStartTime = performance.now() - (curPct / 100 * SCENE_DURATION);
    });

    // Touch support for mobile
    theater.addEventListener('touchstart', () => { isHovered = true; }, { passive: true });
    theater.addEventListener('touchend', () => {
      setTimeout(() => { isHovered = false; }, 2000);
    }, { passive: true });

    // Start theater only when visible in viewport
    setScene(0);
    const theaterIo = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        theaterVisible = entry.isIntersecting;
        if (theaterVisible && !animFrame) {
          sceneStartTime = performance.now();
          animFrame = requestAnimationFrame(loop);
        } else if (!theaterVisible && animFrame) {
          cancelAnimationFrame(animFrame);
          animFrame = null;
        }
      });
    }, { threshold: 0.05 });
    theaterIo.observe(theater);
  }

  // Initialize Strategy Motion Theater
  initDisciplineTheater();

  // ========================================================
  // PIN jJHQXs9lj: INTERACTIVE SOCIAL DOCK & MORPHING PROFILE CARD
  // ========================================================
  function initPinSocialDockShowcase() {
    const showcase = document.getElementById('pinSocialShowcase');
    const dockBar = document.getElementById('pinSocialDockBar');
    const dockCursor = document.getElementById('pinDockCursor');
    const profileCard = document.getElementById('pinProfileCard');
    const reelsGrid = document.getElementById('pinReelsGrid');
    if (!showcase || !dockBar || !profileCard) return;

    const dockItems = Array.from(dockBar.querySelectorAll('.pin-dock-item'));
    const compactLinks = Array.from(showcase.querySelectorAll('[data-platform-trigger]'));

    const avatarLink = document.getElementById('pinAvatarLink');
    const avatarImg = document.getElementById('pinAvatarImg');
    const handleName = document.getElementById('pinHandleName');
    const followBtn = document.getElementById('pinFollowBtn');
    const followText = document.getElementById('pinFollowText');
    const stat1Num = document.getElementById('pinStat1Num');
    const stat1Lbl = document.getElementById('pinStat1Lbl');
    const stat2Num = document.getElementById('pinStat2Num');
    const stat2Lbl = document.getElementById('pinStat2Lbl');
    const stat3Num = document.getElementById('pinStat3Num');
    const stat3Lbl = document.getElementById('pinStat3Lbl');
    const bioCategory = document.getElementById('pinBioCategory');
    const bioHeadline = document.getElementById('pinBioHeadline');
    const bioTags = document.getElementById('pinBioTags');
    const dashLink = document.getElementById('pinDashboardLink');
    const dashTitle = document.getElementById('pinDashTitle');
    const dashMetric = document.getElementById('pinDashMetric');
    const dashScreenImg = document.getElementById('pinDashScreenImg');
    const dashScreenBadge = document.getElementById('pinDashScreenBadge');
    const profileGlare = document.getElementById('pinProfileGlare');

    const reelCol0 = document.getElementById('pinReelCol0');
    const reelImg0A = document.getElementById('pinReelImg0A');
    const reelTag0A = document.getElementById('pinReelTag0A');
    const reelCap0A = document.getElementById('pinReelCap0A');
    const reelImg0B = document.getElementById('pinReelImg0B');
    const reelTag0B = document.getElementById('pinReelTag0B');
    const reelCap0B = document.getElementById('pinReelCap0B');

    const reelCol1 = document.getElementById('pinReelCol1');
    const centerImgA = document.getElementById('pinCenterPillImgA');
    const centerSubA = document.getElementById('pinCenterPillSubA');
    const centerMainA = document.getElementById('pinCenterPillMainA');
    const centerImgB = document.getElementById('pinCenterPillImgB');
    const centerSubB = document.getElementById('pinCenterPillSubB');
    const centerMainB = document.getElementById('pinCenterPillMainB');

    const reelCol2 = document.getElementById('pinReelCol2');
    const reelImg2A = document.getElementById('pinReelImg2A');
    const reelTag2A = document.getElementById('pinReelTag2A');
    const reelCap2A = document.getElementById('pinReelCap2A');
    const reelImg2B = document.getElementById('pinReelImg2B');
    const reelTag2B = document.getElementById('pinReelTag2B');
    const reelCap2B = document.getElementById('pinReelCap2B');

    const PLATFORMS = {
      'tg-dm': {
        handle: 'Blue X (@Le_Bluue)',
        avatar: '/assets/images/socials/tg-comm-avatar.jpg',
        url: 'https://t.me/Le_Bluue',
        stat1: { num: 88, prefix: '', suffix: '', decimals: 0, lbl: 'academy subs' },
        stat2: { num: 44, prefix: '', suffix: '', decimals: 0, lbl: 'trade videos' },
        stat3: { num: 36, prefix: '', suffix: '', decimals: 0, lbl: 'chart setups' },
        category: 'Telegram Official Mentor • @Le_Bluue',
        headline: 'Mentoring in SMC Genesis 📚 • Direct 1-on-1 Contact',
        tags: 'XAU/USD (GOLD) | BOS • iBOS | SUPPLY & DEMAND',
        dashTitle: 'Direct Mentorship & SMC Genesis Registration',
        dashMetric: 'Instant 1-on-1 Telegram DM (@Le_Bluue) • Active 24/7',
        dashImg: '/assets/images/socials/tg-post-4.jpg',
        dashBadge: 'LIVE CHART',
        followDone: 'Message 1-on-1',
        col0: {
          href: 'https://t.me/s/bluexacademy',
          imgA: '/assets/images/socials/tg-post-4.jpg', tagA: '15M S&D', capA: 'XAU/USD TradingView Setup',
          imgB: '/assets/images/socials/tg-post-2.jpg', tagB: 'MT5 LIVE', capB: 'XAUUSD.fx M5 Execution'
        },
        col1: {
          href: 'https://t.me/Le_Bluue',
          imgA: '/assets/images/socials/tg-comm-avatar.jpg', subA: 'MENTORSHIP', mainA: 'SMC Genesis 📚',
          imgB: '/assets/images/bluex-3d-logo.png', subB: 'DIRECT DM', mainB: '@Le_Bluue ↗'
        },
        col2: {
          href: 'https://www.youtube.com/watch?v=zxQDup9_R4E',
          imgA: '/assets/images/socials/yt-vid-2.jpg', tagA: 'AI WEB', capA: 'Build Website with AI ($5)',
          imgB: '/assets/images/socials/yt-vid-3.jpg', tagB: '350 PIPS', capB: 'XAU/USD Entry Recap'
        }
      },
      'tt': {
        handle: 'BlueX (@lebluue)',
        avatar: '/assets/images/socials/tt-avatar.jpg',
        url: 'https://www.tiktok.com/@lebluue?_r=1',
        stat1: { num: 208, prefix: '', suffix: '', decimals: 0, lbl: 'videos' },
        stat2: { num: 128, prefix: '', suffix: '', decimals: 0, lbl: 'followers' },
        stat3: { num: 22.1, prefix: '', suffix: 'K', decimals: 1, lbl: 'likes' },
        category: 'Official TikTok Creator • @lebluue (25 Following)',
        headline: 'More Info • https://t.me/Le_Bluue • FB: Le Bluue',
        tags: '208 VIDEOS | 22.1K LIKES | XAU/USD GOLD & MINDSET',
        dashTitle: 'TikTok Creator Analytics (@lebluue)',
        dashMetric: '22.1K total likes across 208 published trading & mindset videos.',
        dashImg: '/assets/images/socials/tt-avatar.jpg',
        dashBadge: '22.1K LIKES',
        followDone: 'Follow @lebluue',
        col0: {
          href: 'https://www.tiktok.com/@lebluue?_r=1',
          imgA: '/assets/images/socials/tt-avatar.jpg', tagA: '22.1K LIKES', capA: '@lebluue Official Profile',
          imgB: '/assets/images/socials/tg-post-2.jpg', tagB: '208 VIDEOS', capB: 'Live Gold M5 Execution'
        },
        col1: {
          href: 'https://www.tiktok.com/@lebluue?_r=1',
          imgA: '/assets/images/socials/tt-avatar.jpg', subA: 'TIKTOK CREATOR', mainA: '22.1K Likes',
          imgB: '/assets/images/bluex-3d-logo.png', subB: '208 VIDEOS', mainB: '@lebluue ↗'
        },
        col2: {
          href: 'https://www.tiktok.com/@lebluue?_r=1',
          imgA: '/assets/images/socials/tg-post-1.jpg', tagA: '4K REEL', capA: 'High-Volume Zone Setup',
          imgB: '/assets/images/socials/yt-vid-2.jpg', tagB: 'SMC 2.0', capB: 'Daily Trading Breakdowns'
        }
      },
      'fb': {
        handle: 'Le Bluue (bluewasabae)',
        avatar: '/assets/images/socials/tt-avatar.jpg',
        url: 'https://www.facebook.com/bluewasabae',
        stat1: { num: 208, prefix: '', suffix: '', decimals: 0, lbl: 'reels & posts' },
        stat2: { num: 22.1, prefix: '', suffix: 'K', decimals: 1, lbl: 'creator likes' },
        stat3: { num: 88, prefix: '', suffix: '', decimals: 0, lbl: 'VIP members' },
        category: 'Official Facebook Profile • fb.com/bluewasabae',
        headline: 'FB: Le Bluue • Daily XAU/USD Gold Recaps & Community',
        tags: 'PURE SUPPLY & DEMAND | 0.5% – 1.0% CAPITAL RISK',
        dashTitle: 'Facebook Profile Hub (fb.com/bluewasabae)',
        dashMetric: 'Official Facebook of BlueX (Le Bluue) • Connected with @lebluue.',
        dashImg: '/assets/images/socials/yt-vid-3.jpg',
        dashBadge: 'FB: LE BLUUE',
        followDone: 'Follow Page',
        col0: {
          href: 'https://www.facebook.com/bluewasabae',
          imgA: '/assets/images/socials/yt-vid-3.jpg', tagA: '350 PIPS', capA: 'XAU/USD Entry Recap',
          imgB: '/assets/images/socials/tg-post-4.jpg', tagB: 'CHART POST', capB: '15M Supply & Demand'
        },
        col1: {
          href: 'https://www.facebook.com/bluewasabae',
          imgA: '/assets/images/socials/tg-comm-avatar.jpg', subA: 'FACEBOOK', mainA: 'Le Bluue ↗',
          imgB: '/assets/images/smc-genesis-logo.jpg', subB: 'OFFICIAL', mainB: 'bluewasabae'
        },
        col2: {
          href: 'https://www.facebook.com/bluewasabae',
          imgA: '/assets/images/socials/yt-vid-4.jpg', tagA: 'EPISODE 05', capA: 'Trading Psychology Live',
          imgB: '/assets/images/socials/tt-avatar.jpg', tagB: 'LE BLUUE', capB: 'Official Creator Page'
        }
      },
      'tg': {
        handle: 'BlueXAcademy',
        avatar: '/assets/images/socials/tg-comm-avatar.jpg',
        url: 'https://t.me/bluexacademy',
        stat1: { num: 88, prefix: '', suffix: '', decimals: 0, lbl: 'subscribers' },
        stat2: { num: 44, prefix: '', suffix: '', decimals: 0, lbl: 'videos' },
        stat3: { num: 36, prefix: '', suffix: '', decimals: 0, lbl: 'photos' },
        category: 'Telegram Public Channel • t.me/bluexacademy (59 Links)',
        headline: 'Financial Markets adviser & Study Course. Consistency & Risk management.',
        tags: '88 SUBSCRIBERS | 44 VIDEOS | 36 PHOTOS | 59 LINKS',
        dashTitle: 'Live Channel Preview (t.me/s/bluexacademy)',
        dashMetric: '88 subscribers • 44 trading videos • 36 chart photos • 59 links.',
        dashImg: '/assets/images/socials/tg-post-4.jpg',
        dashBadge: '88 SUBS LIVE',
        followDone: 'Join Channel',
        col0: {
          href: 'https://t.me/s/bluexacademy',
          imgA: '/assets/images/socials/tg-post-4.jpg', tagA: '36 PHOTOS', capA: 'TradingView Gold 15M Setup',
          imgB: '/assets/images/socials/tg-post-1.jpg', tagB: '4K CHART', capB: 'High-Volume Zone Map'
        },
        col1: {
          href: 'https://t.me/bluexacademy',
          imgA: '/assets/images/socials/tg-comm-avatar.jpg', subA: '88 SUBSCRIBERS', mainA: 'BlueXAcademy',
          imgB: '/assets/images/smc-genesis-logo.jpg', subB: '44 VIDEOS', mainB: 'Join Channel ↗'
        },
        col2: {
          href: 'https://t.me/s/bluexacademy',
          imgA: '/assets/images/socials/tg-post-2.jpg', tagA: 'LIVE MT5', capA: 'XAUUSD.fx M5 Buy Execution',
          imgB: '/assets/images/socials/yt-vid-3.jpg', tagB: '59 LINKS', capB: 'Daily Gold Breakdowns'
        }
      },
      'yt': {
        handle: 'BlueX Daily Trading',
        avatar: '/assets/images/socials/yt-avatar.jpg',
        url: 'https://youtube.com/@bluextrader?si=kYuO3ACRxIhHMilT',
        stat1: { num: 33, prefix: '', suffix: '', decimals: 0, lbl: 'subscribers' },
        stat2: { num: 6, prefix: '', suffix: '', decimals: 0, lbl: 'videos' },
        stat3: { num: 169, prefix: '', suffix: '+', decimals: 0, lbl: 'top views' },
        category: 'Official YouTube Channel • @bluextrader',
        headline: 'Welcome to BlueX Daily Trading 📈 SMC, price action & risk management.',
        tags: '33 SUBSCRIBERS | 6 VIDEOS | SMC 2.0 & 350 PIPS RECAP',
        dashTitle: 'YouTube Studio Screenshot (@bluextrader)',
        dashMetric: '6 full episodes including "មេរៀន SMC 2.0 For Free???" & "350 Pips Entry Recap".',
        dashImg: '/assets/images/socials/screen-youtube.png',
        dashBadge: 'YOUTUBE LIVE',
        followDone: 'Subscribe',
        col0: {
          href: 'https://www.youtube.com/watch?v=38H7VdvGYvE',
          imgA: '/assets/images/socials/yt-vid-1.jpg', tagA: 'PSYCHOLOGY', capA: 'Trading Psychology (ហានិភ័យ)',
          imgB: '/assets/images/socials/yt-vid-4.jpg', tagB: 'INSIGHT', capB: 'Market Insight Article'
        },
        col1: {
          href: 'https://youtube.com/@bluextrader?si=kYuO3ACRxIhHMilT',
          imgA: '/assets/images/socials/yt-avatar.jpg', subA: '33 SUBSCRIBERS', mainA: '@bluextrader',
          imgB: '/assets/images/socials/screen-youtube.png', subB: '6 VIDEOS', mainB: 'Subscribe ↗'
        },
        col2: {
          href: 'https://www.youtube.com/watch?v=zxQDup9_R4E',
          imgA: '/assets/images/socials/yt-vid-3.jpg', tagA: '350 PIPS', capA: 'Entry Recap 30/07/2026',
          imgB: '/assets/images/socials/yt-vid-4.jpg', tagB: 'EPISODE 05', capB: 'Trading Psychology Ep.5'
        }
      }
    };

    const platformOrder = ['tg-dm', 'tt', 'fb', 'tg', 'yt'];
    let currentIdx = 0;
    let isHovered = false;
    let reelsShifted = false;

    function animateStatCounter(el, cfg) {
      if (!el || !cfg) return;
      el.classList.remove('stat-pop');
      void el.offsetWidth;
      el.classList.add('stat-pop');
      const duration = 520;
      const start = performance.now();
      const startVal = cfg.num * 0.25;
      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        const cur = startVal + (cfg.num - startVal) * eased;
        const formatted = cfg.decimals > 0 ? cur.toFixed(cfg.decimals) : Math.round(cur);
        el.textContent = (cfg.prefix || '') + formatted + (cfg.suffix || '');
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    function moveDockCursorTo(itemEl) {
      if (!dockCursor || !itemEl || !dockBar) return;
      const barRect = dockBar.getBoundingClientRect();
      const itemRect = itemEl.getBoundingClientRect();
      if (barRect.width === 0) return;
      const offsetLeft = (itemRect.left - barRect.left) + (itemRect.width * 0.52);
      dockCursor.style.left = `${offsetLeft}px`;
      dockCursor.classList.add('clicking');
      itemEl.classList.add('is-clicked');
      setTimeout(() => {
        dockCursor.classList.remove('clicking');
        itemEl.classList.remove('is-clicked');
      }, 240);
    }

    function switchPlatform(platformKey, idxOverride) {
      const data = PLATFORMS[platformKey];
      if (!data) return;

      if (typeof idxOverride === 'number') {
        currentIdx = idxOverride;
      } else {
        const foundIdx = platformOrder.indexOf(platformKey);
        if (foundIdx !== -1) currentIdx = foundIdx;
      }

      const targetDockItem = dockItems.find(btn => btn.getAttribute('data-platform') === platformKey);
      dockItems.forEach(btn => btn.classList.toggle('active', btn === targetDockItem));
      compactLinks.forEach(link => link.classList.toggle('active-link', link.getAttribute('data-platform-trigger') === platformKey));

      if (targetDockItem) moveDockCursorTo(targetDockItem);

      profileCard.classList.add('is-switching');
      setTimeout(() => profileCard.classList.remove('is-switching'), 320);
      profileCard.setAttribute('data-active-platform', platformKey);

      if (avatarLink) avatarLink.href = data.url;
      if (avatarImg && data.avatar) {
        avatarImg.src = data.avatar;
      }
      if (handleName) {
        handleName.textContent = data.handle;
        handleName.href = data.url;
      }
      if (dashLink) dashLink.href = data.url;
      if (dashScreenImg && data.dashImg) dashScreenImg.src = data.dashImg;
      if (dashScreenBadge && data.dashBadge) dashScreenBadge.textContent = data.dashBadge;

      // Follow -> Active CTA button transition
      if (followBtn && followText) {
        followBtn.href = data.url;
        followBtn.classList.remove('is-following');
        followText.textContent = 'Connect';
        setTimeout(() => {
          followBtn.classList.add('is-following');
          followText.textContent = data.followDone;
        }, 320);
      }

      animateStatCounter(stat1Num, data.stat1);
      if (stat1Lbl) stat1Lbl.textContent = data.stat1.lbl;
      animateStatCounter(stat2Num, data.stat2);
      if (stat2Lbl) stat2Lbl.textContent = data.stat2.lbl;
      animateStatCounter(stat3Num, data.stat3);
      if (stat3Lbl) stat3Lbl.textContent = data.stat3.lbl;

      if (bioCategory) bioCategory.textContent = data.category;
      if (bioHeadline) bioHeadline.textContent = data.headline;
      if (bioTags) bioTags.textContent = data.tags;
      if (dashTitle) dashTitle.textContent = data.dashTitle;
      if (dashMetric) dashMetric.textContent = data.dashMetric;

      // Update 3-Column Real Screenshots & Video Thumbnails
      if (data.col0) {
        if (reelCol0) reelCol0.href = data.col0.href;
        if (reelImg0A) reelImg0A.src = data.col0.imgA;
        if (reelTag0A) reelTag0A.textContent = data.col0.tagA;
        if (reelCap0A) reelCap0A.textContent = data.col0.capA;
        if (reelImg0B) reelImg0B.src = data.col0.imgB;
        if (reelTag0B) reelTag0B.textContent = data.col0.tagB;
        if (reelCap0B) reelCap0B.textContent = data.col0.capB;
      }
      if (data.col1) {
        if (reelCol1) reelCol1.href = data.col1.href;
        if (centerImgA) centerImgA.src = data.col1.imgA;
        if (centerSubA) centerSubA.textContent = data.col1.subA;
        if (centerMainA) centerMainA.textContent = data.col1.mainA;
        if (centerImgB) centerImgB.src = data.col1.imgB;
        if (centerSubB) centerSubB.textContent = data.col1.subB;
        if (centerMainB) centerMainB.textContent = data.col1.mainB;
      }
      if (data.col2) {
        if (reelCol2) reelCol2.href = data.col2.href;
        if (reelImg2A) reelImg2A.src = data.col2.imgA;
        if (reelTag2A) reelTag2A.textContent = data.col2.tagA;
        if (reelCap2A) reelCap2A.textContent = data.col2.capA;
        if (reelImg2B) reelImg2B.src = data.col2.imgB;
        if (reelTag2B) reelTag2B.textContent = data.col2.tagB;
        if (reelCap2B) reelCap2B.textContent = data.col2.capB;
      }

      // Toggle staggered 3-column vertical reel scroll
      reelsShifted = !reelsShifted;
      if (reelsGrid) {
        reelsGrid.classList.toggle('reels-shifted', reelsShifted);
      }
    }

    // 3D Interactive Perspective Tilt & Holographic Glare on Profile Card
    profileCard.addEventListener('pointermove', e => {
      if (window.innerWidth <= 768) return;
      const rect = profileCard.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const rotY = (nx - 0.5) * 7.5;
      const rotX = (0.5 - ny) * 6.5;
      profileCard.style.transform = `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-3px)`;
      if (profileGlare) {
        profileGlare.style.opacity = '1';
        profileGlare.style.background = `radial-gradient(360px circle at ${(nx * 100).toFixed(1)}% ${(ny * 100).toFixed(1)}%, rgba(0, 245, 212, 0.16), rgba(56, 189, 248, 0.08) 42%, transparent 72%)`;
      }
    }, { passive: true });

    profileCard.addEventListener('pointerleave', () => {
      profileCard.style.transform = '';
      if (profileGlare) profileGlare.style.opacity = '0';
    });

    dockItems.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-platform');
        const url = btn.getAttribute('data-url');
        if (profileCard.getAttribute('data-active-platform') === key && url) {
          window.open(url, '_blank', 'noopener,noreferrer');
        } else {
          switchPlatform(key, i);
        }
      });
    });

    compactLinks.forEach(link => {
      link.addEventListener('mouseenter', () => {
        const key = link.getAttribute('data-platform-trigger');
        if (key) switchPlatform(key);
      });
    });

    showcase.addEventListener('mouseenter', () => { isHovered = true; });
    showcase.addEventListener('mouseleave', () => { isHovered = false; });

    // Auto-cycle through platforms & vertical reel shifts every 3.6s
    setInterval(() => {
      if (isHovered || document.hidden) return;
      currentIdx = (currentIdx + 1) % platformOrder.length;
      switchPlatform(platformOrder[currentIdx], currentIdx);
    }, 3600);
  }

  initPinSocialDockShowcase();

  // ========================================================
  // PIN 7rg9IHjAC: ORBIX MOBILE HUB, AI ORB DOCK & NEON SETUP WIZARD
  // ========================================================
  function initOrbixMobileExperience() {
    // 1. Mobile Segmented Pill Tabs & Stacked 3D Deck
    const mobileHub = document.getElementById('orbixMobileHub');
    if (mobileHub) {
      const tabs = Array.from(mobileHub.querySelectorAll('.orbix-pill-tab'));
      const frontCard = document.getElementById('orbixDeckFrontCard');
      const deckImg = document.getElementById('orbixDeckImg');
      const chip1 = document.getElementById('orbixChip1');
      const chip2 = document.getElementById('orbixChip2');
      const chip3 = document.getElementById('orbixChip3');
      const deckTitle = document.getElementById('orbixDeckTitle');
      const deckSub = document.getElementById('orbixDeckSub');

      const DECK_DATA = {
        genesis: {
          href: '/smc-genesis',
          img: '/assets/images/institutional-trading-desk.jpg',
          c1: 'XAU/USD',
          c2: 'Bos iBos • S&D',
          c3: '4H → 15M → 3M',
          title: 'SMC Genesis',
          sub: 'Masterclass Package'
        },
        telemetry: {
          href: '#pin3t7GlassUiSection',
          img: '/assets/images/live-teaching-analysis.jpg',
          c1: 'Glass Telemetry',
          c2: '0.5%–1.0% Lot Tool',
          c3: '3M BOS Stream',
          title: 'Glass Telemetry',
          sub: 'Live Mobile Execution Tool'
        },
        strategy: {
          href: '#capital',
          img: '/assets/images/disciplined-trader-focus.jpg',
          c1: '0.5%–1.0% Risk',
          c2: '3M Body-Close',
          c3: 'Min 1:3+ R:R',
          title: 'Mechanical Edge',
          sub: 'Execution Protocol'
        },
        calculator: {
          href: '#calculator',
          img: '/assets/images/live-teaching-analysis.jpg',
          c1: 'Lot Size',
          c2: 'Gold Hedging',
          c3: 'Zero Guesswork',
          title: 'Risk & Lot Math',
          sub: 'Interactive Terminal'
        },
        knowledge: {
          href: '#knowledge',
          img: '/assets/images/bluex-book-portrait.jpg',
          c1: '4 Core Laws',
          c2: 'Trading Psychology',
          c3: 'Curated Books',
          title: 'Knowledge Vault',
          sub: 'Proven Market Wisdom'
        },
        connect: {
          href: '#connect',
          img: '/assets/images/bluex-portrait.jpg',
          c1: '@Le_Bluue',
          c2: '1-Click Direct DM',
          c3: '5 Official Channels',
          title: 'Direct Connect',
          sub: 'Mentorship & Updates'
        }
      };

      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const key = tab.getAttribute('data-orbix-tab');
          const d = DECK_DATA[key];
          if (!d) return;
          tabs.forEach(t => t.classList.toggle('active', t === tab));
          if (frontCard) {
            frontCard.classList.add('deck-switching');
            setTimeout(() => frontCard.classList.remove('deck-switching'), 260);
            frontCard.setAttribute('href', d.href);
          }
          if (deckImg) deckImg.src = d.img;
          if (chip1) chip1.textContent = d.c1;
          if (chip2) chip2.textContent = d.c2;
          if (chip3) chip3.textContent = d.c3;
          if (deckTitle) deckTitle.textContent = d.title;
          if (deckSub) deckSub.textContent = d.sub;
        });
      });
    }

    // 2. Frosted Glass Bottom Sheet & Neon Lime Setup Wizard
    const backdrop = document.getElementById('orbixWizardBackdrop');
    const openOrbBtn = document.getElementById('orbixAiOrbBtn');
    const openSwipeBtn = document.getElementById('orbixDockSwipeBtn');
    const openHeroBtn = document.getElementById('orbixHeroWizardBtn');
    const closeBtn = document.getElementById('orbixWizardCloseBtn');
    const resetBtn = document.getElementById('orbixResetSlotBtn');
    const nextSlotBtn = document.getElementById('orbixNextSlotBtn');
    const nextSlotLabel = document.getElementById('orbixNextSlotLabel');
    const neonCard = document.getElementById('orbixNeonCard');
    const procPane = document.getElementById('orbixProcessingPane');
    const resPane = document.getElementById('orbixResultPane');
    const resNum = document.getElementById('orbixResultNum');
    const wizardHeading = document.getElementById('orbixWizardHeading');

    if (!backdrop || !neonCard) return;
    const slotPanes = Array.from(neonCard.querySelectorAll('.orbix-slot-pane'));
    let activeSlot = 0;

    function setWizardSlot(slotIdx) {
      activeSlot = slotIdx;
      neonCard.style.display = 'flex';
      if (procPane) procPane.classList.remove('active');
      if (resPane) resPane.classList.remove('active');
      if (wizardHeading) {
        wizardHeading.textContent = 'Complete the setup and get your trading roadmap';
      }
      slotPanes.forEach((pane, idx) => {
        pane.classList.toggle('active', idx === slotIdx);
      });
      if (nextSlotLabel) {
        nextSlotLabel.textContent = slotIdx < slotPanes.length - 1 ? 'Tap To Next Slot' : 'Generate Roadmap';
      }
    }

    function openWizard(e) {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      setWizardSlot(0);
      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
      if (openOrbBtn) openOrbBtn.classList.add('is-open');
    }

    function closeWizard() {
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
      if (openOrbBtn) openOrbBtn.classList.remove('is-open');
    }

    [openOrbBtn, openSwipeBtn, openHeroBtn].forEach(btn => {
      if (btn) btn.addEventListener('click', openWizard);
    });
    if (closeBtn) closeBtn.addEventListener('click', closeWizard);
    if (resetBtn) resetBtn.addEventListener('click', () => setWizardSlot(0));

    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) closeWizard();
    });

    // Pin 1Upf5WvRC: Interactive Mobile Dock Styler & Route/Scroll Active Pill Tracker
    const mobileDockBar = document.getElementById('orbixMobileBottomBar');
    const stylerWrap = document.getElementById('pin1upDockStyler');
    const activeThemeNameEl = document.getElementById('pin1upActiveStyleName');
    const presetLabels = {
      floating: '03 Floating (Detached)',
      glass: '02 Glassmorphism',
      pill: '05 Pill Highlight',
      gradient: '07 Gradient Bold',
      ios: '11 Dock Style (iOS)'
    };

    function applyPin1upDockTheme(themeKey, notify = false) {
      const valid = presetLabels[themeKey] ? themeKey : 'floating';
      if (mobileDockBar) mobileDockBar.setAttribute('data-pin1up-theme', valid);
      if (activeThemeNameEl) activeThemeNameEl.textContent = presetLabels[valid];
      if (stylerWrap) {
        stylerWrap.querySelectorAll('.pin1up-preset-btn[data-pin1up-preset]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-pin1up-preset') === valid);
        });
      }
      try {
        localStorage.setItem('bluex_pin1up_theme', valid);
      } catch (err) {}
      if (notify && typeof showToast === 'function') {
        showToast(`Dock Style: ${presetLabels[valid]}`);
      }
    }

    let savedDockTheme = 'floating';
    try {
      savedDockTheme = localStorage.getItem('bluex_pin1up_theme') || 'floating';
    } catch (err) {}
    applyPin1upDockTheme(savedDockTheme, false);

    if (stylerWrap) {
      stylerWrap.querySelectorAll('.pin1up-preset-btn[data-pin1up-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          applyPin1upDockTheme(btn.getAttribute('data-pin1up-preset'), true);
        });
      });
    }

    if (mobileDockBar) {
      const navItems = Array.from(mobileDockBar.querySelectorAll('.pin1up-nav-item[data-pin1up-nav]'));
      function setActiveDockNav(key) {
        navItems.forEach((item) => {
          item.classList.toggle('is-active', item.getAttribute('data-pin1up-nav') === key);
        });
      }

      const path = (window.location.pathname || '/').toLowerCase();
      if (path.includes('smc-genesis')) {
        setActiveDockNav('genesis');
      } else if (path.includes('gold-hedging')) {
        setActiveDockNav('hedge');
      } else if (path.includes('knowledge')) {
        setActiveDockNav('tools');
      } else {
        setActiveDockNav('home');
      }

      navItems.forEach((item) => {
        item.addEventListener('click', () => {
          const key = item.getAttribute('data-pin1up-nav');
          if (key) setActiveDockNav(key);
        });
      });

      const toolsSection = document.getElementById('pin3t7GlassUiSection');
      if (toolsSection && (!path.includes('smc-genesis') && !path.includes('gold-hedging'))) {
        const dockIo = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveDockNav('tools');
            } else if (window.scrollY < 450 && !path.includes('knowledge')) {
              setActiveDockNav('home');
            }
          });
        }, { threshold: 0.35 });
        dockIo.observe(toolsSection);
      }
    }

    // Interactive timeframe chips inside Slot 1
    const tfChips = Array.from(neonCard.querySelectorAll('.orbix-slot-chip'));
    tfChips.forEach(chip => {
      chip.addEventListener('click', () => {
        tfChips.forEach(c => c.classList.toggle('active', c === chip));
      });
    });

    if (nextSlotBtn) {
      nextSlotBtn.addEventListener('click', () => {
        if (activeSlot < slotPanes.length - 1) {
          setWizardSlot(activeSlot + 1);
        } else {
          // Processing sine-wave transition (00:35-00:36 in Pin 7rg9IHjAC)
          neonCard.style.display = 'none';
          if (procPane) procPane.classList.add('active');
          if (wizardHeading) wizardHeading.textContent = 'Synthesizing your BlueX execution plan...';

          setTimeout(() => {
            if (procPane) procPane.classList.remove('active');
            if (resPane) resPane.classList.add('active');
            if (wizardHeading) wizardHeading.textContent = 'Your Institutional Trading Package';
            if (resNum) {
              let count = 244;
              const timer = setInterval(() => {
                count += 1;
                resNum.textContent = String(count);
                if (count >= 250) clearInterval(timer);
              }, 70);
            }
          }, 950);
        }
      });
    }
  }

  initOrbixMobileExperience();

  /* ========================================================================
     PIN 7i6Z0vp5H: SUPERCONSCIOUS-STYLE KINETIC INTERFACE SUITE (ZERO-JANK 60FPS)
     ======================================================================== */
  let globalScrollActive = false;
  let globalScrollIdleTimer = null;
  window.addEventListener('scroll', () => {
    globalScrollActive = true;
    if (globalScrollIdleTimer) clearTimeout(globalScrollIdleTimer);
    globalScrollIdleTimer = setTimeout(() => {
      globalScrollActive = false;
    }, 110);
  }, { passive: true });

  function initPin7i6InterfaceSuite() {
    // 1. Global Interactive Cursor-Tracked Specular Glow on Interface Cards (rAF-throttled, zero layout thrash)
    const glowTargets = document.querySelectorAll(
      '.hero-card, .brokers-card-main, .broker-tier-box, .course-feature-card, .capital-card, .compliance-card, .pin7i6-bento-card, .pin7i6-col-card, .pin7i6-scrub-manifesto-row'
    );
    glowTargets.forEach(card => {
      card.classList.add('pin7i6-glow-surface');
      let cachedRect = null;
      let moveRaf = false;
      let lastX = 0;
      let lastY = 0;

      card.addEventListener('pointerenter', () => {
        cachedRect = card.getBoundingClientRect();
      }, { passive: true });

      card.addEventListener('pointermove', e => {
        if (globalScrollActive || document.documentElement.classList.contains('effects-frozen')) return;
        lastX = e.clientX;
        lastY = e.clientY;
        if (!moveRaf) {
          moveRaf = true;
          requestAnimationFrame(() => {
            moveRaf = false;
            if (!cachedRect) cachedRect = card.getBoundingClientRect();
            const x = lastX - cachedRect.left;
            const y = lastY - cachedRect.top;
            card.style.setProperty('--pin7i6-mx', `${Math.round(x)}px`);
            card.style.setProperty('--pin7i6-my', `${Math.round(y)}px`);
          });
        }
      }, { passive: true });

      card.addEventListener('pointerleave', () => {
        cachedRect = null;
      }, { passive: true });
    });

    // 2. 3D Topographic Moire Wave Ribbon Canvas (00:04-00:06 & 00:22-00:24)
    const canvases = document.querySelectorAll('.pin7i6-topo-canvas');
    canvases.forEach(canvas => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      let width = 0;
      let height = 0;
      let animId = null;
      let isVisible = false;
      let phase = 0;
      let lastFrameTime = 0;

      const resize = () => {
        const rect = canvas.parentElement.getBoundingClientRect();
        width = Math.max(320, rect.width);
        height = Math.max(400, rect.height);
        canvas.width = Math.floor(width);
        canvas.height = Math.floor(height);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
      };

      const render = (now = 0) => {
        if (!isVisible) {
          animId = null;
          return;
        }
        animId = requestAnimationFrame(render);
        if (globalScrollActive || document.documentElement.classList.contains('effects-frozen')) return;
        if (now - lastFrameTime < 34) return;
        lastFrameTime = now;

        ctx.clearRect(0, 0, width, height);
        phase += 0.022;

        const lines = 16;
        for (let i = 0; i < lines; i++) {
          const ratio = i / (lines - 1);
          ctx.beginPath();
          const alpha = 0.07 + Math.sin(ratio * Math.PI) * 0.18;
          if (i % 3 === 0) {
            ctx.strokeStyle = `rgba(0, 245, 212, ${alpha.toFixed(3)})`;
          } else if (i % 3 === 1) {
            ctx.strokeStyle = `rgba(56, 189, 248, ${(alpha * 1.05).toFixed(3)})`;
          } else {
            ctx.strokeStyle = `rgba(129, 140, 248, ${(alpha * 0.7).toFixed(3)})`;
          }
          ctx.lineWidth = 1.2;

          const baseY = height * 0.16 + ratio * (height * 0.68);
          const step = Math.max(32, Math.floor(width / 28));
          for (let x = 0; x <= width + step; x += step) {
            const nx = x / width;
            const wave1 = Math.sin(nx * 4.2 + phase + i * 0.19) * 32;
            const wave2 = Math.cos(nx * 7.5 - phase * 0.8 + i * 0.14) * 16;
            const pinch = Math.sin(nx * Math.PI);
            const y = baseY + (wave1 + wave2) * (0.35 + pinch * 0.65);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      };

      resize();
      window.addEventListener('resize', resize, { passive: true });

      const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            resize();
            if (!animId) animId = requestAnimationFrame(render);
          } else if (animId) {
            cancelAnimationFrame(animId);
            animId = null;
          }
        });
      }, { threshold: 0.05 });
      io.observe(canvas.parentElement);
    });

    // 3. Stage A (00:01-00:03): Sacred Geometry 7-Circle Rosette Convergence
    const rosette = document.getElementById('pin7i6RosetteVisualizer');
    if (rosette) {
      const ioRosette = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setTimeout(() => rosette.classList.add('converged'), 180);
          }
        });
      }, { threshold: 0.25 });
      ioRosette.observe(rosette);

      rosette.addEventListener('click', () => {
        rosette.classList.remove('converged');
        setTimeout(() => rosette.classList.add('converged'), 620);
      });
    }

    // 4. Stage B (00:04-00:09): Expanding Inline Glass Capsules + Word Illumination
    const kineticBlock = document.getElementById('pin7i6KineticBlock');
    if (kineticBlock) {
      const rows = Array.from(kineticBlock.querySelectorAll('.pin7i6-split-row'));
      const capsules = Array.from(kineticBlock.querySelectorAll('.pin7i6-inline-capsule'));
      let activeIdx = 0;
      let kineticVisible = false;

      const setRowActive = idx => {
        rows.forEach((r, i) => r.classList.toggle('active-row', i === idx));
        capsules.forEach((c, i) => c.classList.toggle('active-capsule', i === idx));
      };

      const ioKinetic = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          kineticVisible = entry.isIntersecting;
          if (entry.isIntersecting) {
            kineticBlock.classList.add('capsules-expanded');
          }
        });
      }, { threshold: 0.15 });
      ioKinetic.observe(kineticBlock);

      setInterval(() => {
        if (!kineticVisible || document.documentElement.classList.contains('effects-frozen')) return;
        activeIdx = (activeIdx + 1) % Math.max(1, rows.length);
        setRowActive(activeIdx);
      }, 2800);
    }

    // Word-by-Word Scroll-Scrub & Wave Illumination (00:07-00:09) — Viewport & rAF Gated
    const scrubPara = document.getElementById('pin7i6ScrubParagraph');
    if (scrubPara && !scrubPara.dataset.tokenized) {
      scrubPara.dataset.tokenized = 'true';
      const rawText = scrubPara.textContent.trim().replace(/\s+/g, ' ');
      const accentSet = new Set([
        'BlueX', 'SMC', 'Genesis', '4H', '15M', 'Supply', '&', 'Demand',
        '3M', 'Bos', 'iBos', '0.5%', '1.0%', '1:3+', 'discipline.'
      ]);
      const words = rawText.split(' ');
      scrubPara.innerHTML = words
        .map(w => {
          const clean = w.replace(/[,—.]/g, '');
          const isAccent = accentSet.has(w) || accentSet.has(clean);
          return `<span class="pin7i6-scrub-word${isAccent ? ' accent-word' : ''}">${w}</span>`;
        })
        .join(' ');

      const wordSpans = Array.from(scrubPara.querySelectorAll('.pin7i6-scrub-word'));
      let scrubVisible = false;
      let scrubRaf = false;
      let lastLitCount = -1;

      const updateScrub = () => {
        scrubRaf = false;
        if (!scrubVisible) return;
        const rect = scrubPara.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const progress = Math.max(0.28, Math.min(1, (vh * 0.88 - rect.top) / (vh * 0.55)));
        const litCount = Math.floor(progress * wordSpans.length);
        if (litCount === lastLitCount) return;
        lastLitCount = litCount;
        wordSpans.forEach((span, idx) => {
          span.classList.toggle('lit', idx <= litCount);
        });
      };

      const ioScrub = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          scrubVisible = entry.isIntersecting;
          if (scrubVisible) updateScrub();
        });
      }, { threshold: 0.05 });
      ioScrub.observe(scrubPara);

      window.addEventListener('scroll', () => {
        if (scrubVisible && !scrubRaf) {
          scrubRaf = true;
          requestAnimationFrame(updateScrub);
        }
      }, { passive: true });
      updateScrub();
    }

    // 5. Stage C (00:10-00:14): Parallax Floating Bento Cards — Viewport & rAF Gated
    const bentoCards = Array.from(document.querySelectorAll('.pin7i6-bento-card[data-parallax]'));
    const parallaxStage = document.querySelector('.pin7i6-parallax-stage');
    if (bentoCards.length > 0 && parallaxStage) {
      let parallaxVisible = false;
      let parallaxRaf = false;

      const updateParallax = () => {
        parallaxRaf = false;
        if (!parallaxVisible || window.innerWidth <= 768 || document.documentElement.classList.contains('effects-frozen')) return;
        const vh = window.innerHeight || 800;
        const stageRect = parallaxStage.getBoundingClientRect();
        const centerOffset = (stageRect.top + stageRect.height * 0.5 - vh * 0.5);
        bentoCards.forEach(card => {
          const speed = parseFloat(card.dataset.parallax || '0.06');
          const yShift = Math.max(-22, Math.min(22, -centerOffset * speed));
          card.style.transform = `translate3d(0, ${yShift.toFixed(1)}px, 0)`;
        });
      };

      const ioParallax = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          parallaxVisible = entry.isIntersecting;
          if (parallaxVisible) updateParallax();
        });
      }, { threshold: 0.05 });
      ioParallax.observe(parallaxStage);

      window.addEventListener('scroll', () => {
        if (parallaxVisible && !parallaxRaf) {
          parallaxRaf = true;
          requestAnimationFrame(updateParallax);
        }
      }, { passive: true });
    }

    // 6. Stage D (00:16-00:17): Interactive Orbital Execution Trigger
    const orbitalHub = document.getElementById('pin7i6OrbitalHub');
    const triggerBtn = document.getElementById('pin7i6TriggerBtn');
    if (orbitalHub && triggerBtn) {
      const labels = [
        'Start 3M Execution',
        '4H Bias Confirmed ✓',
        '15M S&D Zone Active ✓',
        '3M Bos iBos Triggered ⚡'
      ];
      let step = 0;
      triggerBtn.addEventListener('click', () => {
        step = (step + 1) % labels.length;
        triggerBtn.textContent = labels[step];
        orbitalHub.classList.add('pulsing');
        setTimeout(() => orbitalHub.classList.remove('pulsing'), 900);
      });
    }

    // 7. Stage E (00:18-00:21): Dual-Mode Atmospheric Showcase Switcher
    const modeTabs = Array.from(document.querySelectorAll('.pin7i6-mode-tab'));
    const modePanels = Array.from(document.querySelectorAll('.pin7i6-showcase-panel'));
    if (modeTabs.length > 0 && modePanels.length > 0) {
      modeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const target = tab.dataset.pin7i6Mode;
          modeTabs.forEach(t => t.classList.toggle('active', t === tab));
          modePanels.forEach(p => p.classList.toggle('active', p.dataset.pin7i6Panel === target));
        });
      });
    }
  }

  initPin7i6InterfaceSuite();

  // ========================================================
  // 20. 3D LIQUID-GLASS NAV UTILITY BUTTON FX & SEAMLESS HOME -> ABOUT SCROLL BLEND
  // ========================================================
  function initNavUtilityAndSeamlessHomeAbout() {
    // A. Tactile Spring Flip & Spin on Language (#langToggleBtn) & Theme (#themeToggleBtn)
    const lBtn = document.getElementById('langToggleBtn');
    const tBtn = document.getElementById('themeToggleBtn');

    if (lBtn) {
      lBtn.addEventListener('click', () => {
        lBtn.classList.remove('lang-switching');
        void lBtn.offsetWidth;
        lBtn.classList.add('lang-switching');
        setTimeout(() => lBtn.classList.remove('lang-switching'), 520);
      });
    }

    if (tBtn) {
      tBtn.addEventListener('click', () => {
        tBtn.classList.remove('theme-spinning');
        void tBtn.offsetWidth;
        tBtn.classList.add('theme-spinning');
        setTimeout(() => tBtn.classList.remove('theme-spinning'), 560);
      });
    }

    // B. Continuous 60fps Seamless Scroll Blend from Home (#hero) to About (#about)
    const heroSection = document.getElementById('hero');
    const aboutSection = document.getElementById('about');
    if (!heroSection || !aboutSection) return;

    const heroCard = heroSection.querySelector('.hero-card');
    const heroBottomRow = heroSection.querySelector('.hero-bottom-row');
    const heroPortrait = heroSection.querySelector('.hero-portrait-stage');
    const aboutGrid = aboutSection.querySelector('.manifesto-grid');

    // Ensure #about never snaps or hides behind discrete reveal-left/reveal-right jumps
    aboutSection.classList.add('is-visible', 'seamless-home-about');
    aboutSection.querySelectorAll('.reveal-left, .reveal-right, .reveal-on-scroll').forEach(el => {
      el.classList.add('is-visible');
    });

    let rafPending = false;
    const updateSeamlessBlend = () => {
      rafPending = false;
      if (document.documentElement.classList.contains('effects-frozen')) {
        if (heroCard) heroCard.style.transform = '';
        if (heroBottomRow) {
          heroBottomRow.style.transform = '';
          heroBottomRow.style.opacity = '';
        }
        if (aboutGrid) {
          aboutGrid.style.transform = '';
          aboutGrid.style.opacity = '';
        }
        return;
      }

      const vh = window.innerHeight || 800;
      const aboutRect = aboutSection.getBoundingClientRect();

      // Normalized progress t in [0, 1] as #about enters from bottom of viewport (vh * 1.05) to comfortable reading zone (vh * 0.42)
      const raw = (vh * 1.05 - aboutRect.top) / (vh * 0.63);
      const t = Math.max(0, Math.min(1, raw));
      // Smoothstep cubic hermite interpolation: 3t^2 - 2t^3
      const smooth = t * t * (3 - 2 * t);

      if (heroBottomRow) {
        const yHero = (-14 * smooth).toFixed(2);
        const opHero = (1 - 0.18 * smooth).toFixed(3);
        heroBottomRow.style.transform = `translate3d(0, ${yHero}px, 0)`;
        heroBottomRow.style.opacity = opHero;
      }

      if (heroPortrait && window.innerWidth > 768) {
        const yPort = (-10 * smooth).toFixed(2);
        heroPortrait.style.transform = `translate3d(0, ${yPort}px, 0)`;
      }

      if (aboutGrid) {
        const yAbout = ((1 - smooth) * 18).toFixed(2);
        const opAbout = (0.58 + 0.42 * smooth).toFixed(3);
        aboutGrid.style.transform = `translate3d(0, ${yAbout}px, 0)`;
        aboutGrid.style.opacity = opAbout;
      }
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateSeamlessBlend);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateSeamlessBlend();
  }

  initNavUtilityAndSeamlessHomeAbout();

  // =========================================================================
  // PIN 3t7iLdyEe: FUTURISTIC GLASS TELEMETRY UI & NEON LIGHT-TRAIL ENGINE
  // =========================================================================
  function initPin3t7GlassTelemetry() {
    const section = document.getElementById('pin3t7GlassUiSection');
    const card = document.getElementById('pin3t7GlassCard');
    const canvas = document.getElementById('pin3t7LightTrailsCanvas');
    if (!section || !card) return;

    // Make immediately visible so mobile users never wait for scroll threshold
    section.classList.add('is-visible');

    const primaryPath = document.getElementById('pin3t7PrimaryPath');
    const secondaryPath = document.getElementById('pin3t7SecondaryPath');
    const areaPath = document.getElementById('pin3t7AreaPath');
    const orbMotion = document.getElementById('pin3t7OrbMotion');
    const chartTitle = document.getElementById('pin3t7ChartTitle');
    const analyticsDelta = document.getElementById('pin3t7AnalyticsDelta');
    const liveSub = document.getElementById('pin3t7LiveSub');
    const stat1Val = document.getElementById('pin3t7Stat1Val');
    const stat1Lbl = document.getElementById('pin3t7Stat1Lbl');
    const stat2Val = document.getElementById('pin3t7Stat2Val');
    const stat2Sub = document.getElementById('pin3t7Stat2Sub');
    const stat2Lbl = document.getElementById('pin3t7Stat2Lbl');
    const stat3Val = document.getElementById('pin3t7Stat3Val');
    const stat3Lbl = document.getElementById('pin3t7Stat3Lbl');
    const stat4Val = document.getElementById('pin3t7Stat4Val');
    const stat4Lbl = document.getElementById('pin3t7Stat4Lbl');

    const dockTiles = Array.from(section.querySelectorAll('.pin3t7-dock-tile[data-pin3t7-tab]'));
    const utilBtns = Array.from(section.querySelectorAll('.pin3t7-util-btn[data-pin3t7-util]'));
    const btnStream = document.getElementById('pin3t7BtnStream');
    const btnRisk = document.getElementById('pin3t7BtnRisk');

    // Interactive Mobile & Desktop Lot & Risk Calculator Tool Elements
    const toolDrawer = document.getElementById('pin3t7ToolDrawer');
    const toolRrTag = document.getElementById('pin3t7ToolRrTag');
    const eqChips = Array.from(section.querySelectorAll('#pin3t7EquityChips .pin3t7-mini-chip[data-eq]'));
    const riskChips = Array.from(section.querySelectorAll('#pin3t7RiskChips .pin3t7-mini-chip[data-risk]'));
    const slMinus = document.getElementById('pin3t7SlMinus');
    const slPlus = document.getElementById('pin3t7SlPlus');
    const slValEl = document.getElementById('pin3t7SlVal');
    const outLots = document.getElementById('pin3t7OutLots');
    const outRisk = document.getElementById('pin3t7OutRisk');
    const outReward = document.getElementById('pin3t7OutReward');

    let calcEquity = 10000;
    let calcRiskPct = 0.5;
    let calcSlPips = 20;

    function updateMobileLotTool() {
      const riskUsd = calcEquity * (calcRiskPct / 100);
      // Standard XAU/USD contract: 1.00 lot = $10 per pip ($1 per 0.10 move)
      const rawLots = riskUsd / (calcSlPips * 10);
      const lots = Math.max(0.01, Math.round(rawLots * 100) / 100);
      const reward3R = Math.round(riskUsd * 3);
      const reward5R = Math.round(riskUsd * 5);

      if (slValEl) slValEl.textContent = `${calcSlPips} Pips`;
      if (toolRrTag) toolRrTag.textContent = `3M BOS • ${calcSlPips} Pips SL`;
      if (outLots) outLots.textContent = `${lots.toFixed(2)} Lots`;
      if (outRisk) outRisk.textContent = `$${riskUsd.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 1 })} (${calcRiskPct}%)`;
      if (outReward) outReward.textContent = `+$${reward3R.toLocaleString('en-US')} – +$${reward5R.toLocaleString('en-US')}`;

      eqChips.forEach((c) => {
        c.classList.toggle('active', parseFloat(c.getAttribute('data-eq') || '0') === calcEquity);
      });
      riskChips.forEach((c) => {
        c.classList.toggle('active', parseFloat(c.getAttribute('data-risk') || '0') === calcRiskPct);
      });
    }

    eqChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        calcEquity = parseFloat(chip.getAttribute('data-eq') || '10000');
        updateMobileLotTool();
        applyMode(2);
      });
    });

    riskChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        calcRiskPct = parseFloat(chip.getAttribute('data-risk') || '0.5');
        updateMobileLotTool();
        applyMode(2);
      });
    });

    if (slMinus) {
      slMinus.addEventListener('click', () => {
        calcSlPips = Math.max(5, calcSlPips - 5);
        updateMobileLotTool();
      });
    }

    if (slPlus) {
      slPlus.addEventListener('click', () => {
        calcSlPips = Math.min(60, calcSlPips + 5);
        updateMobileLotTool();
      });
    }

    updateMobileLotTool();

    const modes = [
      {
        title: 'Analytics',
        delta: '+18.4%',
        sub: 'XAU/USD • 4H → 15M → 3M Execution Desk',
        primary: 'M 8,136 C 36,118 58,82 82,84 C 108,86 124,106 148,96 C 174,86 192,52 216,54 C 238,56 264,42 296,24',
        secondary: 'M 8,128 C 44,116 74,108 106,96 C 138,84 156,124 182,114 C 208,104 226,82 252,98 C 272,110 284,102 296,92',
        s1V: '208', s1L: 'Videos',
        s2V: '22.1K', s2S: '| 1:3+', s2L: 'Creator Likes',
        s3V: '88', s3L: 'Academy Subs',
        s4V: '128', s4L: 'Followers'
      },
      {
        title: '3M BOS Flow',
        delta: '1:4.8 RR',
        sub: 'BODY-CLOSE CONFIRMATION • NO M1 NOISE',
        primary: 'M 8,142 C 42,130 68,104 96,92 C 122,80 144,64 172,72 C 198,80 224,38 254,32 C 274,28 286,22 296,18',
        secondary: 'M 8,134 C 38,124 72,118 104,102 C 136,86 164,98 194,82 C 224,66 252,64 296,52',
        s1V: '3M', s1L: 'Entry Trigger',
        s2V: '15M', s2S: '| S&D', s2L: 'Zone Origin',
        s3V: '4H', s3L: 'Macro Bias',
        s4V: '100%', s4L: 'Rule Lock'
      },
      {
        title: 'Risk Protocol',
        delta: '0.5%–1.0%',
        sub: 'CAPITAL DEFENSE • MECHANICAL DRAWDOWN GUARD',
        primary: 'M 8,124 C 40,112 72,96 102,94 C 132,92 162,78 192,68 C 222,58 256,44 296,28',
        secondary: 'M 8,138 C 48,132 88,118 128,112 C 168,106 208,94 252,84 C 274,78 286,74 296,70',
        s1V: '0.5%', s1L: 'Min Risk / Trade',
        s2V: '1.0%', s2S: '| Cap', s2L: 'Max Exposure',
        s3V: '1:3+', s3L: 'Asymmetric Min',
        s4V: '1:10+', s4L: 'Runner Target'
      },
      {
        title: 'S&D Matrix',
        delta: '94.2% Sync',
        sub: 'UNMITIGATED INSTITUTIONAL ORDERFLOW ZONES',
        primary: 'M 8,138 C 34,102 64,74 92,88 C 120,102 146,58 176,48 C 206,38 234,62 262,36 C 278,22 288,20 296,16',
        secondary: 'M 8,130 C 42,110 78,92 114,104 C 150,116 184,78 220,72 C 254,66 276,58 296,46',
        s1V: '124', s1L: 'TG Members',
        s2V: '962', s2S: '| TT', s2L: 'TikTok Community',
        s3V: '88', s3L: 'YouTube Subs',
        s4V: '128', s4L: 'FB Followers'
      }
    ];

    let activeMode = 0;
    let isHovered = false;

    function applyMode(idx) {
      activeMode = ((idx % modes.length) + modes.length) % modes.length;
      const m = modes[activeMode];

      if (chartTitle) chartTitle.textContent = m.title;
      if (analyticsDelta) analyticsDelta.textContent = m.delta;
      if (liveSub) liveSub.textContent = m.sub;

      if (primaryPath) primaryPath.setAttribute('d', m.primary);
      if (secondaryPath) secondaryPath.setAttribute('d', m.secondary);
      if (areaPath) areaPath.setAttribute('d', `${m.primary} L 296,152 L 8,152 Z`);
      if (orbMotion) orbMotion.setAttribute('path', m.primary);

      if (stat1Val) stat1Val.textContent = m.s1V;
      if (stat1Lbl) stat1Lbl.textContent = m.s1L;
      if (stat2Val) stat2Val.textContent = m.s2V;
      if (stat2Sub) stat2Sub.textContent = m.s2S;
      if (stat2Lbl) stat2Lbl.textContent = m.s2L;
      if (stat3Val) stat3Val.textContent = m.s3V;
      if (stat3Lbl) stat3Lbl.textContent = m.s3L;
      if (stat4Val) stat4Val.textContent = m.s4V;
      if (stat4Lbl) stat4Lbl.textContent = m.s4L;

      dockTiles.forEach((tile, i) => {
        const active = i === activeMode;
        tile.classList.toggle('active', active);
        tile.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      utilBtns.forEach((btn, i) => {
        btn.classList.toggle('active', i === activeMode - 1);
      });

      if (btnStream) btnStream.classList.toggle('active', activeMode === 1);
      if (btnRisk) btnRisk.classList.toggle('active', activeMode === 2);
    }

    dockTiles.forEach((tile) => {
      tile.addEventListener('click', () => {
        const idx = parseInt(tile.getAttribute('data-pin3t7-tab') || '0', 10);
        applyMode(idx);
      });
    });

    utilBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const uIdx = parseInt(btn.getAttribute('data-pin3t7-util') || '0', 10);
        if ((uIdx === 0 || uIdx === 2) && toolDrawer) {
          toolDrawer.classList.toggle('is-open');
        }
        applyMode((uIdx + 1) % modes.length);
      });
    });

    if (btnStream) {
      btnStream.addEventListener('click', () => applyMode(1));
    }
    if (btnRisk) {
      btnRisk.addEventListener('click', () => {
        if (toolDrawer) toolDrawer.classList.toggle('is-open');
        applyMode(2);
      });
    }

    // Auto-cycle every 5.2s when not hovered and effects are active
    setInterval(() => {
      if (isHovered || document.documentElement.classList.contains('effects-frozen')) return;
      applyMode(activeMode + 1);
    }, 5200);

    // 3D Cursor Tilt & Specular Glare Tracking (rAF-throttled, cached rect)
    let cardRect = null;
    let tiltRaf = false;
    let lastMouseX = 0;
    let lastMouseY = 0;

    card.addEventListener('mouseenter', () => {
      isHovered = true;
      cardRect = card.getBoundingClientRect();
    }, { passive: true });

    card.addEventListener('mousemove', (e) => {
      if (window.innerWidth <= 768 || globalScrollActive || document.documentElement.classList.contains('effects-frozen')) return;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      if (!tiltRaf) {
        tiltRaf = true;
        requestAnimationFrame(() => {
          tiltRaf = false;
          if (!cardRect) cardRect = card.getBoundingClientRect();
          const relX = (lastMouseX - cardRect.left) / cardRect.width;
          const relY = (lastMouseY - cardRect.top) / cardRect.height;
          const rotY = (relX - 0.5) * 6.0;
          const rotX = (0.5 - relY) * 5.0;

          card.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(2px)`;
          card.style.setProperty('--pin3t7-gx', `${(relX * 100).toFixed(1)}%`);
          card.style.setProperty('--pin3t7-gy', `${(relY * 100).toFixed(1)}%`);
        });
      }
    }, { passive: true });

    card.addEventListener('mouseleave', () => {
      isHovered = false;
      cardRect = null;
      card.style.transform = '';
      card.style.setProperty('--pin3t7-gx', '50%');
      card.style.setProperty('--pin3t7-gy', '24%');
    }, { passive: true });

    // Diagonal Sweeping Neon Light-Trails & Bokeh Stardust Canvas (Harmonized Cool-Cyan/Indigo Palette & 30fps Scroll-Gated)
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cw = 0;
    let ch = 0;
    let pin3t7Raf = null;
    let lastPin3t7Draw = 0;

    const bokehDots = Array.from({ length: 20 }, (_, i) => ({
      x: (i * 0.6180339887) % 1,
      y: ((i * 0.3819660112) + 0.17) % 1,
      r: 1.1 + (i % 4) * 0.95,
      speed: 0.00015 + (i % 5) * 0.00006,
      phase: i * 1.1,
      color: ['#38bdf8', '#00f5d4', '#818cf8', '#fbbf24', '#e0f2fe'][i % 5]
    }));

    const ribbons = [
      { color1: 'rgba(56, 189, 248, 0)', color2: 'rgba(0, 245, 212, 0.42)', color3: 'rgba(56, 189, 248, 0)', width: 2.8, offset: -0.14, amp: 0.07, speed: 0.72 },
      { color1: 'rgba(99, 102, 241, 0)', color2: 'rgba(56, 189, 248, 0.56)', color3: 'rgba(129, 140, 248, 0)', width: 3.6, offset: -0.03, amp: 0.055, speed: 0.9 },
      { color1: 'rgba(56, 189, 248, 0)', color2: 'rgba(125, 211, 252, 0.62)', color3: 'rgba(59, 130, 246, 0)', width: 4.0, offset: 0.05, amp: 0.065, speed: 1.05 },
      { color1: 'rgba(245, 158, 11, 0)', color2: 'rgba(251, 191, 36, 0.32)', color3: 'rgba(56, 189, 248, 0)', width: 2.2, offset: 0.14, amp: 0.08, speed: 0.8 }
    ];

    function resizeCanvas() {
      const rect = section.getBoundingClientRect();
      cw = Math.max(320, rect.width);
      ch = Math.max(320, rect.height);
      canvas.width = Math.floor(cw);
      canvas.height = Math.floor(ch);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    let isVisible = false;

    function drawFrame(now = 0) {
      if (!isVisible) {
        pin3t7Raf = null;
        return;
      }
      pin3t7Raf = requestAnimationFrame(drawFrame);
      const frozen = document.documentElement.classList.contains('effects-frozen');
      if (globalScrollActive && lastPin3t7Draw > 0) return;
      if (now - lastPin3t7Draw < 34 && lastPin3t7Draw > 0) return;
      lastPin3t7Draw = now;

      const t = frozen ? 2.4 : now * 0.001;

      ctx.clearRect(0, 0, cw, ch);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // 1. Sweeping Diagonal Light-Trail Ribbons (Harmonized Cyan / Indigo / Gold)
      ribbons.forEach((rib, idx) => {
        const startX = -cw * 0.06;
        const startY = ch * (0.84 + rib.offset) + Math.sin(t * rib.speed + idx) * 16;
        const cp1X = cw * 0.34;
        const cp1Y = ch * (0.62 + rib.offset) - Math.cos(t * rib.speed * 0.9 + idx) * (ch * rib.amp);
        const cp2X = cw * 0.66;
        const cp2Y = ch * (0.36 + rib.offset) + Math.sin(t * rib.speed * 1.1 + idx) * (ch * rib.amp);
        const endX = cw * 1.06;
        const endY = ch * (0.16 + rib.offset) - Math.cos(t * rib.speed + idx) * 16;

        const grad = ctx.createLinearGradient(startX, startY, endX, endY);
        grad.addColorStop(0, rib.color1);
        grad.addColorStop(0.3, rib.color2);
        grad.addColorStop(0.7, rib.color2);
        grad.addColorStop(1, rib.color3);

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, endY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = rib.width;
        ctx.globalAlpha = 0.82;
        ctx.stroke();
      });

      // 2. Drifting Luminous Bokeh Stardust Particles
      bokehDots.forEach((p) => {
        const px = ((p.x + (frozen ? 0 : now * p.speed)) % 1) * cw;
        const py = ((p.y - (frozen ? 0 : now * p.speed * 0.65) + 10) % 1) * ch;
        const pulse = 0.45 + 0.55 * Math.sin(t * 2.0 + p.phase);

        ctx.beginPath();
        ctx.arc(px, py, p.r * (0.85 + pulse * 0.3), 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.22 + pulse * 0.38;
        ctx.fill();
      });

      ctx.restore();
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !pin3t7Raf) {
          pin3t7Raf = requestAnimationFrame(drawFrame);
        } else if (!isVisible && pin3t7Raf) {
          cancelAnimationFrame(pin3t7Raf);
          pin3t7Raf = null;
        }
      });
    }, { threshold: 0.05 });
    io.observe(section);
  }

  initPin3t7GlassTelemetry();

  // =========================================================================
  // HOMEPAGE OVERVIEWS QUAD ANIMATION SUITE (#pinOverviewQuadSection)
  // 1) Pin 5qzp28j8e — Asymmetric 3-Card Electric Horizon Bento
  // 2) Pin 7vIqA4kJz — Vertical Plasma Conduit & Squircle Core
  // 3) Pin 2U5gE0DHx — Elastic Lime Timeline & Digital Odometer
  // 4) Pin 5CQU3hUwN — Electric Silk Light Waves & Sapphire Feature Card
  // =========================================================================
  function initHomepageOverviewQuadAnimations() {
    const quadSection = document.getElementById('pinOverviewQuadSection');
    if (!quadSection) return;
    quadSection.classList.add('is-visible');

    // -----------------------------------------------------------------------
    // 1. STAGE 1 (Pin 5qzp28j8e): Cursor-Tracked Bottom Horizon Underglow (rAF-throttled)
    // -----------------------------------------------------------------------
    const ov5qCards = Array.from(quadSection.querySelectorAll('.ov5q-card'));
    ov5qCards.forEach((card) => {
      let cRect = null;
      let cRaf = false;
      let mx = 0;
      card.addEventListener('mouseenter', () => {
        cRect = card.getBoundingClientRect();
      }, { passive: true });
      card.addEventListener('mousemove', (e) => {
        if (globalScrollActive || document.documentElement.classList.contains('effects-frozen')) return;
        mx = e.clientX;
        if (!cRaf) {
          cRaf = true;
          requestAnimationFrame(() => {
            cRaf = false;
            if (!cRect) cRect = card.getBoundingClientRect();
            const relX = Math.max(12, Math.min(88, ((mx - cRect.left) / cRect.width) * 100));
            card.style.setProperty('--ov5q-hx', `${relX.toFixed(1)}%`);
          });
        }
      }, { passive: true });
      card.addEventListener('mouseleave', () => {
        cRect = null;
        card.style.setProperty('--ov5q-hx', '38%');
      }, { passive: true });
    });

    // -----------------------------------------------------------------------
    // 2. STAGE 2 (Pin 7vIqA4kJz): Vertical Plasma Conduit & Squircle Switcher
    // -----------------------------------------------------------------------
    const squircleCard = document.getElementById('ov7vSquircleCard');
    const stepNumEl = document.getElementById('ov7vStepNum');
    const titleEl = document.getElementById('ov7vCardTitle');
    const descEl = document.getElementById('ov7vCardDesc');
    const stepDots = Array.from(quadSection.querySelectorAll('.ov7v-dot[data-ov7v-step]'));

    const plasmaSteps = [
      {
        num: '01',
        title: 'Quick–fire transactions',
        desc: 'Use BlueX 3M BOS protocols for secure and mechanical XAU/USD execution, ensuring your positions are conducted safely and swiftly.'
      },
      {
        num: '02',
        title: '4H Macro liquidity bias',
        desc: 'Align every intraday trade with high-timeframe institutional orderflow before dropping down to lower-timeframe zones.'
      },
      {
        num: '03',
        title: '15M Unmitigated S&D base',
        desc: 'Isolate clean, high-displacement Supply & Demand origin zones where institutional limit orders remain resting.'
      },
      {
        num: '04',
        title: '0.5%–1.0% Capital defense',
        desc: 'Lock predefined equity risk on every setup while targeting 1:3 to 1:10+ asymmetric reward profiles.'
      }
    ];

    let activePlasmaStep = 0;
    let plasmaHovered = false;

    function applyPlasmaStep(idx) {
      activePlasmaStep = ((idx % plasmaSteps.length) + plasmaSteps.length) % plasmaSteps.length;
      const s = plasmaSteps[activePlasmaStep];
      if (stepNumEl) stepNumEl.textContent = s.num;
      if (titleEl) titleEl.textContent = s.title;
      if (descEl) descEl.textContent = s.desc;
      stepDots.forEach((d, i) => d.classList.toggle('active', i === activePlasmaStep));
    }

    stepDots.forEach((dot) => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(dot.getAttribute('data-ov7v-step') || '0', 10);
        applyPlasmaStep(idx);
      });
    });

    if (squircleCard) {
      squircleCard.addEventListener('click', () => {
        applyPlasmaStep(activePlasmaStep + 1);
      });
      squircleCard.addEventListener('mouseenter', () => {
        plasmaHovered = true;
      });
      squircleCard.addEventListener('mouseleave', () => {
        plasmaHovered = false;
      });
    }

    setInterval(() => {
      if (plasmaHovered || document.documentElement.classList.contains('effects-frozen')) return;
      applyPlasmaStep(activePlasmaStep + 1);
    }, 4800);

    // -----------------------------------------------------------------------
    // 3. STAGE 3 (Pin 2U5gE0DHx): Elastic Timeline Ruler, Odometer & Halftone
    // -----------------------------------------------------------------------
    const timelineStage = document.getElementById('ov2uTimelineStage');
    const monthsTrack = document.getElementById('ov2uMonthsTrack');
    const monthItems = Array.from(quadSection.querySelectorAll('.ov2u-month-item[data-ov2u-idx]'));
    const puckBtn = document.getElementById('ov2uPuckBtn');
    const odoDigitsEl = document.getElementById('ov2uOdometerDigits');
    const odoLabelEl = document.getElementById('ov2uCounterLabel');
    const presetChips = Array.from(quadSection.querySelectorAll('.ov2u-preset-chip[data-ov2u-target]'));
    const halftoneCanvas = document.getElementById('ov2uHalftoneCanvas');

    const timelineMilestones = [
      { month: 'Mar 2024', val: 600, intensity: 0.35 },
      { month: 'Apr 2024', val: 1450, intensity: 0.42 },
      { month: 'May 2024', val: 2704, intensity: 0.5 },
      { month: 'Jun 2024', val: 3765, intensity: 0.58 },
      { month: 'July 2024', val: 4820, intensity: 0.65 },
      { month: 'Aug 2024', val: 5750, intensity: 0.72 },
      { month: 'Oct 2024', val: 7657, intensity: 0.8 },
      { month: 'Dec 2024', val: 8370, intensity: 0.88 },
      { month: 'Feb 2025', val: 9680, intensity: 0.94 },
      { month: 'Mar 2025', val: 10000, intensity: 1.0 }
    ];

    let activeMilestoneIdx = 2;
    let currentDisplayedNumber = 2704;
    let currentAuraIntensity = 0.5;
    let odoRaf = null;
    let timelineHovered = false;

    function renderOdometerString(num) {
      if (!odoDigitsEl) return;
      const formatted = Math.round(num).toLocaleString('en-US');
      odoDigitsEl.innerHTML = formatted
        .split('')
        .map((ch) => `<span class="ov2u-digit-slot">${ch}</span>`)
        .join('');
    }

    function animateOdometerTo(targetValue, duration = 680) {
      if (odoRaf) cancelAnimationFrame(odoRaf);
      const startVal = currentDisplayedNumber;
      const delta = targetValue - startVal;
      if (Math.abs(delta) < 1) {
        currentDisplayedNumber = targetValue;
        renderOdometerString(targetValue);
        return;
      }
      const startTime = performance.now();

      function step(now) {
        const elapsed = now - startTime;
        const p = Math.min(1, elapsed / duration);
        const ease = 1 - Math.pow(1 - p, 3);
        currentDisplayedNumber = startVal + delta * ease;
        renderOdometerString(currentDisplayedNumber);
        if (p < 1) {
          odoRaf = requestAnimationFrame(step);
        } else {
          currentDisplayedNumber = targetValue;
          renderOdometerString(targetValue);
        }
      }
      odoRaf = requestAnimationFrame(step);
    }

    function setMilestone(idx, customTarget = null) {
      activeMilestoneIdx = ((idx % timelineMilestones.length) + timelineMilestones.length) % timelineMilestones.length;
      const ms = timelineMilestones[activeMilestoneIdx];
      currentAuraIntensity = ms.intensity;

      monthItems.forEach((item, i) => {
        item.classList.toggle('active', i === activeMilestoneIdx);
      });

      if (monthsTrack && monthItems[activeMilestoneIdx]) {
        const itemEl = monthItems[activeMilestoneIdx];
        const viewportH = monthsTrack.parentElement ? monthsTrack.parentElement.clientHeight : 380;
        const itemCenter = itemEl.offsetTop + itemEl.offsetHeight * 0.5;
        const shiftY = viewportH * 0.5 - itemCenter;
        monthsTrack.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
      }

      const targetNum = customTarget !== null ? customTarget : ms.val;
      animateOdometerTo(targetNum);
    }

    monthItems.forEach((item) => {
      item.addEventListener('click', () => {
        const idx = parseInt(item.getAttribute('data-ov2u-idx') || '0', 10);
        setMilestone(idx);
      });
    });

    if (puckBtn) {
      puckBtn.addEventListener('click', () => {
        setMilestone(activeMilestoneIdx + 1);
      });
    }

    presetChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        presetChips.forEach((c) => c.classList.toggle('active', c === chip));
        const target = parseInt(chip.getAttribute('data-ov2u-target') || '10000', 10);
        const lbl = chip.getAttribute('data-ov2u-lbl') || 'Followers & Milestone Reach';
        if (odoLabelEl) odoLabelEl.textContent = lbl;
        setMilestone(timelineMilestones.length - 1, target);
      });
    });

    if (timelineStage) {
      timelineStage.addEventListener('mouseenter', () => {
        timelineHovered = true;
      });
      timelineStage.addEventListener('mouseleave', () => {
        timelineHovered = false;
      });
    }

    // Initialize timeline position and auto-advance like pin_2U5gE0DHx.mp4
    setTimeout(() => setMilestone(2), 120);
    setInterval(() => {
      if (timelineHovered || document.documentElement.classList.contains('effects-frozen')) return;
      setMilestone(activeMilestoneIdx + 1);
    }, 2400);

    // Right-Edge Neon-Lime & Emerald Halftone Dot-Matrix Canvas
    if (halftoneCanvas && timelineStage) {
      const hCtx = halftoneCanvas.getContext('2d');
      let hw = 0;
      let hh = 0;
      const hdpr = 1;

      function resizeHalftone() {
        const r = timelineStage.getBoundingClientRect();
        hw = Math.max(300, r.width);
        hh = Math.max(260, r.height);
        halftoneCanvas.width = Math.floor(hw * hdpr);
        halftoneCanvas.height = Math.floor(hh * hdpr);
        if (hCtx) hCtx.setTransform(hdpr, 0, 0, hdpr, 0, 0);
      }

      resizeHalftone();
      window.addEventListener('resize', resizeHalftone, { passive: true });

      let htVisible = false;
      let lastHtDraw = 0;
      function drawHalftone(now) {
        if (!htVisible || !hCtx) return;
        requestAnimationFrame(drawHalftone);
        if (globalScrollActive || now - lastHtDraw < 34) return;
        lastHtDraw = now;

        const frozen = document.documentElement.classList.contains('effects-frozen');
        const t = frozen ? 1.5 : now * 0.0012;

        hCtx.clearRect(0, 0, hw, hh);

        // Soft volumetric cyan-emerald-lime glow on right edge
        const glowX = hw * 0.94;
        const glowY = hh * (0.48 + Math.sin(t) * 0.08);
        const rad = Math.max(hw, hh) * (0.38 + currentAuraIntensity * 0.18);
        const bgGrad = hCtx.createRadialGradient(glowX, glowY, 10, glowX, glowY, rad);
        bgGrad.addColorStop(0, `rgba(110, 231, 183, ${(0.20 * currentAuraIntensity).toFixed(3)})`);
        bgGrad.addColorStop(0.38, `rgba(56, 189, 248, ${(0.14 * currentAuraIntensity).toFixed(3)})`);
        bgGrad.addColorStop(0.72, `rgba(16, 185, 129, ${(0.07 * currentAuraIntensity).toFixed(3)})`);
        bgGrad.addColorStop(1, 'rgba(6, 14, 24, 0)');
        hCtx.fillStyle = bgGrad;
        hCtx.fillRect(0, 0, hw, hh);

        // Halftone dot-matrix grid along the right 38% of the stage
        const spacing = 13;
        const startX = Math.floor(hw * 0.62);
        for (let x = startX; x < hw - 6; x += spacing) {
          const normX = (x - startX) / Math.max(1, hw - startX);
          for (let y = 12; y < hh - 12; y += spacing) {
            const dy = (y - glowY) / (hh * 0.52);
            const wave = Math.sin(x * 0.035 - t * 2.2 + y * 0.025) * 0.5 + 0.5;
            const falloff = Math.max(0, normX * (1 - dy * dy * 0.65));
            const alpha = falloff * (0.14 + wave * 0.42) * currentAuraIntensity;
            if (alpha < 0.035) continue;

            const radius = 1.1 + falloff * wave * 1.55;
            hCtx.beginPath();
            hCtx.arc(x, y, radius, 0, Math.PI * 2);
            hCtx.fillStyle = normX > 0.72 && wave > 0.68
              ? `rgba(167, 243, 208, ${Math.min(0.88, alpha * 1.3).toFixed(3)})`
              : `rgba(52, 211, 153, ${Math.min(0.82, alpha).toFixed(3)})`;
            hCtx.fill();
          }
        }
      }

      const htIo = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          const wasVis = htVisible;
          htVisible = e.isIntersecting;
          if (htVisible && !wasVis) requestAnimationFrame(drawHalftone);
        });
      }, { threshold: 0.05 });
      htIo.observe(timelineStage);
    }

    // -----------------------------------------------------------------------
    // 4. STAGE 4 (Pin 5CQU3hUwN): Sweeping Electric-Blue Silk Light Waves &
    //    Sapphire Frosted-Glass Feature Card
    // -----------------------------------------------------------------------
    const intelStage = document.getElementById('ov5cIntelligenceStage');
    const silkCanvas = document.getElementById('ov5cSilkWavesCanvas');
    const featBadge = document.getElementById('ov5cFeatureBadge');
    const featTitle = document.getElementById('ov5cFeatureTitle');
    const featDesc = document.getElementById('ov5cFeatureDesc');
    const featDots = Array.from(quadSection.querySelectorAll('.ov5c-mini-dot[data-ov5c-mode]'));

    const featureModes = [
      {
        badge: 'FEATURE',
        title: 'Feature',
        desc: 'Institutional orderflow mapping aligns 4H directional bias with unmitigated 15M Supply & Demand zones and surgical 3M BOS execution for asymmetric 1:3 to 1:10+ returns.'
      },
      {
        badge: '3M BOS',
        title: 'Precision',
        desc: 'Zero M1 chart noise. Every entry waits for a clean 3-Minute candle body-close confirmation inside a high-displacement 15M Supply or Demand origin.'
      },
      {
        badge: '0.5%–1%',
        title: 'Discipline',
        desc: 'Strict capital preservation rules lock risk between 0.5% and 1.0% per trade so a single 1:5 winner outpaces an entire week of variance.'
      }
    ];

    featDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const mIdx = parseInt(dot.getAttribute('data-ov5c-mode') || '0', 10);
        const fm = featureModes[mIdx] || featureModes[0];
        featDots.forEach((d, i) => d.classList.toggle('active', i === mIdx));
        if (featBadge) featBadge.textContent = fm.badge;
        if (featTitle) featTitle.textContent = fm.title;
        if (featDesc) featDesc.textContent = fm.desc;
      });
    });

    if (silkCanvas && intelStage) {
      const sCtx = silkCanvas.getContext('2d');
      let sw = 0;
      let sh = 0;
      const sdpr = 1;

      function resizeSilk() {
        const r = intelStage.getBoundingClientRect();
        sw = Math.max(300, r.width);
        sh = Math.max(320, r.height);
        silkCanvas.width = Math.floor(sw * sdpr);
        silkCanvas.height = Math.floor(sh * sdpr);
        if (sCtx) sCtx.setTransform(sdpr, 0, 0, sdpr, 0, 0);
      }

      resizeSilk();
      window.addEventListener('resize', resizeSilk, { passive: true });

      let silkVisible = false;
      let lastSilkDraw = 0;

      const silkStrands = [
        { width: 3.4, alpha: 0.9, speed: 0.9, yStart: 0.52, yDip: 0.92, yEnd: 0.28, color: '#7dd3fc' },
        { width: 2.4, alpha: 0.78, speed: 1.1, yStart: 0.58, yDip: 0.89, yEnd: 0.34, color: '#38bdf8' },
        { width: 4.5, alpha: 0.45, speed: 0.75, yStart: 0.46, yDip: 0.94, yEnd: 0.22, color: '#0284c7' },
        { width: 1.8, alpha: 0.95, speed: 1.25, yStart: 0.55, yDip: 0.90, yEnd: 0.38, color: '#e0f2fe' },
        { width: 2.8, alpha: 0.62, speed: 0.85, yStart: 0.64, yDip: 0.86, yEnd: 0.44, color: '#60a5fa' },
        { width: 2.0, alpha: 0.55, speed: 1.05, yStart: 0.48, yDip: 0.95, yEnd: 0.31, color: '#38bdf8' }
      ];

      function drawSilkWaves(now) {
        if (!silkVisible || !sCtx) return;
        requestAnimationFrame(drawSilkWaves);
        if (globalScrollActive || now - lastSilkDraw < 34) return;
        lastSilkDraw = now;

        const frozen = document.documentElement.classList.contains('effects-frozen');
        const t = frozen ? 2.0 : now * 0.001;

        sCtx.clearRect(0, 0, sw, sh);
        sCtx.save();
        sCtx.globalCompositeOperation = 'lighter';

        // 1. Floor Focal Hotspot & Horizontal Reflection Ripples (Replicating Pin 5CQU3hUwN bottom glow)
        const focalX = sw * 0.41;
        const focalY = sh * 0.89;
        const floorGlow = sCtx.createRadialGradient(focalX, focalY, 4, focalX, focalY, sw * 0.32);
        floorGlow.addColorStop(0, 'rgba(255, 255, 255, 0.82)');
        floorGlow.addColorStop(0.18, 'rgba(56, 189, 248, 0.58)');
        floorGlow.addColorStop(0.5, 'rgba(2, 132, 199, 0.18)');
        floorGlow.addColorStop(1, 'rgba(2, 8, 24, 0)');
        sCtx.fillStyle = floorGlow;
        sCtx.beginPath();
        sCtx.ellipse(focalX, focalY, sw * 0.32, sh * 0.09, 0, 0, Math.PI * 2);
        sCtx.fill();

        // Horizontal floor water-ripple reflection lines
        for (let r = 0; r < 4; r++) {
          const ry = focalY + 6 + r * 5.5;
          const rw = sw * (0.22 - r * 0.035) + Math.sin(t * 2 + r) * 12;
          sCtx.beginPath();
          sCtx.moveTo(focalX - rw, ry);
          sCtx.quadraticCurveTo(focalX, ry - 2, focalX + rw, ry);
          sCtx.strokeStyle = `rgba(125, 211, 252, ${(0.45 - r * 0.09).toFixed(2)})`;
          sCtx.lineWidth = 1.2;
          sCtx.stroke();
        }

        // 2. Sweeping Multi-Strand Electric-Blue Silk Light Ribbons
        silkStrands.forEach((st, idx) => {
          const sx = sw * 0.04;
          const sy = sh * st.yStart + Math.sin(t * st.speed + idx) * 14;
          const cp1x = sw * 0.25;
          const cp1y = sh * (st.yStart + 0.18) + Math.cos(t * st.speed + idx) * 12;
          const dipX = focalX + Math.sin(t * 0.8 + idx) * 10;
          const dipY = sh * st.yDip;
          const cp2x = sw * 0.58;
          const cp2y = sh * 0.62 - Math.sin(t * st.speed + idx) * 14;
          const ex = sw * 0.98;
          const ey = sh * st.yEnd + Math.cos(t * st.speed + idx) * 16;

          const grad = sCtx.createLinearGradient(sx, sy, ex, ey);
          grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
          grad.addColorStop(0.22, st.color);
          grad.addColorStop(0.45, '#ffffff');
          grad.addColorStop(0.75, st.color);
          grad.addColorStop(1, 'rgba(56, 189, 248, 0)');

          // Outer glow pass
          sCtx.beginPath();
          sCtx.moveTo(sx, sy);
          sCtx.quadraticCurveTo(cp1x, cp1y, dipX, dipY);
          sCtx.quadraticCurveTo(cp2x, cp2y, ex, ey);
          sCtx.strokeStyle = grad;
          sCtx.lineWidth = st.width * 3.8;
          sCtx.globalAlpha = st.alpha * 0.24;
          sCtx.stroke();

          // Core laser silk filament pass
          sCtx.beginPath();
          sCtx.moveTo(sx, sy);
          sCtx.quadraticCurveTo(cp1x, cp1y, dipX, dipY);
          sCtx.quadraticCurveTo(cp2x, cp2y, ex, ey);
          sCtx.strokeStyle = grad;
          sCtx.lineWidth = st.width;
          sCtx.globalAlpha = st.alpha;
          sCtx.stroke();
        });

        sCtx.restore();
      }

      const silkIo = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          const wasVis = silkVisible;
          silkVisible = e.isIntersecting;
          if (silkVisible && !wasVis) requestAnimationFrame(drawSilkWaves);
        });
      }, { threshold: 0.05 });
      silkIo.observe(intelStage);
    }
  }

  initHomepageOverviewQuadAnimations();

  // =========================================================================
  // NEAT INSTITUTIONAL TOP HEADER: "More ▾" DROPDOWN INTERACTIVITY
  // =========================================================================
  function initNeatNavbarMoreMenu() {
    const moreWrap = document.getElementById('navMoreWrap');
    const moreTrigger = document.getElementById('navMoreTrigger');
    const moreMenu = document.getElementById('navMoreMenu');
    if (!moreWrap || !moreTrigger) return;

    function setOpen(open) {
      moreWrap.classList.toggle('is-open', open);
      moreTrigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    moreTrigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      setOpen(!moreWrap.classList.contains('is-open'));
    });

    if (moreMenu) {
      moreMenu.querySelectorAll('a.nav-link').forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
      });
    }

    document.addEventListener('click', (e) => {
      if (!moreWrap.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  
  // ========================================================
  // 5. INTERACTIVE IB PARTNER RECRUITING & REBATE ENGINE
  // ========================================================
  function initIbRecruitingEngine() {
    const tradersSlider = document.getElementById('ibTradersSlider');
    const tradersVal = document.getElementById('ibTradersVal');
    const lotsSlider = document.getElementById('ibLotsSlider');
    const lotsVal = document.getElementById('ibLotsVal');
    const tierSelect = document.getElementById('ibTierSelect');

    const outMonthlyVol = document.getElementById('ibOutMonthlyVol');
    const outMonthlyRev = document.getElementById('ibOutMonthlyRev');
    const outAnnualRev = document.getElementById('ibOutAnnualRev');
    const outRateBadge = document.getElementById('ibOutRateBadge');
    const outSubIbRev = document.getElementById('ibOutSubIbRev');

    // Commission Rates per Standard Lot: Base $6, Gold $8, VIP $9.50, Master Max Base $11
    const tierRates = {
      standard: { baseRate: 6, subRate: 1.0, name: 'Standard Partner ($6/Lot)' },
      silver: { baseRate: 8, subRate: 1.5, name: 'Silver IB ($8/Lot)' },
      gold: { baseRate: 9.5, subRate: 2.0, name: 'Gold IB ($9.50/Lot)' },
      vip: { baseRate: 11, subRate: 2.5, name: 'VIP Institutional ($11/Lot Max Base)' }
    };

    window.__ibSharedStats = {
      traders: 25,
      lotsPerTrader: 20,
      totalLots: 500,
      monthlyIncome: 6490,
      annualIncome: 77880,
      rate: 11.0,
      reach: 443609
    };

    function recalcIbProjections() {
      if (!tradersSlider || !lotsSlider) return;
      const traders = parseInt(tradersSlider.value, 10) || 25;
      const avgLots = parseFloat(lotsSlider.value) || 20;
      const tierKey = tierSelect ? tierSelect.value : 'vip';
      const tier = tierRates[tierKey] || tierRates.vip;

      const totalMonthlyLots = Math.round(traders * avgLots);

      // Volume-based dynamic scaling: if volume exceeds 1,000 lots, rate can scale above $11 base
      let effectiveRate = tier.baseRate;
      let volumeBonusText = '';
      if (totalMonthlyLots >= 2500) {
        effectiveRate = Math.min(14.0, tier.baseRate + 2.5);
        volumeBonusText = ' (+$2.50 High-Volume Scale)';
      } else if (totalMonthlyLots >= 1000) {
        effectiveRate = Math.min(12.5, tier.baseRate + 1.5);
        volumeBonusText = ' (+$1.50 High-Volume Scale)';
      }

      const directMonthlyRev = totalMonthlyLots * effectiveRate;
      const estimatedSubIbRev = Math.round(directMonthlyRev * 0.18); // ~18% multi-tier network leverage
      const totalMonthlyIncome = directMonthlyRev + estimatedSubIbRev;
      const annualIncome = totalMonthlyIncome * 12;

      if (tradersVal) tradersVal.textContent = traders.toLocaleString();
      if (lotsVal) lotsVal.textContent = avgLots.toFixed(0);

      if (outMonthlyVol) outMonthlyVol.textContent = totalMonthlyLots.toLocaleString() + ' Lots';
      if (outMonthlyRev) outMonthlyRev.textContent = '$' + Math.round(totalMonthlyIncome).toLocaleString('en-US');
      if (outAnnualRev) outAnnualRev.textContent = '$' + Math.round(annualIncome).toLocaleString('en-US');
      if (outSubIbRev) outSubIbRev.textContent = '+$' + estimatedSubIbRev.toLocaleString() + ' (2-Tier Override)';
      if (outRateBadge) outRateBadge.textContent = '$' + effectiveRate.toFixed(2).replace('.00', '') + ' / Lot' + volumeBonusText;

      window.__ibSharedStats.traders = traders;
      window.__ibSharedStats.lotsPerTrader = avgLots;
      window.__ibSharedStats.totalLots = totalMonthlyLots;
      window.__ibSharedStats.monthlyIncome = totalMonthlyIncome;
      window.__ibSharedStats.annualIncome = annualIncome;
      window.__ibSharedStats.rate = effectiveRate;
      window.__ibSharedStats.reach = Math.round(traders * 17744);
    }

    if (tradersSlider) tradersSlider.addEventListener('input', recalcIbProjections);
    if (lotsSlider) lotsSlider.addEventListener('input', recalcIbProjections);
    if (tierSelect) tierSelect.addEventListener('change', recalcIbProjections);

    recalcIbProjections();

    // =========================================================================
    // EXACT PIN gaLOkD5Fd MULTI-PHASE KINETIC CODE ENGINE (HIGH-DPI RETINA CANVAS)
    // Faithfully matches Pinterest gaLOkD5Fd motion graphic in pure code:
    // Scene 1 (0.0s - 3.2s): 443,609 Views & 4 Floating 3D Devices over Earth Horizon
    // Scene 2 (3.2s - 6.5s): 24million+ Views & Minimalist Hand Catching Falling Metallic Coins
    // Scene 3 (6.5s - 9.5s): Smartphone Coordinate Grid & Exponential Lightning Trajectory
    // Scene 4 (9.5s - 12.0s): Spinning Sector Wheel & Cinematic Eclipse Finale ("CREATE TO EARN")
    // =========================================================================
    const canvas = document.getElementById('ibMotionCanvas');
    const stageContainer = document.getElementById('ibMotionStage');
    const scenePhaseLabel = document.getElementById('ibScenePhaseLabel');
    const loopProgressFill = document.getElementById('ibLoopProgressFill');

    if (canvas && stageContainer) {
      const ctx = canvas.getContext('2d');
      let cw = 0;
      let ch = 0;
      let dpr = 1;
      let simTime = 0;
      let lastTime = 0;
      const totalLoopDuration = 12.0;

      function resize() {
        const rect = stageContainer.getBoundingClientRect();
        cw = Math.max(300, Math.floor(rect.width));
        ch = Math.max(480, Math.floor(rect.height || 540));
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(cw * dpr);
        canvas.height = Math.floor(ch * dpr);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.scale(dpr, dpr);
      }
      resize();
      window.addEventListener('resize', resize, { passive: true });

      // -----------------------------------------------------------------------
      // HELPER: 3D Metallic Coin / Disc with Realistic Cylindrical Bevel
      // -----------------------------------------------------------------------
      function drawMetallicCoin(x, y, radiusX, radiusY, thickness, tiltDeg, isGold) {
        ctx.save();
        ctx.translate(x, y);
        if (tiltDeg) ctx.rotate((tiltDeg * Math.PI) / 180);

        // Cylindrical side extrusion (vertical brushed reflection)
        ctx.beginPath();
        ctx.ellipse(0, thickness, radiusX, radiusY, 0, 0, Math.PI);
        ctx.ellipse(0, 0, radiusX, radiusY, 0, Math.PI, 0, true);
        ctx.closePath();
        const sideGrad = ctx.createLinearGradient(-radiusX, 0, radiusX, 0);
        if (isGold) {
          sideGrad.addColorStop(0, '#78350f');
          sideGrad.addColorStop(0.2, '#fde047');
          sideGrad.addColorStop(0.5, '#b45309');
          sideGrad.addColorStop(0.8, '#fef08a');
          sideGrad.addColorStop(1, '#451a03');
        } else {
          sideGrad.addColorStop(0, '#1e293b');
          sideGrad.addColorStop(0.22, '#cbd5e1');
          sideGrad.addColorStop(0.5, '#475569');
          sideGrad.addColorStop(0.78, '#f8fafc');
          sideGrad.addColorStop(1, '#0f172a');
        }
        ctx.fillStyle = sideGrad;
        ctx.fill();
        ctx.strokeStyle = isGold ? 'rgba(254, 240, 138, 0.45)' : 'rgba(255, 255, 255, 0.45)';
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Top face with off-center radial chrome specular highlight
        ctx.beginPath();
        ctx.ellipse(0, 0, radiusX, radiusY, 0, 0, Math.PI * 2);
        const topGrad = ctx.createRadialGradient(-radiusX * 0.25, -radiusY * 0.3, 1, 0, 0, radiusX);
        if (isGold) {
          topGrad.addColorStop(0, '#ffffff');
          topGrad.addColorStop(0.25, '#fef08a');
          topGrad.addColorStop(0.7, '#eab308');
          topGrad.addColorStop(1, '#92400e');
        } else {
          topGrad.addColorStop(0, '#ffffff');
          topGrad.addColorStop(0.25, '#f1f5f9');
          topGrad.addColorStop(0.7, '#cbd5e1');
          topGrad.addColorStop(1, '#64748b');
        }
        ctx.fillStyle = topGrad;
        ctx.fill();
        ctx.strokeStyle = isGold ? 'rgba(254, 240, 138, 0.9)' : 'rgba(255, 255, 255, 0.85)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Inner concentric milled groove
        ctx.beginPath();
        ctx.ellipse(0, 0, radiusX * 0.78, radiusY * 0.78, 0, 0, Math.PI * 2);
        ctx.strokeStyle = isGold ? 'rgba(180, 83, 9, 0.45)' : 'rgba(71, 85, 105, 0.45)';
        ctx.lineWidth = 0.9;
        ctx.stroke();

        ctx.restore();
      }

      // -----------------------------------------------------------------------
      // HELPER: Minimalist Hand Silhouette (Directly modeled on Pin frame_03)
      // Smooth wrist, elegant upturned thumb, and cohesive flat cupped palm
      // -----------------------------------------------------------------------
      function drawMinimalistHand(x, y, scale) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);

        ctx.beginPath();
        ctx.moveTo(-180, 85);
        // Wrist arch upwards into base of thumb
        ctx.bezierCurveTo(-120, 60, -60, 28, 0, 20);
        ctx.bezierCurveTo(40, 16, 70, 5, 95, -28);
        // Smooth rounded thumb tip
        ctx.bezierCurveTo(102, -36, 112, -32, 108, -20);
        // Inner thumb web fold down into cupped palm
        ctx.bezierCurveTo(102, 0, 85, 18, 100, 22);
        // Open horizontal palm extending rightwards into unified finger contour
        ctx.bezierCurveTo(135, 24, 185, 22, 235, 16);
        ctx.bezierCurveTo(248, 15, 255, 24, 242, 32);
        // Lower fingers and palm return
        ctx.bezierCurveTo(195, 48, 140, 55, 70, 62);
        // Lower palm to bottom wrist
        ctx.bezierCurveTo(10, 72, -80, 88, -180, 120);
        ctx.closePath();

        // Deep obsidian/graphite gradient fill
        const handGrad = ctx.createLinearGradient(-180, -30, 240, 80);
        handGrad.addColorStop(0, '#060912');
        handGrad.addColorStop(0.5, '#111827');
        handGrad.addColorStop(1, '#1f293d');
        ctx.fillStyle = handGrad;
        ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
        ctx.shadowBlur = 24;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Specular rim light along upper contour
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.restore();
      }

      // -----------------------------------------------------------------------
      // HELPER: 3D Floating Glass Device (Directly modeled on Pin frame_02)
      // -----------------------------------------------------------------------
      function draw3DDevice(x, y, w, h, radius, glowColor, currentViews) {
        ctx.save();
        ctx.translate(x, y);

        // Volumetric shadow
        ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
        ctx.shadowBlur = 20;
        ctx.shadowOffsetY = 12;

        // Metallic outer chassis
        ctx.beginPath();
        ctx.roundRect(-w * 0.5, -h * 0.5, w, h, radius);
        const chassisGrad = ctx.createLinearGradient(-w * 0.5, -h * 0.5, w * 0.5, h * 0.5);
        chassisGrad.addColorStop(0, '#334155');
        chassisGrad.addColorStop(0.4, '#0f172a');
        chassisGrad.addColorStop(1, '#1e293b');
        ctx.fillStyle = chassisGrad;
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;

        // Specular rim stroke
        ctx.strokeStyle = glowColor || 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Dark glass screen
        const inset = 5;
        const sw = w - inset * 2;
        const sh = h - inset * 2;
        ctx.beginPath();
        ctx.roundRect(-w * 0.5 + inset, -h * 0.5 + inset, sw, sh, radius - 2);
        ctx.fillStyle = '#050811';
        ctx.fill();

        // Miniature media window (video viewport placeholder from Pin frame_02)
        const mediaW = sw * 0.82;
        const mediaH = sh * 0.44;
        ctx.beginPath();
        ctx.roundRect(-mediaW * 0.5, -sh * 0.5 + 8, mediaW, mediaH, 6);
        const mediaGrad = ctx.createLinearGradient(-mediaW * 0.5, 0, mediaW * 0.5, mediaH);
        mediaGrad.addColorStop(0, 'rgba(56, 189, 248, 0.28)');
        mediaGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.12)');
        mediaGrad.addColorStop(1, 'rgba(251, 191, 36, 0.18)');
        ctx.fillStyle = mediaGrad;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Text below media: 443609 Views
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 9px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(currentViews.toLocaleString(), 0, sh * 0.22);

        ctx.fillStyle = '#94a3b8';
        ctx.font = '600 7px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Views', 0, sh * 0.35);

        // Specular diagonal glass sheen
        const sheen = ctx.createLinearGradient(-w * 0.5, -h * 0.5, w * 0.6, h * 0.6);
        sheen.addColorStop(0, 'rgba(255, 255, 255, 0.18)');
        sheen.addColorStop(0.35, 'rgba(255, 255, 255, 0.04)');
        sheen.addColorStop(0.38, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = sheen;
        ctx.beginPath();
        ctx.roundRect(-w * 0.5 + inset, -h * 0.5 + inset, sw, sh, radius - 2);
        ctx.fill();

        ctx.restore();
      }

      // -----------------------------------------------------------------------
      // MAIN RENDER LOOP (60 FPS)
      // -----------------------------------------------------------------------
      function render(timestamp) {
        if (!lastTime) lastTime = timestamp;
        const dt = (timestamp - lastTime) * 0.001;
        lastTime = timestamp;

        simTime = (simTime + dt) % totalLoopDuration;
        const t = simTime;

        // Update loop progress bar
        if (loopProgressFill) {
          loopProgressFill.style.width = (simTime / totalLoopDuration * 100).toFixed(1) + '%';
        }

        ctx.clearRect(0, 0, cw, ch);

        // Master Background: Seamless deep obsidian with soft radial illumination
        const bgGrad = ctx.createRadialGradient(cw * 0.5, ch * 0.45, 10, cw * 0.5, ch * 0.45, cw * 0.75);
        bgGrad.addColorStop(0, 'rgba(15, 23, 42, 0.85)');
        bgGrad.addColorStop(0.6, 'rgba(9, 14, 26, 0.95)');
        bgGrad.addColorStop(1, '#050811');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, cw, ch);

        // =====================================================================
        // SCENE 1 (0.0s - 3.2s): 443,609 Views & 4 Floating 3D Devices over Earth Horizon
        // =====================================================================
        if (t < 3.2) {
          if (scenePhaseLabel) scenePhaseLabel.textContent = '01 / 04 • REACH';
          const sceneProg = t / 3.2;
          const easeProg = 1 - Math.pow(1 - sceneProg, 4);
          const currentViews = Math.round(67069 + (443609 - 67069) * easeProg);

          // 1. Curved Earth Horizon with Atmospheric Glow (Matching frame_02)
          const horizonY = ch * 1.32;
          const horizonR = ch * 0.82;
          const earthGrad = ctx.createRadialGradient(cw * 0.5, horizonY, horizonR * 0.88, cw * 0.5, horizonY, horizonR);
          earthGrad.addColorStop(0, '#000000');
          earthGrad.addColorStop(0.8, '#060a14');
          earthGrad.addColorStop(0.96, 'rgba(255, 255, 255, 0.55)');
          earthGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.beginPath();
          ctx.arc(cw * 0.5, horizonY, horizonR, 0, Math.PI * 2);
          ctx.fillStyle = earthGrad;
          ctx.fill();

          // 2. Giant Clean Typography: 443609 Views
          ctx.save();
          ctx.textAlign = 'center';
          ctx.fillStyle = '#ffffff';
          const fontSize = Math.min(42, Math.floor(cw * 0.11));
          ctx.font = `900 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
          ctx.shadowColor = 'rgba(255, 255, 255, 0.45)';
          ctx.shadowBlur = 18;
          ctx.fillText(currentViews.toLocaleString(), cw * 0.5, ch * 0.22);
          ctx.shadowBlur = 0;

          ctx.fillStyle = '#94a3b8';
          ctx.font = `600 ${Math.min(15, Math.floor(cw * 0.04))}px "Plus Jakarta Sans", sans-serif`;
          ctx.fillText('Views', cw * 0.5, ch * 0.27);
          ctx.restore();

          // 3. Four 3D Glass Devices Floating in Harmonious Perspective
          const deviceW = Math.min(cw * 0.26, 96);
          const deviceH = deviceW * 1.48;
          const devices = [
            { x: cw * 0.24, y: ch * 0.46 + Math.sin(t * 2.5) * 8, glow: 'rgba(56, 189, 248, 0.45)' },
            { x: cw * 0.76, y: ch * 0.38 + Math.cos(t * 2.2) * 8, glow: 'rgba(255, 255, 255, 0.5)' },
            { x: cw * 0.26, y: ch * 0.74 + Math.sin(t * 2.1 + 1) * 7, glow: 'rgba(251, 191, 36, 0.4)' },
            { x: cw * 0.74, y: ch * 0.72 + Math.cos(t * 2.4 + 2) * 8, glow: 'rgba(56, 189, 248, 0.5)' }
          ];

          devices.forEach((d) => {
            draw3DDevice(d.x, d.y, deviceW, deviceH, 14, d.glow, currentViews);
          });

        // =====================================================================
        // SCENE 2 (3.2s - 6.5s): 24million+ Views & Hand Catching Stacking Silver Discs
        // =====================================================================
        } else if (t < 6.5) {
          if (scenePhaseLabel) scenePhaseLabel.textContent = '02 / 04 • REVENUE';
          const sceneProg = (t - 3.2) / 3.3;

          // Atmospheric Spotlight from Top
          const spotGrad = ctx.createRadialGradient(cw * 0.5, ch * 0.2, 10, cw * 0.5, ch * 0.2, cw * 0.65);
          spotGrad.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
          spotGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.08)');
          spotGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = spotGrad;
          ctx.fillRect(0, 0, cw, ch);

          // Header: 24million+ Views (Matching frame_03)
          ctx.save();
          ctx.textAlign = 'center';
          ctx.fillStyle = '#ffffff';
          const s2FontSize = Math.min(42, Math.floor(cw * 0.11));
          ctx.font = `900 ${s2FontSize}px "Plus Jakarta Sans", sans-serif`;
          ctx.shadowColor = 'rgba(255, 255, 255, 0.4)';
          ctx.shadowBlur = 18;
          ctx.fillText('24million+', cw * 0.5, ch * 0.22);
          ctx.shadowBlur = 0;

          ctx.fillStyle = '#94a3b8';
          ctx.font = `600 ${Math.min(15, Math.floor(cw * 0.04))}px "Plus Jakarta Sans", sans-serif`;
          ctx.fillText('Views', cw * 0.5, ch * 0.27);
          ctx.restore();

          // Minimalist Hand Silhouette catching coins
          const handBaseX = cw * 0.38;
          const handBaseY = ch * 0.74;
          drawMinimalistHand(handBaseX, handBaseY, Math.min(1, cw / 420));

          // Stacking Metallic Coins on Hand Palm
          const coinStackX = handBaseX + 45;
          const coinStackY = handBaseY + 12;
          const stackCount = Math.min(8, 3 + Math.floor(sceneProg * 6));
          const coinRadX = Math.min(48, cw * 0.12);
          const coinRadY = coinRadX * 0.44;

          for (let s = 0; s < stackCount; s++) {
            drawMetallicCoin(coinStackX, coinStackY - s * 12, coinRadX, coinRadY, 10, 0, false);
          }

          // Falling Coins tumbling from above with gravity
          const fallCycle = (sceneProg * 3.5) % 1;
          const fallY1 = ch * 0.32 + Math.pow(fallCycle, 2) * (coinStackY - stackCount * 12 - ch * 0.32);
          if (fallY1 < coinStackY - stackCount * 12) {
            drawMetallicCoin(coinStackX, fallY1, coinRadX * 0.92, coinRadY * 0.92, 9, Math.sin(sceneProg * 12) * 15, false);
          }

          const fallY2 = ch * 0.24 + Math.pow((fallCycle + 0.5) % 1, 2) * (coinStackY - stackCount * 12 - ch * 0.24);
          if (fallY2 < coinStackY - stackCount * 12) {
            drawMetallicCoin(coinStackX, fallY2, coinRadX * 0.85, coinRadY * 0.85, 8, -Math.cos(sceneProg * 10) * 18, false);
          }

          // Floating Commission Payout Tag
          ctx.save();
          ctx.fillStyle = '#fde047';
          ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'left';
          ctx.shadowColor = 'rgba(251, 191, 36, 0.5)';
          ctx.shadowBlur = 10;
          ctx.fillText('+ $11.00 / lot', coinStackX + coinRadX + 16, coinStackY - stackCount * 6);
          ctx.restore();

        // =====================================================================
        // SCENE 3 (6.5s - 9.5s): Smartphone Grid & Exponential Lightning Trajectory
        // =====================================================================
        } else if (t < 9.5) {
          if (scenePhaseLabel) scenePhaseLabel.textContent = '03 / 04 • SCALE';
          const sceneProg = (t - 6.5) / 3.0;

          // Background Stage Lighting
          const stageLight = ctx.createRadialGradient(cw * 0.5, ch * 0.5, 20, cw * 0.5, ch * 0.5, cw * 0.7);
          stageLight.addColorStop(0, 'rgba(255, 255, 255, 0.12)');
          stageLight.addColorStop(0.65, 'rgba(15, 23, 42, 0.8)');
          stageLight.addColorStop(1, '#050811');
          ctx.fillStyle = stageLight;
          ctx.fillRect(0, 0, cw, ch);

          // Surging Lightning Geometric Growth Line (Matching frame_05 & frame_07)
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(-20, ch * 0.72);
          ctx.lineTo(cw * 0.24, ch * 0.54);
          ctx.lineTo(cw * 0.44, ch * 0.50);
          ctx.lineTo(cw * 0.72, ch * 0.28);
          ctx.lineTo(cw * 0.78, ch * 0.36);
          ctx.lineTo(cw + 30, ch * 0.14);

          // Dark outer drop shadow
          ctx.strokeStyle = 'rgba(0, 0, 0, 0.85)';
          ctx.lineWidth = 14;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'miter';
          ctx.stroke();

          // Brilliant neon core with cyan/gold edge
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 4;
          ctx.shadowColor = '#38bdf8';
          ctx.shadowBlur = 16;
          ctx.stroke();
          ctx.restore();

          // Centered Horizontal Smartphone on Stage
          const phoneW = Math.min(cw * 0.78, 310);
          const phoneH = 165;
          const phoneX = cw * 0.5;
          const phoneY = ch * 0.52;

          // Soft contact shadow underneath phone
          ctx.beginPath();
          ctx.ellipse(phoneX, phoneY + phoneH * 0.56, phoneW * 0.42, 14, 0, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
          ctx.fill();

          // Draw Phone Chassis
          ctx.save();
          ctx.translate(phoneX, phoneY);
          ctx.beginPath();
          ctx.roundRect(-phoneW * 0.5, -phoneH * 0.5, phoneW, phoneH, 22);
          const phoneGrad = ctx.createLinearGradient(-phoneW * 0.5, -phoneH * 0.5, phoneW * 0.5, phoneH * 0.5);
          phoneGrad.addColorStop(0, '#475569');
          phoneGrad.addColorStop(0.3, '#1e293b');
          phoneGrad.addColorStop(1, '#0f172a');
          ctx.fillStyle = phoneGrad;
          ctx.fill();
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
          ctx.lineWidth = 1.4;
          ctx.stroke();

          // Phone Screen
          const pinset = 6;
          const psw = phoneW - pinset * 2;
          const psh = phoneH - pinset * 2;
          ctx.beginPath();
          ctx.roundRect(-phoneW * 0.5 + pinset, -phoneH * 0.5 + pinset, psw, psh, 18);
          ctx.fillStyle = '#05070e';
          ctx.fill();

          // Fine Coordinate Grid (Matching frame_05)
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
          ctx.lineWidth = 1;
          const cols = 6;
          const rows = 4;
          for (let c = 1; c < cols; c++) {
            ctx.beginPath();
            ctx.moveTo(-psw * 0.5 + c * (psw / cols), -psh * 0.5);
            ctx.lineTo(-psw * 0.5 + c * (psw / cols), psh * 0.5);
            ctx.stroke();
          }
          for (let r = 1; r < rows; r++) {
            ctx.beginPath();
            ctx.moveTo(-psw * 0.5, -psh * 0.5 + r * (psh / rows));
            ctx.lineTo(psw * 0.5, -psh * 0.5 + r * (psh / rows));
            ctx.stroke();
          }

          // Labels: Money (Y) and Reach (X)
          ctx.fillStyle = '#ffffff';
          ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText('Money', -psw * 0.42, -psh * 0.12);

          ctx.textAlign = 'center';
          ctx.fillText('Reach', 0, psh * 0.38);

          // Specular Glare Streak across phone screen
          const glare = ctx.createLinearGradient(-phoneW * 0.5, -phoneH * 0.5, phoneW * 0.5, phoneH * 0.5);
          glare.addColorStop(0, 'rgba(255, 255, 255, 0.18)');
          glare.addColorStop(0.35, 'rgba(255, 255, 255, 0.04)');
          glare.addColorStop(0.38, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = glare;
          ctx.beginPath();
          ctx.roundRect(-phoneW * 0.5 + pinset, -phoneH * 0.5 + pinset, psw, psh, 18);
          ctx.fill();
          ctx.restore();

          // Flanking 3D Metallic Silver Coin Towers (Matching frame_07)
          const leftCoinX = cw * 0.12;
          const rightCoinX = cw * 0.88;
          const towerY = ch * 0.86;
          for (let lc = 0; lc < 10; lc++) {
            drawMetallicCoin(leftCoinX, towerY - lc * 12, 38, 16, 8, 0, false);
          }
          for (let rc = 0; rc < 12; rc++) {
            drawMetallicCoin(rightCoinX, towerY - rc * 12, 42, 18, 9, 0, false);
          }

        // =====================================================================
        // SCENE 4 (9.5s - 12.0s): Spinning Sector Wheel & Celestial Eclipse Finale
        // =====================================================================
        } else {
          if (scenePhaseLabel) scenePhaseLabel.textContent = '04 / 04 • EARN';
          const sceneProg = (t - 9.5) / 2.5;

          // 4A: Spinning Sector Wheel of Fortune (9.5s - 10.7s, Matching frame_10)
          if (sceneProg < 0.45) {
            const wheelProg = sceneProg / 0.45;
            const wheelAngle = (1 - Math.pow(1 - wheelProg, 3)) * Math.PI * 4;
            const wheelX = cw * 0.5;
            const wheelY = ch * 0.50;
            const wheelR = Math.min(cw * 0.36, 140);

            ctx.save();
            ctx.translate(wheelX, wheelY);
            ctx.rotate(wheelAngle);

            // 8 Radial Sectors
            const sectors = 8;
            for (let s = 0; s < sectors; s++) {
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.arc(0, 0, wheelR, s * (Math.PI * 2 / sectors), (s + 1) * (Math.PI * 2 / sectors));
              ctx.closePath();
              ctx.fillStyle = s % 2 === 0 ? '#1e293b' : '#334155';
              ctx.fill();
              ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
              ctx.lineWidth = 1;
              ctx.stroke();

              // Marker in each sector (✓ on sector 0, X on others)
              ctx.save();
              ctx.rotate((s + 0.5) * (Math.PI * 2 / sectors));
              ctx.fillStyle = s === 0 ? '#38bdf8' : '#94a3b8';
              ctx.font = '800 16px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText(s === 0 ? '✓' : '✕', wheelR * 0.65, 5);
              ctx.restore();
            }

            // Wheel Center Hub
            ctx.beginPath();
            ctx.arc(0, 0, 16, 0, Math.PI * 2);
            ctx.fillStyle = '#0f172a';
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.restore();

            // Fixed Top Pointer at 12 o'clock
            ctx.beginPath();
            ctx.moveTo(wheelX, wheelY - wheelR - 10);
            ctx.lineTo(wheelX - 8, wheelY - wheelR + 8);
            ctx.lineTo(wheelX + 8, wheelY - wheelR + 8);
            ctx.closePath();
            ctx.fillStyle = '#ffffff';
            ctx.fill();

          // 4B: Dramatic Lunar Eclipse Finale ("CREATE TO EARN", Matching frame_12)
          } else {
            const eclipseProg = (sceneProg - 0.45) / 0.55;

            // Pure Black Deep Space
            ctx.fillStyle = '#020408';
            ctx.fillRect(0, 0, cw, ch);

            // Left Atmospheric Lunar Crescent
            const leftX = -cw * 0.28 + Math.sin(eclipseProg * Math.PI) * 10;
            const sphereR = ch * 0.48;
            const leftGrad = ctx.createRadialGradient(leftX, ch * 0.5, sphereR * 0.82, leftX, ch * 0.5, sphereR);
            leftGrad.addColorStop(0, '#000000');
            leftGrad.addColorStop(0.85, '#050a14');
            leftGrad.addColorStop(0.96, 'rgba(255, 255, 255, 0.85)');
            leftGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.beginPath();
            ctx.arc(leftX, ch * 0.5, sphereR, 0, Math.PI * 2);
            ctx.fillStyle = leftGrad;
            ctx.fill();

            // Right Atmospheric Lunar Crescent
            const rightX = cw + cw * 0.28 - Math.sin(eclipseProg * Math.PI) * 10;
            const rightGrad = ctx.createRadialGradient(rightX, ch * 0.5, sphereR * 0.82, rightX, ch * 0.5, sphereR);
            rightGrad.addColorStop(0, '#000000');
            rightGrad.addColorStop(0.85, '#050a14');
            rightGrad.addColorStop(0.96, 'rgba(255, 255, 255, 0.85)');
            rightGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.beginPath();
            ctx.arc(rightX, ch * 0.5, sphereR, 0, Math.PI * 2);
            ctx.fillStyle = rightGrad;
            ctx.fill();

            // Centered Commanding Typography: CREATE TO EARN (Matching frame_12)
            ctx.save();
            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffffff';
            const fSize = Math.min(44, Math.floor(cw * 0.11));
            ctx.font = `900 ${fSize}px "Plus Jakarta Sans", sans-serif`;
            ctx.letterSpacing = '0.08em';
            ctx.fillText('CREATE', cw * 0.5, ch * 0.42);

            ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
            ctx.font = `800 ${Math.floor(fSize * 0.55)}px "Plus Jakarta Sans", sans-serif`;
            ctx.fillText('TO', cw * 0.5, ch * 0.49);

            ctx.fillStyle = '#fde047';
            ctx.font = `900 ${fSize}px "Plus Jakarta Sans", sans-serif`;
            ctx.shadowColor = 'rgba(251, 191, 36, 0.65)';
            ctx.shadowBlur = 24;
            ctx.fillText('EARN', cw * 0.5, ch * 0.57);
            ctx.shadowBlur = 0;

            // Sub-kicker: Max Base $11.00 / Lot
            ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
            ctx.font = `700 ${Math.min(14, Math.floor(cw * 0.038))}px "Plus Jakarta Sans", sans-serif`;
            ctx.fillText('PARTNER WITH BLUEX • UP TO $11/LOT', cw * 0.5, ch * 0.65);
            ctx.restore();
          }
        }

        requestAnimationFrame(render);
      }

      requestAnimationFrame(render);
    }

    // Direct Telegram Dispatch Form
    const ibForm = document.getElementById('ibInquiryForm');
    if (ibForm) {
      ibForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (document.getElementById('ibNameInput') || {}).value || 'Partner';
        const phone = (document.getElementById('ibPhoneInput') || {}).value || 'N/A';
        const exp = (document.getElementById('ibExpInput') || {}).value || 'Broker IB / Community';
        const msg = (document.getElementById('ibNoteInput') || {}).value || 'Requesting full IB terms';

        const stats = window.__ibSharedStats || {};
        const text = encodeURIComponent(
          `💎 [NEW IB PARTNER INQUIRY • BLUEX VIP]\n\n` +
          `👤 Name: ${name}\n` +
          `📞 Contact/Telegram: ${phone}\n` +
          `📊 Current Network/Experience: ${exp}\n` +
          `📈 Target Volume: ${stats.totalLots || 500} Lots/mo (${stats.traders || 25} Traders)\n` +
          `💵 Target Rebate Tier: $${(stats.rate || 11).toFixed(2)}/Lot Base\n` +
          `📝 Notes: ${msg}\n\n` +
          `Sent from BlueX IB Recruiting Portal (https://www.bluexacademy.site/ib-partner)`
        );

        window.open(`https://t.me/Le_Bluue?text=${text}`, '_blank');
      });
    }
  }
  initIbRecruitingEngine();

  // =========================================================================
  // BLUEX DEVELOPMENT ARCADE: ក្រក (INFINITE 5-IN-A-ROW) CONTROLS
  // =========================================================================
  function initGamesArcadeEngine() {
    const gameFullscreenBtn = document.getElementById('gameFullscreenBtn');
    const gameReloadBtn = document.getElementById('gameReloadBtn');
    const gameContainer = document.getElementById('gameFrameContainer');
    const gameIframe = document.getElementById('krokGameIframe');
    const gameFloatingExitBtn = document.getElementById('gameExitFloatingBtn');

    if (!gameContainer) return;

    function isCurrentlyFullscreen() {
      return Boolean(
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.mozFullScreenElement ||
        document.msFullscreenElement ||
        gameContainer.classList.contains('is-fullscreen')
      );
    }

    function updateFullscreenUI(full) {
      if (full) {
        gameContainer.classList.add('is-fullscreen');
        document.body.classList.add('game-fullscreen-active');
        document.body.style.overflow = 'hidden';
        if (gameFullscreenBtn) {
          gameFullscreenBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/></svg><span>Exit Fullscreen</span>';
          gameFullscreenBtn.classList.add('active');
        }
      } else {
        gameContainer.classList.remove('is-fullscreen');
        document.body.classList.remove('game-fullscreen-active');
        document.body.style.overflow = '';
        if (gameFullscreenBtn) {
          gameFullscreenBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg><span>Fullscreen</span>';
          gameFullscreenBtn.classList.remove('active');
        }
      }
    }

    function toggleFullscreen() {
      const full = isCurrentlyFullscreen();
      if (!full) {
        // Request fullscreen
        const rfs = gameContainer.requestFullscreen ||
                    gameContainer.webkitRequestFullscreen ||
                    gameContainer.mozRequestFullScreen ||
                    gameContainer.msRequestFullscreen;
        if (rfs) {
          try {
            rfs.call(gameContainer).catch(() => {
              updateFullscreenUI(true);
            });
          } catch (e) {
            updateFullscreenUI(true);
          }
        }
        updateFullscreenUI(true);
      } else {
        // Exit fullscreen
        const efs = document.exitFullscreen ||
                    document.webkitExitFullscreen ||
                    document.mozCancelFullScreen ||
                    document.msExitFullscreen;
        if (efs && (document.fullscreenElement || document.webkitFullscreenElement)) {
          try {
            efs.call(document).catch(() => {});
          } catch (e) {}
        }
        updateFullscreenUI(false);
      }
    }

    if (gameFullscreenBtn) {
      gameFullscreenBtn.addEventListener('click', (e) => {
        e.preventDefault();
        toggleFullscreen();
      });
    }

    if (gameFloatingExitBtn) {
      gameFloatingExitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        toggleFullscreen();
      });
    }

    ['fullscreenchange', 'webkitfullscreenchange', 'mozfullscreenchange', 'MSFullscreenChange'].forEach(evt => {
      document.addEventListener(evt, () => {
        const hasNative = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
        if (!hasNative && gameContainer.classList.contains('is-fullscreen')) {
          updateFullscreenUI(false);
        } else if (hasNative && !gameContainer.classList.contains('is-fullscreen')) {
          updateFullscreenUI(true);
        }
      });
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isCurrentlyFullscreen()) {
        toggleFullscreen();
      }
    });

    if (gameReloadBtn && gameIframe) {
      gameReloadBtn.addEventListener('click', () => {
        const originalSrc = gameIframe.src;
        gameIframe.src = 'about:blank';
        setTimeout(() => {
          gameIframe.src = originalSrc;
        }, 80);
      });
    }
  }
  initGamesArcadeEngine();

  initNeatNavbarMoreMenu();

});
