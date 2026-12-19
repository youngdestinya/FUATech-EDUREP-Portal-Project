<?php
/**
 * FUATech Server-Side SEO, Open Graph, Twitter/X Card, LinkedIn & WhatsApp Pre-Renderer
 * Handles /news/<slug> via .htaccess so Facebook, X/Twitter, LinkedIn, WhatsApp,
 * Telegram, and Googlebot receive 100% article-specific <head> social share image metadata on first byte.
 */

declare(strict_types=1);

$siteRoot = dirname(__DIR__);
$indexPath = $siteRoot . '/index.html';
$storePath = __DIR__ . '/data/cms-store.json';
$host = $_SERVER['HTTP_HOST'] ?? 'fuatech.truststack.ng';
$scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'https';
$baseUrl   = $scheme . '://' . $host;

if (!file_exists($indexPath)) {
    http_response_code(404);
    echo 'Portal entry not found.';
    exit;
}

$html = (string)file_get_contents($indexPath);
$slug = trim((string)($_GET['slug'] ?? ''));

$posts = [];
if (file_exists($storePath)) {
    $decoded = json_decode((string)@file_get_contents($storePath), true);
    if (is_array($decoded) && !empty($decoded['posts']) && is_array($decoded['posts'])) {
        $posts = $decoded['posts'];
    }
}
if (empty($posts) && !str_contains($host, 'portal')) {
    $ctx = stream_context_create(['http' => ['timeout' => 3]]);
    $remoteRaw = @file_get_contents('https://fuatechportal.truststack.ng/api/cms.php', false, $ctx);
    if ($remoteRaw !== false) {
        $remoteDecoded = json_decode($remoteRaw, true);
        if (is_array($remoteDecoded) && !empty($remoteDecoded['posts']) && is_array($remoteDecoded['posts'])) {
            $posts = $remoteDecoded['posts'];
        }
    }
}

$article = null;
foreach ($posts as $p) {
    if (!is_array($p)) continue;
    $pSlug = (string)($p['slug'] ?? '');
    $pId   = (string)($p['id'] ?? '');
    if ($slug !== '' && ($pSlug === $slug || $pId === $slug)) {
        $article = $p;
        break;
    }
}

