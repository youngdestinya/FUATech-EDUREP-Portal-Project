<?php
/**
 * FUATech Staff Recruitment — SQLite (WAL Mode) Database Layer
 * Zero-loss auto-migration from legacy recruitment-applications.json
 */

declare(strict_types=1);

function rec_ensure_vault(string $dataDir, string $uploadsBaseDir): void {
    if (!is_dir($dataDir)) {
        @mkdir($dataDir, 0755, true);
    }
    if (!is_dir($uploadsBaseDir)) {
        @mkdir($uploadsBaseDir, 0755, true);
    }

    $dataHtaccess = $dataDir . '/.htaccess';
    $dataRules = "Options -Indexes\n<FilesMatch \"\\.(sqlite|sqlite3|sqlite-wal|sqlite-shm|db|json|bak|log|pdf|doc|docx|jpg|jpeg|png|php|phtml|phar)$\">\n  Require all denied\n</FilesMatch>\n";
    if (!file_exists($dataHtaccess) || strpos((string)@file_get_contents($dataHtaccess), 'sqlite') === false) {
        @file_put_contents($dataHtaccess, $dataRules);
    }

    $uploadsHtaccess = $uploadsBaseDir . '/.htaccess';
    $uploadRules = "Options -Indexes\nRequire all denied\n<FilesMatch \"\\.(php|php5|phtml|phar)$\">\n  Require all denied\n</FilesMatch>\n";
    if (!file_exists($uploadsHtaccess) || strpos((string)@file_get_contents($uploadsHtaccess), 'phtml') === false) {
        @file_put_contents($uploadsHtaccess, $uploadRules);
    }
}

function rec_get_secret(string $dataDir): string {
    $secretFile = $dataDir . '/.recruitment-secret.key';
    if (is_file($secretFile)) {
        $existing = trim((string)@file_get_contents($secretFile));
        if (strlen($existing) >= 32) {
            return $existing;
        }
    }
    $generated = bin2hex(random_bytes(32));
    @file_put_contents($secretFile, $generated, LOCK_EX);
    return $generated;
}

function rec_db(string $dataDir): PDO {
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $dbPath = $dataDir . '/recruitment.sqlite';
    $pdo = new PDO('sqlite:' . $dbPath, null, null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);

    $pdo->exec('PRAGMA journal_mode = WAL;');
    $pdo->exec('PRAGMA synchronous = NORMAL;');
    $pdo->exec('PRAGMA busy_timeout = 5000;');
    $pdo->exec('PRAGMA foreign_keys = ON;');

    rec_init_schema($pdo);
    rec_migrate_legacy_json($pdo, $dataDir);
    rec_seed_default_users($pdo);

    return $pdo;
}

