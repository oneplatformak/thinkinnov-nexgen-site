<?php
define('CONTACT_LIBRARY', true);
require __DIR__ . '/contact.php';

$failures = 0;
function expect(bool $ok, string $label): void
{
    global $failures;
    if ($ok) {
        echo "ok  {$label}\n";
        return;
    }
    $failures++;
    echo "FAIL {$label}\n";
}

$log = sys_get_temp_dir() . '/tin-contact-test.log';
putenv('CONTACT_MAIL_LOG=' . $log);
$rate = sys_get_temp_dir() . '/tin-contact-rate-' . bin2hex(random_bytes(4));
mkdir($rate);

function post(array $extra = []): array
{
    return array_merge([
        'name' => 'Ada Lovelace',
        'email' => 'ada@example.com',
        'message' => "Hello team,\nplease call me.",
        'not_robot' => 'on',
        'website' => '',
        'started_at' => (string) (time() - 30),
        'lang' => 'en',
    ], $extra);
}

$server = ['REQUEST_METHOD' => 'POST', 'REMOTE_ADDR' => '203.0.113.10', 'HTTP_ORIGIN' => 'https://thinkinnovnexgen.co.jp'];

@unlink($log);
$result = contact_handle(post(), $server, time(), $rate);
$mail = (string) file_get_contents($log);
expect($result['ok'] === true && $result['mailed'] === true, 'valid enquiry is mailed');
foreach ([
    'mohan@thinkinnovnexgen.co.jp',
    'rajesh@thinkinnovnexgen.co.jp',
    'bala.sabari@thinkinnovnexgen.co.jp',
    'ebuchi_taku@thinkinnovnexgen.co.jp',
    'info@thinkinnovnexgen.com',
    'hayakawa_masao@thinkinnovnexgen.co.jp',
] as $address) {
    expect(str_contains($mail, $address), "recipient {$address}");
}
expect(str_contains($mail, 'Reply-To: ada@example.com'), 'reply-to is the enquirer');
expect(str_contains($mail, 'From: ThinkInnov Solution NEXGEN Technology <noreply@thinkinnovnexgen.co.jp>'), 'from is noreply');
expect(str_contains($mail, 'Subject: Website enquiry: Ada Lovelace'), 'subject uses the name');
expect(!str_contains($mail, '(Ada'), 'subject omits an empty company');
expect(str_contains($mail, 'Content-Type: text/plain') && str_contains($mail, 'Content-Type: text/html'), 'plain and html parts');
expect(str_contains($mail, 'Hello team,'), 'message body is kept');
expect(!str_contains($mail, 'Bcc:'), 'no injected bcc');

@unlink($log);
$result = contact_handle(post(['company' => 'Analytical Engines']), $server, time(), $rate);
$mail = (string) file_get_contents($log);
expect(str_contains($mail, 'Subject: Website enquiry: Ada Lovelace (Analytical Engines)'), 'subject includes company when sent');

@unlink($log);
$result = contact_handle(post(['name' => "Ada\r\nBcc: evil@example.com", 'email' => "ada@example.com\r\nBcc: evil@example.com"]), $server, time(), $rate);
expect($result['ok'] === false && isset($result['fields']['email']), 'newline in email is rejected');
expect(!is_file($log), 'rejected email does not send');

$result = contact_handle(post(['website' => 'http://spam.test']), $server, time(), $rate);
expect($result['ok'] === true && $result['mailed'] === false, 'honeypot pretends success and does not send');

$result = contact_handle(post(['started_at' => (string) time()]), $server, time(), $rate);
expect($result['ok'] === false && $result['status'] === 400, 'instant timestamp is rejected');

$result = contact_handle(post(['started_at' => '']), $server, time(), $rate);
expect($result['ok'] === true && $result['mailed'] === true, 'missing timestamp still sends for no-js');

$result = contact_handle(post(['lang' => 'ja', 'name' => '山田太郎']), $server, time(), $rate);
expect($result['message'] === '送信しました。担当者からご連絡します。', 'japanese success copy');
$mail = (string) file_get_contents($log);
expect(str_contains($mail, '=?UTF-8?B?'), 'japanese name is encoded in the subject');
expect(!preg_match('/Subject:.*\r\nBcc/s', $mail), 'encoded subject does not open a header');

$result = contact_handle(post(['name' => '']), $server, time(), $rate);
expect($result['status'] === 422 && $result['fields']['name'] !== '', 'missing name is a field error');

$fastServer = $server;
$fastServer['REMOTE_ADDR'] = '203.0.113.44';
$fastRate = $rate . '-fast';
mkdir($fastRate);
for ($i = 0; $i < 5; $i++) {
    $again = contact_handle(post(), $fastServer, time(), $fastRate);
    expect($again['ok'] === true, "rate slot {$i}");
}
$blocked = contact_handle(post(), $fastServer, time(), $fastRate);
expect($blocked['status'] === 429 && $blocked['mailed'] === false, 'sixth send is rate limited');

$foreign = $server;
$foreign['HTTP_ORIGIN'] = 'https://example.test';
$foreign['REMOTE_ADDR'] = '203.0.113.99';
$denied = contact_handle(post(), $foreign, time(), $rate);
expect($denied['status'] === 403, 'other origins are rejected');

$html = contact_html_page(['ok' => true, 'lang' => 'en', 'message' => 'Thank you. Your message has been sent, and the team will reply.', 'fields' => []]);
expect(str_contains($html, 'Message sent') && str_contains($html, 'noindex'), 'no-js success page');

$recipients = contact_recipients();
expect(count($recipients) === 6 && $recipients[4] === 'info@thinkinnovnexgen.com' && $recipients[5] === 'hayakawa_masao@thinkinnovnexgen.co.jp', 'recipient list has six addresses');

echo $failures === 0 ? "PASS\n" : "FAIL {$failures}\n";
exit($failures === 0 ? 0 : 1);
