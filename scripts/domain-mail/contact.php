<?php
/**
 * Contact form handler for thinkinnovnexgen.co.jp (GoDaddy Apache + PHP).
 * GitHub Pages does not run this file. Recipients live in contact-recipients.php.
 */
declare(strict_types=1);

const CONTACT_FROM = 'noreply@thinkinnovnexgen.co.jp';
const CONTACT_MIN_SECONDS = 2;
const CONTACT_MAX_SECONDS = 7200;
const CONTACT_RATE_LIMIT = 5;
const CONTACT_RATE_WINDOW = 3600;

function contact_copy(string $lang): array
{
    if ($lang === 'ja') {
        return [
            'sent' => '送信しました。担当者からご連絡します。',
            'failed' => '送信できませんでした。しばらくしてからもう一度お試しください。急ぐ場合は info@thinkinnovnexgen.com へメールしてください。',
            'invalid' => '強調された項目をご確認ください。',
            'name' => 'お名前を入力してください。',
            'email' => '有効なメールアドレスを入力してください。',
            'message' => 'メッセージを入力してください。',
            'robot' => 'ロボットではないことを確認してください。',
            'wait' => '少し時間を置いてから、もう一度送信してください。',
            'rate' => 'このネットワークからの送信が続いています。しばらくしてからもう一度お試しください。急ぐ場合は info@thinkinnovnexgen.com へメールしてください。',
            'title_ok' => 'お問い合わせを受け付けました',
            'title_err' => 'お問い合わせを送信できませんでした',
            'back' => 'サイトに戻る',
        ];
    }
    return [
        'sent' => 'Thank you. Your message has been sent, and the team will reply.',
        'failed' => 'We could not send your message. Please try again in a moment, or email info@thinkinnovnexgen.com.',
        'invalid' => 'Check the highlighted fields.',
        'name' => 'Enter your name.',
        'email' => 'Enter a valid email address.',
        'message' => 'Enter a message.',
        'robot' => 'Please confirm you are not a robot.',
        'wait' => 'Please wait a moment and send the form again.',
        'rate' => 'Too many messages from this network. Please try again later, or email info@thinkinnovnexgen.com.',
        'title_ok' => 'Message sent',
        'title_err' => 'Message not sent',
        'back' => 'Back to the site',
    ];
}

function contact_lang(array $post): string
{
    $lang = strtolower(trim((string) ($post['lang'] ?? 'en')));
    return ($lang === 'ja' || $lang === 'jp') ? 'ja' : 'en';
}

function contact_recipients(): array
{
    $path = __DIR__ . '/contact-recipients.php';
    $list = is_file($path) ? require $path : [];
    if (!is_array($list)) {
        return [];
    }
    $clean = [];
    foreach ($list as $address) {
        $address = trim((string) $address);
        if (filter_var($address, FILTER_VALIDATE_EMAIL)) {
            $clean[] = $address;
        }
    }
    return array_values(array_unique($clean));
}

function contact_plain(string $value, int $max): string
{
    $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', '', $value) ?? '';
    $value = trim(str_replace(["\r\n", "\r"], "\n", $value));
    if (function_exists('mb_substr')) {
        return mb_substr($value, 0, $max, 'UTF-8');
    }
    return substr($value, 0, $max);
}

function contact_single_line(string $value, int $max): string
{
    return trim(preg_replace('/\s+/u', ' ', contact_plain($value, $max)) ?? '');
}

function contact_encode_header(string $value): string
{
    $value = contact_single_line($value, 180);
    if ($value === '' || !preg_match('/[^\x20-\x7E]/', $value)) {
        return $value;
    }
    $parts = [];
    $chunk = '';
    $chars = preg_split('//u', $value, -1, PREG_SPLIT_NO_EMPTY) ?: [];
    foreach ($chars as $char) {
        if (strlen($chunk . $char) > 40) {
            $parts[] = '=?UTF-8?B?' . base64_encode($chunk) . '?=';
            $chunk = '';
        }
        $chunk .= $char;
    }
    if ($chunk !== '') {
        $parts[] = '=?UTF-8?B?' . base64_encode($chunk) . '?=';
    }
    return implode(' ', $parts);
}

function contact_client_ip(array $server): string
{
    $ip = (string) ($server['REMOTE_ADDR'] ?? '');
    return filter_var($ip, FILTER_VALIDATE_IP) ? $ip : '0.0.0.0';
}

function contact_origin_ok(array $server): bool
{
    $source = trim((string) ($server['HTTP_ORIGIN'] ?? ''));
    if ($source === '') {
        $source = trim((string) ($server['HTTP_REFERER'] ?? ''));
    }
    if ($source === '') {
        return true;
    }
    $host = strtolower((string) parse_url($source, PHP_URL_HOST));
    $allowed = ['thinkinnovnexgen.co.jp', 'www.thinkinnovnexgen.co.jp'];
    if (PHP_SAPI === 'cli-server') {
        $allowed[] = '127.0.0.1';
        $allowed[] = 'localhost';
    }
    return in_array($host, $allowed, true);
}

