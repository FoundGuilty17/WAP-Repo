<?php
// db.php - Database Configuration & Connection
$host = 'localhost';
$db   = 'taylors_event';
$user = 'root'; // Change if your MySQL configuration uses a custom user
$pass = '';     // Change if your MySQL configuration uses a password
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
     $pdo = new PDO($dsn, $user, $pass, $options);
} catch (\PDOException $e) {
     // Output a clean error message without exposing backend details
     header('Content-Type: application/json');
     echo json_encode(['status' => 'error', 'message' => 'Database connection failed.']);
     exit;
}
?>