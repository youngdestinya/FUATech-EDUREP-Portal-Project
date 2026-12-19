<?php
/**
 * FUATech Editorial CMS Live Publishing REST API
 * Hosted at: /api/cms.php
 *
 * GET  /api/cms.php        -> Fetch live published & editorial CMS store (JSON)
 * POST /api/cms.php        -> Save posts, categories, media, or users to live server (authenticated)
 * GET  /api/cms.php?ping=1 -> Health check for CMS Studio Live Sync indicator
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('X-Content-Type-Options: nosniff');

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && preg_match('#^https?://(fuatechportal\.truststack\.ng|fuatech\.truststack\.ng|fuatech\.edu\.ng|www\.fuatech\.edu\.ng|eportal\.fuatech\.edu\.ng|localhost(:\d+)?|127\.0\.0\.1(:\d+)?)$#i', $origin)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
}
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, X-FUATECH-CMS-User, X-FUATECH-CMS-Key, Authorization');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$dataDir = __DIR__ . '/data';
$storeFile = $dataDir . '/cms-store.json';

if (!is_dir($dataDir)) {
    @mkdir($dataDir, 0755, true);
}

$dataHtaccess = $dataDir . '/.htaccess';
if (!file_exists($dataHtaccess)) {
    @file_put_contents($dataHtaccess, "Options -Indexes\n<FilesMatch \"\\.(json|bak|log)$\">\n  Require all denied\n</FilesMatch>\n");
}

function fua_json_out(array $payload, int $status = 200): void {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function fua_read_store(string $storeFile): array {
    $empty = [
        'version' => 2,
        'initialized' => false,
        'updatedAt' => null,
        'updatedBy' => null,
        'posts' => null,
        'categories' => null,
        'media' => null,
        'users' => null,
        'announcement' => null,
    ];
    if (!file_exists($storeFile)) return $empty;
    $raw = @file_get_contents($storeFile);
    if ($raw === false || trim($raw) === '') return $empty;
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : $empty;
}

function fua_verify_publisher(string $user, string $key, array $store): ?array {
    $u = strtolower(trim($user));
    $k = trim($key);
    if ($u === '' || $k === '') return null;

    // 1. Primary Publishing User: FUATech PR/Media
    $prAliases = ['pr.media@fuatech.edu.ng', 'pr@fuatech.edu.ng', 'media@fuatech.edu.ng', 'fuatech pr/media'];
    if (in_array($u, $prAliases, true) && ($k === 'FUATechPr@2026!' || $k === 'FUATechCms@2026!')) {
        return ['name' => 'FUATech PR & Media', 'email' => 'pr.media@fuatech.edu.ng', 'role' => 'Publishing User — Public Relations & Media'];
    }

    // 2. Authorised Editorial Officers
    $editorialEmails = ['cms@fuatech.edu.ng', 'editor@fuatech.edu.ng', 'contact@fuatech.edu.ng', 'registrar@fuatech.edu.ng'];
    if (in_array($u, $editorialEmails, true) && $k === 'FUATechCms@2026!') {
        return ['name' => 'FUATech Editorial Officer', 'email' => $u, 'role' => 'Authorised Editorial & Public Affairs Officer'];
    }

    // 3. Global Administrator Overrides
    $globalAdmins = [
        'admin@fuatech.edu.ng' => ['pass' => '500908#Major', 'name' => 'FUATech Chief CMS Administrator'],
        'youngdestinya@fuatech.edu.ng' => ['pass' => '500908#Major', 'name' => 'System Architect (Global Admin)'],
    ];
    if (isset($globalAdmins[$u]) && $globalAdmins[$u]['pass'] === $k) {
        return ['name' => $globalAdmins[$u]['name'], 'email' => $u, 'role' => 'Global Administrator (CMS Override)'];
    }

    // 4. Custom Publishing Users created inside CMS Studio
    if (!empty($store['users']) && is_array($store['users'])) {
        foreach ($store['users'] as $cu) {
            if (!is_array($cu)) continue;
            $cuEmail = strtolower(trim((string)($cu['email'] ?? '')));
            $cuName  = strtolower(trim((string)($cu['name'] ?? '')));
            $cuPass  = trim((string)($cu['passcode'] ?? ''));
            $cuActive = ($cu['status'] ?? 'Active') === 'Active';
            if ($cuActive && $cuPass !== '' && $k === $cuPass && ($u === $cuEmail || $u === $cuName)) {
                return [
                    'name' => (string)($cu['name'] ?? $cuEmail),
                    'email' => (string)($cu['email'] ?? $u),
                    'role' => (string)($cu['role'] ?? 'Publishing User'),
                ];
            }
        }
    }

    return null;
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    if (isset($_GET['ping'])) {
        fua_json_out([
            'ok' => true,
            'service' => 'FUATech Editorial CMS Live Publishing API',
            'version' => 2,
            'writable' => is_writable($dataDir),
            'serverTime' => gmdate('c'),
        ]);
    }

    $store = fua_read_store($storeFile);
    $publicUsers = null;
    if (is_array($store['users'])) {
        $publicUsers = array_map(static function ($u) {
            if (!is_array($u)) return $u;
            unset($u['passcode']);
            return $u;
        }, $store['users']);
    }

    fua_json_out([
        'ok' => true,
        'version' => $store['version'] ?? 2,
        'initialized' => (bool)($store['initialized'] ?? false),
        'updatedAt' => $store['updatedAt'] ?? null,
        'updatedBy' => $store['updatedBy'] ?? null,
        'posts' => $store['posts'] ?? null,
        'categories' => $store['categories'] ?? null,
        'media' => $store['media'] ?? null,
        'users' => $publicUsers,
        'announcement' => $store['announcement'] ?? null,
    ]);
}

if ($method === 'POST') {
    $rawBody = file_get_contents('php://input');
    if ($rawBody === false || trim($rawBody) === '') {
        fua_json_out(['ok' => false, 'error' => 'Empty request body.'], 400);
    }
    if (strlen($rawBody) > 15 * 1024 * 1024) {
        fua_json_out(['ok' => false, 'error' => 'Payload exceeds 15MB limit. Upload images via /api/upload.php.'], 413);
    }

    $body = json_decode($rawBody, true);
    if (!is_array($body)) {
        fua_json_out(['ok' => false, 'error' => 'Invalid JSON payload.'], 400);
    }

    $store = fua_read_store($storeFile);

    $authUser = (string)($_SERVER['HTTP_X_FUATECH_CMS_USER'] ?? ($body['auth']['user'] ?? ''));
    $authKey  = (string)($_SERVER['HTTP_X_FUATECH_CMS_KEY'] ?? ($body['auth']['key'] ?? ''));
    $actor = fua_verify_publisher($authUser, $authKey, $store);

    if ($actor === null) {
        fua_json_out(['ok' => false, 'error' => 'Unauthorized: valid FUATech CMS publishing credentials required.'], 401);
    }

    $existingPassById = [];
    if (is_array($store['users'])) {
        foreach ($store['users'] as $eu) {
            if (is_array($eu) && !empty($eu['id']) && !empty($eu['passcode'])) {
                $existingPassById[(string)$eu['id']] = (string)$eu['passcode'];
            }
        }
    }

    if (array_key_exists('posts', $body) && is_array($body['posts'])) {
        $store['posts'] = array_values($body['posts']);
    }
    if (array_key_exists('categories', $body) && is_array($body['categories'])) {
        $store['categories'] = array_values($body['categories']);
    }
    if (array_key_exists('media', $body) && is_array($body['media'])) {
        $store['media'] = array_values($body['media']);
    }
    if (array_key_exists('users', $body) && is_array($body['users'])) {
        $mergedUsers = [];
        foreach ($body['users'] as $u) {
            if (!is_array($u)) continue;
            $uid = (string)($u['id'] ?? '');
            if (empty($u['passcode']) && $uid !== '' && isset($existingPassById[$uid])) {
                $u['passcode'] = $existingPassById[$uid];
            }
            $mergedUsers[] = $u;
        }
        $store['users'] = $mergedUsers;
    }
    if (array_key_exists('announcement', $body) && is_array($body['announcement'])) {
        $store['announcement'] = [
            'enabled' => (bool)($body['announcement']['enabled'] ?? true),
            'text' => trim((string)($body['announcement']['text'] ?? '')),
            'hasLink' => (bool)($body['announcement']['hasLink'] ?? false),
            'linkUrl' => trim((string)($body['announcement']['linkUrl'] ?? '')),
            'linkLabel' => trim((string)($body['announcement']['linkLabel'] ?? '')),
            'updatedAt' => (string)($body['announcement']['updatedAt'] ?? gmdate('d M Y')),
        ];
    }

    $store['version'] = 2;
    $store['initialized'] = true;
    $store['updatedAt'] = gmdate('c');
    $store['updatedBy'] = $actor['name'] . ' (' . $actor['email'] . ')';

    if (file_exists($storeFile)) {
        @copy($storeFile, $dataDir . '/cms-store.bak.json');
    }
    $encoded = json_encode($store, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    $tmpFile = $storeFile . '.tmp.' . getmypid();
    $written = @file_put_contents($tmpFile, $encoded, LOCK_EX);
    if ($written === false || !@rename($tmpFile, $storeFile)) {
        @unlink($tmpFile);
        fua_json_out(['ok' => false, 'error' => 'Failed to write live CMS store. Check /api/data permissions (755).'], 500);
    }

    // Automatically synchronize published news articles into /sitemap.xml
    $sitemapSynced = false;
    $sitemapFile = dirname(__DIR__) . '/sitemap.xml';
    if (is_array($store['posts']) && file_exists($sitemapFile) && is_writable($sitemapFile)) {
        $sm = (string)@file_get_contents($sitemapFile);
        $xmlBlock = "  <!-- FUATECH-CMS-NEWS-START -->\n";
        foreach ($store['posts'] as $sp) {
            if (!is_array($sp)) continue;
            if (($sp['status'] ?? 'published') !== 'published') continue;
            if (str_contains(strtolower((string)($sp['robots'] ?? '')), 'noindex')) continue;
            $sSlug = trim((string)($sp['slug'] ?? ($sp['id'] ?? '')));
            if ($sSlug === '') continue;
            $lastmod = substr((string)($sp['updatedAt'] ?? ($sp['dateIso'] ?? date('Y-m-d'))), 0, 10);
            $loc = 'https://fuatechportal.truststack.ng/news/' . rawurlencode($sSlug);
            $xmlBlock .= "  <url>\n"
                . "    <loc>" . htmlspecialchars($loc, ENT_XML1, 'UTF-8') . "</loc>\n"
                . "    <lastmod>" . htmlspecialchars($lastmod, ENT_XML1, 'UTF-8') . "</lastmod>\n"
                . "    <changefreq>weekly</changefreq>\n"
                . "    <priority>0.85</priority>\n"
                . "  </url>\n";
        }
        $xmlBlock .= "  <!-- FUATECH-CMS-NEWS-END -->";
        if (str_contains($sm, '<!-- FUATECH-CMS-NEWS-START -->') && str_contains($sm, '<!-- FUATECH-CMS-NEWS-END -->')) {
            $smUpdated = (string)preg_replace('#\s*<!-- FUATECH-CMS-NEWS-START -->.*?<!-- FUATECH-CMS-NEWS-END -->#s', "\n" . $xmlBlock, $sm);
            $sitemapSynced = (@file_put_contents($sitemapFile, $smUpdated, LOCK_EX) !== false);
        } elseif (str_contains($sm, '</urlset>')) {
            $smUpdated = str_replace('</urlset>', $xmlBlock . "\n</urlset>", $sm);
            $sitemapSynced = (@file_put_contents($sitemapFile, $smUpdated, LOCK_EX) !== false);
        }
    }

    fua_json_out([
        'ok' => true,
        'message' => 'Published and synced to live FUATech server.',
        'updatedAt' => $store['updatedAt'],
        'updatedBy' => $store['updatedBy'],
        'postCount' => is_array($store['posts']) ? count($store['posts']) : 0,
        'categoryCount' => is_array($store['categories']) ? count($store['categories']) : 0,
        'sitemapSynced' => $sitemapSynced,
    ]);
}

fua_json_out(['ok' => false, 'error' => 'Method not allowed.'], 405);