function rec_init_schema(PDO $pdo): void {
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS applications (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            ref_id TEXT NOT NULL UNIQUE,
            submitted_at TEXT NOT NULL,
            updated_at TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'Received',
            category TEXT NOT NULL,
            position TEXT NOT NULL,
            scale TEXT NOT NULL DEFAULT '',
            department TEXT NOT NULL DEFAULT '',
            full_name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            state_of_origin TEXT NOT NULL DEFAULT '',
            lga TEXT NOT NULL DEFAULT '',
            geo_zone TEXT NOT NULL DEFAULT '',
            highest_qualification TEXT NOT NULL DEFAULT '',
            grade_class TEXT NOT NULL DEFAULT '',
            years_experience REAL NOT NULL DEFAULT 0,
            professional_body TEXT NOT NULL DEFAULT '',
            global_visibility TEXT NOT NULL DEFAULT '',
            documents_json TEXT NOT NULL DEFAULT '{}',
            eligibility_status TEXT NOT NULL DEFAULT 'Needs Review',
            eligibility_score INTEGER NOT NULL DEFAULT 0,
            eligibility_checks_json TEXT NOT NULL DEFAULT '[]',
            composite_score REAL DEFAULT NULL,
            hr_note TEXT NOT NULL DEFAULT '',
            updated_by TEXT NOT NULL DEFAULT '',
            ip_address TEXT NOT NULL DEFAULT ''
        );

        CREATE INDEX IF NOT EXISTS idx_apps_status ON applications(status);
        CREATE INDEX IF NOT EXISTS idx_apps_category ON applications(category);
        CREATE INDEX IF NOT EXISTS idx_apps_position ON applications(position);
        CREATE INDEX IF NOT EXISTS idx_apps_email ON applications(email);
        CREATE INDEX IF NOT EXISTS idx_apps_state ON applications(state_of_origin);
        CREATE INDEX IF NOT EXISTS idx_apps_submitted ON applications(submitted_at DESC);

        CREATE TABLE IF NOT EXISTS referees (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            app_ref_id TEXT NOT NULL,
            slot_index INTEGER NOT NULL,
            name TEXT NOT NULL,
            title_org TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            token TEXT NOT NULL UNIQUE,
            status TEXT NOT NULL DEFAULT 'Pending',
            requested_at TEXT DEFAULT NULL,
            submitted_at TEXT DEFAULT NULL,
            relationship TEXT NOT NULL DEFAULT '',
            recommendation TEXT NOT NULL DEFAULT '',
            rating INTEGER DEFAULT NULL,
            comments TEXT NOT NULL DEFAULT '',
            letter_stored_name TEXT NOT NULL DEFAULT '',
            letter_original_name TEXT NOT NULL DEFAULT '',
            FOREIGN KEY (app_ref_id) REFERENCES applications(ref_id) ON DELETE CASCADE
        );

        CREATE INDEX IF NOT EXISTS idx_referees_app ON referees(app_ref_id);
        CREATE INDEX IF NOT EXISTS idx_referees_token ON referees(token);

        CREATE TABLE IF NOT EXISTS evaluations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            app_ref_id TEXT NOT NULL,
            evaluator_email TEXT NOT NULL,
            evaluator_name TEXT NOT NULL,
            evaluator_role TEXT NOT NULL DEFAULT '',
            score_qualification INTEGER NOT NULL,
            score_experience INTEGER NOT NULL,
            score_research INTEGER NOT NULL,
            score_professional INTEGER NOT NULL,
            score_fit INTEGER NOT NULL,
            weighted_total REAL NOT NULL,
            recommendation TEXT NOT NULL DEFAULT 'Consider',
            justification TEXT NOT NULL DEFAULT '',
            created_at TEXT NOT NULL,
            updated_at TEXT NOT NULL,
            UNIQUE(app_ref_id, evaluator_email),
            FOREIGN KEY (app_ref_id) REFERENCES applications(ref_id) ON DELETE CASCADE
        );

        CREATE INDEX IF NOT EXISTS idx_eval_app ON evaluations(app_ref_id);

        CREATE TABLE IF NOT EXISTS audit_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            app_ref_id TEXT NOT NULL DEFAULT '',
            actor_email TEXT NOT NULL,
            actor_name TEXT NOT NULL,
            actor_role TEXT NOT NULL DEFAULT '',
            action TEXT NOT NULL,
            details TEXT NOT NULL DEFAULT '',
            created_at TEXT NOT NULL
        );

        CREATE INDEX IF NOT EXISTS idx_audit_app ON audit_logs(app_ref_id);
        CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_logs(created_at DESC);

        CREATE TABLE IF NOT EXISTS email_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            app_ref_id TEXT NOT NULL DEFAULT '',
            recipient TEXT NOT NULL,
            subject TEXT NOT NULL,
            body TEXT NOT NULL,
            transport TEXT NOT NULL DEFAULT 'mail',
            status TEXT NOT NULL DEFAULT 'sent',
            error_message TEXT NOT NULL DEFAULT '',
            created_at TEXT NOT NULL
        );

        CREATE INDEX IF NOT EXISTS idx_email_app ON email_logs(app_ref_id);
        CREATE INDEX IF NOT EXISTS idx_email_created ON email_logs(created_at DESC);

        CREATE TABLE IF NOT EXISTS hr_users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT NOT NULL UNIQUE,
            name TEXT NOT NULL,
            role TEXT NOT NULL DEFAULT 'HR Desk Officer',
            scope_cadre TEXT NOT NULL DEFAULT 'ALL',
            scope_department TEXT NOT NULL DEFAULT 'ALL',
            blind_review_enforced INTEGER NOT NULL DEFAULT 0,
            password_hash TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'Active',
            created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS rate_limits (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            ip_address TEXT NOT NULL,
            endpoint TEXT NOT NULL,
            created_at INTEGER NOT NULL
        );

        CREATE INDEX IF NOT EXISTS idx_rate_ip ON rate_limits(ip_address, endpoint, created_at);
    ");
}

