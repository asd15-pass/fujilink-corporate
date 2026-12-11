<?php
// お問い合わせフォームの送信先。PHP 7.3 以上で動く書き方にしています。

const MAIL_TO = 'ueno@alchemy-lab.jp';
const MAIL_FROM = 'info@fujilink.co.jp';
const MAIL_FROM_NAME = '株式会社FUJI LINK';
const SITE_NAME = '株式会社FUJI LINK';

const KINDS = ['施工のご相談', 'お見積り依頼', '採用について', 'その他'];
const RECRUIT_KIND = '採用について';

const INQUIRY_FIELDS = [
    'name' => ['label' => 'お名前', 'required' => true, 'max' => 100],
    'company' => ['label' => '会社名', 'required' => false, 'max' => 100],
    'email' => ['label' => 'メールアドレス', 'required' => true, 'max' => 254, 'email' => true],
    'tel' => ['label' => '電話番号', 'required' => false, 'max' => 30],
    'message' => ['label' => 'お問い合わせ内容', 'required' => true, 'max' => 5000, 'multiline' => true],
];

const RECRUIT_FIELDS = [
    'name' => ['label' => 'お名前', 'required' => true, 'max' => 100],
    'gender' => ['label' => '性別', 'required' => true, 'options' => ['男性', '女性', 'その他']],
    'age' => ['label' => '年齢', 'required' => true, 'max' => 3, 'digits' => true],
    'email' => ['label' => 'メールアドレス', 'required' => true, 'max' => 254, 'email' => true],
    'tel' => ['label' => '電話番号', 'required' => false, 'max' => 30],
    'motivation' => ['label' => '志望動機', 'required' => true, 'max' => 1000, 'multiline' => true],
    'pr' => ['label' => '自己PR', 'required' => true, 'max' => 1000, 'multiline' => true],
    'commute' => ['label' => '事務所までの通勤手段/時間', 'required' => true, 'max' => 200],
    'career' => ['label' => '職務経歴', 'required' => true, 'max' => 1000, 'multiline' => true],
    'license' => ['label' => '資格', 'required' => false, 'max' => 1000, 'multiline' => true],
    'other' => ['label' => 'そのほか', 'required' => false, 'max' => 2000, 'multiline' => true],
];

mb_language('uni');
mb_internal_encoding('UTF-8');
header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond($status, $body)
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

function clean($value, $multiline)
{
    if (!is_string($value)) {
        return '';
    }
    if (!mb_check_encoding($value, 'UTF-8')) {
        return '';
    }
    $value = str_replace(["\r\n", "\r"], "\n", $value);
    $pattern = $multiline ? '/[\x00-\x09\x0B-\x1F\x7F]/u' : '/[\x00-\x1F\x7F]/u';
    return trim(preg_replace($pattern, '', $value));
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'message' => '不正なリクエストです。']);
}

// ボット対策：画面に出ない入力欄に値が入っていたら、送ったふりをして何もしない
if (isset($_POST['website']) && $_POST['website'] !== '') {
    respond(200, ['ok' => true]);
}

$kind = clean(isset($_POST['kind']) ? $_POST['kind'] : '', false);
if (!in_array($kind, KINDS, true)) {
    respond(400, ['ok' => false, 'message' => 'お問い合わせ種別を選択してください。']);
}
$fields = $kind === RECRUIT_KIND ? RECRUIT_FIELDS : INQUIRY_FIELDS;

if (!isset($_POST['agree']) || $_POST['agree'] !== '1') {
    respond(400, ['ok' => false, 'message' => '個人情報の取り扱いへの同意が必要です。']);
}

$values = [];
$errors = [];
foreach ($fields as $name => $f) {
    $multiline = !empty($f['multiline']);
    $v = clean(isset($_POST[$name]) ? $_POST[$name] : '', $multiline);
    if ($name === 'age') {
        $v = mb_convert_kana($v, 'n');
    }
    $values[$name] = $v;
    $label = $f['label'];

    if ($v === '') {
        if ($f['required']) {
            $errors[$name] = $label . (isset($f['options']) ? 'を選択してください' : 'を入力してください');
        }
        continue;
    }
    if (isset($f['max']) && mb_strlen($v) > $f['max']) {
        $errors[$name] = $label . 'は' . $f['max'] . '文字以内で入力してください';
    } elseif (isset($f['options']) && !in_array($v, $f['options'], true)) {
        $errors[$name] = $label . 'を選択してください';
    } elseif (!empty($f['digits']) && !preg_match('/\A[0-9]+\z/', $v)) {
        $errors[$name] = $label . 'は数字で入力してください';
    } elseif (!empty($f['email']) && filter_var($v, FILTER_VALIDATE_EMAIL) === false) {
        $errors[$name] = 'メールアドレスの形式が正しくありません';
    }
}

if ($errors) {
    respond(422, ['ok' => false, 'message' => '入力内容をご確認ください。', 'errors' => $errors]);
}

$lines = ['【お問い合わせ種別】', $kind, ''];
foreach ($fields as $name => $f) {
    $lines[] = '【' . $f['label'] . '】';
    $lines[] = $values[$name] !== '' ? $values[$name] : '（未入力）';
    $lines[] = '';
}
$details = implode("\n", $lines);

$now = new DateTime('now', new DateTimeZone('Asia/Tokyo'));
$isRecruit = $kind === RECRUIT_KIND;

$fromHeader = 'From: ' . mb_encode_mimeheader(MAIL_FROM_NAME) . ' <' . MAIL_FROM . '>';
$envelope = '-f' . MAIL_FROM;

$adminSubject = '【' . SITE_NAME . ' サイト】' . ($isRecruit ? '採用エントリー' : 'お問い合わせ（' . $kind . '）') . '：' . $values['name'] . '様';
$adminBody = "ホームページのフォームから送信がありました。\n"
    . '送信日時：' . $now->format('Y年n月j日 H:i') . "\n\n"
    . $details;
$adminHeaders = $fromHeader . "\r\n" . 'Reply-To: ' . $values['email'];

if (!mb_send_mail(MAIL_TO, $adminSubject, $adminBody, $adminHeaders, $envelope)) {
    respond(500, ['ok' => false, 'message' => '送信できませんでした。時間をおいて、もう一度お試しください。']);
}

$replySubject = '【' . SITE_NAME . '】' . ($isRecruit ? '採用エントリーを受け付けました' : 'お問い合わせを受け付けました');
$replyBody = $values['name'] . " 様\n\n"
    . "このたびは" . SITE_NAME . ($isRecruit ? "の採用にご応募いただき" : "にお問い合わせいただき") . "、ありがとうございます。\n"
    . "以下の内容で受け付けました。内容を確認のうえ、2営業日以内に担当よりご連絡いたします。\n\n"
    . "────────────────────\n"
    . $details
    . "────────────────────\n\n"
    . "※このメールは自動でお送りしています。\n"
    . "※お心当たりのない場合は、お手数ですがこのメールを破棄してください。\n\n"
    . SITE_NAME . "\n"
    . "〒340-0006 埼玉県草加市八幡町1168-13\n"
    . "https://fujilink.co.jp/\n";

mb_send_mail($values['email'], $replySubject, $replyBody, $fromHeader, $envelope);

respond(200, ['ok' => true]);
