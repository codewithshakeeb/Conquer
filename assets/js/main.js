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
      header.classList.toggle('is-scrolled', window.scrollY > 16);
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

  // 4. Services Overview Interactive Tab Cards
  const serviceTabs = document.querySelectorAll('[data-service-tab]');
  if (serviceTabs.length > 0) {
    serviceTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        serviceTabs.forEach((item) => {
          item.classList.remove('is-active');
          item.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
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
