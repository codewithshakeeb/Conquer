<?php
/**
 * Conquer 360 — Lead Capture API Endpoint
 * Handles AJAX POST requests from #conquer-lead-form with honeypot & validation.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'ok' => false,
        'message' => 'Method not allowed.',
    ]);
    exit;
}

// Parse JSON or form-encoded payload
$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
if (stripos($contentType, 'application/json') !== false) {
    $raw = file_get_contents('php://input');
    $input = json_decode($raw ?: '{}', true);
    if (!is_array($input)) {
        $input = [];
    }
} else {
    $input = $_POST;
}

// Honeypot check (silent success for bots)
$honeypot = trim((string)($input['website_url'] ?? ''));
if ($honeypot !== '') {
    echo json_encode([
        'ok' => true,
        'message' => 'Thank you! Your proposal request has been received.',
    ]);
    exit;
}

$name = trim((string)($input['name'] ?? ''));
$email = trim((string)($input['email'] ?? ''));
$company = trim((string)($input['company'] ?? ''));
$service = trim((string)($input['service'] ?? ''));
$message = trim((string)($input['message'] ?? ''));

$errors = [];

if (mb_strlen($name) < 2) {
    $errors['name'] = 'Please enter your full name (at least 2 characters).';
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Please enter a valid work email address.';
}

if ($service === '') {
    $errors['service'] = 'Please select a primary area of interest.';
}

if (mb_strlen($message) < 10) {
    $errors['message'] = 'Please share a brief overview of your project (at least 10 characters).';
}

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode([
        'ok' => false,
        'message' => 'Please review the highlighted fields and try again.',
        'errors' => $errors,
    ]);
    exit;
}

// Attempt mail dispatch on configured cPanel/SMTP hosts; gracefully succeed in local/dev
$to = 'hello@conquer-360.com';
$subject = sprintf('[Conquer 360 Lead] %s — %s', $service, $name);
$body = sprintf(
    "New Proposal Request\n\nName: %s\nEmail: %s\nCompany: %s\nService: %s\n\nProject Details:\n%s\n",
    $name,
    $email,
    $company !== '' ? $company : 'Not provided',
    $service,
    $message
);

$headers = [
    'From: Conquer 360 <noreply@conquer-360.com>',
    'Reply-To: ' . str_replace(["\r", "\n"], '', $email),
    'Content-Type: text/plain; charset=UTF-8',
];

@mail($to, $subject, $body, implode("\r\n", $headers));

echo json_encode([
    'ok' => true,
    'message' => sprintf('Thanks, %s! Your proposal request for %s has been received. A senior strategist will reach out within 1 business day.', htmlspecialchars($name, ENT_QUOTES, 'UTF-8'), htmlspecialchars($service, ENT_QUOTES, 'UTF-8')),
]);
