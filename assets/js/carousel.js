/**
 * Conquer 360 — Branding Page Carousels
 * 1. Strategy & Identity Horizontal Slider (8 Capabilities: 01 / 08 -> 08 / 08)
 * 2. Our Process 6-Stage Stepper (STEP 01 OF 06 -> STEP 06 OF 06)
 */

(() => {
  'use strict';

  // 1. Strategy & Identity Horizontal Slider (8 Capabilities)
  const strategySlider = document.querySelector('[data-strategy-slider]');
  if (strategySlider) {
    const track = strategySlider.querySelector('[data-strategy-track]');
    const slides = track ? Array.from(track.children) : [];
    const prevBtn = document.querySelector('[data-strategy-prev]');
    const nextBtn = document.querySelector('[data-strategy-next]');
    const counterEl = document.querySelector('[data-strategy-counter]');
    let currentIndex = 0;

    const pad2 = (n) => String(n).padStart(2, '0');

    const updateSlider = () => {
      if (!track || slides.length === 0) return;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      if (prevBtn) prevBtn.disabled = currentIndex === 0;
      if (nextBtn) nextBtn.disabled = currentIndex === slides.length - 1;
      if (counterEl) {
        counterEl.textContent = `${pad2(currentIndex + 1)} / ${pad2(slides.length)}`;
      }
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
          currentIndex -= 1;
          updateSlider();
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (currentIndex < slides.length - 1) {
          currentIndex += 1;
          updateSlider();
        }
      });
    }

    updateSlider();
  }

  // 2. Our Process 6-Stage Interactive Stepper
  const processCarousel = document.querySelector('[data-process-carousel]');
  if (processCarousel) {
    const steps = [
      {
        num: '01',
        badge: 'STEP 01 OF 06',
        title: 'Brand Strategy Workshop',
        desc: 'Aligning executive leadership around brand purpose, target buyer priorities, competitive whitespace, and commercial KPIs.',
        img: '/assets/images/process-01.jpg',
      },
      {
        num: '02',
        badge: 'STEP 02 OF 06',
        title: 'Research, Positioning & Messaging',
        desc: 'Auditing category competitors, interviewing stakeholders, and locking in a differentiated positioning & messaging matrix.',
        img: '/assets/images/workshop-01.jpg',
      },
      {
        num: '03',
        badge: 'STEP 03 OF 06',
        title: 'Moodboard & Creative Direction',
        desc: 'Exploring distinct visual territories, typographic attitude, and color direction before committing to full identity execution.',
        img: '/assets/images/process-02.jpg',
      },
      {
        num: '04',
        badge: 'STEP 04 OF 06',
        title: 'Visual Identity',
        desc: 'Designing primary and secondary logo marks, custom typography scales, color tokens, and signature graphic systems.',
        img: '/assets/images/process-03.jpg',
      },
      {
        num: '05',
        badge: 'STEP 05 OF 06',
        title: 'Brand Applications & Guidelines',
        desc: 'Codifying logo rules, tone of voice, web components, and sales collateral into an actionable Brand Guidelines system.',
        img: '/assets/images/process-04.jpg',
      },
      {
        num: '06',
        badge: 'STEP 06 OF 06',
        title: 'Handoff & Rollout',
        desc: 'Equipping your marketing, sales, and engineering teams with organized vector/web assets for a cohesive market debut.',
        img: '/assets/images/process-05.jpg',
      },
    ];

    const numEl = processCarousel.querySelector('[data-process-step-num]');
    const badgeEl = processCarousel.querySelector('[data-process-stage-badge]');
    const titleEl = processCarousel.querySelector('[data-process-step-title]');
    const descEl = processCarousel.querySelector('[data-process-step-desc]');
    const imgEl = processCarousel.querySelector('[data-process-step-img]');
    const prevBtn = processCarousel.querySelector('[data-process-prev]');
    const nextBtn = processCarousel.querySelector('[data-process-next]');
    const dots = Array.from(document.querySelectorAll('[data-process-dot]'));

    let activeStep = 0;

    const renderStep = (index) => {
      activeStep = (index + steps.length) % steps.length;
      const step = steps[activeStep];

      if (numEl) numEl.textContent = step.num;
      if (badgeEl) badgeEl.textContent = step.badge;
      if (titleEl) titleEl.textContent = step.title;
      if (descEl) descEl.textContent = step.desc;
      if (imgEl && step.img) {
        imgEl.style.opacity = '0.6';
        imgEl.src = step.img;
        imgEl.alt = step.title;
        window.requestAnimationFrame(() => {
          imgEl.style.opacity = '1';
        });
      }

      dots.forEach((dot, idx) => {
        const isActive = idx === activeStep;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => renderStep(activeStep - 1));
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => renderStep(activeStep + 1));
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.processDot || 0);
        renderStep(idx);
      });
    });

    renderStep(0);
  }
})();
