/**
 * zeein Inc. — 3D Gaming Room Interior Design
 * Lightweight interactive behaviors (zero external dependencies)
 */
(() => {
  'use strict';

  const RENDERS = [
    {
      src: './assets/render-obsbot-gaming.webp',
      alt: 'RGB gaming concept room 3D isometric render by zeein Inc.',
      title: 'Obsbot Gaming Concept',
      desc: 'Full RGB lounge setup with projector console wall & dual-tone LED desk.'
    },
    {
      src: './assets/render-loft-studio.webp',
      alt: 'Two-story 3D gaming loft and sim racing studio render by zeein Inc.',
      title: 'Mezzanine Sim & Cinema',
      desc: 'Two-level gaming loft featuring a triple-screen racing rig & home theater seating.'
    },
    {
      src: './assets/render-warm-office.webp',
      alt: 'Warm wood home office and mini studio 3D render by zeein Inc.',
      title: 'Warm Wood Mini Studio',
      desc: 'Cozy amber lighting, wood slat walls, beverage bar, and sleek desk corner.'
    },
    {
      src: './assets/render-cozy-lounge.webp',
      alt: 'Cozy purple and amber lounge gaming room 3D render by zeein Inc.',
      title: 'Cozy Purple Lounge',
      desc: 'Relaxing WFH studio and gaming lounge with layered purple & warm accent light.'
    }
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
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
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

  // 4. Interactive 3D Showcase Switcher
  let activeShowcaseIdx = 0;
  const showcaseStage = document.getElementById('showcaseStage');
  const showcaseMainImg = document.getElementById('showcaseMainImg');
  const showcaseTitle = document.getElementById('showcaseTitle');
  const showcaseDesc = document.getElementById('showcaseDesc');
  const showcaseThumbs = Array.from(document.querySelectorAll('[data-showcase-index]'));

  const setShowcase = (index) => {
    const item = RENDERS[index];
    if (!item || !showcaseMainImg) return;
    activeShowcaseIdx = index;

    showcaseMainImg.style.opacity = '0.3';
    window.setTimeout(() => {
      showcaseMainImg.src = item.src;
      showcaseMainImg.alt = item.alt;
      if (showcaseTitle) showcaseTitle.textContent = item.title;
      if (showcaseDesc) showcaseDesc.textContent = item.desc;
      showcaseMainImg.style.opacity = '1';
    }, 120);

    showcaseThumbs.forEach((btn, i) => {
      const isSelected = i === index;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });
  };

  showcaseThumbs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-showcase-index'));
      if (!Number.isNaN(idx) && idx !== activeShowcaseIdx) {
        setShowcase(idx);
      }
    });
  });

  // 5. Fullscreen Lightbox Modal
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
    lightboxImg.alt = item.alt;
    if (lightboxTitle) lightboxTitle.textContent = item.title;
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

  document.querySelectorAll('[data-lightbox-index]').forEach((img) => {
    img.addEventListener('click', () => {
      const idx = Number(img.getAttribute('data-lightbox-index'));
      if (!Number.isNaN(idx)) openLightbox(idx);
    });
  });

  if (showcaseStage) {
    showcaseStage.addEventListener('click', () => openLightbox(activeShowcaseIdx));
    showcaseStage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(activeShowcaseIdx);
      }
    });
  }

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

  // 6. Scroll Reveal & Progress Bar Animations
  const revealEls = document.querySelectorAll('.reveal');
  const progressBars = document.querySelectorAll('.progress-fill[data-target]');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const statsSection = document.getElementById('statsSection');
    if (statsSection && progressBars.length) {
      const barObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            progressBars.forEach((bar) => {
              const target = bar.getAttribute('data-target');
              bar.style.width = `${target}%`;
            });
            obs.unobserve(entry.target);
          });
        },
        { threshold: 0.25 }
      );
      barObserver.observe(statsSection);
    }
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
    progressBars.forEach((bar) => {
      bar.style.width = `${bar.getAttribute('data-target')}%`;
    });
  }
})();