function contact_rate_path(string $dir, string $ip): string
{
    return rtrim($dir, '/') . '/tin-contact-' . hash('sha256', $ip) . '.json';
}

function contact_rate_ok(string $dir, string $ip, int $now): bool
{
    if (!is_dir($dir) && !@mkdir($dir, 0700, true) && !is_dir($dir)) {
        return true;
    }
    $path = contact_rate_path($dir, $ip);
    $hits = [];
    if (is_file($path)) {
        $decoded = json_decode((string) file_get_contents($path), true);
        if (is_array($decoded)) {
            foreach ($decoded as $stamp) {
                if (is_int($stamp) && $stamp > $now - CONTACT_RATE_WINDOW) {
                    $hits[] = $stamp;
                }
            }
        }
    }
    if (count($hits) >= CONTACT_RATE_LIMIT) {
        return false;
    }
    $hits[] = $now;
    @file_put_contents($path, json_encode($hits), LOCK_EX);
    return true;
}

function contact_subject(string $name, string $company): string
{
    $subject = 'Website enquiry: ' . $name;
    if ($company !== '') {
        $subject .= ' (' . $company . ')';
    }
    return $subject;
}

function contact_bodies(array $fields, string $ip): array
{
    $lines = [
        'Website enquiry',
        '',
        'Name: ' . $fields['name'],
        'Email: ' . $fields['email'],
    ];
    if ($fields['company'] !== '') {
        $lines[] = 'Company: ' . $fields['company'];
    }
    $lines[] = 'Language: ' . $fields['lang'];
    $lines[] = '';
    $lines[] = $fields['message'];
    $lines[] = '';
    $lines[] = 'Connection: ' . $ip;
    $text = implode("\n", $lines);

    $html = '<!DOCTYPE html><html><body style="font-family:sans-serif;color:#17202a">'
        . '<p><strong>Website enquiry</strong></p><table>'
        . '<tr><td>Name</td><td>' . htmlspecialchars($fields['name'], ENT_QUOTES, 'UTF-8') . '</td></tr>'
        . '<tr><td>Email</td><td>' . htmlspecialchars($fields['email'], ENT_QUOTES, 'UTF-8') . '</td></tr>';
    if ($fields['company'] !== '') {
        $html .= '<tr><td>Company</td><td>' . htmlspecialchars($fields['company'], ENT_QUOTES, 'UTF-8') . '</td></tr>';
    }
    $html .= '<tr><td>Language</td><td>' . htmlspecialchars($fields['lang'], ENT_QUOTES, 'UTF-8') . '</td></tr></table>'
        . '<p>' . nl2br(htmlspecialchars($fields['message'], ENT_QUOTES, 'UTF-8')) . '</p>'
        . '<p>Connection: ' . htmlspecialchars($ip, ENT_QUOTES, 'UTF-8') . '</p></body></html>';
    return [$text, $html];
}

function contact_deliver(string $to, string $subject, string $text, string $html, string $replyTo): bool
{
    $boundary = 'tin_' . bin2hex(random_bytes(8));
    $body = "--{$boundary}\r\n"
        . "Content-Type: text/plain; charset=UTF-8\r\n"
        . "Content-Transfer-Encoding: 8bit\r\n\r\n"
        . $text . "\r\n"
        . "--{$boundary}\r\n"
        . "Content-Type: text/html; charset=UTF-8\r\n"
        . "Content-Transfer-Encoding: 8bit\r\n\r\n"
        . $html . "\r\n"
        . "--{$boundary}--\r\n";
    $headers = [
        'From: ThinkInnov Solution NEXGEN Technology <' . CONTACT_FROM . '>',
        'Reply-To: ' . $replyTo,
        'MIME-Version: 1.0',
        'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
        'Date: ' . gmdate('D, d M Y H:i:s') . ' +0000',
    ];
    $encodedSubject = contact_encode_header($subject);
    if (getenv('CONTACT_MAIL_LOG') && in_array(PHP_SAPI, ['cli', 'cli-server'], true)) {
        $record = "To: {$to}\r\nSubject: {$encodedSubject}\r\n" . implode("\r\n", $headers) . "\r\n\r\n" . $body . "\r\n";
        return file_put_contents(getenv('CONTACT_MAIL_LOG'), $record, FILE_APPEND | LOCK_EX) !== false;
    }
    return mail($to, $encodedSubject, $body, implode("\r\n", $headers), '-f' . CONTACT_FROM);
}

/**
 * @return array{status:int,ok:bool,message:string,fields:array<string,string>,lang:string,mailed:bool}
 */
