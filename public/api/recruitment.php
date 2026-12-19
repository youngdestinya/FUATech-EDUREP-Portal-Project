<?php
/**
 * FUATech Staff Recruitment Automated ATS Backend API (v2 — SQLite WAL)
 * Hosted at: /api/recruitment.php
 *
 * Public Endpoints:
 *   GET  ?ping=1                      -> Health, SQLite WAL & SMTP status
 *   POST /api/recruitment.php         -> Submit recruitment application (multipart/form-data)
 *   GET  ?ref=...&email=...           -> Applicant status tracker
 *   GET  ?referee_token=...           -> Load candidate info for confidential referee form
 *   POST ?action=referee_submit       -> Referee submits confidential report (+ optional PDF)
 *
 * Authenticated HR / Registrar / A&PC Endpoints (Bearer Token OR X-FUATECH-CMS-User/Key):
 *   POST ?action=login                -> Authenticate & issue signed HMAC Bearer session token
 *   GET  ?admin=1                     -> List applications + referees + evaluations + analytics
 *   GET  ?download=1&ref=..&file=..   -> Download or inline-preview (&inline=1) vaulted document
 *   GET  ?zip=1&ref=..                -> Download complete candidate dossier ZIP
 *   POST ?action=status               -> Update status + HR note + optional applicant notification
 *   POST ?action=bulk_status          -> Bulk status update + optional batch notification
 *   POST ?action=evaluate             -> Submit/update A&PC 1-5 weighted rubric scorecard
 *   POST ?action=request_referees     -> Send confidential referee links to pending referees
 *   GET  ?action=audit[&ref=..]       -> Audit trail & email delivery logs
 *   GET  ?action=smtp_get             -> Fetch SMTP configuration (masked password)
 *   POST ?action=smtp_save            -> Save SMTP configuration
 *   POST ?action=smtp_test            -> Send a test email using current SMTP configuration
 *   POST ?action=resend_email         -> Resend a previously logged email
 *   GET  ?action=users                -> List HR/A&PC RBAC users
 *   POST ?action=user_save            -> Create/update HR/A&PC user
 *   POST ?action=user_delete          -> Delete HR/A&PC user
 */

declare(strict_types=1);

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

require_once __DIR__ . '/lib/recruitment_screening.php';
require_once __DIR__ . '/lib/recruitment_db.php';
require_once __DIR__ . '/lib/recruitment_mailer.php';

$dataDir = __DIR__ . '/data';
$uploadsBaseDir = $dataDir . '/recruitment-uploads';
$cmsStoreFile = $dataDir . '/cms-store.json';

rec_ensure_vault($dataDir, $uploadsBaseDir);

function rec_json_out(array $payload, int $status = 200): void {
    header('Content-Type: application/json; charset=utf-8');
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function rec_client_ip(): string {
    $ip = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
    return trim(explode(',', (string)$ip)[0]);
}

function rec_make_token(array $user, string $secret): string {
    $payload = [
        'email' => $user['email'],
        'name' => $user['name'],
        'role' => $user['role'],
        'scopeCadre' => $user['scopeCadre'] ?? 'ALL',
        'scopeDepartment' => $user['scopeDepartment'] ?? 'ALL',
        'blindReviewEnforced' => !empty($user['blindReviewEnforced']),
        'exp' => time() + (12 * 3600),
    ];
    $b64 = rtrim(strtr(base64_encode(json_encode($payload)), '+/', '-_'), '=');
    $sig = hash_hmac('sha256', $b64, $secret);
    return $b64 . '.' . $sig;
}

function rec_verify_token(string $token, string $secret): ?array {
    $parts = explode('.', trim($token));
    if (count($parts) !== 2) return null;
    [$b64, $sig] = $parts;
    $expected = hash_hmac('sha256', $b64, $secret);
    if (!hash_equals($expected, $sig)) return null;
    $raw = base64_decode(strtr($b64, '-_', '+/'), true);
    if ($raw === false) return null;
    $data = json_decode($raw, true);
    if (!is_array($data) || ($data['exp'] ?? 0) < time()) return null;
    return $data;
}

function rec_authenticate_credentials(PDO $pdo, string $emailInput, string $passInput, string $cmsStoreFile): ?array {
    $u = strtolower(trim($emailInput));
    $k = trim($passInput);
    if ($u === '' || $k === '') return null;

    // 1. Check SQLite hr_users table (bcrypt password_verify)
    $stmt = $pdo->prepare("SELECT * FROM hr_users WHERE lower(email) = :email AND status = 'Active' LIMIT 1");
    $stmt->execute([':email' => $u]);
    $row = $stmt->fetch();
    if ($row && password_verify($k, (string)$row['password_hash'])) {
        return [
            'email' => (string)$row['email'],
            'name' => (string)$row['name'],
            'role' => (string)$row['role'],
            'scopeCadre' => (string)$row['scope_cadre'],
            'scopeDepartment' => (string)$row['scope_department'],
            'blindReviewEnforced' => ((int)$row['blind_review_enforced']) === 1,
        ];
    }

    // 2. Fallback compatibility with CMS Studio credentials
    $editorialEmails = ['cms@fuatech.edu.ng', 'editor@fuatech.edu.ng', 'contact@fuatech.edu.ng'];
    if (in_array($u, $editorialEmails, true) && $k === 'FUATechCms@2026!') {
        return [
            'email' => $u,
            'name' => 'FUATech Editorial & HR Officer',
            'role' => 'HR Desk Officer',
            'scopeCadre' => 'ALL',
            'scopeDepartment' => 'ALL',
            'blindReviewEnforced' => false,
        ];
    }

    $prAliases = ['pr.media@fuatech.edu.ng', 'pr@fuatech.edu.ng', 'media@fuatech.edu.ng'];
    if (in_array($u, $prAliases, true) && ($k === 'FUATechPr@2026!' || $k === 'FUATechCms@2026!')) {
        return [
            'email' => 'pr.media@fuatech.edu.ng',
            'name' => 'FUATech PR & Media',
            'role' => 'HR Desk Officer',
            'scopeCadre' => 'ALL',
            'scopeDepartment' => 'ALL',
            'blindReviewEnforced' => false,
        ];
    }

    if (is_file($cmsStoreFile)) {
        $raw = @file_get_contents($cmsStoreFile);
        $store = $raw ? json_decode($raw, true) : null;
        if (is_array($store) && !empty($store['users']) && is_array($store['users'])) {
            foreach ($store['users'] as $cu) {
                if (!is_array($cu)) continue;
                $cuEmail = strtolower(trim((string)($cu['email'] ?? '')));
                $cuPass = trim((string)($cu['passcode'] ?? ''));
                if (($cu['status'] ?? 'Active') === 'Active' && $cuPass !== '' && $k === $cuPass && $u === $cuEmail) {
                    return [
                        'email' => $cuEmail,
                        'name' => (string)($cu['name'] ?? $cuEmail),
                        'role' => (string)($cu['role'] ?? 'HR Desk Officer'),
                        'scopeCadre' => 'ALL',
                        'scopeDepartment' => 'ALL',
                        'blindReviewEnforced' => false,
                    ];
                }
            }
        }
    }

    return null;
}

function rec_require_auth(PDO $pdo, string $dataDir, string $cmsStoreFile): array {
    $authHeader = (string)($_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '');
    if (stripos($authHeader, 'Bearer ') === 0) {
        $token = trim(substr($authHeader, 7));
        $verified = rec_verify_token($token, rec_get_secret($dataDir));
        if ($verified !== null) {
            return $verified;
        }
    }

    $cmsUser = (string)($_SERVER['HTTP_X_FUATECH_CMS_USER'] ?? '');
    $cmsKey = (string)($_SERVER['HTTP_X_FUATECH_CMS_KEY'] ?? '');
    if ($cmsUser !== '' && $cmsKey !== '') {
        $verified = rec_authenticate_credentials($pdo, $cmsUser, $cmsKey, $cmsStoreFile);
        if ($verified !== null) {
            return $verified;
        }
    }

    rec_json_out(['ok' => false, 'error' => 'Unauthorized: Registrar, HR, or A&PC credentials required.'], 401);
    return [];
}

function rec_is_privileged(array $actor): bool {
    return in_array($actor['role'] ?? '', ['Global Administrator', 'Vice-Chancellor', 'Registrar'], true);
}

function rec_save_upload_hardened(array $file, string $targetDir, string $prefix, int $maxBytes = 5242880): array {
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
        return ['ok' => false, 'error' => 'Upload failed or missing file.'];
    }
    $size = (int)($file['size'] ?? 0);
    if ($size <= 0 || $size > $maxBytes) {
        return ['ok' => false, 'error' => 'File must be greater than 0 B and smaller than 5 MB.'];
    }
    $tmpPath = (string)($file['tmp_name'] ?? '');
    if (!is_uploaded_file($tmpPath)) {
        return ['ok' => false, 'error' => 'Invalid upload source.'];
    }

    $origName = basename((string)($file['name'] ?? 'document'));
    $ext = strtolower(pathinfo($origName, PATHINFO_EXTENSION));
    $allowedMimes = [
        'pdf'  => ['application/pdf'],
        'doc'  => ['application/msword', 'application/octet-stream', 'application/cdfv2'],
        'docx' => ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/zip', 'application/octet-stream'],
        'jpg'  => ['image/jpeg'],
        'jpeg' => ['image/jpeg'],
        'png'  => ['image/png'],
    ];
    if (!isset($allowedMimes[$ext])) {
        return ['ok' => false, 'error' => 'Allowed formats: PDF, DOC, DOCX, JPG, PNG.'];
    }

    // Magic-byte MIME verification via finfo
    $detectedMime = '';
    if (class_exists('finfo')) {
        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $detectedMime = strtolower((string)$finfo->file($tmpPath));
        if (!in_array($detectedMime, $allowedMimes[$ext], true)) {
            return ['ok' => false, 'error' => "File content ({$detectedMime}) does not match the .{$ext} extension."];
        }
    }

    $sha256 = hash_file('sha256', $tmpPath) ?: '';
    $storedName = $prefix . '-' . bin2hex(random_bytes(8)) . '.' . $ext;
    $destPath = $targetDir . '/' . $storedName;

    if (!@move_uploaded_file($tmpPath, $destPath)) {
        return ['ok' => false, 'error' => 'Unable to store uploaded file on server.'];
    }

    return [
        'ok' => true,
        'storedName' => $storedName,
        'originalName' => $origName,
        'size' => $size,
        'ext' => $ext,
        'mime' => $detectedMime,
        'sha256' => $sha256,
    ];
}

