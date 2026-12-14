<?php
/**
 * Conquer 360 — Sticky Header & Mobile Drawer Partial
 *
 * Expected optional variable:
 * - $activeNav (string) e.g. 'home', 'branding'
 */
$activeNav = $activeNav ?? '';
$isServicePage = in_array($activeNav, ['branding', 'web-design', 'ecommerce', 'development', 'digital-marketing', 'social-media'], true);
?>
<header class="site-header" id="site-header">
  <div class="container site-header__inner">
    <a href="/" class="brand-logo" aria-label="Conquer 360 Home">
      <span class="brand-logo__mark" aria-hidden="true">360</span>
      <span>CONQUER 360</span>
    </a>

    <nav class="primary-nav" aria-label="Primary Navigation">
      <ul class="primary-nav__list">
        <li>
          <a href="/#agency-story" class="primary-nav__link">About</a>
        </li>
        <li class="nav-dropdown" data-dropdown>
          <button
            type="button"
            class="primary-nav__trigger"
            aria-expanded="false"
            aria-controls="services-dropdown-menu"
            data-dropdown-trigger
            <?= $isServicePage ? 'aria-current="true"' : '' ?>
          >
            Services
            <svg class="primary-nav__chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <div class="nav-dropdown__menu" id="services-dropdown-menu" role="menu">
            <a href="/services/branding-agency/" class="nav-dropdown__item" role="menuitem" <?= $activeNav === 'branding' ? 'aria-current="page"' : '' ?>>
              <span class="nav-dropdown__title">
                Branding
                <span class="nav-dropdown__badge">Core</span>
              </span>
              <span class="nav-dropdown__desc">Positioning, visual identity, and brand systems.</span>
            </a>
            <a href="/#services-overview" class="nav-dropdown__item" role="menuitem">
              <span class="nav-dropdown__title">Web Design</span>
              <span class="nav-dropdown__desc">High-converting custom UI/UX and corporate sites.</span>
            </a>
            <a href="/#services-overview" class="nav-dropdown__item" role="menuitem">
              <span class="nav-dropdown__title">E-Commerce</span>
              <span class="nav-dropdown__desc">Scalable storefronts engineered for conversion.</span>
            </a>
            <a href="/#process-accordion" class="nav-dropdown__item" role="menuitem">
              <span class="nav-dropdown__title">Development</span>
              <span class="nav-dropdown__desc">Clean, fast, zero-bloat web engineering.</span>
            </a>
            <a href="/#digital-marketing" class="nav-dropdown__item" role="menuitem">
              <span class="nav-dropdown__title">Digital Marketing</span>
              <span class="nav-dropdown__desc">SEO, AI Search (GEO), PPC &amp; CRO pipelines.</span>
            </a>
            <a href="/#digital-marketing" class="nav-dropdown__item" role="menuitem">
              <span class="nav-dropdown__title">Social Media</span>
              <span class="nav-dropdown__desc">Campaign creative and multi-channel growth.</span>
            </a>
          </div>
        </li>
        <li><a href="/#partners-clients" class="primary-nav__link">Clients</a></li>
        <li><a href="/#why-conquer" class="primary-nav__link">Industries</a></li>
        <li><a href="/#agency-story" class="primary-nav__link">Work</a></li>
        <li><a href="/#results-metrics" class="primary-nav__link">Insights</a></li>
        <li><a href="#lets-talk" class="primary-nav__link">Contact</a></li>
      </ul>
    </nav>

    <div class="site-header__actions">
      <a href="#lets-talk" class="btn btn--primary btn--sm header-cta-desktop">Let's Talk</a>
      <button
        type="button"
        class="mobile-toggle"
        aria-label="Open navigation menu"
        aria-expanded="false"
        aria-controls="mobile-drawer"
        data-mobile-open
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      </button>
    </div>
  </div>
</header>

<!-- Mobile Navigation Drawer -->
<div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
  <div class="mobile-drawer__backdrop" data-mobile-close></div>
  <div class="mobile-drawer__panel" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
    <div class="mobile-drawer__header">
      <a href="/" class="brand-logo">
        <span class="brand-logo__mark" aria-hidden="true">360</span>
        <span>CONQUER 360</span>
      </a>
      <button type="button" class="mobile-toggle" aria-label="Close navigation menu" data-mobile-close>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      </button>
    </div>

    <nav class="mobile-drawer__nav" aria-label="Mobile Primary Navigation">
      <a href="/#agency-story" class="mobile-drawer__link" data-mobile-close>About</a>
      <div>
        <span class="mobile-drawer__link">Services</span>
        <div class="mobile-drawer__sublinks">
          <a href="/services/branding-agency/" class="mobile-drawer__sublink" <?= $activeNav === 'branding' ? 'aria-current="page"' : '' ?>>Branding Agency</a>
          <a href="/#services-overview" class="mobile-drawer__sublink" data-mobile-close>Web Design</a>
          <a href="/#services-overview" class="mobile-drawer__sublink" data-mobile-close>E-Commerce</a>
          <a href="/#process-accordion" class="mobile-drawer__sublink" data-mobile-close>Development</a>
          <a href="/#digital-marketing" class="mobile-drawer__sublink" data-mobile-close>Digital Marketing</a>
          <a href="/#digital-marketing" class="mobile-drawer__sublink" data-mobile-close>Social Media</a>
        </div>
      </div>
      <a href="/#partners-clients" class="mobile-drawer__link" data-mobile-close>Clients</a>
      <a href="/#why-conquer" class="mobile-drawer__link" data-mobile-close>Industries</a>
      <a href="/#agency-story" class="mobile-drawer__link" data-mobile-close>Work</a>
      <a href="/#results-metrics" class="mobile-drawer__link" data-mobile-close>Insights</a>
      <a href="#lets-talk" class="mobile-drawer__link" data-mobile-close>Contact</a>
    </nav>

    <a href="#lets-talk" class="btn btn--primary" data-mobile-close>Let's Talk</a>
  </div>
</div>
