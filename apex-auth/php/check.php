<?php
/**
 * ═══════════════════════════════════════════════════════════════
 * APEX PLANET — check.php
 * Task 2: AJAX — Fetch data from PHP without reloading page
 * Author : Ayush Singh
 * ─────────────────────────────────────────────────────────────
 * This file handles AJAX requests from main.js to check
 * whether a username or email is already taken.
 *
 * Usage (called by fetch() in main.js):
 *   GET php/check.php?type=username&value=ayush
 *   GET php/check.php?type=email&value=ayush@apex.com
 *
 * Response (JSON):
 *   { "taken": true, "message": "Username already taken." }
 *   { "taken": false, "message": "Username is available!" }
 *
 * NOTE: Replace the $takenUsernames / $takenEmails arrays
 *       with a real database query in production.
 * ═══════════════════════════════════════════════════════════════
 */

// ── Allow cross-origin requests (adjust in production) ──────
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// ── Sanitise inputs ─────────────────────────────────────────
$type  = isset($_GET['type'])  ? strtolower(trim($_GET['type']))  : '';
$value = isset($_GET['value']) ? strtolower(trim($_GET['value'])) : '';

if (empty($type) || empty($value)) {
    echo json_encode([
        'taken'   => false,
        'message' => 'Missing parameters.',
        'error'   => true,
    ]);
    exit;
}

/* ──────────────────────────────────────────────────────────
   SIMULATED DATABASE RECORDS
   ─ Replace this section with a real PDO / MySQLi query ─
   Example with PDO:
   ──────────────────────────────────────────────────────────
   $pdo  = new PDO('mysql:host=localhost;dbname=apexplanet', 'root', '');
   $stmt = $pdo->prepare('SELECT id FROM users WHERE username = ?');
   $stmt->execute([$value]);
   $taken = (bool) $stmt->fetch();
   ─────────────────────────────────────────────────────── */

$takenUsernames = ['admin', 'ayush', 'tejas', 'john', 'test', 'user', 'apex', 'diwakar'];
$takenEmails    = ['admin@apex.com', 'test@test.com', 'hello@apex.com', 'ayush@apex.com'];

// ── Handle username check ────────────────────────────────────
if ($type === 'username') {
    if (strlen($value) < 3) {
        echo json_encode([
            'taken'   => false,
            'message' => 'Username too short.',
            'error'   => true,
        ]);
        exit;
    }

    $taken = in_array($value, $takenUsernames);
    echo json_encode([
        'taken'   => $taken,
        'message' => $taken
            ? 'Username already taken. Try another.'
            : 'Username is available!',
    ]);
    exit;
}

// ── Handle email check ───────────────────────────────────────
if ($type === 'email') {
    if (!filter_var($value, FILTER_VALIDATE_EMAIL)) {
        echo json_encode([
            'taken'   => false,
            'message' => 'Invalid email format.',
            'error'   => true,
        ]);
        exit;
    }

    $taken = in_array($value, $takenEmails);
    echo json_encode([
        'taken'   => $taken,
        'message' => $taken
            ? 'Email already registered. Try logging in.'
            : 'Email is available!',
    ]);
    exit;
}

// ── Unknown type ─────────────────────────────────────────────
echo json_encode([
    'taken'   => false,
    'message' => 'Unknown check type.',
    'error'   => true,
]);