function rec_hydrate_applications(PDO $pdo, array $actor): array {
    $where = [];
    $params = [];
    if (($actor['scopeCadre'] ?? 'ALL') !== 'ALL') {
        $where[] = 'category = :cadre';
        $params[':cadre'] = $actor['scopeCadre'];
    }
    if (($actor['scopeDepartment'] ?? 'ALL') !== 'ALL') {
        $where[] = 'department = :dept';
        $params[':dept'] = $actor['scopeDepartment'];
    }
    $sql = 'SELECT * FROM applications' . (count($where) ? ' WHERE ' . implode(' AND ', $where) : '') . ' ORDER BY submitted_at DESC';
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $rows = $stmt->fetchAll();

    $refStmt = $pdo->query('SELECT * FROM referees ORDER BY slot_index ASC');
    $refsByApp = [];
    foreach ($refStmt->fetchAll() as $r) {
        $refsByApp[$r['app_ref_id']][] = [
            'id' => (int)$r['id'],
            'slotIndex' => (int)$r['slot_index'],
            'name' => $r['name'],
            'titleOrg' => $r['title_org'],
            'email' => $r['email'],
            'phone' => $r['phone'],
            'token' => $r['token'],
            'status' => $r['status'],
            'requestedAt' => $r['requested_at'],
            'submittedAt' => $r['submitted_at'],
            'relationship' => $r['relationship'],
            'recommendation' => $r['recommendation'],
            'rating' => $r['rating'] !== null ? (int)$r['rating'] : null,
            'comments' => $r['comments'],
            'letterStoredName' => $r['letter_stored_name'],
            'letterOriginalName' => $r['letter_original_name'],
        ];
    }

    $evalStmt = $pdo->query('SELECT * FROM evaluations ORDER BY updated_at DESC');
    $evalsByApp = [];
    foreach ($evalStmt->fetchAll() as $ev) {
        $evalsByApp[$ev['app_ref_id']][] = [
            'id' => (int)$ev['id'],
            'evaluatorEmail' => $ev['evaluator_email'],
            'evaluatorName' => $ev['evaluator_name'],
            'evaluatorRole' => $ev['evaluator_role'],
            'scoreQualification' => (int)$ev['score_qualification'],
            'scoreExperience' => (int)$ev['score_experience'],
            'scoreResearch' => (int)$ev['score_research'],
            'scoreProfessional' => (int)$ev['score_professional'],
            'scoreFit' => (int)$ev['score_fit'],
            'weightedTotal' => (float)$ev['weighted_total'],
            'recommendation' => $ev['recommendation'],
            'justification' => $ev['justification'],
            'updatedAt' => $ev['updated_at'],
        ];
    }

    $apps = [];
    $byStatus = [];
    $byCategory = [];
    $byState = [];
    $byZone = [];
    $byDepartment = [];
    $byEligibility = ['Meets Criteria' => 0, 'Needs Review' => 0, 'Below Minimum' => 0];
    $refTotal = 0;
    $refSubmitted = 0;

    foreach ($rows as $row) {
        $refId = (string)$row['ref_id'];
        $appRefs = $refsByApp[$refId] ?? [];
        $appEvals = $evalsByApp[$refId] ?? [];
        $refTotal += count($appRefs);
        foreach ($appRefs as $rf) {
            if ($rf['status'] === 'Submitted') $refSubmitted++;
        }

        $status = (string)$row['status'];
        $cat = (string)$row['category'];
        $state = (string)($row['state_of_origin'] ?: 'Unspecified');
        $zone = (string)($row['geo_zone'] ?: 'Unspecified');
        $dept = (string)($row['department'] ?: 'Non-Departmental / Registry');
        $elig = (string)$row['eligibility_status'];

        $byStatus[$status] = ($byStatus[$status] ?? 0) + 1;
        $byCategory[$cat] = ($byCategory[$cat] ?? 0) + 1;
        $byState[$state] = ($byState[$state] ?? 0) + 1;
        $byZone[$zone] = ($byZone[$zone] ?? 0) + 1;
        if ($row['department']) {
            $byDepartment[$dept] = ($byDepartment[$dept] ?? 0) + 1;
        }
        $byEligibility[$elig] = ($byEligibility[$elig] ?? 0) + 1;

        $apps[] = [
            'refId' => $refId,
            'submittedAt' => $row['submitted_at'],
            'updatedAt' => $row['updated_at'],
            'status' => $status,
            'category' => $cat,
            'position' => $row['position'],
            'scale' => $row['scale'],
            'department' => $row['department'],
            'fullName' => $row['full_name'],
            'email' => $row['email'],
            'phone' => $row['phone'],
            'stateOfOrigin' => $row['state_of_origin'],
            'lga' => $row['lga'],
            'geoZone' => $zone,
            'highestQualification' => $row['highest_qualification'],
            'gradeClass' => $row['grade_class'],
            'yearsExperience' => (string)$row['years_experience'],
            'professionalBody' => $row['professional_body'],
            'globalVisibility' => $row['global_visibility'],
            'documents' => json_decode((string)$row['documents_json'], true) ?: [],
            'eligibilityStatus' => $elig,
            'eligibilityScore' => (int)$row['eligibility_score'],
            'eligibilityChecks' => json_decode((string)$row['eligibility_checks_json'], true) ?: [],
            'compositeScore' => $row['composite_score'] !== null ? round((float)$row['composite_score'], 2) : null,
            'hrNote' => $row['hr_note'],
            'updatedBy' => $row['updated_by'],
            'referees' => $appRefs,
            'evaluations' => $appEvals,
        ];
    }

    arsort($byState);
    arsort($byDepartment);

    return [
        'applications' => $apps,
        'analytics' => [
            'total' => count($apps),
            'byStatus' => $byStatus,
            'byCategory' => $byCategory,
            'byEligibility' => $byEligibility,
            'byZone' => $byZone,
            'byState' => $byState,
            'byDepartment' => $byDepartment,
            'refereesTotal' => $refTotal,
            'refereesSubmitted' => $refSubmitted,
        ],
    ];
}

