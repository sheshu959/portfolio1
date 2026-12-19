/* =====================================================================
   NAGA SHESHU REDDY — MOTION ENGINE & INTERACTIVITY
   Smooth inertia scroll · Custom cursor · Magnetic buttons · Parallax
   Scroll-velocity marquee · Active nav · Interactive skills & modals
   ===================================================================== */

(function () {
  'use strict';

  const data = window.PORTFOLIO_DATA;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(hover: none) or (pointer: coarse)').matches;

  /* -------------------------------------------------------------------
     1. RENDER DYNAMIC VERIFIED CONTENT
  ------------------------------------------------------------------- */
  function renderSkills() {
    const matrix = document.getElementById('skillsMatrix');
    const extra = document.getElementById('additionalStack');
    if (!matrix || !data) return;

    matrix.innerHTML = data.skillCategories
      .map(
        (cat) => `
        <article class="skill-row reveal" data-skill-cat="${cat.index}">
          <div class="skill-row__head">
            <span class="mono-label text-lime">// ${cat.index}</span>
            <h3 class="skill-row__title">${cat.title}</h3>
            <p class="skill-row__caption">${cat.caption}</p>
          </div>
          <div class="skill-row__items">
            ${cat.skills
              .map(
                (skill) => `
                <div class="skill-item" data-cursor="SKILL">
                  <span class="skill-item__name">${skill.name}</span>
                  <span class="skill-item__note">${skill.note}</span>
                </div>`
              )
              .join('')}
          </div>
        </article>`
      )
      .join('');

    if (extra) {
      extra.innerHTML = data.additionalStack
        .map((item) => `<span class="skill-chip">${item}</span>`)
        .join('');
    }
  }

  function renderProjects() {
    const list = document.getElementById('projectsList');
    if (!list || !data) return;

    list.innerHTML = data.projects
      .map((project, idx) => {
        const isReverse = idx % 2 === 1 ? 'project--reverse' : '';
        const liveBtn = project.live
          ? `<a href="${project.live}" target="_blank" rel="noopener noreferrer" class="btn btn--lime btn--sm magnetic" data-magnetic="0.22" data-cursor="LIVE">
               <span>Live Demo</span>
               <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                 <line x1="7" y1="17" x2="17" y2="7"></line>
                 <polyline points="7 7 17 7 17 17"></polyline>
               </svg>
             </a>`
          : '';

        return `
        <article class="project ${isReverse} reveal" data-project-id="${project.id}">
          <button type="button" class="project__media" data-open-modal="${project.id}" data-cursor="INSPECT" aria-label="Open details for ${project.title}">
            <div class="project__img-wrap">
              <img
                src="${project.image}"
                alt="${project.title} — ${project.subtitle}"
                class="project__img"
                loading="lazy"
                decoding="async"
              />
              <div class="editorial-frame__sweep" aria-hidden="true"></div>
            </div>
            <div class="project__media-bar">
              <span class="project__media-status">
                <span class="project__badge-dot" aria-hidden="true"></span>
                <span>${project.status} · ${project.year}</span>
              </span>
              <span>VIEW CASE STUDY [ ${project.number} / 0${data.projects.length} ] ↗</span>
            </div>
          </button>

          <div class="project__info">
            <div class="project__meta mono-label">
              <span class="text-lime">PROJECT ${project.number}</span>
              <span class="project__meta-dot" aria-hidden="true"></span>
              <span>${project.year}</span>
            </div>
            <h3 class="project__title">${project.title}</h3>
            <p class="project__subtitle">${project.subtitle}</p>
            <p class="project__overview">${project.overview}</p>
            <p class="project__contribution">${project.contribution}</p>
            <div class="project__tech">
              ${project.technologies.map((tech) => `<span class="project__tag">${tech}</span>`).join('')}
            </div>
            <div class="project__actions">
              ${liveBtn}
              <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--sm magnetic" data-magnetic="0.22" data-cursor="CODE">
                <span>GitHub</span>
              </a>
              <button type="button" class="text-link" data-open-modal="${project.id}" data-cursor="READ">
                Case Study +
              </button>
            </div>
          </div>
        </article>`;
      })
      .join('');
  }

  function renderJourney() {
    const timeline = document.getElementById('journeyTimeline');
    if (!timeline || !data) return;

    const entries = data.journey
      .map(
        (item) => `
        <article class="timeline__item reveal">
          <span class="timeline__node" aria-hidden="true"></span>
          <div class="timeline__head">
            <span class="mono-label timeline__period">${item.period}</span>
            <span class="mono-label timeline__type">${item.type}</span>
          </div>
          <h3 class="timeline__title">${item.title}</h3>
          <p class="timeline__org">${item.organization}</p>
          <p class="timeline__desc">${item.description}</p>
          <div class="timeline__foot">
            <span class="mono-label text-muted">${item.meta}</span>
            ${
              item.link
                ? `<a href="${item.link.url}" target="_blank" rel="noopener noreferrer" class="text-link" data-cursor="OPEN">${item.link.label} ↗</a>`
                : ''
            }
          </div>
        </article>`
      )
      .join('');

    timeline.insertAdjacentHTML('beforeend', entries);
  }

  /* -------------------------------------------------------------------
     2. INITIALIZE SMOOTH INERTIA SCROLL (Lenis with safe fallback)
  ------------------------------------------------------------------- */
  let lenis = null;
  let scrollVelocity = 0;

  function initSmoothScroll() {
    if (prefersReducedMotion || typeof window.Lenis === 'undefined') return;

    lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4
    });

    lenis.on('scroll', (e) => {
      scrollVelocity = e.velocity || 0;
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Smooth anchor navigation via Lenis
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        closeDrawer();
        lenis.scrollTo(target, { offset: -20, duration: 1.1 });
      });
    });
  }

  /* -------------------------------------------------------------------
     3. HERO ENTRANCE & LIVE IST CLOCK
  ------------------------------------------------------------------- */
  function initHeroEntrance() {
    requestAnimationFrame(() => {
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-ready');
    });

    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const clockEl = document.getElementById('liveClock');
    if (clockEl) {
      const updateClock = () => {
        try {
          const now = new Date();
          const formatted = new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          }).format(now);
          clockEl.textContent = `IST ${formatted.toUpperCase()}`;
        } catch {
          clockEl.textContent = 'INDIA';
        }
      };
      updateClock();
      setInterval(updateClock, 30000);
    }
  }

  /* -------------------------------------------------------------------
     4. SUBTLE HERO AMBIENT CANVAS (Telemetry Grid + Lime Particles)
  ------------------------------------------------------------------- */
  function initHeroCanvas() {
    if (prefersReducedMotion) return;
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let mouseX = 0.5;
    let mouseY = 0.5;
    let targetX = 0.5;
    let targetY = 0.5;

    const particles = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.4,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: (Math.random() - 0.5) * 0.00018,
      lime: Math.random() > 0.72
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener(
      'mousemove',
      (e) => {
        targetX = e.clientX / Math.max(window.innerWidth, 1);
        targetY = e.clientY / Math.max(window.innerHeight, 1);
      },
      { passive: true }
    );

    resize();

    function draw() {
      // Skip offscreen redraws for peak performance
      if (window.scrollY > window.innerHeight * 1.15) {
        requestAnimationFrame(draw);
        return;
      }

      mouseX += (targetX - mouseX) * 0.04;
      mouseY += (targetY - mouseY) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Architectural faint hairline grid
      const step = Math.max(72, Math.floor(width / 16));
      const offsetX = (mouseX - 0.5) * -18;
      const offsetY = (mouseY - 0.5) * -18;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.032)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = (offsetX % step); x < width; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = (offsetY % step); y < height; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Subtle crosshair near pointer
      const cx = mouseX * width;
      const cy = mouseY * height;
      ctx.strokeStyle = 'rgba(212, 255, 0, 0.09)';
      ctx.beginPath();
      ctx.moveTo(cx - 26, cy);
      ctx.lineTo(cx + 26, cy);
      ctx.moveTo(cx, cy - 26);
      ctx.lineTo(cx, cy + 26);
      ctx.stroke();

      // Soft drifting ambient dust
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = 1;
        if (p.x > 1) p.x = 0;
        if (p.y < 0) p.y = 1;
        if (p.y > 1) p.y = 0;
        ctx.fillStyle = p.lime ? 'rgba(212, 255, 0, 0.35)' : 'rgba(255, 255, 255, 0.16)';
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(draw);
    }

    draw();
  }

  /* -------------------------------------------------------------------
     5. SCROLL-TRIGGERED REVEALS, PROGRESS, PARALLAX & TIMELINE FILL
  ------------------------------------------------------------------- */
  function initScrollReveals() {
    const elements = document.querySelectorAll('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function initScrollEffects() {
    const header = document.getElementById('siteHeader');
    const progressBar = document.getElementById('scrollProgressBar');
    const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
    const timeline = document.getElementById('journeyTimeline');
    const timelineFill = document.getElementById('timelineFill');
    const sections = Array.from(document.querySelectorAll('section[data-section]'));
    const navLinks = Array.from(document.querySelectorAll('.nav__link[data-nav]'));

    let lastY = window.scrollY;
    let ticking = false;

    function updateOnScroll() {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;

      if (!lenis) {
        scrollVelocity = (y - lastY) * 0.18;
      }
      lastY = y;

      // Sticky nav backdrop
      if (header) header.classList.toggle('is-scrolled', y > 48);

      // Scroll progress hairline
      if (progressBar) progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;

      // Subtle parallax motion
      if (!prefersReducedMotion) {
        const vh = window.innerHeight;
        for (const el of parallaxEls) {
          const factor = parseFloat(el.getAttribute('data-parallax')) || 0;
          const rect = el.getBoundingClientRect();
          const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
          const translate = -centerOffset * factor;
          el.style.transform = `translate3d(0, ${translate.toFixed(1)}px, 0)`;
        }
      }

      // Timeline vertical rail fill
      if (timeline && timelineFill) {
        const rect = timeline.getBoundingClientRect();
        const vh = window.innerHeight;
        const total = rect.height + vh * 0.35;
        const filled = Math.min(Math.max((vh * 0.72 - rect.top) / total, 0), 1);
        timelineFill.style.transform = `scaleY(${filled.toFixed(4)})`;
      }

      // Active navigation section spy
      const probe = y + window.innerHeight * 0.35;
      let activeId = 'home';
      for (const sec of sections) {
        const id = sec.getAttribute('data-section');
        if (id === 'beyond') continue; // Keep Journey active visually when scrolling through Beyond
        if (sec.offsetTop <= probe) activeId = id;
      }
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('data-nav') === activeId);
      });

      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateOnScroll);
        }
      },
      { passive: true }
    );

    updateOnScroll();
  }

  /* -------------------------------------------------------------------
     6. VELOCITY-REACTIVE KINETIC MARQUEE
  ------------------------------------------------------------------- */
  function initMarquee() {
    if (prefersReducedMotion) return;
    const track = document.getElementById('marqueeTrack');
    if (!track) return;

    let pos = 0;
    let baseSpeed = 0.042; // px per ms
    let lastTime = performance.now();

    function step(now) {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      const halfWidth = track.scrollWidth / 2;
      const boost = Math.max(-0.4, Math.min(0.4, scrollVelocity * 0.025));
      pos -= (baseSpeed + Math.abs(boost) * 0.35) * dt;
      scrollVelocity *= 0.92;

      if (halfWidth > 0 && pos <= -halfWidth) pos += halfWidth;
      if (pos > 0) pos -= halfWidth;

      track.style.transform = `translate3d(${pos.toFixed(2)}px, 0, 0)`;
      requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  /* -------------------------------------------------------------------
     7. CUSTOM MAGNETIC CURSOR (Desktop fine pointer only)
  ------------------------------------------------------------------- */
  function initCursor() {
    if (isTouchDevice || prefersReducedMotion) return;
    const cursor = document.getElementById('cursor');
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    const label = document.getElementById('cursorLabel');
    if (!cursor || !dot || !ring) return;

    document.body.classList.add('has-cursor');

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;

    window.addEventListener(
      'mousemove',
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
        cursor.classList.remove('is-hidden');
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => cursor.classList.add('is-hidden'));
    document.addEventListener('mouseenter', () => cursor.classList.remove('is-hidden'));

    // Event delegation for dynamically rendered elements
    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest('[data-cursor], a, button');
      if (!target) return;
      const text = target.getAttribute('data-cursor') || '';
      if (text && label) {
        label.textContent = text;
        cursor.classList.add('is-hover');
      } else {
        cursor.classList.remove('is-hover');
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (!e.relatedTarget || !e.relatedTarget.closest('[data-cursor]')) {
        cursor.classList.remove('is-hover');
      }
    });

    function animate() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      requestAnimationFrame(animate);
    }
    animate();
  }

  /* -------------------------------------------------------------------
     8. MAGNETIC HOVER BUTTONS
  ------------------------------------------------------------------- */
  function initMagnetic() {
    if (isTouchDevice || prefersReducedMotion) return;

    document.addEventListener('mousemove', (e) => {
      document.querySelectorAll('.magnetic').forEach((el) => {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        const radius = Math.max(rect.width, rect.height) * 0.85;

        if (dist < radius) {
          const strength = parseFloat(el.getAttribute('data-magnetic')) || 0.24;
          el.style.transform = `translate3d(${(dx * strength).toFixed(1)}px, ${(dy * strength).toFixed(1)}px, 0)`;
        } else if (el.style.transform) {
          el.style.transform = '';
        }
      });
    });

    document.addEventListener('mouseleave', () => {
      document.querySelectorAll('.magnetic').forEach((el) => {
        el.style.transform = '';
      });
    });
  }

  /* -------------------------------------------------------------------
     9. SKILL CATEGORY FILTER TABS
  ------------------------------------------------------------------- */
  function initSkillFilters() {
    const buttons = document.querySelectorAll('[data-skill-filter]');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-skill-filter');
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });

        document.querySelectorAll('.skill-row').forEach((row) => {
          const show = filter === 'all' || row.getAttribute('data-skill-cat') === filter;
          row.classList.toggle('is-hidden', !show);
          if (show) row.classList.add('is-visible');
        });
      });
    });
  }

  /* -------------------------------------------------------------------
     10. PROJECT CASE-STUDY MODAL
  ------------------------------------------------------------------- */
  const modal = document.getElementById('projectModal');
  const modalContent = document.getElementById('modalContent');
  let lastFocused = null;

  function openModal(projectId) {
    if (!modal || !modalContent || !data) return;
    const project = data.projects.find((p) => p.id === projectId);
    if (!project) return;

    lastFocused = document.activeElement;

    const liveAction = project.live
      ? `<a href="${project.live}" target="_blank" rel="noopener noreferrer" class="btn btn--lime">
           <span>Visit Live Demo</span>
           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
             <line x1="7" y1="17" x2="17" y2="7"></line>
             <polyline points="7 7 17 7 17 17"></polyline>
           </svg>
         </a>`
      : '';

    modalContent.innerHTML = `
      <span class="mono-label text-lime">PROJECT ${project.number} · ${project.year}</span>
      <h2 class="modal__title" id="modalTitle">${project.title}</h2>
      <p class="modal__subtitle">${project.subtitle}</p>
      <div class="modal__media">
        <img src="${project.image}" alt="${project.title} screenshot" />
      </div>
      <p style="font-size: 1rem; color: var(--text-soft); line-height: 1.75;">${project.overview}</p>
      ${project.recognition ? `<div class="modal__recognition">★ ${project.recognition}</div>` : ''}
      <h3 class="modal__section-title">Contribution &amp; Implementation</h3>
      <ul class="modal__list">
        ${project.highlights.map((h) => `<li>${h}</li>`).join('')}
      </ul>
      <h3 class="modal__section-title">Technologies Used</h3>
      <div class="project__tech">
        ${project.technologies.map((t) => `<span class="project__tag">${t}</span>`).join('')}
      </div>
      <div class="modal__actions">
        ${liveAction}
        <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost">
          <span>View GitHub Repository</span>
        </a>
      </div>`;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
    const closeBtn = document.getElementById('modalClose');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lenis) lenis.start();
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function initModals() {
    document.addEventListener('click', (e) => {
      const opener = e.target.closest('[data-open-modal]');
      if (opener) {
        openModal(opener.getAttribute('data-open-modal'));
        return;
      }
      if (e.target.closest('[data-modal-close]')) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        closeDrawer();
      }
    });
  }

  /* -------------------------------------------------------------------
     11. MOBILE DRAWER
  ------------------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function closeDrawer() {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.classList.remove('is-open');
    mobileDrawer.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lenis) lenis.start();
  }

  function initDrawer() {
    if (!menuToggle || !mobileDrawer) return;

    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      menuToggle.classList.toggle('is-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
      if (lenis) isOpen ? lenis.stop() : lenis.start();
    });

    mobileDrawer.querySelectorAll('[data-drawer-link]').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  /* -------------------------------------------------------------------
     12. EMAIL COPY, BACK TO TOP & TOAST
  ------------------------------------------------------------------- */
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toastText');
    if (!toast || !toastText) return;
    toastText.textContent = msg;
    toast.classList.add('is-visible');
    toast.setAttribute('aria-hidden', 'false');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
      toast.setAttribute('aria-hidden', 'true');
    }, 2600);
  }

  function initUtilities() {
    const copyBtn = document.getElementById('copyEmailBtn');
    const copyText = document.getElementById('copyEmailText');
    if (copyBtn && data) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(data.profile.email);
        } catch {
          const area = document.createElement('textarea');
          area.value = data.profile.email;
          document.body.appendChild(area);
          area.select();
          document.execCommand('copy');
          area.remove();
        }
        if (copyText) copyText.textContent = 'Copied ✓';
        showToast('Email copied to clipboard');
        setTimeout(() => {
          if (copyText) copyText.textContent = 'Copy';
        }, 2400);
      });
    }

    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
      backToTop.addEventListener('click', () => {
        if (lenis) {
          lenis.scrollTo(0, { duration: 1.25 });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }
  }

  /* -------------------------------------------------------------------
     BOOT
  ------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    renderSkills();
    renderProjects();
    renderJourney();
    initHeroEntrance();
    initSmoothScroll();
    initHeroCanvas();
    initScrollReveals();
    initScrollEffects();
    initMarquee();
    initCursor();
    initMagnetic();
    initSkillFilters();
    initModals();
    initDrawer();
    initUtilities();
  });
})();
