/* ==========================================================================
   RODEO BEEF ® — Script principal
   Progressive enhancement · Sin dependencias · Respeta prefers-reduced-motion
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  /* ------------------------------------------------------------------
     1. ENCABEZADO: estado "scrolled" + barra de progreso de scroll
     ------------------------------------------------------------------ */
  const header = document.querySelector('.site-header');
  const progressBar = document.querySelector('.scroll-progress');
  const backToTop = document.querySelector('.back-to-top');

  let ticking = false;

  function onScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? scrollY / docHeight : 0;

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 8);
    }

    if (progressBar) {
      progressBar.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
    }

    if (backToTop) {
      backToTop.classList.toggle('is-visible', scrollY > window.innerHeight * 0.6);
    }

    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true }
  );

  // Estado inicial al cargar la página
  onScroll();

  /* ------------------------------------------------------------------
     2. BOTÓN VOLVER ARRIBA
     ------------------------------------------------------------------ */
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  /* ------------------------------------------------------------------
     3. MENÚ MÓVIL (overlay de pantalla completa)
     ------------------------------------------------------------------ */
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');

  function closeMobileNav() {
    if (!mobileNav || !menuToggle) return;
    mobileNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  }

  function openMobileNav() {
    if (!mobileNav || !menuToggle) return;
    mobileNav.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('is-open');
      if (isOpen) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    // Cerrar al hacer clic en un enlace o botón dentro del menú
    mobileNav.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => closeMobileNav());
    });

    // Cerrar con la tecla ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        closeMobileNav();
        menuToggle.focus();
      }
    });

    // Cerrar si la ventana se agranda a escritorio
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 900 && mobileNav.classList.contains('is-open')) {
        closeMobileNav();
      }
    });
  }

  /* ------------------------------------------------------------------
     4. RESALTADO DE ENLACE ACTIVO EN NAVEGACIÓN (scroll spy)
     ------------------------------------------------------------------ */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"], .mobile-nav a[href^="#"]');

  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const linksBySection = new Map();
    navLinks.forEach((link) => {
      const id = link.getAttribute('href').slice(1);
      if (!linksBySection.has(id)) linksBySection.set(id, []);
      linksBySection.get(id).push(link);
    });

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          const links = linksBySection.get(id);
          if (!links) return;

          if (entry.isIntersecting) {
            navLinks.forEach((l) => l.classList.remove('is-active'));
            links.forEach((l) => l.classList.add('is-active'));
          }
        });
      },
      {
        rootMargin: '-45% 0px -50% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  /* ------------------------------------------------------------------
     5. ANIMACIONES DE REVELADO AL HACER SCROLL (.reveal / .reveal-stagger)
     ------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');

  if (revealEls.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.15,
          rootMargin: '0px 0px -60px 0px',
        }
      );

      revealEls.forEach((el) => revealObserver.observe(el));
    }
  }

  /* ------------------------------------------------------------------
     6. CONTADORES ANIMADOS DE ESTADÍSTICAS
     ------------------------------------------------------------------ */
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');

  function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals, 10) : 0;
    const duration = 1400;
    const startTime = performance.now();

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;

      el.textContent = `${value.toFixed(decimals)}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = `${target.toFixed(decimals)}${suffix}`;
      }
    }

    requestAnimationFrame(tick);
  }

  if (statNumbers.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      statNumbers.forEach((el) => {
        const target = parseFloat(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals, 10) : 0;
        el.textContent = `${target.toFixed(decimals)}${suffix}`;
      });
    } else {
      const statObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );

      statNumbers.forEach((el) => statObserver.observe(el));
    }
  }

  /* ------------------------------------------------------------------
     7. ACORDEÓN FAQ ACCESIBLE
     ------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    const panelInner = item.querySelector('.faq-panel-inner');

    if (!trigger || !panel || !panelInner) return;

    function setPanelHeight(open) {
      if (open) {
        panel.style.height = `${panelInner.offsetHeight}px`;
      } else {
        panel.style.height = '0px';
      }
    }

    trigger.addEventListener('click', () => {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      const nextState = !isOpen;

      trigger.setAttribute('aria-expanded', String(nextState));
      panel.hidden = false; // mantener accesible durante la transición

      setPanelHeight(nextState);

      if (!nextState) {
        // Tras colapsar, ocultar del árbol de accesibilidad
        const handleEnd = (e) => {
          if (e.propertyName === 'height') {
            panel.hidden = true;
            panel.removeEventListener('transitionend', handleEnd);
          }
        };
        if (prefersReducedMotion) {
          panel.hidden = true;
        } else {
          panel.addEventListener('transitionend', handleEnd);
        }
      }
    });

    // Recalcular altura si la ventana cambia de tamaño y el panel está abierto
    window.addEventListener('resize', () => {
      if (trigger.getAttribute('aria-expanded') === 'true') {
        panel.style.height = 'auto';
        const h = panelInner.offsetHeight;
        panel.style.height = `${h}px`;
      }
    });
  });

  /* ------------------------------------------------------------------
     8. AÑO ACTUAL EN EL FOOTER
     ------------------------------------------------------------------ */
  const yearEl = document.querySelector('[data-current-year]');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