try {
    $pdo = rec_db($dataDir);
} catch (Throwable $e) {
    rec_json_out(['ok' => false, 'error' => 'Database initialization failed: ' . $e->getMessage()], 500);
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = (string)($_GET['action'] ?? '');

if ($method === 'GET') {
    if (isset($_GET['ping'])) {
        $smtp = rec_smtp_load($dataDir);
        rec_json_out([
            'ok' => true,
            'service' => 'FUATech Staff Recruitment ATS API v2',
            'engine' => 'SQLite WAL',
            'writable' => is_writable($dataDir) && is_writable($uploadsBaseDir),
            'smtpEnabled' => !empty($smtp['enabled']),
            'serverTime' => gmdate('c'),
        ]);
    }

    // Public: Referee token lookup
    if (isset($_GET['referee_token'])) {
        $token = preg_replace('/[^a-f0-9]/', '', strtolower((string)$_GET['referee_token']));
        if (strlen($token) < 16) {
            rec_json_out(['ok' => false, 'error' => 'Invalid referee verification link.'], 400);
        }
        $stmt = $pdo->prepare("
            SELECT r.*, a.full_name AS candidate_name, a.position, a.scale, a.category, a.department
            FROM referees r
            JOIN applications a ON a.ref_id = r.app_ref_id
            WHERE r.token = :token LIMIT 1
        ");
        $stmt->execute([':token' => $token]);
        $row = $stmt->fetch();
        if (!$row) {
            rec_json_out(['ok' => false, 'error' => 'Referee request not found or expired.'], 404);
        }
        rec_json_out([
            'ok' => true,
            'referee' => [
                'refereeName' => $row['name'],
                'titleOrg' => $row['title_org'],
                'email' => $row['email'],
                'status' => $row['status'],
                'submittedAt' => $row['submitted_at'],
                'candidateRefId' => $row['app_ref_id'],
                'candidateName' => $row['candidate_name'],
                'position' => $row['position'],
                'scale' => $row['scale'],
                'category' => $row['category'],
                'department' => $row['department'],
            ],
        ]);
    }

    // Authenticated: Document download or inline preview
    if (isset($_GET['download'])) {
        $actor = rec_require_auth($pdo, $dataDir, $cmsStoreFile);
        $ref = preg_replace('/[^A-Z0-9-]/', '', strtoupper((string)($_GET['ref'] ?? '')));
        $fileName = basename((string)($_GET['file'] ?? ''));
        if ($ref === '' || $fileName === '') {
            rec_json_out(['ok' => false, 'error' => 'Missing reference or filename.'], 400);
        }
        $fullPath = $uploadsBaseDir . '/' . $ref . '/' . $fileName;
        if (!is_file($fullPath)) {
            rec_json_out(['ok' => false, 'error' => 'Document not found in protected vault.'], 404);
        }
        $ext = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
        $mimeMap = [
            'pdf' => 'application/pdf',
            'doc' => 'application/msword',
            'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'jpg' => 'image/jpeg',
            'jpeg' => 'image/jpeg',
            'png' => 'image/png',
        ];
        $inline = isset($_GET['inline']) && in_array($ext, ['pdf', 'jpg', 'jpeg', 'png'], true);
        rec_log_audit($pdo, $ref, $actor, $inline ? 'document_previewed' : 'document_downloaded', $fileName);
        header('Content-Type: ' . ($mimeMap[$ext] ?? 'application/octet-stream'));
        header('Content-Disposition: ' . ($inline ? 'inline' : 'attachment') . '; filename="' . $fileName . '"');
        header('Content-Length: ' . (string)filesize($fullPath));
        readfile($fullPath);
        exit;
    }

    // Authenticated: Candidate complete ZIP dossier
    if (isset($_GET['zip'])) {
        $actor = rec_require_auth($pdo, $dataDir, $cmsStoreFile);
        $ref = preg_replace('/[^A-Z0-9-]/', '', strtoupper((string)($_GET['ref'] ?? '')));
        if ($ref === '' || !class_exists('ZipArchive')) {
            rec_json_out(['ok' => false, 'error' => 'ZIP export unavailable or invalid reference.'], 400);
        }
        $stmt = $pdo->prepare('SELECT * FROM applications WHERE ref_id = :ref LIMIT 1');
        $stmt->execute([':ref' => $ref]);
        $app = $stmt->fetch();
        if (!$app) {
            rec_json_out(['ok' => false, 'error' => 'Application not found.'], 404);
        }

        $tmpZip = sys_get_temp_dir() . '/fuat-dossier-' . $ref . '-' . bin2hex(random_bytes(4)) . '.zip';
        $zip = new ZipArchive();
        if ($zip->open($tmpZip, ZipArchive::CREATE | ZipArchive::OVERWRITE) !== true) {
            rec_json_out(['ok' => false, 'error' => 'Failed to create dossier archive.'], 500);
        }

        $summary = "FUATech Staff Recruitment — Candidate Dossier\n"
            . "============================================\n"
            . "Reference ID: {$app['ref_id']}\n"
            . "Status: {$app['status']} | Auto-Eligibility: {$app['eligibility_status']} ({$app['eligibility_score']}%)\n"
            . "Name: {$app['full_name']}\n"
            . "Email: {$app['email']} | Phone: {$app['phone']}\n"
            . "Cadre: {$app['category']} | Position: {$app['position']} ({$app['scale']})\n"
            . "Department: {$app['department']}\n"
            . "State/LGA: {$app['state_of_origin']} / {$app['lga']} ({$app['geo_zone']})\n"
            . "Qualification: {$app['highest_qualification']} ({$app['grade_class']})\n"
            . "Experience: {$app['years_experience']} year(s)\n"
            . "Professional Body: {$app['professional_body']}\n"
            . "Academic Visibility: {$app['global_visibility']}\n"
            . "HR Note: {$app['hr_note']}\n";
        $zip->addFromString("{$ref}-SUMMARY.txt", $summary);

        // Include premium print-ready A4 Official Application Form HTML inside the ZIP dossier
        $refRows = $pdo->prepare('SELECT * FROM referees WHERE app_ref_id = :ref ORDER BY slot_index ASC');
        $refRows->execute([':ref' => $ref]);
        $refsForZip = $refRows->fetchAll();
        $h = static fn($v): string => htmlspecialchars((string)$v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
        $refCardsHtml = '';
        foreach ($refsForZip as $idx => $rf) {
            $n = $idx + 1;
            $refCardsHtml .= '<div class="kv"><span>Referee ' . $n . ' (' . $h($rf['status']) . ')</span><strong>' . $h($rf['name']) . '</strong><div>' . $h($rf['title_org']) . ' · ' . $h($rf['email']) . ' · ' . $h($rf['phone']) . '</div></div>';
        }
        $eligChecksZip = json_decode((string)$app['eligibility_checks_json'], true) ?: [];
        $checksHtml = '';
        foreach ($eligChecksZip as $c) {
            $cls = !empty($c['passed']) ? 'pass' : 'fail';
            $checksHtml .= '<li class="' . $cls . '"><strong>' . $h($c['label'] ?? '') . ':</strong> ' . $h($c['detail'] ?? '') . '</li>';
        }
        $officialHtml = '<!doctype html><html lang="en"><head><meta charset="utf-8" /><title>' . $h($ref) . ' — FUATech Official Application Form</title>'
            . '<style>@page{size:A4 portrait;margin:10mm;}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact;}'
            . 'body{font-family:"Segoe UI",Arial,sans-serif;color:#102419;font-size:11px;margin:0;padding:14px;}'
            . '.sheet{max-width:190mm;margin:0 auto;border:1.5px solid #004d2b;padding:14px 16px;}'
            . '.bar{height:5px;background:linear-gradient(90deg,#004d2b 0%,#006B3C 72%,#C8962A 72%,#C8962A 100%);margin:-14px -16px 12px;}'
            . 'h1{margin:0;font-family:Georgia,serif;font-size:16px;color:#004d2b;}'
            . '.banner{background:#062516;color:#fff;padding:7px 12px;border-radius:6px;margin:10px 0;display:flex;justify-content:space-between;font-weight:700;}'
            . '.sec{margin-bottom:10px;}.sec-t{font-size:10px;font-weight:800;text-transform:uppercase;color:#004d2b;border-bottom:1px solid #d3e0d7;padding-bottom:3px;margin-bottom:6px;}'
            . '.g2{display:grid;grid-template-columns:1fr 1fr;gap:6px 10px;}.g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px 8px;}'
            . '.kv{background:#f8fbf9;border:1px solid #e3ece6;border-radius:6px;padding:5px 8px;}.kv span{display:block;font-size:9px;color:#47594e;}.kv strong{display:block;color:#102419;}'
            . '.pass{color:#065f46;}.fail{color:#9f1239;}.print-btn{margin-bottom:10px;padding:8px 14px;background:#004d2b;color:#fff;border:0;border-radius:6px;font-weight:700;cursor:pointer;}@media print{.print-btn{display:none;}}</style></head><body>'
            . '<div style="max-width:190mm;margin:0 auto;"><button class="print-btn" onclick="window.print()">Print / Save as PDF</button></div>'
            . '<div class="sheet"><div class="bar"></div>'
            . '<h1>Federal University of Agriculture and Technology (FUATech), Obio Akpa</h1>'
            . '<div style="font-size:10px;color:#47594e;">Office of the Registrar · Official Staff Recruitment Application Dossier · Ref: <strong>' . $h($ref) . '</strong></div>'
            . '<div class="banner"><span>OFFICIAL STAFF RECRUITMENT APPLICATION FORM</span><span style="color:#e8b84b;">REGISTRY / A&amp;PC COPY</span></div>'
            . '<div class="sec"><div class="sec-t">I. Position &amp; Cadre</div><div class="g3">'
            . '<div class="kv"><span>Cadre</span><strong>' . $h($app['category']) . '</strong></div>'
            . '<div class="kv"><span>Position &amp; Scale</span><strong>' . $h($app['position']) . ' (' . $h($app['scale']) . ')</strong></div>'
            . '<div class="kv"><span>Department</span><strong>' . $h($app['department'] ?: 'Registry / Non-Departmental') . '</strong></div>'
            . '</div></div>'
            . '<div class="sec"><div class="sec-t">II. Candidate Bio-Data &amp; Credentials</div><div class="g2">'
            . '<div class="kv"><span>Full Name</span><strong>' . $h($app['full_name']) . '</strong></div>'
            . '<div class="kv"><span>Email</span><strong>' . $h($app['email']) . '</strong></div>'
            . '<div class="kv"><span>Phone</span><strong>' . $h($app['phone']) . '</strong></div>'
            . '<div class="kv"><span>State / LGA / Zone</span><strong>' . $h($app['state_of_origin']) . ' · ' . $h($app['lga']) . ' (' . $h($app['geo_zone']) . ')</strong></div>'
            . '<div class="kv"><span>Highest Qualification</span><strong>' . $h($app['highest_qualification']) . ' (' . $h($app['grade_class']) . ')</strong></div>'
            . '<div class="kv"><span>Cognate Experience</span><strong>' . $h($app['years_experience']) . ' year(s)</strong></div>'
            . '<div class="kv"><span>Professional Body</span><strong>' . $h($app['professional_body'] ?: 'None') . '</strong></div>'
            . '<div class="kv"><span>Scholarly Visibility</span><strong>' . $h($app['global_visibility'] ?: 'None') . '</strong></div>'
            . '</div></div>'
            . '<div class="sec"><div class="sec-t">III. Three (3) Nominated Referees</div><div class="g3">' . $refCardsHtml . '</div></div>'
            . '<div class="sec"><div class="sec-t">IV. Automated NUC / Cadre Screening &amp; Status</div><div class="g3">'
            . '<div class="kv"><span>Auto-Eligibility</span><strong>' . $h($app['eligibility_status']) . ' (' . $h($app['eligibility_score']) . '%)</strong></div>'
            . '<div class="kv"><span>A&amp;PC Composite</span><strong>' . ($app['composite_score'] !== null ? $h($app['composite_score']) . ' / 5.00' : 'Pending') . '</strong></div>'
            . '<div class="kv"><span>Current Stage</span><strong>' . $h($app['status']) . '</strong></div>'
            . '</div><ul style="margin:6px 0 0;padding-left:16px;">' . $checksHtml . '</ul></div>'
            . '<div style="margin-top:10px;font-size:9.5px;color:#47594e;">Attached documents are located inside the <code>documents/</code> folder of this archive.</div>'
            . '</div></body></html>';
        $zip->addFromString("{$ref}-OFFICIAL-APPLICATION-FORM.html", $officialHtml);

        $appDir = $uploadsBaseDir . '/' . $ref;
        if (is_dir($appDir)) {
            foreach (scandir($appDir) ?: [] as $f) {
                if ($f === '.' || $f === '..') continue;
                $fp = $appDir . '/' . $f;
                if (is_file($fp)) {
                    $zip->addFile($fp, 'documents/' . $f);
                }
            }
        }
        $zip->close();

        rec_log_audit($pdo, $ref, $actor, 'dossier_zip_exported', "Exported ZIP bundle for {$ref}");
        header('Content-Type: application/zip');
        header('Content-Disposition: attachment; filename="' . $ref . '-dossier.zip"');
        header('Content-Length: ' . (string)filesize($tmpZip));
        readfile($tmpZip);
        @unlink($tmpZip);
        exit;
    }

    // Authenticated: Full HR/Registrar/A&PC listing & analytics
    if (isset($_GET['admin'])) {
        $actor = rec_require_auth($pdo, $dataDir, $cmsStoreFile);
        $hydrated = rec_hydrate_applications($pdo, $actor);
        rec_json_out([
            'ok' => true,
            'actor' => $actor,
            'count' => count($hydrated['applications']),
            'applications' => $hydrated['applications'],
            'analytics' => $hydrated['analytics'],
        ]);
    }

    // Authenticated: Audit trail & email logs
    if ($action === 'audit') {
        rec_require_auth($pdo, $dataDir, $cmsStoreFile);
        $ref = strtoupper(trim((string)($_GET['ref'] ?? '')));
        if ($ref !== '') {
            $aStmt = $pdo->prepare('SELECT * FROM audit_logs WHERE app_ref_id = :ref ORDER BY created_at DESC LIMIT 100');
            $aStmt->execute([':ref' => $ref]);
            $eStmt = $pdo->prepare('SELECT id, app_ref_id, recipient, subject, transport, status, error_message, created_at FROM email_logs WHERE app_ref_id = :ref ORDER BY created_at DESC LIMIT 50');
            $eStmt->execute([':ref' => $ref]);
        } else {
            $aStmt = $pdo->query('SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 150');
            $eStmt = $pdo->query('SELECT id, app_ref_id, recipient, subject, transport, status, error_message, created_at FROM email_logs ORDER BY created_at DESC LIMIT 100');
        }
        rec_json_out([
            'ok' => true,
            'auditLogs' => $aStmt->fetchAll(),
            'emailLogs' => $eStmt->fetchAll(),
        ]);
    }

    // Authenticated: Get SMTP config
    if ($action === 'smtp_get') {
        $actor = rec_require_auth($pdo, $dataDir, $cmsStoreFile);
        if (!rec_is_privileged($actor)) {
            rec_json_out(['ok' => false, 'error' => 'Only Global Administrators or Registrar can manage SMTP settings.'], 403);
        }
        rec_json_out([
            'ok' => true,
            'smtp' => rec_smtp_public_view(rec_smtp_load($dataDir)),
        ]);
    }

    // Authenticated: List RBAC users
    if ($action === 'users') {
        $actor = rec_require_auth($pdo, $dataDir, $cmsStoreFile);
        if (!rec_is_privileged($actor)) {
            rec_json_out(['ok' => false, 'error' => 'Only Global Administrators or Registrar can manage HR/A&PC users.'], 403);
        }
        $users = $pdo->query('SELECT id, email, name, role, scope_cadre, scope_department, blind_review_enforced, status, created_at FROM hr_users ORDER BY id ASC')->fetchAll();
        rec_json_out(['ok' => true, 'users' => $users]);
    }

    // Public: Applicant Status Tracker
    if (isset($_GET['ref'])) {
        $ref = strtoupper(trim((string)($_GET['ref'] ?? '')));
        $email = strtolower(trim((string)($_GET['email'] ?? '')));
        if ($ref === '' || $email === '') {
            rec_json_out(['ok' => false, 'error' => 'Please enter both your Application Reference ID and Email.'], 400);
        }
        $stmt = $pdo->prepare('SELECT * FROM applications WHERE upper(ref_id) = :ref AND lower(email) = :email LIMIT 1');
        $stmt->execute([':ref' => $ref, ':email' => $email]);
        $app = $stmt->fetch();
        if (!$app) {
            rec_json_out(['ok' => false, 'error' => 'No matching recruitment application found for that Reference ID and Email.'], 404);
        }
        $rStmt = $pdo->prepare("SELECT COUNT(*) AS total, SUM(CASE WHEN status='Submitted' THEN 1 ELSE 0 END) AS done FROM referees WHERE app_ref_id = :ref");
        $rStmt->execute([':ref' => $app['ref_id']]);
        $refStats = $rStmt->fetch() ?: ['total' => 0, 'done' => 0];

        rec_json_out([
            'ok' => true,
            'application' => [
                'refId' => $app['ref_id'],
                'fullName' => $app['full_name'],
                'category' => $app['category'],
                'position' => $app['position'],
                'scale' => $app['scale'],
                'department' => $app['department'],
                'status' => $app['status'],
                'submittedAt' => $app['submitted_at'],
                'updatedAt' => $app['updated_at'],
                'refereesTotal' => (int)$refStats['total'],
                'refereesSubmitted' => (int)$refStats['done'],
            ],
        ]);
    }

    rec_json_out(['ok' => false, 'error' => 'Invalid query parameters.'], 400);
}

if ($method === 'POST') {
    // 1. Login -> issue signed HMAC Bearer session token
    if ($action === 'login') {
        $body = json_decode((string)file_get_contents('php://input'), true);
        if (!is_array($body)) {
            rec_json_out(['ok' => false, 'error' => 'Invalid login payload.'], 400);
        }
        $emailIn = (string)($body['email'] ?? '');
        $passIn = (string)($body['password'] ?? $body['passcode'] ?? '');
        $actor = rec_authenticate_credentials($pdo, $emailIn, $passIn, $cmsStoreFile);
        if ($actor === null) {
            rec_json_out(['ok' => false, 'error' => 'Invalid institutional credentials. Contact the Registrar or DICT Admin.'], 401);
        }
        $token = rec_make_token($actor, rec_get_secret($dataDir));
        rec_log_audit($pdo, '', $actor, 'dashboard_login', 'Signed into Recruitment Command Center');
        rec_json_out([
            'ok' => true,
            'token' => $token,
            'user' => $actor,
        ]);
    }

    // 2. Public: Referee confidential report submission
    if ($action === 'referee_submit') {
        $token = preg_replace('/[^a-f0-9]/', '', strtolower((string)($_POST['token'] ?? '')));
        $relationship = trim((string)($_POST['relationship'] ?? ''));
        $recommendation = trim((string)($_POST['recommendation'] ?? ''));
        $rating = max(1, min(5, (int)($_POST['rating'] ?? 0)));
        $comments = trim((string)($_POST['comments'] ?? ''));

        if (strlen($token) < 16 || $relationship === '' || $recommendation === '' || $comments === '') {
            rec_json_out(['ok' => false, 'error' => 'Please complete all required confidential reference fields.'], 400);
        }

        $stmt = $pdo->prepare('SELECT * FROM referees WHERE token = :token LIMIT 1');
        $stmt->execute([':token' => $token]);
        $refRow = $stmt->fetch();
        if (!$refRow) {
            rec_json_out(['ok' => false, 'error' => 'Invalid or expired referee token.'], 404);
        }
        if ($refRow['status'] === 'Submitted') {
            rec_json_out(['ok' => false, 'error' => 'Your confidential reference report has already been submitted.'], 409);
        }

        $storedLetter = '';
        $origLetter = '';
        if (!empty($_FILES['referenceLetter']) && ($_FILES['referenceLetter']['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_OK) {
            $appDir = $uploadsBaseDir . '/' . $refRow['app_ref_id'];
            if (!is_dir($appDir)) @mkdir($appDir, 0755, true);
            $up = rec_save_upload_hardened($_FILES['referenceLetter'], $appDir, 'referee-' . $refRow['slot_index']);
            if (!$up['ok']) {
                rec_json_out(['ok' => false, 'error' => 'Reference Letter: ' . $up['error']], 400);
            }
            $storedLetter = $up['storedName'];
            $origLetter = $up['originalName'];
        }

        $pdo->prepare("
            UPDATE referees
            SET status = 'Submitted', submitted_at = :now, relationship = :rel, recommendation = :rec,
                rating = :rating, comments = :comments, letter_stored_name = :ls, letter_original_name = :lo
            WHERE id = :id
        ")->execute([
            ':now' => gmdate('c'),
            ':rel' => $relationship,
            ':rec' => $recommendation,
            ':rating' => $rating,
            ':comments' => $comments,
            ':ls' => $storedLetter,
            ':lo' => $origLetter,
            ':id' => $refRow['id'],
        ]);

        rec_log_audit(
            $pdo,
            (string)$refRow['app_ref_id'],
            ['email' => $refRow['email'], 'name' => $refRow['name'], 'role' => 'External Referee'],
            'referee_report_submitted',
            "Submitted confidential reference ({$recommendation}, {$rating}/5)"
        );

        rec_json_out(['ok' => true, 'message' => 'Thank you. Your confidential reference report has been securely recorded with the Office of the Registrar.']);
    }

    // 3. Authenticated: Single status update + optional email notification
    if ($action === 'status') {
        $actor = rec_require_auth($pdo, $dataDir, $cmsStoreFile);
        $body = json_decode((string)file_get_contents('php://input'), true);
        if (!is_array($body)) rec_json_out(['ok' => false, 'error' => 'Invalid JSON payload.'], 400);

        $refId = strtoupper(trim((string)($body['refId'] ?? '')));
        $newStatus = trim((string)($body['status'] ?? ''));
        $allowedStatuses = ['Received', 'Screened', 'Under Review', 'Shortlisted', 'Interview Invited', 'Recommended', 'Not Shortlisted'];
        if ($refId === '' || !in_array($newStatus, $allowedStatuses, true)) {
            rec_json_out(['ok' => false, 'error' => 'Invalid refId or status value.'], 400);
        }
        $hrNote = trim((string)($body['hrNote'] ?? ''));
        $notifyApplicant = !empty($body['notifyApplicant']);
        $customMessage = trim((string)($body['customMessage'] ?? ''));

        $stmt = $pdo->prepare('SELECT * FROM applications WHERE upper(ref_id) = :ref LIMIT 1');
        $stmt->execute([':ref' => $refId]);
        $app = $stmt->fetch();
        if (!$app) rec_json_out(['ok' => false, 'error' => 'Application not found.'], 404);

        $pdo->prepare("UPDATE applications SET status = :st, hr_note = :note, updated_at = :now, updated_by = :by WHERE ref_id = :ref")
            ->execute([
                ':st' => $newStatus,
                ':note' => $hrNote !== '' ? $hrNote : (string)$app['hr_note'],
                ':now' => gmdate('c'),
                ':by' => $actor['name'],
                ':ref' => $app['ref_id'],
            ]);

        rec_log_audit($pdo, (string)$app['ref_id'], $actor, 'status_updated', "Changed status from {$app['status']} to {$newStatus}" . ($hrNote !== '' ? " — Note: {$hrNote}" : ''));

        $emailResult = null;
        if ($notifyApplicant) {
            $subj = "FUATech Recruitment Update ({$app['ref_id']}): {$newStatus}";
            $msg = "Dear {$app['full_name']},\n\n"
                . "Your application for the position of {$app['position']} ({$app['scale']}) at the Federal University of Agriculture and Technology (FUATech), Obio Akpa has been updated.\n\n"
                . "Reference ID: {$app['ref_id']}\n"
                . "Current Status: {$newStatus}\n"
                . ($customMessage !== '' ? "\nMessage from the Office of the Registrar:\n{$customMessage}\n" : '')
                . "\nYou can track your application online at: https://fuatech.truststack.ng/vacancies\n\n"
                . "Office of the Registrar\nFUATech, Obio Akpa\n";
            $emailResult = rec_send_email($pdo, $dataDir, (string)$app['ref_id'], (string)$app['email'], $subj, $msg);
        }

        rec_json_out(['ok' => true, 'refId' => $app['ref_id'], 'status' => $newStatus, 'emailResult' => $emailResult]);
    }

    // 4. Authenticated: Bulk status update
    if ($action === 'bulk_status') {
        $actor = rec_require_auth($pdo, $dataDir, $cmsStoreFile);
        $body = json_decode((string)file_get_contents('php://input'), true);
        if (!is_array($body) || empty($body['refIds']) || !is_array($body['refIds'])) {
            rec_json_out(['ok' => false, 'error' => 'Select at least one application.'], 400);
        }
        $newStatus = trim((string)($body['status'] ?? ''));
        $allowedStatuses = ['Received', 'Screened', 'Under Review', 'Shortlisted', 'Interview Invited', 'Recommended', 'Not Shortlisted'];
        if (!in_array($newStatus, $allowedStatuses, true)) {
            rec_json_out(['ok' => false, 'error' => 'Invalid status value.'], 400);
        }
        $notify = !empty($body['notifyApplicant']);
        $customMessage = trim((string)($body['customMessage'] ?? ''));

        $updated = 0;
        $emailed = 0;
        $now = gmdate('c');
        foreach ($body['refIds'] as $rawRef) {
            $refId = strtoupper(trim((string)$rawRef));
            $stmt = $pdo->prepare('SELECT * FROM applications WHERE upper(ref_id) = :ref LIMIT 1');
            $stmt->execute([':ref' => $refId]);
            $app = $stmt->fetch();
            if (!$app) continue;

            $pdo->prepare('UPDATE applications SET status = :st, updated_at = :now, updated_by = :by WHERE ref_id = :ref')
                ->execute([':st' => $newStatus, ':now' => $now, ':by' => $actor['name'], ':ref' => $app['ref_id']]);
            rec_log_audit($pdo, (string)$app['ref_id'], $actor, 'bulk_status_updated', "Bulk moved from {$app['status']} to {$newStatus}");
            $updated++;

            if ($notify) {
                $subj = "FUATech Recruitment Update ({$app['ref_id']}): {$newStatus}";
                $msg = "Dear {$app['full_name']},\n\n"
                    . "Your application for {$app['position']} ({$app['scale']}) at FUATech Obio Akpa has moved to: {$newStatus}.\n"
                    . ($customMessage !== '' ? "\n{$customMessage}\n" : '')
                    . "\nReference ID: {$app['ref_id']}\nOffice of the Registrar, FUATech Obio Akpa\n";
                $res = rec_send_email($pdo, $dataDir, (string)$app['ref_id'], (string)$app['email'], $subj, $msg);
                if ($res['ok']) $emailed++;
            }
        }

        rec_json_out(['ok' => true, 'updated' => $updated, 'emailed' => $emailed]);
    }

    // 5. Authenticated: A&PC Structured Rubric Evaluation (1-5 weighted)
    if ($action === 'evaluate') {
        $actor = rec_require_auth($pdo, $dataDir, $cmsStoreFile);
        $body = json_decode((string)file_get_contents('php://input'), true);
        if (!is_array($body)) rec_json_out(['ok' => false, 'error' => 'Invalid evaluation payload.'], 400);

        $refId = strtoupper(trim((string)($body['refId'] ?? '')));
        $sq = max(1, min(5, (int)($body['scoreQualification'] ?? 0)));
        $se = max(1, min(5, (int)($body['scoreExperience'] ?? 0)));
        $sr = max(1, min(5, (int)($body['scoreResearch'] ?? 0)));
        $sp = max(1, min(5, (int)($body['scoreProfessional'] ?? 0)));
        $sf = max(1, min(5, (int)($body['scoreFit'] ?? 0)));
        $rec = trim((string)($body['recommendation'] ?? 'Consider'));
        $just = trim((string)($body['justification'] ?? ''));

        if ($refId === '') rec_json_out(['ok' => false, 'error' => 'Missing application reference.'], 400);
        // Require written justification for extreme ratings (1 or 5)
        if ((in_array(1, [$sq, $se, $sr, $sp, $sf], true) || in_array(5, [$sq, $se, $sr, $sp, $sf], true)) && strlen($just) < 10) {
            rec_json_out(['ok' => false, 'error' => 'Please provide a brief written justification (at least 10 characters) when awarding a 1 or 5 rating.'], 400);
        }

        // Weighted rubric: Qual 30%, Experience 25%, Research/Output 20%, Professional 15%, Fit 10% -> out of 5.00
        $weighted = round(($sq * 0.30) + ($se * 0.25) + ($sr * 0.20) + ($sp * 0.15) + ($sf * 0.10), 2);
        $now = gmdate('c');

        $pdo->prepare("
            INSERT INTO evaluations (
                app_ref_id, evaluator_email, evaluator_name, evaluator_role,
                score_qualification, score_experience, score_research, score_professional, score_fit,
                weighted_total, recommendation, justification, created_at, updated_at
            ) VALUES (
                :ref, :email, :name, :role, :sq, :se, :sr, :sp, :sf, :wt, :rec, :just, :now, :now
            )
            ON CONFLICT(app_ref_id, evaluator_email) DO UPDATE SET
                score_qualification = excluded.score_qualification,
                score_experience = excluded.score_experience,
                score_research = excluded.score_research,
                score_professional = excluded.score_professional,
                score_fit = excluded.score_fit,
                weighted_total = excluded.weighted_total,
                recommendation = excluded.recommendation,
                justification = excluded.justification,
                updated_at = excluded.updated_at
        ")->execute([
            ':ref' => $refId,
            ':email' => $actor['email'],
            ':name' => $actor['name'],
            ':role' => $actor['role'],
            ':sq' => $sq, ':se' => $se, ':sr' => $sr, ':sp' => $sp, ':sf' => $sf,
            ':wt' => $weighted,
            ':rec' => $rec,
            ':just' => $just,
            ':now' => $now,
        ]);

        // Recompute composite average across all panelists
        $avgStmt = $pdo->prepare('SELECT AVG(weighted_total) FROM evaluations WHERE app_ref_id = :ref');
        $avgStmt->execute([':ref' => $refId]);
        $composite = round((float)$avgStmt->fetchColumn(), 2);

        $pdo->prepare('UPDATE applications SET composite_score = :cs, updated_at = :now WHERE ref_id = :ref')
            ->execute([':cs' => $composite, ':now' => $now, ':ref' => $refId]);

        rec_log_audit($pdo, $refId, $actor, 'rubric_evaluated', "Scored {$weighted}/5.00 ({$rec}); composite now {$composite}/5.00");
        rec_json_out(['ok' => true, 'weightedTotal' => $weighted, 'compositeScore' => $composite]);
    }

    // 6. Authenticated: Dispatch confidential referee request links
    if ($action === 'request_referees') {
        $actor = rec_require_auth($pdo, $dataDir, $cmsStoreFile);
        $body = json_decode((string)file_get_contents('php://input'), true);
        $refId = strtoupper(trim((string)($body['refId'] ?? '')));
        if ($refId === '') rec_json_out(['ok' => false, 'error' => 'Missing refId.'], 400);

        $appStmt = $pdo->prepare('SELECT * FROM applications WHERE ref_id = :ref LIMIT 1');
        $appStmt->execute([':ref' => $refId]);
        $app = $appStmt->fetch();
        if (!$app) rec_json_out(['ok' => false, 'error' => 'Application not found.'], 404);

        $rStmt = $pdo->prepare("SELECT * FROM referees WHERE app_ref_id = :ref AND status != 'Submitted'");
        $rStmt->execute([':ref' => $refId]);
        $pendingRefs = $rStmt->fetchAll();

        $sentCount = 0;
        $now = gmdate('c');
        foreach ($pendingRefs as $rf) {
            $link = 'https://fuatech.truststack.ng/referee-submit?token=' . $rf['token'];
            $subj = "Confidential Referee Report Request — {$app['full_name']} ({$app['position']}) | FUATech Obio Akpa";
            $msg = "Dear {$rf['name']},\n\n"
                . "{$app['full_name']} has applied for the position of {$app['position']} ({$app['scale']}) at the Federal University of Agriculture and Technology (FUATech), Obio Akpa, and has nominated you as a referee.\n\n"
                . "Please submit your confidential reference report securely via the link below:\n"
                . "{$link}\n\n"
                . "Application Reference: {$app['ref_id']}\n"
                . "Thank you for supporting academic excellence at FUATech.\n\n"
                . "Office of the Registrar\nFederal University of Agriculture and Technology, Obio Akpa\n";
            $res = rec_send_email($pdo, $dataDir, $refId, (string)$rf['email'], $subj, $msg);
            $pdo->prepare('UPDATE referees SET requested_at = :now WHERE id = :id')
                ->execute([':now' => $now, ':id' => $rf['id']]);
            if ($res['ok']) $sentCount++;
        }

        rec_log_audit($pdo, $refId, $actor, 'referee_requests_dispatched', "Sent reference links to " . count($pendingRefs) . " pending referee(s) ({$sentCount} delivered)");
        rec_json_out(['ok' => true, 'attempted' => count($pendingRefs), 'delivered' => $sentCount]);
    }

    // 7. Authenticated: Save SMTP configuration
    if ($action === 'smtp_save') {
        $actor = rec_require_auth($pdo, $dataDir, $cmsStoreFile);
        if (!rec_is_privileged($actor)) {
            rec_json_out(['ok' => false, 'error' => 'Only Global Administrators or Registrar can update SMTP settings.'], 403);
        }
        $body = json_decode((string)file_get_contents('php://input'), true);
        if (!is_array($body)) rec_json_out(['ok' => false, 'error' => 'Invalid SMTP payload.'], 400);
        $saved = rec_smtp_save($dataDir, $body);
        rec_log_audit($pdo, '', $actor, 'smtp_updated', "Updated SMTP config (enabled=" . ($saved['enabled'] ? 'true' : 'false') . ", host={$saved['host']}:{$saved['port']}, from={$saved['fromEmail']})");
        rec_json_out(['ok' => true, 'smtp' => rec_smtp_public_view($saved)]);
    }

    // 8. Authenticated: Test SMTP configuration
    if ($action === 'smtp_test') {
        $actor = rec_require_auth($pdo, $dataDir, $cmsStoreFile);
        if (!rec_is_privileged($actor)) {
            rec_json_out(['ok' => false, 'error' => 'Only Global Administrators or Registrar can test SMTP.'], 403);
        }
        $body = json_decode((string)file_get_contents('php://input'), true);
        $recipient = trim((string)($body['to'] ?? $actor['email']));
        $res = rec_send_email(
            $pdo,
            $dataDir,
            'SYSTEM-TEST',
            $recipient,
            'FUATech Recruitment ATS — SMTP Delivery Verification',
            "This is a test email from the FUATech Staff Recruitment Command Center.\n\nSent at: " . gmdate('c') . "\nTriggered by: {$actor['name']} ({$actor['email']})\n"
        );
        rec_json_out(['ok' => $res['ok'], 'transport' => $res['transport'], 'error' => $res['error']]);
    }

    // 9. Authenticated: Resend logged email
    if ($action === 'resend_email') {
        $actor = rec_require_auth($pdo, $dataDir, $cmsStoreFile);
        $body = json_decode((string)file_get_contents('php://input'), true);
        $logId = (int)($body['id'] ?? 0);
        $stmt = $pdo->prepare('SELECT * FROM email_logs WHERE id = :id LIMIT 1');
        $stmt->execute([':id' => $logId]);
        $log = $stmt->fetch();
        if (!$log) rec_json_out(['ok' => false, 'error' => 'Email log entry not found.'], 404);
        $res = rec_send_email($pdo, $dataDir, (string)$log['app_ref_id'], (string)$log['recipient'], (string)$log['subject'], (string)$log['body']);
        rec_log_audit($pdo, (string)$log['app_ref_id'], $actor, 'email_resent', "Resent email to {$log['recipient']} ({$res['transport']})");
        rec_json_out(['ok' => $res['ok'], 'transport' => $res['transport'], 'error' => $res['error']]);
    }

    // 10. Authenticated: RBAC User Save / Delete
    if ($action === 'user_save') {
        $actor = rec_require_auth($pdo, $dataDir, $cmsStoreFile);
        if (!rec_is_privileged($actor)) {
            rec_json_out(['ok' => false, 'error' => 'Only Global Administrators or Registrar can manage users.'], 403);
        }
        $body = json_decode((string)file_get_contents('php://input'), true);
        $email = strtolower(trim((string)($body['email'] ?? '')));
        $name = trim((string)($body['name'] ?? ''));
        $role = trim((string)($body['role'] ?? 'A&PC Panelist'));
        $cadre = trim((string)($body['scopeCadre'] ?? 'ALL'));
        $dept = trim((string)($body['scopeDepartment'] ?? 'ALL'));
        $blind = !empty($body['blindReviewEnforced']) ? 1 : 0;
        $password = trim((string)($body['password'] ?? ''));

        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || $name === '') {
            rec_json_out(['ok' => false, 'error' => 'Valid email and full name are required.'], 400);
        }

        $exists = $pdo->prepare('SELECT id FROM hr_users WHERE lower(email) = :email');
        $exists->execute([':email' => $email]);
        $existingId = $exists->fetchColumn();

        if ($existingId) {
            if ($password !== '') {
                $pdo->prepare('UPDATE hr_users SET name=:n, role=:r, scope_cadre=:c, scope_department=:d, blind_review_enforced=:b, password_hash=:h WHERE id=:id')
                    ->execute([':n' => $name, ':r' => $role, ':c' => $cadre, ':d' => $dept, ':b' => $blind, ':h' => password_hash($password, PASSWORD_BCRYPT), ':id' => $existingId]);
            } else {
                $pdo->prepare('UPDATE hr_users SET name=:n, role=:r, scope_cadre=:c, scope_department=:d, blind_review_enforced=:b WHERE id=:id')
                    ->execute([':n' => $name, ':r' => $role, ':c' => $cadre, ':d' => $dept, ':b' => $blind, ':id' => $existingId]);
            }
        } else {
            if (strlen($password) < 8) {
                rec_json_out(['ok' => false, 'error' => 'Password must be at least 8 characters for new users.'], 400);
            }
            $pdo->prepare("INSERT INTO hr_users (email, name, role, scope_cadre, scope_department, blind_review_enforced, password_hash, status, created_at) VALUES (:e,:n,:r,:c,:d,:b,:h,'Active',:now)")
                ->execute([':e' => $email, ':n' => $name, ':r' => $role, ':c' => $cadre, ':d' => $dept, ':b' => $blind, ':h' => password_hash($password, PASSWORD_BCRYPT), ':now' => gmdate('c')]);
        }
        rec_log_audit($pdo, '', $actor, 'hr_user_saved', "Saved RBAC user {$email} ({$role})");
        rec_json_out(['ok' => true]);
    }

    if ($action === 'user_delete') {
        $actor = rec_require_auth($pdo, $dataDir, $cmsStoreFile);
        if (!rec_is_privileged($actor)) {
            rec_json_out(['ok' => false, 'error' => 'Only Global Administrators or Registrar can delete users.'], 403);
        }
        $body = json_decode((string)file_get_contents('php://input'), true);
        $email = strtolower(trim((string)($body['email'] ?? '')));
        if (in_array($email, ['admin@fuatech.edu.ng', 'youngdestinya@fuatech.edu.ng', 'vc@fuatech.edu.ng'], true)) {
            rec_json_out(['ok' => false, 'error' => 'Protected executive accounts (Global Admin & Vice-Chancellor) cannot be deleted.'], 400);
        }
        $pdo->prepare('DELETE FROM hr_users WHERE lower(email) = :e')->execute([':e' => $email]);
        rec_log_audit($pdo, '', $actor, 'hr_user_deleted', "Deleted RBAC user {$email}");
        rec_json_out(['ok' => true]);
    }

    // 11. Public: New Recruitment Application Submission (multipart/form-data)
    $ip = rec_client_ip();
    if (!empty($_POST['website_url'])) {
        // Silent honeypot trap for bots
        rec_json_out(['ok' => false, 'error' => 'Spam detection triggered.'], 400);
    }
    if (!rec_check_rate_limit($pdo, $ip, 'submit', 12, 3600)) {
        rec_json_out(['ok' => false, 'error' => 'Too many submissions from this network. Please wait before submitting again.'], 429);
    }

    $category = trim((string)($_POST['category'] ?? ''));
    $position = trim((string)($_POST['position'] ?? ''));
    $scale = trim((string)($_POST['scale'] ?? ''));
    $department = trim((string)($_POST['department'] ?? ''));
    $fullName = trim((string)($_POST['fullName'] ?? ''));
    $email = strtolower(trim((string)($_POST['email'] ?? '')));
    $phone = trim((string)($_POST['phone'] ?? ''));
    $stateOfOrigin = trim((string)($_POST['stateOfOrigin'] ?? ''));
    $lga = trim((string)($_POST['lga'] ?? ''));
    $highestQualification = trim((string)($_POST['highestQualification'] ?? ''));
    $gradeClass = trim((string)($_POST['gradeClass'] ?? ''));
    $yearsExperience = (float)($_POST['yearsExperience'] ?? 0);
    $professionalBody = trim((string)($_POST['professionalBody'] ?? ''));
    $globalVisibility = trim((string)($_POST['globalVisibility'] ?? ''));
    $referees = json_decode((string)($_POST['referees'] ?? '[]'), true);

    if ($category === '' || $position === '' || $fullName === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $phone === '') {
        rec_json_out(['ok' => false, 'error' => 'Please complete all required candidate and position fields.'], 400);
    }
    if (!is_array($referees) || count($referees) < 3) {
        rec_json_out(['ok' => false, 'error' => 'Details of three (3) referees are required.'], 400);
    }
    if (empty($_FILES['applicationLetter']) || empty($_FILES['cv'])) {
        rec_json_out(['ok' => false, 'error' => 'Both Application Letter and Detailed CV must be uploaded.'], 400);
    }

    // Duplicate detection (same email + same position)
    $dupStmt = $pdo->prepare('SELECT ref_id FROM applications WHERE lower(email) = :email AND lower(position) = :pos LIMIT 1');
    $dupStmt->execute([':email' => $email, ':pos' => strtolower($position)]);
    $existingRef = $dupStmt->fetchColumn();
    if ($existingRef) {
        rec_json_out([
            'ok' => false,
            'error' => "An application for {$position} with this email address has already been logged (Reference ID: {$existingRef}). Use the Track Status tab to check your progress.",
        ], 409);
    }

    $refId = 'FUAT-REC-' . date('Y') . '-' . strtoupper(substr(bin2hex(random_bytes(3)), 0, 6));
    $appUploadDir = $uploadsBaseDir . '/' . $refId;
    if (!is_dir($appUploadDir)) {
        @mkdir($appUploadDir, 0755, true);
    }

    $letterRes = rec_save_upload_hardened($_FILES['applicationLetter'], $appUploadDir, 'letter');
    if (!$letterRes['ok']) {
        rec_json_out(['ok' => false, 'error' => 'Application Letter: ' . $letterRes['error']], 400);
    }

    $cvRes = rec_save_upload_hardened($_FILES['cv'], $appUploadDir, 'cv');
    if (!$cvRes['ok']) {
        rec_json_out(['ok' => false, 'error' => 'Curriculum Vitae (CV): ' . $cvRes['error']], 400);
    }

    $supportingDoc = null;
    if (!empty($_FILES['supportingDocs']) && ($_FILES['supportingDocs']['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_OK) {
        $supRes = rec_save_upload_hardened($_FILES['supportingDocs'], $appUploadDir, 'credentials');
        if (!$supRes['ok']) {
            rec_json_out(['ok' => false, 'error' => 'Supporting Credentials: ' . $supRes['error']], 400);
        }
        $supportingDoc = [
            'storedName' => $supRes['storedName'],
            'originalName' => $supRes['originalName'],
            'size' => $supRes['size'],
            'sha256' => $supRes['sha256'],
        ];
    }

    $documents = [
        'applicationLetter' => [
            'storedName' => $letterRes['storedName'],
            'originalName' => $letterRes['originalName'],
            'size' => $letterRes['size'],
            'sha256' => $letterRes['sha256'],
        ],
        'cv' => [
            'storedName' => $cvRes['storedName'],
            'originalName' => $cvRes['originalName'],
            'size' => $cvRes['size'],
            'sha256' => $cvRes['sha256'],
        ],
        'supportingDocs' => $supportingDoc,
    ];

    $screening = rec_evaluate_eligibility([
        'category' => $category,
        'position' => $position,
        'highestQualification' => $highestQualification,
        'gradeClass' => $gradeClass,
        'yearsExperience' => $yearsExperience,
        'professionalBody' => $professionalBody,
        'stateOfOrigin' => $stateOfOrigin,
    ]);

    $submittedAt = gmdate('c');
    $pdo->beginTransaction();
    try {
        $pdo->prepare("
            INSERT INTO applications (
                ref_id, submitted_at, updated_at, status, category, position, scale, department,
                full_name, email, phone, state_of_origin, lga, geo_zone, highest_qualification,
                grade_class, years_experience, professional_body, global_visibility,
                documents_json, eligibility_status, eligibility_score, eligibility_checks_json,
                hr_note, updated_by, ip_address
            ) VALUES (
                :ref_id, :submitted_at, :updated_at, 'Received', :category, :position, :scale, :department,
                :full_name, :email, :phone, :state_of_origin, :lga, :geo_zone, :highest_qualification,
                :grade_class, :years_experience, :professional_body, :global_visibility,
                :documents_json, :eligibility_status, :eligibility_score, :eligibility_checks_json,
                '', '', :ip
            )
        ")->execute([
            ':ref_id' => $refId,
            ':submitted_at' => $submittedAt,
            ':updated_at' => $submittedAt,
            ':category' => $category,
            ':position' => $position,
            ':scale' => $scale,
            ':department' => $department,
            ':full_name' => $fullName,
            ':email' => $email,
            ':phone' => $phone,
            ':state_of_origin' => $stateOfOrigin,
            ':lga' => $lga,
            ':geo_zone' => $screening['geoZone'],
            ':highest_qualification' => $highestQualification,
            ':grade_class' => $gradeClass,
            ':years_experience' => $yearsExperience,
            ':professional_body' => $professionalBody,
            ':global_visibility' => $globalVisibility,
            ':documents_json' => json_encode($documents, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE),
            ':eligibility_status' => $screening['status'],
            ':eligibility_score' => $screening['score'],
            ':eligibility_checks_json' => json_encode($screening['checks'], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE),
            ':ip' => $ip,
        ]);

        $refInsert = $pdo->prepare("
            INSERT INTO referees (app_ref_id, slot_index, name, title_org, email, phone, token, status)
            VALUES (:app_ref_id, :slot_index, :name, :title_org, :email, :phone, :token, 'Pending')
        ");
        foreach (array_slice($referees, 0, 3) as $idx => $rf) {
            $refInsert->execute([
                ':app_ref_id' => $refId,
                ':slot_index' => $idx + 1,
                ':name' => trim((string)($rf['name'] ?? '')),
                ':title_org' => trim((string)($rf['titleOrg'] ?? '')),
                ':email' => strtolower(trim((string)($rf['email'] ?? ''))),
                ':phone' => trim((string)($rf['phone'] ?? '')),
                ':token' => bin2hex(random_bytes(16)),
            ]);
        }

        rec_log_audit(
            $pdo,
            $refId,
            ['email' => $email, 'name' => $fullName, 'role' => 'Applicant'],
            'application_submitted',
            "Submitted for {$position} ({$scale}); Auto-screened: {$screening['status']} ({$screening['score']}%)"
        );
        $pdo->commit();
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) $pdo->rollBack();
        rec_json_out(['ok' => false, 'error' => 'Failed to persist application in SQLite database.'], 500);
    }

    // Automated email notifications via configurable SMTP / fallback
    $smtpCfg = rec_smtp_load($dataDir);
    $registrySubject = "[FUATech Recruitment] {$refId} — {$position} ({$fullName}) [{$screening['status']}]";
    $registryBody = "New Staff Recruitment Application Received\n"
        . "========================================\n"
        . "Reference ID: {$refId}\n"
        . "Auto-Eligibility: {$screening['status']} ({$screening['score']}%)\n"
        . "Applicant: {$fullName}\n"
        . "Email: {$email}\n"
        . "Phone: {$phone}\n"
        . "State / LGA: {$stateOfOrigin} / {$lga} ({$screening['geoZone']})\n"
        . "Category: {$category}\n"
        . "Position: {$position} ({$scale})\n"
        . ($department !== '' ? "Department: {$department}\n" : '')
        . "Highest Qualification: {$highestQualification} ({$gradeClass})\n"
        . "Cognate Experience: {$yearsExperience} year(s)\n"
        . ($professionalBody !== '' ? "Professional Registration: {$professionalBody}\n" : '')
        . "\nReview in FUATech Recruitment Command Center:\nhttps://fuatechportal.truststack.ng/recruitment-admin\n";

    if (!empty($smtpCfg['registryInbox'])) {
        rec_send_email($pdo, $dataDir, $refId, (string)$smtpCfg['registryInbox'], $registrySubject, $registryBody);
    }
    if (!empty($smtpCfg['ccInbox']) && $smtpCfg['ccInbox'] !== $smtpCfg['registryInbox']) {
        rec_send_email($pdo, $dataDir, $refId, (string)$smtpCfg['ccInbox'], $registrySubject, $registryBody);
    }

    $applicantSubject = "Application Received ({$refId}) — FUATech Obio Akpa";
    $applicantBody = "Dear {$fullName},\n\n"
        . "Thank you for applying to the Federal University of Agriculture and Technology (FUATech), Obio Akpa.\n\n"
        . "Application Reference ID: {$refId}\n"
        . "Position Applied For: {$position} ({$scale})\n"
        . ($department !== '' ? "Department: {$department}\n" : '')
        . "Status: Received by Office of the Registrar\n\n"
        . "Please retain your Reference ID to track your application status online at:\n"
        . "https://fuatech.truststack.ng/vacancies\n\n"
        . "Office of the Registrar\n"
        . "Federal University of Agriculture and Technology (FUATech), Obio Akpa\n"
        . "...Eco-innovation and Food Sustainability\n";
    rec_send_email($pdo, $dataDir, $refId, $email, $applicantSubject, $applicantBody);

    rec_json_out([
        'ok' => true,
        'message' => 'Your recruitment application has been received and logged with the Office of the Registrar.',
        'application' => [
            'refId' => $refId,
            'submittedAt' => $submittedAt,
            'status' => 'Received',
            'category' => $category,
            'position' => $position,
            'scale' => $scale,
            'department' => $department,
            'fullName' => $fullName,
            'email' => $email,
        ],
    ], 201);
}

rec_json_out(['ok' => false, 'error' => 'Method not allowed.'], 405);
