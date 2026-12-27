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
    const closeAllDropdowns = (except = null) => {
      dropdowns.forEach((dd) => {
        if (dd === except) return;
        dd.classList.remove('is-open');
        const trig = dd.querySelector('[data-dropdown-trigger]');
        if (trig) trig.setAttribute('aria-expanded', 'false');
      });
    };

    dropdowns.forEach((dropdown) => {
      const dropdownTrigger = dropdown.querySelector('[data-dropdown-trigger]');
      if (!dropdownTrigger) return;
      let hoverCloseTimer = null;

      const closeDropdown = () => {
        dropdown.classList.remove('is-open');
        dropdownTrigger.setAttribute('aria-expanded', 'false');
      };

      const openDropdown = () => {
        if (hoverCloseTimer) {
          window.clearTimeout(hoverCloseTimer);
          hoverCloseTimer = null;
        }
        closeAllDropdowns(dropdown);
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

      dropdown.addEventListener('mouseenter', () => {
        if (window.innerWidth >= 1024) {
          openDropdown();
        }
      });

      dropdown.addEventListener('mouseleave', () => {
        if (window.innerWidth >= 1024) {
          hoverCloseTimer = window.setTimeout(closeDropdown, 140);
        }
      });
    });

    document.addEventListener('click', (event) => {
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

// 8. Slide-Over Proposal Drawer (Triggered by REQUEST PROPOSAL button)
(() => {
  'use strict';

  const triggers = document.querySelectorAll('.floating-cta, [data-open-proposal]');
  if (triggers.length === 0) return;

  const drawerHtml = `
    <div class="proposal-drawer" id="proposal-drawer" aria-hidden="true">
      <div class="proposal-drawer__backdrop" data-proposal-close></div>
      <aside class="proposal-drawer__panel" role="dialog" aria-modal="true" aria-labelledby="proposal-drawer-title">
        <button type="button" class="proposal-drawer__close" aria-label="Close consultation drawer" data-proposal-close>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
          </svg>
        </button>

        <div>
          <h2 class="proposal-drawer__title" id="proposal-drawer-title">Discover the Extraordinary</h2>
          <p class="proposal-drawer__sub">Request a free consultation</p>
        </div>

        <form id="proposal-drawer-form" novalidate>
          <div class="proposal-drawer__grid">
            <div><input class="proposal-drawer__input" type="text" name="first_name" required placeholder="First Name *"></div>
            <div><input class="proposal-drawer__input" type="text" name="last_name" required placeholder="Last Name *"></div>
            <div><input class="proposal-drawer__input" type="text" name="company" placeholder="Company *"></div>
            <div><input class="proposal-drawer__input" type="tel" name="phone" placeholder="Phone *"></div>
            <div><input class="proposal-drawer__input" type="email" name="email" required placeholder="Email *"></div>
            <div>
              <select class="proposal-drawer__select" name="source" required aria-label="How did you hear about us">
                <option value="">How did you hear about us? *</option>
                <option value="Google Search">Google Search</option>
                <option value="AI Search">AI Search (ChatGPT / Perplexity)</option>
                <option value="Referral">Client Referral</option>
                <option value="Social Media">Social Media</option>
              </select>
            </div>
          </div>

          <div style="margin-top: var(--space-5);">
            <div class="proposal-drawer__checks-title">Help My Business *</div>
            <div class="proposal-drawer__checks">
              <label class="proposal-drawer__check"><input type="checkbox" name="goals" value="Generate Leads"> Generate Leads</label>
              <label class="proposal-drawer__check"><input type="checkbox" name="goals" value="Rank in Google"> Rank in Google</label>
              <label class="proposal-drawer__check"><input type="checkbox" name="goals" value="Increase Revenue"> Increase Revenue</label>
              <label class="proposal-drawer__check"><input type="checkbox" name="goals" value="AI Visibility Optimization"> AI Visibility Optimization</label>
              <label class="proposal-drawer__check"><input type="checkbox" name="goals" value="New Website"> New Website</label>
              <label class="proposal-drawer__check"><input type="checkbox" name="goals" value="Social Media Presence"> Social Media Presence</label>
            </div>
          </div>

          <div style="margin-top: var(--space-5);">
            <textarea class="proposal-drawer__textarea" name="details" rows="2" required placeholder="Project Details *"></textarea>
          </div>

          <label class="proposal-drawer__check" style="margin-top: var(--space-4); font-size: 0.78rem;">
            <input type="checkbox" name="newsletter" checked> Sign me up for Conquer 360 insights &amp; growth tips.
          </label>

          <button type="submit" class="btn btn--primary" style="width: 100%; margin-top: var(--space-5); border-radius: 100px; font-weight: 800; text-transform: uppercase;">SUBMIT</button>
          <div class="form-status" id="proposal-drawer-status" role="status" aria-live="polite" style="margin-top: var(--space-3);"></div>
        </form>

        <div class="proposal-drawer__footer-info">
          <a href="mailto:hello@conquer-360.com">hello@conquer-360.com</a>
          <!-- TODO: Add Conquer 360 phone number here -->
        </div>
      </aside>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', drawerHtml);

  const drawer = document.getElementById('proposal-drawer');
  const closeEls = drawer.querySelectorAll('[data-proposal-close]');
  const form = document.getElementById('proposal-drawer-form');
  const statusEl = document.getElementById('proposal-drawer-status');
  let lastTrigger = null;

  const setOpen = (open) => {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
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
      const details = (data.get('details') || '').toString().trim();

      if (firstName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || details.length < 5) {
        statusEl.textContent = 'Please enter your name, a valid email, and brief project details.';
        statusEl.className = 'form-status is-visible form-status--error';
        return;
      }

      statusEl.textContent = `Thanks, ${firstName}! Your consultation request has been received.`;
      statusEl.className = 'form-status is-visible form-status--success';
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

// 11. Featured Work Carousel (Section 7)
(() => {
  'use strict';

  const track = document.querySelector('[data-fw-track]');
  const prevBtn = document.querySelector('[data-fw-prev]');
  const nextBtn = document.querySelector('[data-fw-next]');
  if (!track) return;

  const slides = Array.from(track.children);
  let current = 0;

  const update = () => {
    const stepPct = window.innerWidth >= 860 ? 86 : 100;
    track.style.transform = `translateX(-${current * stepPct}%)`;
    if (prevBtn) prevBtn.disabled = current === 0;
    if (nextBtn) nextBtn.disabled = current >= slides.length - 1;
  };

  if (prevBtn) prevBtn.addEventListener('click', () => { if (current > 0) { current -= 1; update(); } });
  if (nextBtn) nextBtn.addEventListener('click', () => { if (current < slides.length - 1) { current += 1; update(); } });
  window.addEventListener('resize', update);
  update();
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
