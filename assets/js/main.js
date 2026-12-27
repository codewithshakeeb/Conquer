/**
 * Conquer 360 — Core Site Interactions
 * Sticky header state, Services dropdown, Mobile drawer, Service tabs, Stat counters
 */

(() => {
  'use strict';

  // 1. Sticky Header Scroll State (> 40px)
  const header = document.getElementById('site-header');
  if (header) {
    const updateHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  // 2. Services & Industries Dropdown Menus (Desktop — Click, Hover & Keyboard)
  const dropdowns = Array.from(document.querySelectorAll('[data-dropdown]'));
  if (dropdowns.length > 0) {
    const hoverOpenedAt = new WeakMap();

    const closeAllDropdowns = (except = null) => {
      dropdowns.forEach((dd) => {
        if (dd === except) return;
        dd.classList.remove('is-open');
        const trig = dd.querySelector('[data-dropdown-trigger]');
        if (trig) trig.setAttribute('aria-expanded', 'false');
      });
    };

    const openDropdown = (dropdown, viaHover = false) => {
      const trig = dropdown.querySelector('[data-dropdown-trigger]');
      closeAllDropdowns(dropdown);
      dropdown.classList.add('is-open');
      if (trig) trig.setAttribute('aria-expanded', 'true');
      if (viaHover) hoverOpenedAt.set(dropdown, Date.now());
    };

    const closeDropdown = (dropdown) => {
      const trig = dropdown.querySelector('[data-dropdown-trigger]');
      dropdown.classList.remove('is-open');
      if (trig) trig.setAttribute('aria-expanded', 'false');
    };

    dropdowns.forEach((dropdown) => {
      let hoverCloseTimer = null;

      dropdown.addEventListener('mouseenter', () => {
        if (window.innerWidth >= 1024) {
          if (hoverCloseTimer) {
            window.clearTimeout(hoverCloseTimer);
            hoverCloseTimer = null;
          }
          if (!dropdown.classList.contains('is-open')) {
            openDropdown(dropdown, true);
          }
        }
      });

      dropdown.addEventListener('mouseleave', () => {
        if (window.innerWidth >= 1024) {
          hoverCloseTimer = window.setTimeout(() => closeDropdown(dropdown), 160);
        }
      });
    });

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-dropdown-trigger], .nav-dropdown__trigger');
      if (trigger) {
        event.preventDefault();
        event.stopPropagation();
        const dropdown = trigger.closest('[data-dropdown], .nav-dropdown');
        if (!dropdown) return;
        const isOpen = dropdown.classList.contains('is-open');
        const openedTime = hoverOpenedAt.get(dropdown) || 0;
        if (isOpen && Date.now() - openedTime < 450) {
          hoverOpenedAt.delete(dropdown);
          return;
        }
        if (isOpen) {
          closeDropdown(dropdown);
        } else {
          openDropdown(dropdown, false);
        }
        return;
      }

      if (!dropdowns.some((dd) => dd.contains(event.target))) {
        closeAllDropdowns();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        const openDd = dropdowns.find((dd) => dd.classList.contains('is-open'));
        if (openDd) {
          const trig = openDd.querySelector('[data-dropdown-trigger]');
          closeAllDropdowns();
          if (trig) trig.focus();
        }
      }
    });
  }

  // 3. Mobile Navigation Drawer
  const drawer = document.getElementById('mobile-drawer');
  const openBtn = document.getElementById('mobile-nav-toggle') || document.querySelector('[data-mobile-open]');
  const closeTargets = document.querySelectorAll('[data-drawer-close], [data-mobile-close]');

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

    openBtn.addEventListener('click', () => {
      const next = !drawer.classList.contains('is-open');
      setDrawerState(next);
    });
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
      window.setTimeout(() => {
        el.textContent = formatNumber(target) + suffix;
      }, duration + 120);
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
        { threshold: 0.1 }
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

// 8. Slide-Over Proposal Drawer (Triggered by REQUEST PROPOSAL button)
(() => {
  'use strict';

  const triggers = document.querySelectorAll('.floating-cta, [data-open-proposal]');
  const drawer = document.getElementById('proposal-drawer');
  const backdrop = document.getElementById('proposal-drawer-backdrop');
  if (!drawer || triggers.length === 0) return;

  const closeBtn = document.getElementById('proposal-drawer-close');
  const closeEls = [closeBtn, backdrop, ...drawer.querySelectorAll('[data-proposal-close]')].filter(Boolean);
  const form = document.getElementById('proposal-drawer-form');
  const statusEl = document.getElementById('proposal-drawer-status');
  let lastTrigger = null;

  const setOpen = (open) => {
    drawer.classList.toggle('is-open', open);
    if (backdrop) {
      backdrop.classList.toggle('is-open', open);
      backdrop.setAttribute('aria-hidden', open ? 'false' : 'true');
    }
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.classList.toggle('drawer-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    triggers.forEach((t) => {
      if (t.hasAttribute('aria-expanded')) {
        t.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
    });
    if (open) {
      const firstInput = drawer.querySelector('input[name="first_name"]');
      if (firstInput) window.setTimeout(() => firstInput.focus(), 80);
    } else if (lastTrigger) {
      lastTrigger.focus();
    }
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      lastTrigger = btn;
      setOpen(true);
    });
  });

  closeEls.forEach((el) => el.addEventListener('click', () => setOpen(false)));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  });

  if (form && statusEl) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const firstName = (data.get('first_name') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const details = (data.get('project_details') || data.get('details') || '').toString().trim();

      if (firstName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || details.length < 5) {
        statusEl.textContent = 'Please enter your name, a valid email, and brief project details.';
        statusEl.className = 'drawer-status form-status is-visible form-status--error';
        return;
      }

      statusEl.textContent = `Thanks, ${firstName}! Your consultation request has been received.`;
      statusEl.className = 'drawer-status form-status is-visible form-status--success';
      form.reset();
    });
  }
})();

