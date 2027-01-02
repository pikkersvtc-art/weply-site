<?php
// Compte les simulations PDF par jour. Aucun cookie, aucune adresse IP, aucune donnée saisie.
$f = __DIR__ . '/compteur-data.php';
$tete = "<?php exit; ?>\n";
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $h = fopen($f, 'c+');
    if (!$h || !flock($h, LOCK_EX)) { http_response_code(500); exit; }
    $d = json_decode(substr(stream_get_contents($h), strlen($tete)), true) ?: [];
    $j = (new DateTime('now', new DateTimeZone('Europe/Paris')))->format('Y-m-d');
    $d[$j] = ($d[$j] ?? 0) + 1;
    rewind($h); ftruncate($h, 0);
    fwrite($h, $tete . json_encode($d)); fflush($h); flock($h, LOCK_UN);
    http_response_code(204); exit;
}
if (!hash_equals('72f5ac1d7bb725f8075597df98892b89acfb3d445526a11f2114f51b7fa1a2f9', hash('sha256', (string)($_GET['cle'] ?? '')))) { http_response_code(404); exit; }
$d = is_file($f) ? (json_decode(substr(file_get_contents($f), strlen($tete)), true) ?: []) : [];
echo json_encode(['total' => array_sum($d), 'jours' => (object)$d]);
