/**
 * zeein Inc. — How to Contact Us
 * Lightweight interactive behaviors (zero external dependencies)
 */
(() => {
  'use strict';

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

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('open')) {
      setMenuOpen(false);
    }
  });

  // 4. Copy Support Email Button
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const supportEmail = document.getElementById('supportEmail');

  if (copyEmailBtn && supportEmail) {
    copyEmailBtn.addEventListener('click', async () => {
      const emailText = supportEmail.textContent.trim();
      try {
        await navigator.clipboard.writeText(emailText);
        copyEmailBtn.textContent = 'Copied!';
        window.setTimeout(() => {
          copyEmailBtn.textContent = 'Copy';
        }, 2000);
      } catch {
        copyEmailBtn.textContent = emailText;
      }
    });
  }

  // 5. Live GMT+7 Studio Local Time Indicator
  const studioClockText = document.getElementById('studioClockText');
  const updateStudioClock = () => {
    if (!studioClockText) return;
    try {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      const localTime = formatter.format(new Date());
      studioClockText.textContent = `Current studio time: ${localTime} (GMT +7) • Mon–Sat`;
    } catch {
      // Keep default fallback text if Intl timeZone is unavailable
    }
  };
  updateStudioClock();
  window.setInterval(updateStudioClock, 30000);

  // 6. Quick Message Form (Mailto Launcher + Clipboard Brief)
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  const copyBriefBtn = document.getElementById('copyBriefBtn');

  const getFormValues = () => {
    const name = (document.getElementById('senderName')?.value || '').trim();
    const email = (document.getElementById('senderEmail')?.value || '').trim();
    const topic = document.getElementById('projectTopic')?.value || '3D Gaming Room Design';
    const plan = document.getElementById('planInterest')?.value || 'Not sure yet';
    const message = (document.getElementById('senderMessage')?.value || '').trim();
    return { name, email, topic, plan, message };
  };

  const buildBriefText = ({ name, email, topic, plan, message }) => {
    return [
      `Hi zeein Inc.,`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      `Topic: ${topic}`,
      `Preferred Plan: ${plan}`,
      ``,
      `Project Details / Question:`,
      `${message}`
    ].join('\n');
  };

  const setFeedback = (msg, isError = false) => {
    if (!formFeedback) return;
    formFeedback.textContent = msg;
    formFeedback.classList.toggle('error', isError);
  };

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const values = getFormValues();
      if (!values.name || !values.email || !values.message) {
        setFeedback('Please fill in your name, email, and message first.', true);
        return;
      }

      const subject = encodeURIComponent(`[zeein.net] ${values.topic} — ${values.name}`);
      const body = encodeURIComponent(buildBriefText(values));
      setFeedback('Opening your email app with your formatted message...');
      window.location.href = `mailto:zeein.3d@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', async () => {
      const values = getFormValues();
      if (!values.name || !values.message) {
        setFeedback('Please enter at least your name and message before copying.', true);
        return;
      }
      const brief = buildBriefText(values);
      try {
        await navigator.clipboard.writeText(brief);
        setFeedback('Message copied! You can paste it directly into Instagram DM or the Google Form.');
      } catch {
        setFeedback('Could not access clipboard automatically—please select and copy your message.', true);
      }
    });
  }

  // 7. Scroll Reveal Animation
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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
})();