// 9. Hide Floating REQUEST PROPOSAL Pill When Footer or #lets-talk Is Visible
(() => {
  'use strict';

  const floatingCta = document.querySelector('.floating-cta');
  if (!floatingCta || !('IntersectionObserver' in window)) return;

  const watched = [
    document.getElementById('lets-talk'),
    document.querySelector('.site-footer'),
  ].filter(Boolean);

  if (watched.length === 0) return;

  const visibleSet = new Set();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleSet.add(entry.target);
        } else {
          visibleSet.delete(entry.target);
        }
      });
      floatingCta.classList.toggle('is-hidden-near-footer', visibleSet.size > 0);
    },
    { threshold: 0.05 }
  );

  watched.forEach((el) => observer.observe(el));
})();

// 10. Results Showcase Pill Carousel (Section 3)
(() => {
  'use strict';

  const track = document.querySelector('[data-results-track]');
  const dots = Array.from(document.querySelectorAll('[data-results-dot]'));
  if (!track || dots.length === 0) return;

  const slides = Array.from(track.children);
  let active = 0;

  const go = (idx) => {
    active = (idx + slides.length) % slides.length;
    track.style.transform = `translateX(-${active * 100}%)`;
    dots.forEach((d, i) => {
      const isAct = i === active;
      d.classList.toggle('is-active', isAct);
      d.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
  };

  dots.forEach((dot) => {
    dot.addEventListener('click', () => go(Number(dot.dataset.resultsDot || 0)));
  });

  go(0);
})();

// 11. Featured Work Carousel (Section 7 — 1 Full Slide at a Time)
(() => {
  'use strict';

  const track = document.querySelector('[data-fw-track]');
  const prevBtn = document.querySelector('[data-fw-prev]');
  const nextBtn = document.querySelector('[data-fw-next]');
  const dots = Array.from(document.querySelectorAll('[data-fw-dot]'));
  if (!track) return;

  const slides = Array.from(track.children);
  let current = 0;

  const update = (idx = current) => {
    current = Math.max(0, Math.min(idx, slides.length - 1));
    track.style.transform = `translateX(-${current * 100}%)`;
    if (prevBtn) prevBtn.disabled = current === 0;
    if (nextBtn) nextBtn.disabled = current >= slides.length - 1;
    dots.forEach((d, i) => {
      const isAct = i === current;
      d.classList.toggle('is-active', isAct);
      d.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
  };

  if (prevBtn) prevBtn.addEventListener('click', () => update(current - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => update(current + 1));
  dots.forEach((dot) => {
    dot.addEventListener('click', () => update(Number(dot.dataset.fwDot || 0)));
  });
  window.addEventListener('resize', () => update(current));
  update(0);
})();

// 12. Credentials Folder Tabs (Section 12)
(() => {
  'use strict';

  const tabBtns = Array.from(document.querySelectorAll('[data-cred-tab]'));
  const panels = Array.from(document.querySelectorAll('[data-cred-panel]'));
  if (tabBtns.length === 0 || panels.length === 0) return;

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.credTab;
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      panels.forEach((p) => {
        p.hidden = p.dataset.credPanel !== target;
      });
    });
  });
})();

// 13. Native <dialog> Video Modal (Section 2 Showreel & Section 7 Featured Work)
(() => {
  'use strict';

  const dialog = document.getElementById('conquer-video-dialog');
  if (!dialog) return;

  const titleEl = document.getElementById('video-dialog-title');
  const videoEl = document.getElementById('video-dialog-player');
  const closeBtn = document.getElementById('video-dialog-close');

  document.querySelectorAll('[data-open-video]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (titleEl && btn.dataset.videoTitle) {
        titleEl.textContent = btn.dataset.videoTitle;
      }
      if (videoEl && btn.dataset.videoSrc) {
        videoEl.src = btn.dataset.videoSrc;
        videoEl.play().catch(() => {});
      }
      dialog.showModal();
    });
  });

  const closeModal = () => {
    if (videoEl) {
      videoEl.pause();
    }
    dialog.close();
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeModal();
  });
})();

// 14. Footer Back to Top Button
(() => {
  'use strict';
  document.querySelectorAll('[data-back-to-top]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
})();
