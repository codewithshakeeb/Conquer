<?php
/**
 * Conquer 360 — Reusable Lead Capture Form Partial (#lets-talk)
 *
 * Expected optional variables:
 * - $formHeading (string)
 * - $formSubcopy (string)
 * - $formDefaultService (string)
 */
$formHeading = $formHeading ?? "Let's Talk.";
$formSubcopy = $formSubcopy ?? 'Tell us about your growth goals, timeline, and what you are building next. Our senior strategists respond within one business day.';
$formDefaultService = $formDefaultService ?? 'Web Design & Development';
?>
<section class="section lead-section" id="lets-talk" aria-labelledby="lets-talk-heading">
  <div class="container lead-grid">
    <div>
      <span class="eyebrow">Start Your Project</span>
      <h2 class="section-heading" id="lets-talk-heading"><?= htmlspecialchars($formHeading, ENT_QUOTES, 'UTF-8') ?></h2>
      <p class="section-lead"><?= htmlspecialchars($formSubcopy, ENT_QUOTES, 'UTF-8') ?></p>

      <div class="lead-meta">
        <div class="lead-meta__item">
          <span class="lead-meta__dot" aria-hidden="true"></span>
          <span><strong>Direct Senior Access:</strong> Work directly with our brand strategists, architects, and lead engineers.</span>
        </div>
        <div class="lead-meta__item">
          <span class="lead-meta__dot" aria-hidden="true"></span>
          <span><strong>Actionable Proposal:</strong> Receive a tailored roadmap, scope breakdown, and investment range.</span>
        </div>
        <div class="lead-meta__item">
          <span class="lead-meta__dot" aria-hidden="true"></span>
          <span><strong>Zero Lock-In:</strong> Transparent milestones built around measurable conversion KPIs.</span>
        </div>
      </div>
    </div>

    <div class="lead-form-card">
      <form class="lead-form lead-form--2col" id="conquer-lead-form" action="/api/submit-lead.php" method="POST" novalidate>
        <!-- Honeypot anti-spam field -->
        <div class="form-honeypot" aria-hidden="true">
          <label for="website_url">Leave this field empty</label>
          <input type="text" id="website_url" name="website_url" tabindex="-1" autocomplete="off">
        </div>

        <div class="form-field">
          <label class="form-label" for="lead-name">Full Name *</label>
          <input class="form-input" type="text" id="lead-name" name="name" required autocomplete="name" placeholder="Alex Morgan">
          <span class="form-error" data-error-for="name" aria-live="polite"></span>
        </div>

        <div class="form-field">
          <label class="form-label" for="lead-email">Work Email *</label>
          <input class="form-input" type="email" id="lead-email" name="email" required autocomplete="email" placeholder="alex@company.com">
          <span class="form-error" data-error-for="email" aria-live="polite"></span>
        </div>

        <div class="form-field">
          <label class="form-label" for="lead-company">Company / Organization</label>
          <input class="form-input" type="text" id="lead-company" name="company" autocomplete="organization" placeholder="Acme Corp">
          <span class="form-error" data-error-for="company" aria-live="polite"></span>
        </div>

        <div class="form-field">
          <label class="form-label" for="lead-service">Primary Interest *</label>
          <select class="form-select" id="lead-service" name="service" required>
            <?php
            $services = [
                'Web Design & Development',
                'Branding & Visual Identity',
                'SEO & AI Search (GEO)',
                'Digital Marketing & Paid Media',
                'E-Commerce Architecture',
            ];
            foreach ($services as $option):
                $selected = ($option === $formDefaultService) ? 'selected' : '';
            ?>
              <option value="<?= htmlspecialchars($option, ENT_QUOTES, 'UTF-8') ?>" <?= $selected ?>>
                <?= htmlspecialchars($option, ENT_QUOTES, 'UTF-8') ?>
              </option>
            <?php endforeach; ?>
          </select>
          <span class="form-error" data-error-for="service" aria-live="polite"></span>
        </div>

        <div class="form-field form-field--full">
          <label class="form-label" for="lead-message">Project Goals &amp; Timeline *</label>
          <textarea class="form-textarea" id="lead-message" name="message" rows="4" required placeholder="Tell us about your business goals, target audience, and timeline..."></textarea>
          <span class="form-error" data-error-for="message" aria-live="polite"></span>
        </div>

        <div class="form-field form-field--full">
          <button type="submit" class="btn btn--primary" id="lead-submit-btn">
            Send Proposal Request
          </button>
        </div>

        <div class="form-status" id="lead-form-status" role="status" aria-live="polite"></div>
      </form>
    </div>
  </div>
</section>