if ($article !== null) {
    $esc = static fn(string $s): string => htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

    $rawTitle = trim((string)($article['seoTitle'] ?? ''));
    if ($rawTitle === '') {
        $rawTitle = (string)($article['title'] ?? 'Official News') . ' | FUATech Obio Akpa';
    }
    $rawDesc = trim((string)($article['seoDescription'] ?? $article['excerpt'] ?? 'Official dispatch from Federal University of Agriculture and Technology, Obio Akpa.'));
    $cat     = (string)($article['category'] ?? 'University News');
    $author  = (string)($article['author'] ?? 'FUATech PR & Media');
    $canonical = $baseUrl . '/news/' . rawurlencode((string)($article['slug'] ?? $slug));
    $rawImg = trim((string)($article['image'] ?? ''));
    if ($rawImg === '' || str_starts_with($rawImg, 'data:')) {
        $ogImage = $baseUrl . '/og-fuatech-share.jpg';
    } elseif (str_starts_with($rawImg, '/')) {
        $ogImage = $baseUrl . $rawImg;
    } else {
        $ogImage = $rawImg;
    }
    $imgType = str_ends_with(strtolower($ogImage), '.png') ? 'image/png' : (str_ends_with(strtolower($ogImage), '.webp') ? 'image/webp' : 'image/jpeg');
    $pubIso = (string)($article['dateIso'] ?? date('Y-m-d'));
    if (!str_contains($pubIso, 'T')) $pubIso .= 'T08:00:00+01:00';
    $modIso = (string)($article['updatedAt'] ?? $pubIso);

    $jsonLd = [
        [
            '@context' => 'https://schema.org',
            '@type' => 'NewsArticle',
            'mainEntityOfPage' => ['@type' => 'WebPage', '@id' => $canonical],
            'headline' => (string)($article['title'] ?? $rawTitle),
            'description' => $rawDesc,
            'image' => [$ogImage],
            'datePublished' => $pubIso,
            'dateModified' => $modIso,
            'articleSection' => $cat,
            'inLanguage' => 'en-NG',
            'author' => ['@type' => 'Organization', 'name' => $author, 'url' => $baseUrl . '/media'],
            'publisher' => [
                '@type' => 'CollegeOrUniversity',
                'name' => 'Federal University of Agriculture and Technology, Obio Akpa',
                'logo' => ['@type' => 'ImageObject', 'url' => $baseUrl . '/fuatech-logo.png'],
            ],
        ],
    ];

    $seoBlock = "\n    <!-- FUATech Server-Side Social Share Image SEO (Facebook, X, LinkedIn, WhatsApp) -->\n"
        . '    <title>' . $esc($rawTitle) . "</title>\n"
        . '    <meta name="description" content="' . $esc($rawDesc) . "\" />\n"
        . '    <link rel="canonical" href="' . $esc($canonical) . "\" />\n"
        . '    <link rel="image_src" href="' . $esc($ogImage) . "\" />\n"
        . '    <meta property="og:type" content="article" />' . "\n"
        . '    <meta property="og:locale" content="en_NG" />' . "\n"
        . '    <meta property="og:site_name" content="Federal University of Agriculture and Technology (FUATech)" />' . "\n"
        . '    <meta property="og:title" content="' . $esc($rawTitle) . "\" />\n"
        . '    <meta property="og:description" content="' . $esc($rawDesc) . "\" />\n"
        . '    <meta property="og:url" content="' . $esc($canonical) . "\" />\n"
        . '    <meta property="og:image" content="' . $esc($ogImage) . "\" />\n"
        . '    <meta property="og:image:secure_url" content="' . $esc($ogImage) . "\" />\n"
        . '    <meta property="og:image:type" content="' . $esc($imgType) . "\" />\n"
        . '    <meta property="og:image:width" content="1200" />' . "\n"
        . '    <meta property="og:image:height" content="630" />' . "\n"
        . '    <meta property="og:image:alt" content="' . $esc($rawTitle) . "\" />\n"
        . '    <meta property="article:published_time" content="' . $esc($pubIso) . "\" />\n"
        . '    <meta property="article:modified_time" content="' . $esc($modIso) . "\" />\n"
        . '    <meta property="article:section" content="' . $esc($cat) . "\" />\n"
        . '    <meta property="article:author" content="' . $esc($author) . "\" />\n"
        . '    <meta name="twitter:card" content="summary_large_image" />' . "\n"
        . '    <meta name="twitter:site" content="@FUATechSocial" />' . "\n"
        . '    <meta name="twitter:creator" content="@FUATechSocial" />' . "\n"
        . '    <meta name="twitter:title" content="' . $esc($rawTitle) . "\" />\n"
        . '    <meta name="twitter:description" content="' . $esc($rawDesc) . "\" />\n"
        . '    <meta name="twitter:image" content="' . $esc($ogImage) . "\" />\n"
        . '    <meta name="twitter:image:alt" content="' . $esc($rawTitle) . "\" />\n"
        . '    <script type="application/ld+json">' . json_encode($jsonLd, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . "</script>\n";

    $html = (string)preg_replace('#<title>.*?</title>#is', '', $html);
    $html = (string)preg_replace('#<link\s+rel=["\'](?:canonical|image_src)["\'][^>]*>#is', '', $html);
    $html = (string)preg_replace('#<meta\s+(?:name|property)=["\'](?:description|og:[^"\']+|twitter:[^"\']+|article:[^"\']+)["\'][^>]*>#is', '', $html);
    $html = str_replace('</head>', $seoBlock . '  </head>', $html);
}

header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-cache, must-revalidate');
echo $html;
