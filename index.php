<?php
$pageTitle = 'Conquer 360 | Digital Design, Branding & Marketing Agency Built for Growth';
$pageDescription = 'Conquer 360 is a full-service digital design, branding, custom web development, SEO, and performance marketing agency helping companies drive measurable growth.';
$canonicalPath = '/';
$activeNav = 'home';

require __DIR__ . '/includes/head.php';
require __DIR__ . '/includes/header.php';
?>

<main id="main-content">
  <!-- 2. Split Hero Section -->
  <section class="hero-split" aria-label="Conquer 360 Overview">
    <div class="hero-split__left">
      <h1 class="hero-split__h1">Digital Design &amp; Marketing Agency Built for Growth</h1>
      <p class="hero-split__copy">
        Conquer 360 unites brand strategy, custom web development, search visibility, and performance marketing into one high-converting digital engine.
      </p>
      <div>
        <a href="#services-overview" class="btn btn--dark">Discover The Extraordinary!</a>
      </div>
    </div>

    <div class="hero-split__right">
      <p class="hero-split__eyebrow">HELPING COMPANIES AND BRANDS DRIVE</p>
      <div class="hero-growth" aria-hidden="true">
        <span>GR</span><span class="hero-growth__o-badge">CONQUER<br>360</span><span>WTH.</span>
      </div>
    </div>
  </section>

  <!-- 3. Services Overview Strip -->
  <section class="section" id="services-overview" aria-labelledby="services-overview-heading">
    <div class="container">
      <span class="eyebrow">Core Capabilities</span>
      <h2 class="section-heading" id="services-overview-heading">Web Design &amp; Development Built for Business Growth</h2>
      <p class="section-lead">
        Every engagement starts with commercial clarity—pairing conversion-focused architecture with bespoke design and clean, fast engineering.
      </p>

      <div class="services-strip-grid" role="tablist" aria-label="Core Web Services">
        <button type="button" class="service-tab-card is-active" role="tab" aria-selected="true" data-service-tab>
          <span class="service-tab-card__num">01</span>
          <span class="service-tab-card__title">Best of Breed Strategy</span>
          <p class="service-tab-card__desc">Positioning, audience mapping, and conversion roadmaps grounded in real buyer behavior.</p>
        </button>

        <button type="button" class="service-tab-card" role="tab" aria-selected="false" data-service-tab>
          <span class="service-tab-card__num">02</span>
          <span class="service-tab-card__title">Search Visibility (SEO &amp; AI Search)</span>
          <p class="service-tab-card__desc">Technical SEO, structured schema, and GEO built to capture organic and AI-assisted demand.</p>
        </button>

        <button type="button" class="service-tab-card" role="tab" aria-selected="false" data-service-tab>
          <span class="service-tab-card__num">03</span>
          <span class="service-tab-card__title">Corporate Website Design</span>
          <p class="service-tab-card__desc">Authority-building digital flagships engineered for enterprise credibility and lead velocity.</p>
        </button>

        <button type="button" class="service-tab-card" role="tab" aria-selected="false" data-service-tab>
          <span class="service-tab-card__num">04</span>
          <span class="service-tab-card__title">Website Redesign</span>
          <p class="service-tab-card__desc">Transforming legacy sites into fast, accessible, high-converting growth platforms.</p>
        </button>

        <button type="button" class="service-tab-card" role="tab" aria-selected="false" data-service-tab>
          <span class="service-tab-card__num">05</span>
          <span class="service-tab-card__title">UI/UX Design</span>
          <p class="service-tab-card__desc">Intuitive user flows, design systems, and frictionless interfaces that turn visits into pipeline.</p>
        </button>
      </div>
    </div>
  </section>

  <!-- 4. Agency Story + Featured Case Study Split -->
  <section class="section section--surface" id="agency-story" aria-labelledby="agency-story-heading">
    <div class="container story-split">
      <div>
        <span class="eyebrow">Who We Are</span>
        <h2 class="section-heading" id="agency-story-heading">A Digital Agency With a Focus on Measurable Innovation</h2>
        <p>
          Most agencies separate brand storytelling from technical performance. At Conquer 360, senior brand strategists, UI/UX architects, and full-stack engineers collaborate under one roof so your website looks unmistakable and performs like a revenue engine.
        </p>
        <p>
          From high-growth challengers to established national brands, we replace bloated templates with custom-crafted digital experiences built for speed, search visibility, and sustained conversion lift.
        </p>
        <div style="margin-top: var(--space-6); display: flex; flex-wrap: wrap; gap: var(--space-4); align-items: center;">
          <a href="#results-metrics" class="btn btn--primary">See Our Work</a>
          <a href="/services/branding-agency/" class="text-link">Explore Branding Services &rarr;</a>
        </div>
      </div>

      <article class="case-study-card">
        <img
          src="/assets/images/case-study-featured.jpg"
          alt="Featured Conquer 360 digital product and website redesign showcase"
          class="case-study-card__img"
          loading="lazy"
          width="800"
          height="600"
        >
        <div class="case-study-card__overlay" aria-hidden="true"></div>
        <div class="case-study-card__body">
          <span class="case-study-card__metric">+94% Increase in Leads</span>
          <span class="case-study-card__client">Featured Case Study &bull; B2B SaaS &amp; Enterprise</span>
          <h3 style="color: #fff; font-size: var(--text-2xl);">Re-architecting Brand Positioning &amp; Conversion UX for Pipeline Velocity</h3>
        </div>
      </article>
    </div>
  </section>

  <!-- 5. 5-Step Process Accordion -->
  <section class="section" id="process-accordion" aria-labelledby="process-heading">
    <div class="container process-split">
      <div>
        <span class="eyebrow">How We Build</span>
        <h2 class="section-heading" id="process-heading">From Website Strategy to Launch</h2>
        <p class="section-lead">
          A disciplined five-stage methodology that eliminates guesswork and keeps stakeholders aligned from kickoff to post-launch growth.
        </p>
        <div style="margin-top: var(--space-6);">
          <a href="#lets-talk" class="btn btn--dark">Let's Talk</a>
        </div>

        <div class="process-preview-card" aria-live="polite" id="process-preview-card">
          <span class="process-preview-card__step" id="process-preview-step">Stage 01 of 05</span>
          <h3 class="process-preview-card__title" id="process-preview-title">Discovery &amp; Strategy</h3>
          <p class="process-preview-card__desc" id="process-preview-desc">
            Stakeholder workshops, competitive benchmarking, buyer persona mapping, and KPI definition to lock in your strategic foundation.
          </p>
        </div>
      </div>

      <div class="accordion" data-accordion>
        <div class="accordion-item is-open" data-accordion-item data-preview-step="Stage 01 of 05" data-preview-title="Discovery & Strategy" data-preview-desc="Stakeholder workshops, competitive benchmarking, buyer persona mapping, and KPI definition to lock in your strategic foundation.">
          <button type="button" class="accordion-trigger" aria-expanded="true" aria-controls="proc-panel-1" id="proc-btn-1">
            <span class="accordion-trigger__title">
              <span class="accordion-trigger__num">01</span>
              <span>Discovery &amp; Strategy</span>
            </span>
            <span class="accordion-trigger__icon" aria-hidden="true"></span>
          </button>
          <div class="accordion-panel" id="proc-panel-1" role="region" aria-labelledby="proc-btn-1">
            <div class="accordion-panel__inner">
              <div class="accordion-panel__content">
                We audit your existing digital footprint, interview key stakeholders, benchmark category leaders, and define clear conversion goals before a single wireframe is drawn.
              </div>
            </div>
          </div>
        </div>

        <div class="accordion-item" data-accordion-item data-preview-step="Stage 02 of 05" data-preview-title="UX & Website Architecture" data-preview-desc="Information architecture, sitemap hierarchy, and low-fidelity wireframes built around intuitive user journeys.">
          <button type="button" class="accordion-trigger" aria-expanded="false" aria-controls="proc-panel-2" id="proc-btn-2">
            <span class="accordion-trigger__title">
              <span class="accordion-trigger__num">02</span>
              <span>UX &amp; Website Architecture</span>
            </span>
            <span class="accordion-trigger__icon" aria-hidden="true"></span>
          </button>
          <div class="accordion-panel" id="proc-panel-2" role="region" aria-labelledby="proc-btn-2">
            <div class="accordion-panel__inner">
              <div class="accordion-panel__content">
                We structure sitemaps, navigation flows, and page wireframes so every visitor finds proof, clarity, and the next conversion action within seconds.
              </div>
            </div>
          </div>
        </div>

        <div class="accordion-item" data-accordion-item data-preview-step="Stage 03 of 05" data-preview-title="Creative & UI Design" data-preview-desc="Bespoke visual systems, typography scales, interactive prototypes, and WCAG-compliant brand expression.">
          <button type="button" class="accordion-trigger" aria-expanded="false" aria-controls="proc-panel-3" id="proc-btn-3">
            <span class="accordion-trigger__title">
              <span class="accordion-trigger__num">03</span>
              <span>Creative &amp; UI Design</span>
            </span>
            <span class="accordion-trigger__icon" aria-hidden="true"></span>
          </button>
          <div class="accordion-panel" id="proc-panel-3" role="region" aria-labelledby="proc-btn-3">
            <div class="accordion-panel__inner">
              <div class="accordion-panel__content">
                Our design directors craft a distinctive visual language, modular component library, and responsive layouts that elevate brand perception across every screen.
              </div>
            </div>
          </div>
        </div>

        <div class="accordion-item" data-accordion-item data-preview-step="Stage 04 of 05" data-preview-title="Web Development" data-preview-desc="Clean, semantic HTML5, modular CSS3, vanilla ES6+, and lean PHP engineering tuned for Core Web Vitals.">
          <button type="button" class="accordion-trigger" aria-expanded="false" aria-controls="proc-panel-4" id="proc-btn-4">
            <span class="accordion-trigger__title">
              <span class="accordion-trigger__num">04</span>
              <span>Web Development</span>
            </span>
            <span class="accordion-trigger__icon" aria-hidden="true"></span>
          </button>
          <div class="accordion-panel" id="proc-panel-4" role="region" aria-labelledby="proc-btn-4">
            <div class="accordion-panel__inner">
              <div class="accordion-panel__content">
                Zero bloat, zero fragile page-builder plugins. We build fast, maintainable codebases with clean URLs, structured JSON-LD schema, and enterprise-grade security.
              </div>
            </div>
          </div>
        </div>

        <div class="accordion-item" data-accordion-item data-preview-step="Stage 05 of 05" data-preview-title="Testing & Launch" data-preview-desc="Cross-device QA, accessibility verification, 301 redirect mapping, analytics instrumentation, and seamless deployment.">
          <button type="button" class="accordion-trigger" aria-expanded="false" aria-controls="proc-panel-5" id="proc-btn-5">
            <span class="accordion-trigger__title">
              <span class="accordion-trigger__num">05</span>
              <span>Testing &amp; Launch</span>
            </span>
            <span class="accordion-trigger__icon" aria-hidden="true"></span>
          </button>
          <div class="accordion-panel" id="proc-panel-5" role="region" aria-labelledby="proc-btn-5">
            <div class="accordion-panel__inner">
              <div class="accordion-panel__content">
                We validate every breakpoint, form flow, redirect rule, and Core Web Vital metric before launch—then monitor post-launch performance to capture immediate wins.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. Results & Metrics Band -->
  <section class="section section--dark" id="results-metrics" aria-labelledby="results-heading">
    <div class="container">
      <span class="eyebrow">Proven Impact</span>
      <h2 class="section-heading" id="results-heading">Brings In The Numbers</h2>
      <p class="section-lead">
        Strategy and design only matter when they move commercial metrics. Here is what our integrated campaigns and platforms deliver.
      </p>

      <div class="metrics-grid">
        <div class="metric-card">
          <div class="metric-card__value" data-count-target="200" data-count-suffix="+%">200+%</div>
          <div class="metric-card__label">Sales Leads</div>
        </div>
        <div class="metric-card">
          <div class="metric-card__value" data-count-target="1000" data-count-suffix="+%">1,000+%</div>
          <div class="metric-card__label">Website Traffic</div>
        </div>
        <div class="metric-card">
          <div class="metric-card__value" data-count-target="95" data-count-suffix="+%">95+%</div>
          <div class="metric-card__label">Engagement Rates</div>
        </div>
        <div class="metric-card">
          <div class="metric-card__value" data-count-target="22" data-count-suffix="M+">22M+</div>
          <div class="metric-card__label">Ad Impressions</div>
        </div>
        <div class="metric-card">
          <div class="metric-card__value" data-count-target="90" data-count-suffix="+%">90+%</div>
          <div class="metric-card__label">Social Media Growth</div>
        </div>
      </div>

      <a href="#lets-talk" class="btn btn--primary">View Case Studies</a>
    </div>
  </section>

  <!-- 7. Web Design + Digital Marketing Integration -->
  <section class="section" id="digital-marketing" aria-labelledby="integration-heading">
    <div class="container integration-split">
      <div>
        <span class="eyebrow">Full-Funnel Alignment</span>
        <h2 class="section-heading" id="integration-heading">WEB DESIGN THAT CONNECTS WITH DIGITAL MARKETING</h2>
        <p class="section-lead">
          A flagship website should never sit in a silo. We engineer every landing page, schema block, and content hub to fuel organic search, AI answers, and paid acquisition from day one.
        </p>
        <div style="margin-top: var(--space-6);">
          <a href="#lets-talk" class="btn btn--primary">Explore Digital Marketing</a>
        </div>
      </div>

      <div class="checklist-grid">
        <div class="checklist-item">
          <span class="checklist-item__icon" aria-hidden="true">&#10003;</span>
          <span>SEO &amp; AEO/GEO</span>
        </div>
        <div class="checklist-item">
          <span class="checklist-item__icon" aria-hidden="true">&#10003;</span>
          <span>PPC &amp; Paid Search</span>
        </div>
        <div class="checklist-item">
          <span class="checklist-item__icon" aria-hidden="true">&#10003;</span>
          <span>Social Media Marketing</span>
        </div>
        <div class="checklist-item">
          <span class="checklist-item__icon" aria-hidden="true">&#10003;</span>
          <span>Content Marketing</span>
        </div>
        <div class="checklist-item">
          <span class="checklist-item__icon" aria-hidden="true">&#10003;</span>
          <span>Email Marketing</span>
        </div>
        <div class="checklist-item">
          <span class="checklist-item__icon" aria-hidden="true">&#10003;</span>
          <span>Lead Generation</span>
        </div>
        <div class="checklist-item">
          <span class="checklist-item__icon" aria-hidden="true">&#10003;</span>
          <span>AI Search Optimization</span>
        </div>
        <div class="checklist-item">
          <span class="checklist-item__icon" aria-hidden="true">&#10003;</span>
          <span>Conversion Optimization</span>
        </div>
      </div>
    </div>
  </section>

  <!-- 8. Why Choose Conquer 360 (6-Card Grid) -->
  <section class="section section--surface" id="why-conquer" aria-labelledby="why-heading">
    <div class="container">
      <span class="eyebrow">The Conquer 360 Advantage</span>
      <h2 class="section-heading" id="why-heading">WHY COMPANIES CHOOSE CONQUER 360</h2>

      <div class="why-grid">
        <article class="why-card">
          <span class="why-card__num">01</span>
          <h3 class="why-card__title">Proven Experience</h3>
          <p>Decades of combined leadership launching high-performing brand and web ecosystems across competitive B2B and consumer markets.</p>
        </article>

        <article class="why-card">
          <span class="why-card__num">02</span>
          <h3 class="why-card__title">Strategy + Design + Development</h3>
          <p>One integrated team owns positioning, visual craft, and technical execution—eliminating handoff friction and diluted vision.</p>
        </article>

        <article class="why-card">
          <span class="why-card__num">03</span>
          <h3 class="why-card__title">Custom, Not Cookie-Cutter</h3>
          <p>Every layout, interaction, and messaging hierarchy is tailored to your buyers rather than forced into a generic theme.</p>
        </article>

        <article class="why-card">
          <span class="why-card__num">04</span>
          <h3 class="why-card__title">Built for Performance</h3>
          <p>Sub-second rendering, semantic HTML5, and lean CSS/JS engineered to pass Core Web Vitals and convert mobile traffic.</p>
        </article>

        <article class="why-card">
          <span class="why-card__num">05</span>
          <h3 class="why-card__title">Experienced Team</h3>
          <p>You collaborate directly with senior strategists, creative directors, and lead engineers—never handed off to junior layers.</p>
        </article>

        <article class="why-card">
          <span class="why-card__num">06</span>
          <h3 class="why-card__title">Long-Term Partnership</h3>
          <p>Launch is just day one. We stay beside your team for ongoing CRO, search growth, campaign creative, and platform evolution.</p>
        </article>
      </div>

      <a href="#lets-talk" class="btn btn--dark">Talk To Our Team</a>
    </div>
  </section>

  <!-- 9. Partners & Clients Logo Wall -->
  <section class="section" id="partners-clients" aria-labelledby="partners-heading">
    <div class="container">
      <div class="logo-wall-row">
        <div class="logo-wall-header">
          <div>
            <span class="eyebrow">Ecosystem</span>
            <h2 class="section-heading" id="partners-heading" style="margin-bottom: var(--space-2);">OUR PARTNERS</h2>
            <p class="section-lead">Certified technology and platform partnerships powering scalable client growth.</p>
          </div>
          <a href="#lets-talk" class="btn btn--outline btn--sm">Request Partnership</a>
        </div>

        <div class="logo-grid" aria-label="Technology Partners">
          <div class="logo-badge">Google Partner</div>
          <div class="logo-badge">Shopify Partners</div>
          <div class="logo-badge">Meta Business</div>
          <div class="logo-badge">Semrush Agency</div>
          <div class="logo-badge">HubSpot Solutions</div>
        </div>
      </div>

      <div class="logo-wall-row">
        <div class="logo-wall-header">
          <div>
            <span class="eyebrow">Trusted By</span>
            <h2 class="section-heading" style="margin-bottom: var(--space-2);">OUR CLIENTS</h2>
            <p class="section-lead">Ambitious brands and enterprise teams across SaaS, finance, healthcare, and commerce.</p>
          </div>
          <a href="#lets-talk" class="text-link">View Full List &rarr;</a>
        </div>

        <div class="logo-grid" aria-label="Featured Clients">
          <div class="logo-badge">Vanguard Labs</div>
          <div class="logo-badge">Northstar Health</div>
          <div class="logo-badge">Apex Logistics</div>
          <div class="logo-badge">Meridian FinTech</div>
          <div class="logo-badge">Kinetix Commerce</div>
        </div>
      </div>
    </div>
  </section>

  <?php
  // 10. Lead Capture Form (#lets-talk)
  $formHeading = "Let's Talk.";
  $formSubcopy = 'Ready to turn your digital presence into a measurable growth engine? Share your goals and our senior team will respond within 1 business day.';
  $formDefaultService = 'Web Design & Development';
  require __DIR__ . '/includes/contact-form.php';
  ?>
</main>

<?php require __DIR__ . '/includes/footer.php'; ?>
