/**
 * Conquer 360 — Core Site Interactions
 * Sticky header state, Services dropdown, Mobile drawer, Service tabs, Stat counters
 */

(() => {
  'use strict';

  // 1. Sticky Header Scroll State
  const header = document.getElementById('site-header');
  if (header) {
    const updateHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 50);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  // 2. Services Dropdown Menu (Desktop)
  const dropdown = document.querySelector('[data-dropdown]');
  const dropdownTrigger = document.querySelector('[data-dropdown-trigger]');

  if (dropdown && dropdownTrigger) {
    const closeDropdown = () => {
      dropdown.classList.remove('is-open');
      dropdownTrigger.setAttribute('aria-expanded', 'false');
    };

    const openDropdown = () => {
      dropdown.classList.add('is-open');
      dropdownTrigger.setAttribute('aria-expanded', 'true');
    };

    dropdownTrigger.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = dropdown.classList.contains('is-open');
      if (isOpen) {
        closeDropdown();
      } else {
        openDropdown();
      }
    });

    document.addEventListener('click', (event) => {
      if (!dropdown.contains(event.target)) {
        closeDropdown();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && dropdown.classList.contains('is-open')) {
        closeDropdown();
        dropdownTrigger.focus();
      }
    });
  }

  // 3. Mobile Navigation Drawer
  const drawer = document.getElementById('mobile-drawer');
  const openBtn = document.querySelector('[data-mobile-open]');
  const closeTargets = document.querySelectorAll('[data-mobile-close]');

  if (drawer && openBtn) {
    const setDrawerState = (open) => {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';

      if (!open) {
        openBtn.focus();
      }
    };

    openBtn.addEventListener('click', () => setDrawerState(true));
    closeTargets.forEach((el) => {
      el.addEventListener('click', () => setDrawerState(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        setDrawerState(false);
      }
    });
  }

  // 4. Services Overview Interactive Tab Cards + Detail Panel Sync
  const serviceTabs = document.querySelectorAll('[data-service-tab]');
  const detailTitle = document.getElementById('service-detail-title');
  const detailCopy = document.getElementById('service-detail-copy');
  const detailCta = document.getElementById('service-detail-cta');

  if (serviceTabs.length > 0) {
    serviceTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        serviceTabs.forEach((item) => {
          item.classList.remove('is-active');
          item.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');

        if (detailTitle && tab.dataset.detailTitle) {
          detailTitle.textContent = tab.dataset.detailTitle;
        }
        if (detailCopy && tab.dataset.detailCopy) {
          detailCopy.textContent = tab.dataset.detailCopy;
        }
        if (detailCta && tab.dataset.detailHref) {
          detailCta.setAttribute('href', tab.dataset.detailHref);
          if (tab.dataset.detailCta) {
            detailCta.textContent = `${tab.dataset.detailCta} →`;
          }
        }
      });
    });
  }

  // 5. Scroll-Triggered Stat Counters
  const counters = document.querySelectorAll('[data-count-target]');
  if (counters.length > 0) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const formatNumber = (value) => value.toLocaleString('en-US');

    const animateCounter = (el) => {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';

      const target = Number(el.dataset.countTarget || 0);
      const suffix = el.dataset.countSuffix || '';

      if (prefersReducedMotion || target <= 0) {
        el.textContent = formatNumber(target) + suffix;
        return;
      }

      const duration = 1200;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = formatNumber(current) + suffix;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = formatNumber(target) + suffix;
        }
      };

      requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      counters.forEach((counter) => observer.observe(counter));
    } else {
      counters.forEach(animateCounter);
    }
  }
})();

// 6. Interactive Category / Industry Filters (Clients, Work, Insights)
(() => {
  'use strict';

  const filterGroups = document.querySelectorAll('[data-filter-group]');
  if (filterGroups.length === 0) return;

  filterGroups.forEach((group) => {
    const targetName = group.dataset.filterGroup;
    const buttons = Array.from(group.querySelectorAll('[data-filter-value]'));
    const items = Array.from(document.querySelectorAll(`[data-filter-list="${targetName}"] [data-filter-item]`));

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const value = btn.dataset.filterValue || 'all';

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        items.forEach((item) => {
          const cats = (item.dataset.category || '').split(',').map((s) => s.trim());
          const show = value === 'all' || cats.includes(value);
          item.classList.toggle('is-hidden', !show);
        });
      });
    });
  });
})();

// 7. Smooth IntersectionObserver Reveal Animations
(() => {
  'use strict';

  const targets = document.querySelectorAll('.why-card, .service-tab-card, .work-card, .article-card, .testimonial-card, .result-stat');
  if (targets.length === 0) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    return;
  }

  targets.forEach((el, index) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(index % 4) * 55}ms`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
})();