function contact_handle(array $post, array $server, int $now, string $rateDir): array
{
    $lang = contact_lang($post);
    $copy = contact_copy($lang);
    $result = ['status' => 400, 'ok' => false, 'message' => $copy['failed'], 'fields' => [], 'lang' => $lang, 'mailed' => false];

    if (strtoupper((string) ($server['REQUEST_METHOD'] ?? 'POST')) !== 'POST') {
        $result['status'] = 405;
        return $result;
    }
    $length = (int) ($server['CONTENT_LENGTH'] ?? 0);
    if ($length > 30000) {
        $result['status'] = 413;
        return $result;
    }
    if (!contact_origin_ok($server)) {
        $result['status'] = 403;
        return $result;
    }

    $honeypot = trim((string) ($post['website'] ?? ''));
    if ($honeypot !== '') {
        $result['status'] = 200;
        $result['ok'] = true;
        $result['message'] = $copy['sent'];
        return $result;
    }

    $started = trim((string) ($post['started_at'] ?? ''));
    if ($started !== '') {
        if (!preg_match('/^\d{10,13}$/', $started)) {
            $result['message'] = $copy['wait'];
            $result['status'] = 400;
            return $result;
        }
        $startedAt = (int) $started;
        if ($startedAt > 9999999999) {
            $startedAt = (int) floor($startedAt / 1000);
        }
        $age = $now - $startedAt;
        if ($age < CONTACT_MIN_SECONDS || $age > CONTACT_MAX_SECONDS) {
            $result['message'] = $copy['wait'];
            $result['status'] = 400;
            return $result;
        }
    }

    $name = contact_single_line((string) ($post['name'] ?? ''), 120);
    $email = contact_single_line((string) ($post['email'] ?? ''), 254);
    $company = contact_single_line((string) ($post['company'] ?? ''), 160);
    $message = contact_plain((string) ($post['message'] ?? ''), 4000);
    $robot = trim((string) ($post['not_robot'] ?? ''));
    $fields = [];
    if ($name === '') {
        $fields['name'] = $copy['name'];
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', (string) ($post['email'] ?? ''))) {
        $fields['email'] = $copy['email'];
    }
    if ($message === '') {
        $fields['message'] = $copy['message'];
    }
    if ($robot === '') {
        $fields['not_robot'] = $copy['robot'];
    }
    if ($fields) {
        $result['status'] = 422;
        $result['message'] = $copy['invalid'];
        $result['fields'] = $fields;
        return $result;
    }

    $ip = contact_client_ip($server);
    if (!contact_rate_ok($rateDir, $ip, $now)) {
        $result['status'] = 429;
        $result['message'] = $copy['rate'];
        return $result;
    }

    $recipients = contact_recipients();
    if (!$recipients) {
        $result['status'] = 500;
        return $result;
    }
    [$text, $html] = contact_bodies([
        'name' => $name,
        'email' => $email,
        'company' => $company,
        'message' => $message,
        'lang' => $lang,
    ], $ip);
    $sent = contact_deliver(implode(', ', $recipients), contact_subject($name, $company), $text, $html, $email);
    if (!$sent) {
        $result['status'] = 502;
        return $result;
    }
    $result['status'] = 200;
    $result['ok'] = true;
    $result['message'] = $copy['sent'];
    $result['mailed'] = true;
    return $result;
}

function contact_wants_json(array $server): bool
{
    $accept = strtolower((string) ($server['HTTP_ACCEPT'] ?? ''));
    return str_contains($accept, 'application/json');
}

function contact_html_page(array $result): string
{
    $copy = contact_copy($result['lang']);
    $title = $result['ok'] ? $copy['title_ok'] : $copy['title_err'];
    $message = htmlspecialchars($result['message'], ENT_QUOTES, 'UTF-8');
    $heading = htmlspecialchars($title, ENT_QUOTES, 'UTF-8');
    $back = htmlspecialchars($copy['back'], ENT_QUOTES, 'UTF-8');
    $lang = $result['lang'] === 'ja' ? 'ja' : 'en';
    return '<!DOCTYPE html><html lang="' . $lang . '"><head><meta charset="utf-8">'
        . '<meta name="viewport" content="width=device-width,initial-scale=1">'
        . '<meta name="robots" content="noindex"><title>' . $heading . '</title>'
        . '<style>body{margin:0;font-family:sans-serif;background:#07131c;color:#fff}'
        . 'main{max-width:36rem;margin:12vh auto;padding:2rem}a{color:#ffb08a}</style></head><body><main>'
        . '<h1>' . $heading . '</h1><p>' . $message . '</p><p><a href="/#contact">' . $back . '</a></p>'
        . '</main></body></html>';
}

function contact_emit(array $result, array $server): void
{
    http_response_code($result['status']);
    if (contact_wants_json($server)) {
        header('Content-Type: application/json; charset=UTF-8');
        header('Cache-Control: no-store');
        echo json_encode([
            'ok' => $result['ok'],
            'message' => $result['message'],
            'fields' => $result['fields'],
        ], JSON_UNESCAPED_UNICODE);
        return;
    }
    header('Content-Type: text/html; charset=UTF-8');
    header('Cache-Control: no-store');
    echo contact_html_page($result);
}

if (!defined('CONTACT_LIBRARY')) {
    contact_emit(
        contact_handle($_POST, $_SERVER, time(), sys_get_temp_dir()),
        $_SERVER
    );
}
