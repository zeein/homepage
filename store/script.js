/**
 * zeein Inc. — Interior Store (/store)
 * Lightweight interactive behaviors (zero external dependencies)
 */
(() => {
  'use strict';

  const RENDERS = [
    { src: './assets/hero-kingregnum.webp', title: 'Cozy Dual-Desk Studio', desc: 'Featured storefront concept with acoustic wood slats & warm LED glow' },
    { src: './assets/custom-futuristic.webp', title: 'Futuristic Streamer Suite', desc: 'Custom PS5 & triple-monitor creator setup by zeein Inc.' },
    { src: './assets/cat-minimalist-1.webp', title: 'Modern Minimalist ($77)', desc: 'White cozy modern gaming bedroom concept (iso100)' },
    { src: './assets/cat-minimalist-2.webp', title: 'Modern Minimalist ($77)', desc: 'Minimalist full RGB bedroom gaming setup (iso77)' },
    { src: './assets/cat-girl-1.webp', title: 'Girl Stations ($87)', desc: 'Cozy pink RGB gamer girl room design (iso71)' },
    { src: './assets/cat-girl-2.webp', title: 'Girl Stations ($87)', desc: 'Pink streamer Twitch/YouTube isometric room (iso24)' },
    { src: './assets/cat-elegant-1.webp', title: 'Elegant ($97)', desc: 'Black redux elegant gaming bedroom design (iso88)' },
    { src: './assets/cat-elegant-2.webp', title: 'Elegant ($97)', desc: 'Minimalist cozy elegant full RGB room (iso46)' },
    { src: './assets/cat-mono-1.webp', title: 'Modern Mono Theme ($107)', desc: 'White monochrome elegant RGB gaming bedroom (iso67)' },
    { src: './assets/cat-mono-2.webp', title: 'Modern Mono Theme ($107)', desc: 'Royalty RGB minimalist bedroom gaming setup (iso70)' },
    { src: './assets/cat-luxurious-1.webp', title: 'Luxurious ($117)', desc: 'Modern minimalist luxury family living room (iso63)' },
    { src: './assets/cat-luxurious-2.webp', title: 'Luxurious ($117)', desc: 'Elegant chill room with pod workstations (iso58)' },
    { src: './assets/cat-office-1.webp', title: 'Office Studio ($127)', desc: 'Aesthetic cyberpunk full RGB studio interior (iso91)' },
    { src: './assets/cat-office-2.webp', title: 'Office Studio ($127)', desc: 'Futuristic full RGB gaming studio interior (iso85)' },
    { src: './assets/cat-futuristic-1.webp', title: 'Futuristic Studio ($137)', desc: 'Futuristic streamer gaming room concept (iso72)' },
    { src: './assets/cat-futuristic-2.webp', title: 'Futuristic Studio ($137)', desc: 'Modern full RGB YouTuber gaming room (iso93)' },
    { src: './assets/cat-biglux-1.webp', title: 'Big Luxurious Area ($147)', desc: 'Large minimalist modern full RGB gaming space (iso97)' },
    { src: './assets/cat-biglux-2.webp', title: 'Big Luxurious Area ($147)', desc: 'Luxurious modern gaming bedroom architecture (iso96)' },
    { src: './assets/cat-company-1.webp', title: 'Company Profiles ($157)', desc: '3D tech gaming store showroom concept (iso60)' },
    { src: './assets/cat-company-2.webp', title: 'Company Profiles ($157)', desc: '3D modern coffee shop commercial concept (iso7)' }
  ];

  // 1. Sticky Header Scroll State
  const header = document.getElementById('siteHeader');
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 24);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // 2. Active Section Highlight in Desktop Nav
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach((sec) => spyObserver.observe(sec));
  }

  // 3. Mobile Navigation Toggle
  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  const navIconMenu = document.getElementById('navIconMenu');
  const navIconClose = document.getElementById('navIconClose');

  const setMenuOpen = (open) => {
    if (!navToggle || !mobileNav) return;
    mobileNav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    if (navIconMenu && navIconClose) {
      navIconMenu.style.display = open ? 'none' : 'block';
      navIconClose.style.display = open ? 'block' : 'none';
    }
  };

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      setMenuOpen(!mobileNav.classList.contains('open'));
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 820 && mobileNav.classList.contains('open')) {
        setMenuOpen(false);
      }
    });
  }

  // 4. Catalog Tier Filter
  const filterBtns = Array.from(document.querySelectorAll('[data-filter]'));
  const productCards = Array.from(document.querySelectorAll('.product-card'));
  const catalogCount = document.getElementById('catalogCount');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      let visibleCount = 0;

      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      productCards.forEach((card) => {
        const match = filter === 'all' || card.getAttribute('data-tier') === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('visible');
          visibleCount += 1;
        }
      });

      if (catalogCount) {
        catalogCount.textContent = `Showing ${visibleCount} of ${productCards.length} room themes`;
      }
    });
  });

  // 5. Fullscreen Lightbox Modal (all 20 renders)
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let lightboxIdx = 0;

  const renderLightbox = (index) => {
    lightboxIdx = (index + RENDERS.length) % RENDERS.length;
    const item = RENDERS[lightboxIdx];
    if (!lightboxImg || !item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = `${item.title} — ${item.desc}`;
    if (lightboxTitle) lightboxTitle.textContent = `${item.title} (${lightboxIdx + 1} / ${RENDERS.length})`;
    if (lightboxDesc) lightboxDesc.textContent = item.desc;
  };

  const openLightbox = (index) => {
    if (!lightbox) return;
    renderLightbox(index);
    lightbox.classList.add('open');
    document.body.classList.add('lightbox-open');
    if (lightboxClose) lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.classList.remove('lightbox-open');
  };

  document.querySelectorAll('[data-lightbox-index]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = Number(el.getAttribute('data-lightbox-index'));
      if (!Number.isNaN(idx)) openLightbox(idx);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => renderLightbox(lightboxIdx - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => renderLightbox(lightboxIdx + 1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox && lightbox.classList.contains('open')) closeLightbox();
      if (mobileNav && mobileNav.classList.contains('open')) setMenuOpen(false);
    }
    if (lightbox && lightbox.classList.contains('open')) {
      if (e.key === 'ArrowLeft') renderLightbox(lightboxIdx - 1);
      if (e.key === 'ArrowRight') renderLightbox(lightboxIdx + 1);
    }
  });

  // 6. Scroll Reveal Animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
})();