function rec_seed_default_users(PDO $pdo): void {
    $now = gmdate('c');
    $defaults = [
        [
            'email' => 'admin@fuatech.edu.ng',
            'name' => 'FUATech Chief Administrator',
            'role' => 'Global Administrator',
            'scope_cadre' => 'ALL',
            'scope_department' => 'ALL',
            'blind_review_enforced' => 0,
            'password' => '500908#Major',
        ],
        [
            'email' => 'youngdestinya@fuatech.edu.ng',
            'name' => 'System Architect (Global Admin)',
            'role' => 'Global Administrator',
            'scope_cadre' => 'ALL',
            'scope_department' => 'ALL',
            'blind_review_enforced' => 0,
            'password' => '500908#Major',
        ],
        [
            'email' => 'vc@fuatech.edu.ng',
            'name' => 'Office of the Vice-Chancellor (Prof. Joseph Essien)',
            'role' => 'Vice-Chancellor',
            'scope_cadre' => 'ALL',
            'scope_department' => 'ALL',
            'blind_review_enforced' => 0,
            'password' => 'FUATechVc@2026!',
        ],
        [
            'email' => 'registrar@fuatech.edu.ng',
            'name' => 'Office of the Registrar',
            'role' => 'Registrar',
            'scope_cadre' => 'ALL',
            'scope_department' => 'ALL',
            'blind_review_enforced' => 0,
            'password' => 'FUATechCms@2026!',
        ],
        [
            'email' => 'recruitment@fuatech.edu.ng',
            'name' => 'FUATech Recruitment & HR Desk',
            'role' => 'HR Desk Officer',
            'scope_cadre' => 'ALL',
            'scope_department' => 'ALL',
            'blind_review_enforced' => 0,
            'password' => 'FUATechHr@2026!',
        ],
        [
            'email' => 'apc.panel@fuatech.edu.ng',
            'name' => 'A&PC Screening Panelist',
            'role' => 'A&PC Panelist',
            'scope_cadre' => 'ALL',
            'scope_department' => 'ALL',
            'blind_review_enforced' => 1,
            'password' => 'FUATechApc@2026!',
        ],
    ];

    $stmt = $pdo->prepare("
        INSERT OR IGNORE INTO hr_users
        (email, name, role, scope_cadre, scope_department, blind_review_enforced, password_hash, status, created_at)
        VALUES (:email, :name, :role, :scope_cadre, :scope_department, :blind, :hash, 'Active', :created_at)
    ");

    foreach ($defaults as $u) {
        $stmt->execute([
            ':email' => $u['email'],
            ':name' => $u['name'],
            ':role' => $u['role'],
            ':scope_cadre' => $u['scope_cadre'],
            ':scope_department' => $u['scope_department'],
            ':blind' => $u['blind_review_enforced'],
            ':hash' => password_hash($u['password'], PASSWORD_BCRYPT),
            ':created_at' => $now,
        ]);
    }
}

function rec_migrate_legacy_json(PDO $pdo, string $dataDir): void {
    $legacyFile = $dataDir . '/recruitment-applications.json';
    if (!is_file($legacyFile)) {
        return;
    }
    $raw = @file_get_contents($legacyFile);
    if ($raw === false || trim($raw) === '') {
        return;
    }
    $decoded = json_decode($raw, true);
    if (!is_array($decoded) || count($decoded) === 0) {
        return;
    }

    $checkStmt = $pdo->prepare("SELECT 1 FROM applications WHERE ref_id = :ref");
    $insertApp = $pdo->prepare("
        INSERT INTO applications (
            ref_id, submitted_at, updated_at, status, category, position, scale, department,
            full_name, email, phone, state_of_origin, lga, geo_zone, highest_qualification,
            grade_class, years_experience, professional_body, global_visibility,
            documents_json, eligibility_status, eligibility_score, eligibility_checks_json,
            hr_note, updated_by
        ) VALUES (
            :ref_id, :submitted_at, :updated_at, :status, :category, :position, :scale, :department,
            :full_name, :email, :phone, :state_of_origin, :lga, :geo_zone, :highest_qualification,
            :grade_class, :years_experience, :professional_body, :global_visibility,
            :documents_json, :eligibility_status, :eligibility_score, :eligibility_checks_json,
            :hr_note, :updated_by
        )
    ");
    $insertRef = $pdo->prepare("
        INSERT INTO referees (app_ref_id, slot_index, name, title_org, email, phone, token, status)
        VALUES (:app_ref_id, :slot_index, :name, :title_org, :email, :phone, :token, 'Pending')
    ");

    $pdo->beginTransaction();
    try {
        foreach ($decoded as $item) {
            if (!is_array($item) || empty($item['refId'])) {
                continue;
            }
            $refId = strtoupper(trim((string)$item['refId']));
            $checkStmt->execute([':ref' => $refId]);
            if ($checkStmt->fetchColumn()) {
                continue;
            }

            $screening = rec_evaluate_eligibility([
                'category' => (string)($item['category'] ?? ''),
                'position' => (string)($item['position'] ?? ''),
                'highestQualification' => (string)($item['highestQualification'] ?? ''),
                'gradeClass' => (string)($item['gradeClass'] ?? ''),
                'yearsExperience' => (float)($item['yearsExperience'] ?? 0),
                'professionalBody' => (string)($item['professionalBody'] ?? ''),
                'stateOfOrigin' => (string)($item['stateOfOrigin'] ?? ''),
            ]);

            $insertApp->execute([
                ':ref_id' => $refId,
                ':submitted_at' => (string)($item['submittedAt'] ?? gmdate('c')),
                ':updated_at' => (string)($item['updatedAt'] ?? $item['submittedAt'] ?? gmdate('c')),
                ':status' => (string)($item['status'] ?? 'Received'),
                ':category' => (string)($item['category'] ?? ''),
                ':position' => (string)($item['position'] ?? ''),
                ':scale' => (string)($item['scale'] ?? ''),
                ':department' => (string)($item['department'] ?? ''),
                ':full_name' => (string)($item['fullName'] ?? ''),
                ':email' => strtolower(trim((string)($item['email'] ?? ''))),
                ':phone' => (string)($item['phone'] ?? ''),
                ':state_of_origin' => (string)($item['stateOfOrigin'] ?? ''),
                ':lga' => (string)($item['lga'] ?? ''),
                ':geo_zone' => $screening['geoZone'],
                ':highest_qualification' => (string)($item['highestQualification'] ?? ''),
                ':grade_class' => (string)($item['gradeClass'] ?? ''),
                ':years_experience' => (float)($item['yearsExperience'] ?? 0),
                ':professional_body' => (string)($item['professionalBody'] ?? ''),
                ':global_visibility' => (string)($item['globalVisibility'] ?? ''),
                ':documents_json' => json_encode($item['documents'] ?? [], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE),
                ':eligibility_status' => $screening['status'],
                ':eligibility_score' => $screening['score'],
                ':eligibility_checks_json' => json_encode($screening['checks'], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE),
                ':hr_note' => (string)($item['hrNote'] ?? ''),
                ':updated_by' => (string)($item['updatedBy'] ?? ''),
            ]);

            if (!empty($item['referees']) && is_array($item['referees'])) {
                foreach ($item['referees'] as $idx => $rf) {
                    if (!is_array($rf)) continue;
                    $insertRef->execute([
                        ':app_ref_id' => $refId,
                        ':slot_index' => $idx + 1,
                        ':name' => trim((string)($rf['name'] ?? '')),
                        ':title_org' => trim((string)($rf['titleOrg'] ?? '')),
                        ':email' => strtolower(trim((string)($rf['email'] ?? ''))),
                        ':phone' => trim((string)($rf['phone'] ?? '')),
                        ':token' => bin2hex(random_bytes(16)),
                    ]);
                }
            }
        }
        $pdo->commit();
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
    }
}

function rec_log_audit(PDO $pdo, string $appRefId, array $actor, string $action, string $details = ''): void {
    $stmt = $pdo->prepare("
        INSERT INTO audit_logs (app_ref_id, actor_email, actor_name, actor_role, action, details, created_at)
        VALUES (:ref, :email, :name, :role, :action, :details, :created_at)
    ");
    $stmt->execute([
        ':ref' => $appRefId,
        ':email' => (string)($actor['email'] ?? 'system@fuatech.edu.ng'),
        ':name' => (string)($actor['name'] ?? 'System'),
        ':role' => (string)($actor['role'] ?? 'System'),
        ':action' => $action,
        ':details' => $details,
        ':created_at' => gmdate('c'),
    ]);
}

function rec_check_rate_limit(PDO $pdo, string $ip, string $endpoint, int $maxHits = 15, int $windowSeconds = 3600): bool {
    $now = time();
    $cutoff = $now - $windowSeconds;
    $pdo->prepare("DELETE FROM rate_limits WHERE created_at < :cutoff")->execute([':cutoff' => $cutoff]);
    $stmt = $pdo->prepare("SELECT COUNT(*) FROM rate_limits WHERE ip_address = :ip AND endpoint = :ep AND created_at >= :cutoff");
    $stmt->execute([':ip' => $ip, ':ep' => $endpoint, ':cutoff' => $cutoff]);
    $hits = (int)$stmt->fetchColumn();
    if ($hits >= $maxHits) {
        return false;
    }
    $pdo->prepare("INSERT INTO rate_limits (ip_address, endpoint, created_at) VALUES (:ip, :ep, :now)")
        ->execute([':ip' => $ip, ':ep' => $endpoint, ':now' => $now]);
    return true;
}
