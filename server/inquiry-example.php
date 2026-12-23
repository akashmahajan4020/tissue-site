<?php
/**
 * Optional Server-Side Inquiry Handler Example (PHP 8.1+ / WAMP / Apache)
 *
 * IMPORTANT:
 * - This script is provided as a reference integration point only.
 * - Configure RELAX_INQUIRY_RECIPIENT and mail transport (e.g., SMTP via PHPMailer)
 *   in your server environment before deploying this file to a public webroot.
 * - Point VITE_INQUIRY_ENDPOINT in your .env file to the deployed URL of this handler.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed. Use POST.']);
    exit;
}

$recipient = getenv('RELAX_INQUIRY_RECIPIENT') ?: '';
if ($recipient === '' || !filter_var($recipient, FILTER_VALIDATE_EMAIL)) {
    http_response_code(503);
    echo json_encode([
        'ok' => false,
        'message' => 'Inquiry delivery is not yet configured on the server. Set RELAX_INQUIRY_RECIPIENT and SMTP credentials.',
    ]);
    exit;
}

$raw = file_get_contents('php://input');
$payload = json_decode($raw ?: '', true);
if (!is_array($payload)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => 'Invalid JSON payload.']);
    exit;
}

// Honeypot spam check (must remain empty for human visitors)
if (!empty($payload['website'])) {
    http_response_code(200);
    echo json_encode(['ok' => true, 'message' => 'Inquiry received.']);
    exit;
}

$required = ['fullName', 'companyName', 'email', 'phone', 'productCategory'];
foreach ($required as $field) {
    if (!isset($payload[$field]) || trim((string) $payload[$field]) === '') {
        http_response_code(422);
        echo json_encode(['ok' => false, 'message' => "Missing required field: {$field}"]);
        exit;
    }
}

$email = filter_var(trim((string) $payload['email']), FILTER_VALIDATE_EMAIL);
if (!$email) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Please provide a valid business email address.']);
    exit;
}

$clean = static fn(string $key): string => trim(strip_tags((string) ($payload[$key] ?? '')));

$subject = 'New Relax B2B Quote Inquiry — ' . $clean('companyName');
$body = implode("\n", [
    'Full Name: ' . $clean('fullName'),
    'Company: ' . $clean('companyName'),
    'Email: ' . $email,
    'Phone: ' . $clean('phone'),
    'Product Category: ' . $clean('productCategory'),
    'Estimated Quantity: ' . $clean('quantity'),
    'Packaging / Customization: ' . $clean('packaging'),
    'Delivery Location: ' . $clean('location'),
    'Message:',
    $clean('message'),
]);

// Replace native mail() with authenticated SMTP (e.g., PHPMailer / Symfony Mailer) in production.
$headers = [
    'From: Relax Website <no-reply@' . ($_SERVER['HTTP_HOST'] ?? 'localhost') . '>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=utf-8',
];

$sent = @mail($recipient, $subject, $body, implode("\r\n", $headers));
if (!$sent) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'message' => 'Unable to dispatch email with current server mail configuration. Configure SMTP before going live.',
    ]);
    exit;
}

echo json_encode(['ok' => true, 'message' => 'Thank you. Your inquiry has been received.']);
