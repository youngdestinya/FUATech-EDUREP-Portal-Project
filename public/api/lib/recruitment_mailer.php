<?php
/**
 * FUATech Staff Recruitment — Configurable SMTP Mailer with Graceful Fallback
 * Stores configuration inside /api/data/recruitment-smtp.json (protected by .htaccess)
 * Supports TLS (STARTTLS on 587), SSL (SMTPS on 465), Plain (25), with automatic fallback to PHP mail()
 */

declare(strict_types=1);

function rec_smtp_defaults(): array {
    return [
        'enabled' => false,
        'host' => 'mail.fuatech.edu.ng',
        'port' => 465,
        'encryption' => 'ssl', // 'ssl' | 'tls' | 'none'
        'username' => 'recruitment@fuatech.edu.ng',
        'password' => '',
        'fromEmail' => 'recruitment@fuatech.edu.ng',
        'fromName' => 'FUATech Recruitment Desk',
        'replyTo' => 'recruitment@fuatech.edu.ng',
        'registryInbox' => 'recruitment@fuatech.edu.ng',
        'ccInbox' => 'recruitment.fuatech@gmail.com',
        'fallbackToPhpMail' => true,
    ];
}

function rec_smtp_load(string $dataDir): array {
    $file = $dataDir . '/recruitment-smtp.json';
    $defaults = rec_smtp_defaults();
    if (!is_file($file)) {
        return $defaults;
    }
    $raw = @file_get_contents($file);
    $decoded = $raw ? json_decode($raw, true) : null;
    if (!is_array($decoded)) {
        return $defaults;
    }
    return array_merge($defaults, $decoded);
}

function rec_smtp_save(string $dataDir, array $input): array {
    $current = rec_smtp_load($dataDir);
    $next = [
        'enabled' => !empty($input['enabled']),
        'host' => trim((string)($input['host'] ?? $current['host'])),
        'port' => max(1, min(65535, (int)($input['port'] ?? $current['port']))),
        'encryption' => in_array(($input['encryption'] ?? $current['encryption']), ['ssl', 'tls', 'none'], true)
            ? (string)($input['encryption'] ?? $current['encryption'])
            : 'ssl',
        'username' => trim((string)($input['username'] ?? $current['username'])),
        'password' => (isset($input['password']) && $input['password'] !== '' && $input['password'] !== '********')
            ? (string)$input['password']
            : (string)$current['password'],
        'fromEmail' => trim((string)($input['fromEmail'] ?? $current['fromEmail'])),
        'fromName' => trim((string)($input['fromName'] ?? $current['fromName'])),
        'replyTo' => trim((string)($input['replyTo'] ?? $current['replyTo'])),
        'registryInbox' => trim((string)($input['registryInbox'] ?? $current['registryInbox'])),
        'ccInbox' => trim((string)($input['ccInbox'] ?? $current['ccInbox'])),
        'fallbackToPhpMail' => array_key_exists('fallbackToPhpMail', $input) ? !empty($input['fallbackToPhpMail']) : (bool)$current['fallbackToPhpMail'],
    ];
    $file = $dataDir . '/recruitment-smtp.json';
    @file_put_contents($file, json_encode($next, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES), LOCK_EX);
    return $next;
}

function rec_smtp_public_view(array $cfg): array {
    $copy = $cfg;
    $copy['hasPassword'] = ($cfg['password'] ?? '') !== '';
    $copy['password'] = $copy['hasPassword'] ? '********' : '';
    return $copy;
}

function rec_smtp_expect($fp, array $codes): array {
    $response = '';
    while (($line = fgets($fp, 1024)) !== false) {
        $response .= $line;
        if (strlen($line) < 4 || $line[3] === ' ') {
            break;
        }
    }
    $code = (int)substr(trim($response), 0, 3);
    return [
        'ok' => in_array($code, $codes, true),
        'code' => $code,
        'raw' => trim($response),
    ];
}

