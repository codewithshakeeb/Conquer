<?php
/**
 * Conquer 360 — Reusable HTML <head> Partial
 *
 * Expected optional variables from page template:
 * - $pageTitle (string)
 * - $pageDescription (string)
 * - $canonicalPath (string) e.g. '/' or '/services/branding-agency/'
 * - $schemaJson (array) Optional JSON-LD schema array
 */

$siteName = 'Conquer 360';
$siteUrl = 'https://conquer-360.com';
$pageTitle = $pageTitle ?? 'Conquer 360 | Digital Design, Branding & Marketing Agency';
$pageDescription = $pageDescription ?? 'Conquer 360 is a full-service digital design, branding, custom web development, and performance marketing agency built for measurable growth.';
$canonicalPath = $canonicalPath ?? '/';
$canonicalUrl = $siteUrl . $canonicalPath;

$defaultSchema = [
    '@context' => 'https://schema.org',
    '@type' => 'ProfessionalService',
    'name' => $siteName,
    'url' => $siteUrl,
    'description' => $pageDescription,
    'areaServed' => 'Global',
    'serviceType' => ['Brand Strategy', 'Web Design', 'Web Development', 'SEO', 'Digital Marketing'],
];

$schemaData = $schemaJson ?? $defaultSchema;
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= htmlspecialchars($pageTitle, ENT_QUOTES, 'UTF-8') ?></title>
  <meta name="description" content="<?= htmlspecialchars($pageDescription, ENT_QUOTES, 'UTF-8') ?>">
  <link rel="canonical" href="<?= htmlspecialchars($canonicalUrl, ENT_QUOTES, 'UTF-8') ?>">

  <!-- OpenGraph -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="<?= htmlspecialchars($siteName, ENT_QUOTES, 'UTF-8') ?>">
  <meta property="og:title" content="<?= htmlspecialchars($pageTitle, ENT_QUOTES, 'UTF-8') ?>">
  <meta property="og:description" content="<?= htmlspecialchars($pageDescription, ENT_QUOTES, 'UTF-8') ?>">
  <meta property="og:url" content="<?= htmlspecialchars($canonicalUrl, ENT_QUOTES, 'UTF-8') ?>">

  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">

  <!-- Stylesheets -->
  <link rel="stylesheet" href="/assets/css/tokens.css">
  <link rel="stylesheet" href="/assets/css/base.css">
  <link rel="stylesheet" href="/assets/css/components.css">
  <link rel="stylesheet" href="/assets/css/pages.css">

  <!-- Structured Data (JSON-LD) -->
  <script type="application/ld+json">
<?= json_encode($schemaData, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT) ?>
  </script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
