<?php
$pageTitle = 'Branding Agency | Brand Strategy, Identity & Guidelines — Conquer 360';
$pageDescription = 'Conquer 360 is a branding agency that connects brand strategy, messaging, and visual identity into usable brand systems built for growth.';
$canonicalPath = '/services/branding-agency/';
$activeNav = 'branding';

$schemaJson = [
    '@context' => 'https://schema.org',
    '@type' => 'Service',
    'name' => 'Branding Agency Services',
    'provider' => [
        '@type' => 'Organization',
        'name' => 'Conquer 360',
        'url' => 'https://conquer-360.com',
    ],
    'url' => 'https://conquer-360.com/services/branding-agency/',
    'description' => $pageDescription,
    'serviceType' => ['Brand Strategy', 'Brand Positioning', 'Visual Identity', 'Brand Guidelines'],
];

require __DIR__ . '/includes/head.php';
require __DIR__ . '/includes/header.php';
?>

<main id="main-content">
  <!-- 1. Branding Hero Section -->
  <section class="branding-hero" aria-labelledby="branding-hero-heading">
    <div class="container">
      <div class="branding-hero__inner">
        <span class="eyebrow">BRAND AND CREATIVE EXPERIENCE</span>
        <h1 class="branding-hero__h1" id="branding-hero-heading">A Branding Agency That Makes Your Difference Clear</h1>
        <p class="branding-hero__lead">
          Conquer 360 connects brand strategy, messaging, and visual identity into every customer touchpoint—giving your team a cohesive, unmistakable system that earns trust in seconds.
        </p>
        <a href="#lets-talk" class="btn btn--primary">Start A Brand Conversation</a>
      </div>
    </div>
  </section>

  <!-- 2. Strategy & Identity Interactive Slider -->
  <section class="section" id="strategy-slider-section" aria-labelledby="strategy-slider-heading">
    <div class="container">
      <div class="slider-header">
        <div>
          <span class="eyebrow">Strategic Pillars</span>
          <h2 class="section-heading" id="strategy-slider-heading" style="margin-bottom: 0; max-width: 24ch;">
            THE STRATEGY AND IDENTITY YOUR TEAM CAN BUILD ON
          </h2>
        </div>

        <div class="carousel-controls" aria-label="Strategy slider controls">
          <button type="button" class="carousel-btn" data-strategy-prev aria-label="Previous strategy slide">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <button type="button" class="carousel-btn" data-strategy-next aria-label="Next strategy slide">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      <div class="strategy-slider" data-strategy-slider>
        <div class="strategy-slider__track" data-strategy-track>
          <article class="strategy-slide">
            <div>
              <span class="strategy-slide__tag">Pillar 01 / 04</span>
              <h3 class="strategy-slide__title">Brand Strategy and Positioning</h3>
              <p>
                Through a collaborative executive workshop, we align your leadership around target audience priorities, competitive whitespace, and a defensible value proposition that drives commercial growth.
              </p>
              <a href="#lets-talk" class="text-link">Start A Brand Conversation &rarr;</a>
            </div>
            <div class="strategy-slide__visual">
              <span>01</span>
              <span>Audience, Competitive Position &amp; Value Proposition</span>
            </div>
          </article>

          <article class="strategy-slide">
            <div>
              <span class="strategy-slide__tag">Pillar 02 / 04</span>
              <h3 class="strategy-slide__title">Brand Messaging &amp; Voice</h3>
              <p>
                We translate positioning into a practical messaging matrix—core narrative, elevator pitch, headline architecture, and tone-of-voice rules your marketing and sales teams can deploy immediately.
              </p>
              <a href="#lets-talk" class="text-link">Start A Brand Conversation &rarr;</a>
            </div>
            <div class="strategy-slide__visual">
              <span>02</span>
              <span>Messaging Matrix, Tone &amp; Conversion Copy</span>
            </div>
          </article>

          <article class="strategy-slide">
            <div>
              <span class="strategy-slide__tag">Pillar 03 / 04</span>
              <h3 class="strategy-slide__title">Visual Identity &amp; Logo Systems</h3>
              <p>
                From primary marks and responsive lockups to bespoke typography, color hierarchy, and art direction, we build a visual identity engineered to stand out across web, product, and print.
              </p>
              <a href="#lets-talk" class="text-link">Start A Brand Conversation &rarr;</a>
            </div>
            <div class="strategy-slide__visual">
              <span>03</span>
              <span>Logo Architecture, Color &amp; Typography</span>
            </div>
          </article>

          <article class="strategy-slide">
            <div>
              <span class="strategy-slide__tag">Pillar 04 / 04</span>
              <h3 class="strategy-slide__title">Brand Guidelines &amp; Rollout</h3>
              <p>
                Every engagement concludes with a comprehensive Brand Book, Figma component tokens, presentation decks, and rollout support so your internal team launches with zero guesswork.
              </p>
              <a href="#lets-talk" class="text-link">Start A Brand Conversation &rarr;</a>
            </div>
            <div class="strategy-slide__visual">
              <span>04</span>
              <span>Brand Book, Templates &amp; Launch Governance</span>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>

  <!-- 3. Editorial Positioning Block -->
  <section class="section section--surface" aria-labelledby="positioning-heading">
    <div class="container editorial-2col">
      <div>
        <span class="eyebrow">Market Clarity</span>
        <h2 class="section-heading" id="positioning-heading">BRAND POSITIONING BUILT AROUND WHAT SETS YOU APART</h2>
      </div>
      <div>
        <p>
          Strong brands do not compete by shouting louder—they compete by making their difference unmistakable. We begin with structured audience interviews, category audits, and competitive whitespace analysis to uncover the exact proof points buyers care about most.
        </p>
        <p>
          We then organize those strategic decisions into a practical messaging matrix: primary positioning statement, pillar-level value propositions, objection-handling proof, and channel-ready copy frameworks that bridge brand and demand generation.
        </p>
      </div>
    </div>
  </section>

  <!-- 4. Brand System Block -->
  <section class="section" aria-labelledby="brand-system-heading">
    <div class="container editorial-2col">
      <div>
        <span class="eyebrow">Operational Handoff</span>
        <h2 class="section-heading" id="brand-system-heading">A BRAND SYSTEM YOUR TEAM CAN PUT TO WORK</h2>
      </div>
      <div>
        <p>
          A logo alone is not a brand system. Conquer 360 equips your marketing, sales, and product teams with ready-to-use visual and verbal assets—ensuring consistency across every campaign, pitch, and digital touchpoint.
        </p>
        <div class="system-pills" aria-label="Brand System Deliverables">
          <span class="system-pill">Typography Scales</span>
          <span class="system-pill">Accessible Color Systems</span>
          <span class="system-pill">Presentation Templates</span>
          <span class="system-pill">Sales Collateral</span>
          <span class="system-pill">Social Asset Kits</span>
          <span class="system-pill">Rollout Handoff</span>
        </div>
      </div>
    </div>
  </section>

  <!-- 5. Our Process Circular Carousel -->
  <section class="section section--soft" id="our-process" aria-labelledby="our-process-heading">
    <div class="container process-circular-grid">
      <div>
        <span class="eyebrow">Methodology</span>
        <h2 class="process-oversized-title" id="our-process-heading">OUR PROCESS</h2>
        <p class="section-lead" style="margin-bottom: var(--space-6);">
          From Brand Strategy Workshop to a Usable Brand System
        </p>

        <div class="carousel-dots" role="tablist" aria-label="Process steps" data-process-dots>
          <button type="button" class="carousel-dot is-active" role="tab" aria-selected="true" aria-label="Step 1: Brand Strategy Workshop" data-process-dot="0"></button>
          <button type="button" class="carousel-dot" role="tab" aria-selected="false" aria-label="Step 2: Research & Positioning" data-process-dot="1"></button>
          <button type="button" class="carousel-dot" role="tab" aria-selected="false" aria-label="Step 3: Identity Concepts" data-process-dot="2"></button>
          <button type="button" class="carousel-dot" role="tab" aria-selected="false" aria-label="Step 4: System & Guidelines" data-process-dot="3"></button>
          <button type="button" class="carousel-dot" role="tab" aria-selected="false" aria-label="Step 5: Launch & Rollout" data-process-dot="4"></button>
        </div>
      </div>

      <div class="process-circle-stage" data-process-carousel>
        <div class="process-circle-frame" aria-live="polite">
          <div class="process-circle-frame__inner">
            <span class="process-circle-frame__step" data-process-step-num>01</span>
            <h3 class="process-circle-frame__label" data-process-step-title>Brand Strategy Workshop</h3>
          </div>
        </div>

        <p data-process-step-desc style="max-width: 44ch; margin: 0;">
          Aligning leadership on culture, unique value proposition, target buyers, and measurable brand KPIs.
        </p>

        <div class="carousel-controls">
          <button type="button" class="carousel-btn" data-process-prev aria-label="Previous process step">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <button type="button" class="carousel-btn" data-process-next aria-label="Next process step">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. Workshop Deep-Dive + Brand Book Showcase -->
  <section class="section" aria-labelledby="workshop-heading">
    <div class="container">
      <div class="editorial-2col" style="align-items: center;">
        <div>
          <span class="eyebrow">Collaborative Discovery</span>
          <h2 class="section-heading" id="workshop-heading">A Brand Direction Grounded in Your Business</h2>
          <p>
            Before we sketch a single mark or select a typeface, we run a structured brand workshop with your key decision-makers so creative direction is anchored in commercial reality.
          </p>
          <div style="margin-top: var(--space-6);">
            <a href="#lets-talk" class="btn btn--primary">Start A Brand Strategy Conversation</a>
          </div>
        </div>

        <div class="workshop-box">
          <h3 style="font-size: var(--text-xl);">What the workshop covers</h3>
          <ul class="workshop-list">
            <li>Company culture &amp; values</li>
            <li>Unique Value Proposition (UVP)</li>
            <li>Target audiences &amp; buyer triggers</li>
            <li>Competitive differentiation</li>
            <li>Commercial &amp; brand KPIs</li>
            <li>The 7-Second Rule clarity test</li>
            <li>Visual &amp; verbal design direction</li>
          </ul>
        </div>
      </div>

      <figure class="brand-book-showcase">
        <img
          src="/assets/images/brand-guidelines-book.jpg"
          alt="Open Conquer 360 Brand Guidelines Book showing logo grid rules, Electric Orchid #DC72F9 palette, and Swiss typography specimens"
          loading="lazy"
          width="1200"
          height="675"
        >
      </figure>
    </div>
  </section>

  <!-- 7. Refresh vs. Rebrand Block -->
  <section class="section section--surface" aria-labelledby="refresh-rebrand-heading">
    <div class="container">
      <span class="eyebrow">Strategic Scope</span>
      <h2 class="section-heading" id="refresh-rebrand-heading">Deciding Between a Refresh and a Rebrand</h2>

      <div class="comparison-grid">
        <article class="comparison-card">
          <h3>Brand Refresh</h3>
          <p>Ideal when your core positioning and equity are strong, but your visual execution feels dated or inconsistent.</p>
          <ul>
            <li>Modernized typography, color hierarchy, and UI tokens</li>
            <li>Refined messaging clarity without abandoning brand equity</li>
            <li>Updated sales decks, social templates, and web components</li>
          </ul>
        </article>

        <article class="comparison-card comparison-card--highlight">
          <h3>Full Rebrand</h3>
          <p>Required when entering new markets, merging entities, or outgrowing a legacy identity that limits pricing power.</p>
          <ul>
            <li>Deep audience research and new competitive positioning</li>
            <li>New naming, logo architecture, and visual identity system</li>
            <li>Comprehensive Brand Book and multi-channel rollout plan</li>
          </ul>
        </article>
      </div>
    </div>
  </section>

  <!-- 8. Execution + Trust Badges & Stats -->
  <section class="section" aria-labelledby="execution-heading">
    <div class="container">
      <div class="editorial-2col" style="align-items: center;">
        <div>
          <span class="eyebrow">From Identity to Pipeline</span>
          <h2 class="section-heading" id="execution-heading">Strategy Before Identity, With a Path to Execution</h2>
        </div>
        <div>
          <p>
            Every brand system we create is built to transition seamlessly into high-converting websites, paid campaigns, and search-optimized content—so your new identity immediately drives pipeline.
          </p>
          <a href="/#agency-story" class="btn btn--dark">See All Our Work</a>
        </div>
      </div>

      <div class="trust-strip">
        <div class="trust-badges" aria-label="Agency Ratings and Partnerships">
          <div class="trust-badge">Clutch Top Agency</div>
          <div class="trust-badge">Semrush Partner</div>
          <div class="trust-badge">GoodFirms Verified</div>
          <div class="trust-badge">Google Partner</div>
        </div>

        <div class="agency-stats">
          <div>
            <div class="agency-stat__num">15+</div>
            <div class="agency-stat__label">Years in Business</div>
          </div>
          <div>
            <div class="agency-stat__num">450+</div>
            <div class="agency-stat__label">Projects Launched</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <?php
  // 9. Branding Lead Capture Form (#lets-talk)
  $formHeading = "Let's Define What Comes Next for Your Brand";
  $formSubcopy = 'Tell us where your brand stands today and where you want to take it. Our brand directors will prepare a tailored workshop and identity roadmap.';
  $formDefaultService = 'Branding & Visual Identity';
  require __DIR__ . '/includes/contact-form.php';
  ?>
</main>

<?php require __DIR__ . '/includes/footer.php'; ?>