function rec_smtp_cmd($fp, string $cmd, array $codes): array {
    fwrite($fp, $cmd . "\r\n");
    return rec_smtp_expect($fp, $codes);
}

function rec_send_via_smtp(array $cfg, string $to, string $subject, string $body): array {
    $host = (string)$cfg['host'];
    $port = (int)$cfg['port'];
    $enc = (string)$cfg['encryption'];
    $user = (string)$cfg['username'];
    $pass = (string)$cfg['password'];
    $fromEmail = (string)$cfg['fromEmail'];
    $fromName = (string)$cfg['fromName'];
    $replyTo = (string)$cfg['replyTo'];

    if ($host === '' || $port <= 0) {
        return ['ok' => false, 'error' => 'SMTP host or port is not configured.'];
    }

    $remote = ($enc === 'ssl' ? 'ssl://' : 'tcp://') . $host . ':' . $port;
    $ctx = stream_context_create([
        'ssl' => [
            'verify_peer' => false,
            'verify_peer_name' => false,
            'allow_self_signed' => true,
        ],
    ]);

    $errno = 0;
    $errstr = '';
    $fp = @stream_socket_client($remote, $errno, $errstr, 12, STREAM_CLIENT_CONNECT, $ctx);
    if (!$fp) {
        return ['ok' => false, 'error' => "SMTP connect failed ({$errno}): {$errstr}"];
    }
    stream_set_timeout($fp, 12);

    $greet = rec_smtp_expect($fp, [220]);
    if (!$greet['ok']) {
        fclose($fp);
        return ['ok' => false, 'error' => 'SMTP greeting failed: ' . $greet['raw']];
    }

    $heloHost = $_SERVER['SERVER_NAME'] ?? 'fuatech.edu.ng';
    $ehlo = rec_smtp_cmd($fp, "EHLO {$heloHost}", [250]);
    if (!$ehlo['ok']) {
        fclose($fp);
        return ['ok' => false, 'error' => 'EHLO failed: ' . $ehlo['raw']];
    }

    if ($enc === 'tls') {
        $starttls = rec_smtp_cmd($fp, 'STARTTLS', [220]);
        if (!$starttls['ok']) {
            fclose($fp);
            return ['ok' => false, 'error' => 'STARTTLS failed: ' . $starttls['raw']];
        }
        $crypto = @stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
        if (!$crypto) {
            fclose($fp);
            return ['ok' => false, 'error' => 'TLS negotiation failed.'];
        }
        $ehlo = rec_smtp_cmd($fp, "EHLO {$heloHost}", [250]);
        if (!$ehlo['ok']) {
            fclose($fp);
            return ['ok' => false, 'error' => 'Post-TLS EHLO failed: ' . $ehlo['raw']];
        }
    }

    if ($user !== '' && $pass !== '') {
        $auth = rec_smtp_cmd($fp, 'AUTH LOGIN', [334]);
        if (!$auth['ok']) {
            fclose($fp);
            return ['ok' => false, 'error' => 'AUTH LOGIN rejected: ' . $auth['raw']];
        }
        $uRes = rec_smtp_cmd($fp, base64_encode($user), [334]);
        if (!$uRes['ok']) {
            fclose($fp);
            return ['ok' => false, 'error' => 'SMTP username rejected: ' . $uRes['raw']];
        }
        $pRes = rec_smtp_cmd($fp, base64_encode($pass), [235]);
        if (!$pRes['ok']) {
            fclose($fp);
            return ['ok' => false, 'error' => 'SMTP password rejected: ' . $pRes['raw']];
        }
    }

    $mf = rec_smtp_cmd($fp, "MAIL FROM:<{$fromEmail}>", [250]);
    if (!$mf['ok']) {
        fclose($fp);
        return ['ok' => false, 'error' => 'MAIL FROM rejected: ' . $mf['raw']];
    }
    $rt = rec_smtp_cmd($fp, "RCPT TO:<{$to}>", [250, 251]);
    if (!$rt['ok']) {
        fclose($fp);
        return ['ok' => false, 'error' => 'RCPT TO rejected: ' . $rt['raw']];
    }
    $dt = rec_smtp_cmd($fp, 'DATA', [354]);
    if (!$dt['ok']) {
        fclose($fp);
        return ['ok' => false, 'error' => 'DATA command rejected: ' . $dt['raw']];
    }

    $safeSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    $headers = [
        "From: {$fromName} <{$fromEmail}>",
        "Reply-To: {$replyTo}",
        "To: <{$to}>",
        "Subject: {$safeSubject}",
        'Date: ' . date('r'),
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
    ];
    $dotStuffed = preg_replace('/^\./m', '..', str_replace(["\r\n", "\r"], "\n", $body));
    $payload = implode("\r\n", $headers) . "\r\n\r\n" . str_replace("\n", "\r\n", (string)$dotStuffed) . "\r\n.";

    fwrite($fp, $payload . "\r\n");
    $sent = rec_smtp_expect($fp, [250]);
    rec_smtp_cmd($fp, 'QUIT', [221, 250]);
    fclose($fp);

    if (!$sent['ok']) {
        return ['ok' => false, 'error' => 'Message body rejected: ' . $sent['raw']];
    }
    return ['ok' => true, 'error' => ''];
}

