<?php
/**
 * FUATech Editorial CMS Live Image Upload Endpoint
 * Hosted at: /api/upload.php
 * Saves uploaded single & gallery images directly to /uploads/cms/ on cPanel.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('X-Content-Type-Options: nosniff');

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && preg_match('#^https?://(fuatechportal\.truststack\.ng|fuatech\.truststack\.ng|fuatech\.edu\.ng|www\.fuatech\.edu\.ng|eportal\.fuatech\.edu\.ng|localhost(:\d+)?|127\.0\.0\.1(:\d+)?)$#i', $origin)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
}
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, X-FUATECH-CMS-User, X-FUATECH-CMS-Key, Authorization');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function fua_upload_out(array $payload, int $status = 200): void {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    fua_upload_out(['ok' => false, 'error' => 'POST required.'], 405);
}

$storeFile = __DIR__ . '/data/cms-store.json';
$store = file_exists($storeFile) ? (json_decode((string)@file_get_contents($storeFile), true) ?: []) : [];

$u = strtolower(trim((string)($_SERVER['HTTP_X_FUATECH_CMS_USER'] ?? ($_POST['authUser'] ?? ''))));
$k = trim((string)($_SERVER['HTTP_X_FUATECH_CMS_KEY'] ?? ($_POST['authKey'] ?? '')));

$authorized = false;
if (in_array($u, ['pr.media@fuatech.edu.ng', 'pr@fuatech.edu.ng', 'media@fuatech.edu.ng', 'fuatech pr/media'], true) && ($k === 'FUATechPr@2026!' || $k === 'FUATechCms@2026!')) {
    $authorized = true;
} elseif (in_array($u, ['cms@fuatech.edu.ng', 'editor@fuatech.edu.ng', 'contact@fuatech.edu.ng', 'registrar@fuatech.edu.ng'], true) && $k === 'FUATechCms@2026!') {
    $authorized = true;
} elseif (($u === 'admin@fuatech.edu.ng' || $u === 'youngdestinya@fuatech.edu.ng') && $k === '500908#Major') {
    $authorized = true;
} elseif (!empty($store['users']) && is_array($store['users'])) {
    foreach ($store['users'] as $cu) {
        if (!is_array($cu)) continue;
        $ce = strtolower(trim((string)($cu['email'] ?? '')));
        $cn = strtolower(trim((string)($cu['name'] ?? '')));
        $cp = trim((string)($cu['passcode'] ?? ''));
        if (($cu['status'] ?? 'Active') === 'Active' && $cp !== '' && $k === $cp && ($u === $ce || $u === $cn)) {
            $authorized = true;
            break;
        }
    }
}

if (!$authorized) {
    fua_upload_out(['ok' => false, 'error' => 'Unauthorized upload request.'], 401);
}

$uploadDir = dirname(__DIR__) . '/uploads/cms';
if (!is_dir($uploadDir)) {
    @mkdir($uploadDir, 0755, true);
}

$upHt = $uploadDir . '/.htaccess';
if (!file_exists($upHt)) {
    @file_put_contents($upHt, "Options -Indexes\n<FilesMatch \"\\.(php|phtml|php3|php4|php5|phar|cgi|pl)$\">\n  Require all denied\n</FilesMatch>\n");
}

$allowedMimes = [
    'image/jpeg' => 'jpg',
    'image/png'  => 'png',
    'image/webp' => 'webp',
    'image/gif'  => 'gif',
];

$maxBytes = 8 * 1024 * 1024;
$binary = null;
$origName = 'fuatech-media';
$mime = '';

if (!empty($_FILES['file']) && ($_FILES['file']['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_OK) {
    $tmpPath = (string)$_FILES['file']['tmp_name'];
    $size = (int)($_FILES['file']['size'] ?? 0);
    if ($size <= 0 || $size > $maxBytes) {
        fua_upload_out(['ok' => false, 'error' => 'Image file must be under 8MB.'], 400);
    }
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mime = (string)$finfo->file($tmpPath);
    $origName = (string)($_FILES['file']['name'] ?? 'fuatech-media');
    $binary = @file_get_contents($tmpPath);
} else {
    $raw = file_get_contents('php://input');
    $json = json_decode((string)$raw, true);
    if (is_array($json) && !empty($json['dataUrl'])) {
        $dataUrl = (string)$json['dataUrl'];
        $origName = (string)($json['filename'] ?? 'fuatech-media');
        if (preg_match('#^data:(image/(?:jpeg|png|webp|gif));base64,(.+)$#i', $dataUrl, $m)) {
            $mime = strtolower($m[1]);
            $binary = base64_decode($m[2], true);
            if ($binary === false || strlen($binary) > $maxBytes) {
                fua_upload_out(['ok' => false, 'error' => 'Invalid or oversized image payload (max 8MB).'], 400);
            }
        }
    }
}

if ($binary === null || $binary === false || !isset($allowedMimes[$mime])) {
    fua_upload_out(['ok' => false, 'error' => 'Unsupported image type. Allowed: JPG, PNG, WebP, GIF.'], 400);
}

$ext = $allowedMimes[$mime];
$safeBase = preg_replace('/[^a-z0-9-]+/i', '-', pathinfo($origName, PATHINFO_FILENAME));
$safeBase = trim((string)$safeBase, '-');
if ($safeBase === '') $safeBase = 'fuatech-photo';
$safeBase = substr(strtolower($safeBase), 0, 40);

$filename = date('Ymd-His') . '-' . $safeBase . '-' . bin2hex(random_bytes(3)) . '.' . $ext;
$target = $uploadDir . '/' . $filename;

if (@file_put_contents($target, $binary, LOCK_EX) === false) {
    fua_upload_out(['ok' => false, 'error' => 'Failed to save uploaded image on server. Check /uploads/cms permissions.'], 500);
}

fua_upload_out([
    'ok' => true,
    'id' => 'media-' . bin2hex(random_bytes(4)),
    'url' => '/uploads/cms/' . $filename,
    'filename' => $filename,
    'name' => $origName,
    'size' => strlen($binary),
    'uploadedAt' => gmdate('c'),
]);
