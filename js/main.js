/* ==========================================================================
   Shehan Diluka Dharmasiri — Portfolio Interactions
   ========================================================================== */

(() => {
  'use strict';

  const PROJECTS = [
    {
      title: 'QA Master Dashboard | Power BI',
      badge: 'MAS Bodywear – Slimtex Division',
      image: 'assets/images/project-qa-master.jpeg',
      desc: 'Centralized QA dashboard integrating key quality performance indicators including AQL, Inline and Endline FTT, Pre-Final quality summaries, and executive audit engagement metrics, with interactive navigation connecting multiple QA reports.',
      tools: ['Microsoft Power BI', 'Data Visualization', 'KPI Monitoring', 'Quality Reporting']
    },
    {
      title: 'Sample Management Dashboard | Power BI',
      badge: 'MAS Bodywear – Slimtex Division',
      image: 'assets/images/project-sample-mgmt.jpeg',
      desc: 'Interactive Power BI dashboard created for the Quality Assurance Department to organize sample tracking, Pending/Sent hit rates, customer/style filters, and plan-to-send schedules for faster monitoring and reporting.',
      tools: ['Microsoft Power BI', 'Interactive Reporting', 'Data Visualization']
    },
    {
      title: 'Global Sales Performance Dashboard | Power BI Concept',
      badge: 'Power BI Concept',
      image: 'assets/images/project-global-sales.png',
      desc: 'A Power BI dashboard concept analyzing global sales performance across multiple years, products, regions, and sales channels with year-over-year comparisons, revenue & profit tracking, and online vs. offline breakdowns.',
      tools: ['Microsoft Power BI', 'DAX', 'Data Modelling', 'Data Visualization']
    }
  ];

  // Sticky Navbar & Scroll-to-Top
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scrollTop');
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateScrollUI() {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 36);
    scrollTopBtn.classList.toggle('visible', y > 480);

    let activeId = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (y >= top) activeId = sec.id;
    });

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${activeId}`;
      link.classList.toggle('active', isMatch);
    });
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Mobile Menu
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    navToggle.classList.toggle('active', open);
    navToggle.setAttribute('aria-expanded', String(open));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Reveal on Scroll (safe progressive enhancement)
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal');
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -10px 0px' }
    );
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 60) {
        el.classList.add('in-view');
      } else {
        io.observe(el);
      }
    });
  }

  // Project Filter Tabs
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // Lightbox Modal for Dashboard Screenshots
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxBadge = document.getElementById('lightboxBadge');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxTools = document.getElementById('lightboxTools');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentProject = 0;

  function renderLightbox(index) {
    currentProject = (index + PROJECTS.length) % PROJECTS.length;
    const item = PROJECTS[currentProject];
    lightboxImg.src = item.image;
    lightboxImg.alt = item.title;
    lightboxBadge.textContent = item.badge;
    lightboxCounter.textContent = `${currentProject + 1} / ${PROJECTS.length}`;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.desc;
    lightboxTools.innerHTML = item.tools
      .map((t, i) => `<span class="tag${i === 0 ? ' tag-accent' : ''}">${t}</span>`)
      .join('');
  }

  function openLightbox(index) {
    renderLightbox(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-media').forEach((media) => {
    const idx = Number(media.closest('.project-card').dataset.projectIndex);
    media.addEventListener('click', () => openLightbox(idx));
    media.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  document.querySelectorAll('.open-lightbox').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(Number(btn.dataset.projectIndex)));
  });

  document.querySelectorAll('[data-close-lightbox]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  lightboxPrev.addEventListener('click', () => renderLightbox(currentProject - 1));
  lightboxNext.addEventListener('click', () => renderLightbox(currentProject + 1));

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightbox(currentProject - 1);
    if (e.key === 'ArrowRight') renderLightbox(currentProject + 1);
  });

  // Toast helper
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  // Copy buttons for email & phone
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        const temp = document.createElement('textarea');
        temp.value = value;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
        showToast(`Copied: ${value}`);
      }
    });
  });

  // Contact form mailto launcher
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const subject = document.getElementById('senderSubject').value.trim();
    const message = document.getElementById('senderMessage').value.trim();

    const body = `Hi Shehan,\n\n${message}\n\nBest regards,\n${name}\n(${email})`;
    const mailtoUrl = `mailto:shehandharmasiri660@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    showToast('Opening your email app...');
    contactForm.reset();
  });

  // Theme Accent Switcher
  const themeSwitcher = document.getElementById('themeSwitcher');
  const themeToggle = document.getElementById('themeToggle');
  const swatches = document.querySelectorAll('.swatch');

  themeToggle.addEventListener('click', () => {
    const open = themeSwitcher.classList.toggle('open');
    themeToggle.setAttribute('aria-expanded', String(open));
  });

  function applyAccent(accent, hover, rgb) {
    document.documentElement.style.setProperty('--accent', accent);
    document.documentElement.style.setProperty('--accent-hover', hover);
    document.documentElement.style.setProperty('--accent-rgb', rgb);
  }

  swatches.forEach((sw) => {
    sw.addEventListener('click', () => {
      swatches.forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
      applyAccent(sw.dataset.accent, sw.dataset.accentHover, sw.dataset.accentRgb);
    });
  });
})();
