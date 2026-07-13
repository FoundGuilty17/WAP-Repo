<?php
// Secure session cookie settings must be declared before session_start()
ini_set('session.cookie_httponly', 1);
ini_set('session.use_only_cookies', 1);

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

require_once 'db.php';

header('Content-Type: application/json');

$action = $_GET['action'] ?? '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true) ?? $_POST;

    // --- SIGNUP ---
    if ($action === 'signup') {
        $name = trim($data['name'] ?? '');
        $email = trim($data['email'] ?? '');
        $password = $data['password'] ?? '';
        $student_id = trim($data['student_id'] ?? null);

        if (empty($name) || empty($email) || empty($password)) {
            echo json_encode(['status' => 'error', 'message' => 'Missing required fields.']);
            exit;
        }

        $hashedPassword = password_hash($password, PASSWORD_BCRYPT);

        try {
            $stmt = $pdo->prepare("INSERT INTO users (full_name, email, password, student_id) VALUES (?, ?, ?, ?)");
            $stmt->execute([$name, $email, $hashedPassword, $student_id]);
            echo json_encode(['status' => 'success', 'message' => 'Account created successfully!']);
        } catch (PDOException $e) {
            echo json_encode(['status' => 'error', 'message' => 'Email or Student ID already registered.']);
        }
        exit;
    }

    // --- LOGIN ---
    if ($action === 'login') {
        $email = trim($data['email'] ?? '');
        $password = $data['password'] ?? '';

        $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
        $stmt->execute([$email]);
        $user = $stmt->fetch();

        if ($user && password_verify($password, $user['password'])) {
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['user_name'] = $user['full_name'];
            $_SESSION['user_email'] = $user['email'];

            echo json_encode([
                'status' => 'success',
                'message' => 'Login successful!',
                'user' => ['name' => $user['full_name'], 'email' => $user['email']]
            ]);
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Invalid email or password.']);
        }
        exit;
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if ($action === 'logout') {
        session_destroy();
        echo json_encode(['status' => 'success', 'message' => 'Logged out.']);
        exit;
    }
    
    if ($action === 'status') {
        if (isset($_SESSION['user_id'])) {
            echo json_encode([
                'logged_in' => true,
                'user' => ['name' => $_SESSION['user_name'], 'email' => $_SESSION['user_email']]
            ]);
        } else {
            echo json_encode(['logged_in' => false]);
        }
        exit;
    }
}
?>