function rec_send_email(PDO $pdo, string $dataDir, string $appRefId, string $to, string $subject, string $body): array {
    $to = trim($to);
    if (!filter_var($to, FILTER_VALIDATE_EMAIL)) {
        return ['ok' => false, 'transport' => 'none', 'error' => 'Invalid recipient email address.'];
    }

    $cfg = rec_smtp_load($dataDir);
    $transport = 'php-mail';
    $ok = false;
    $errorMsg = '';

    if (!empty($cfg['enabled']) && !empty($cfg['host'])) {
        $transport = 'smtp';
        $smtpRes = rec_send_via_smtp($cfg, $to, $subject, $body);
        $ok = $smtpRes['ok'];
        $errorMsg = $smtpRes['error'];

        if (!$ok && !empty($cfg['fallbackToPhpMail'])) {
            $transport = 'smtp->php-mail';
            $headers = "From: {$cfg['fromName']} <{$cfg['fromEmail']}>\r\n"
                . "Reply-To: {$cfg['replyTo']}\r\n"
                . "Content-Type: text/plain; charset=UTF-8\r\n";
            $mailOk = @mail($to, $subject, $body, $headers);
            if ($mailOk) {
                $ok = true;
                $errorMsg = 'SMTP failed (' . $errorMsg . '); delivered via PHP mail() fallback.';
            } else {
                $errorMsg = 'SMTP failed (' . $errorMsg . ') and PHP mail() fallback also failed.';
            }
        }
    } else {
        $headers = "From: {$cfg['fromName']} <{$cfg['fromEmail']}>\r\n"
            . "Reply-To: {$cfg['replyTo']}\r\n"
            . "Content-Type: text/plain; charset=UTF-8\r\n";
        $ok = @mail($to, $subject, $body, $headers);
        if (!$ok) {
            $errorMsg = 'PHP mail() returned false. Configure SMTP in Settings for reliable delivery.';
        }
    }

    try {
        $stmt = $pdo->prepare("
            INSERT INTO email_logs (app_ref_id, recipient, subject, body, transport, status, error_message, created_at)
            VALUES (:ref, :recipient, :subject, :body, :transport, :status, :error_message, :created_at)
        ");
        $stmt->execute([
            ':ref' => $appRefId,
            ':recipient' => $to,
            ':subject' => $subject,
            ':body' => $body,
            ':transport' => $transport,
            ':status' => $ok ? 'sent' : 'failed',
            ':error_message' => $errorMsg,
            ':created_at' => gmdate('c'),
        ]);
    } catch (Throwable $e) {
        // never crash submission on email log write
    }

    return [
        'ok' => $ok,
        'transport' => $transport,
        'error' => $errorMsg,
    ];
}
