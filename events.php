<?php
// events.php - Operations API for Handling Events
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
require_once 'db.php';

header('Content-Type: application/json');
$action = $_GET['action'] ?? '';

// --- FETCH ALL EVENTS WITH ATTENDEE COUNTS ---
// --- FETCH ALL EVENTS WITH ATTENDEE COUNTS ---
if ($_SERVER['REQUEST_METHOD'] === 'GET' && ($action === 'list' || empty($action))) {
    $userId = $_SESSION['user_id'] ?? 0;
    
    // FIXED: Corrected "GROUP e.id" to "GROUP BY e.id" to solve the SQL syntax crash
    $stmt = $pdo->prepare("
        SELECT e.*, 
               COUNT(ea.user_id) AS attendees, 
               MAX(CASE WHEN ea.user_id = :user_id_1 THEN 1 ELSE 0 END) as is_joined_by_me,
               MAX(CASE WHEN e.created_by = :user_id_2 THEN 1 ELSE 0 END) as created_by_me
        FROM events e 
        LEFT JOIN event_attendees ea ON e.id = ea.event_id 
        GROUP BY e.id
    ");
    
    $stmt->execute([
        'user_id_1' => $userId,
        'user_id_2' => $userId
    ]);
    
    $events = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Explicitly cast properties to numbers so strict grid filters (=== 1) match reliably
    foreach ($events as &$event) {
        $event['created_by_me'] = (int)$event['created_by_me'];
        $event['is_joined_by_me'] = (int)$event['is_joined_by_me'];
    }
    unset($event);
    
    echo json_encode($events);
    exit;
}

// --- HANDLE SECURE POST REQUESTS ---
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true) ?? $_POST;

    // --- USER JOINS AN EVENT ---
    if ($action === 'join') {
        if (!isset($_SESSION['user_id'])) {
            echo json_encode(['status' => 'error', 'message' => 'Please log in to register for events!']);
            exit;
        }

        $eventId = intval($data['event_id'] ?? 0);
        $userId = $_SESSION['user_id'];

        // Verify event capacity limitations
        $stmt = $pdo->prepare("SELECT capacity, (SELECT COUNT(*) FROM event_attendees WHERE event_id = ?) as current FROM events WHERE id = ?");
        $stmt->execute([$eventId, $eventId]);
        $event = $stmt->fetch();

        if (!$event) {
            echo json_encode(['status' => 'error', 'message' => 'Event not found.']);
            exit;
        }
        if ($event['current'] >= $event['capacity']) {
            echo json_encode(['status' => 'error', 'message' => 'Event is completely full!']);
            exit;
        }

        try {
            $stmt = $pdo->prepare("INSERT INTO event_attendees (event_id, user_id) VALUES (?, ?)");
            $stmt->execute([$eventId, $userId]);
            echo json_encode(['status' => 'success', 'message' => 'Successfully registered for this event!']);
        } catch (PDOException $e) {
            echo json_encode(['status' => 'error', 'message' => 'You are already registered for this event.']);
        }
        exit;
    }

    // --- USER UNJOINS AN EVENT ---
    if ($action === 'unjoin') {
        if (!isset($_SESSION['user_id'])) {
            echo json_encode(['status' => 'error', 'message' => 'Not logged in']);
            exit;
        }

        $eventId = intval($data['event_id'] ?? 0);
        $userId = $_SESSION['user_id'];

        $stmt = $pdo->prepare("DELETE FROM event_attendees WHERE event_id = ? AND user_id = ?");
        $stmt->execute([$eventId, $userId]);

        echo json_encode(['status' => 'success', 'message' => 'Successfully unjoined!']);
        exit;
    }

    // --- CREATE A NEW EVENT ---
    if ($action === 'create') {
        if (!isset($_SESSION['user_id'])) {
            echo json_encode(['status' => 'error', 'message' => 'Authentication required.']);
            exit;
        }

        // Read standard form posts (since we shifted away from raw JSON parsing)
        $title = trim($_POST['title'] ?? '');
        $date = $_POST['date'] ?? '';
        $time = $_POST['time'] ?? '';
        $category = $_POST['category'] ?? 'academic';
        $location = trim($_POST['location'] ?? '');
        $description = trim($_POST['description'] ?? '');
        $capacity = intval($_POST['capacity'] ?? 50);

        // Default fallback placeholder graphic if nothing gets submitted
        $image_url = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600';

        // Process file upload safely if the user attached one
        if (isset($_FILES['event_image']) && $_FILES['event_image']['error'] === UPLOAD_ERR_OK) {
            $fileTmpPath = $_FILES['event_image']['tmp_name'];
            $fileName = $_FILES['event_image']['name'];
            
            // Clean filename characters to prevent path bugs
            $cleanFileName = time() . '_' . preg_replace("/[^a-zA-Z0-9.\-_]/", "", $fileName);
            
            // Define the local target path directory
            $uploadFileDir = './uploads/';
            $dest_path = $uploadFileDir . $cleanFileName;

            // Move the file from system temporary cache to your uploads folder
            if(move_uploaded_file($fileTmpPath, $dest_path)) {
                $image_url = 'uploads/' . $cleanFileName; // This local path gets stored in SQL
            }
        }

        if (empty($title) || empty($date) || empty($time) || empty($location)) {
            echo json_encode(['status' => 'error', 'message' => 'Please complete all fields.']);
            exit;
        }

        // Insert database record
        $stmt = $pdo->prepare("INSERT INTO events (title, event_date, event_time, category, location, description, capacity, image_url, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([$title, $date, $time, $category, $location, $description, $capacity, $image_url, $_SESSION['user_id']]);

        echo json_encode(['status' => 'success', 'message' => 'Event configured successfully with local image!']);
        exit;
    }

    // --- DELETE AN EVENT (OWNER ONLY) ---
    if ($action === 'delete') {
        if (!isset($_SESSION['user_id'])) {
            echo json_encode(['status' => 'error', 'message' => 'Authentication required.']);
            exit;
        }

        $eventId = intval($data['event_id'] ?? 0);
        $userId = $_SESSION['user_id'];

        // Secure check: verify that the event actually belongs to the user requesting the delete action
        $stmt = $pdo->prepare("SELECT id FROM events WHERE id = ? AND created_by = ?");
        $stmt->execute([$eventId, $userId]);
        if (!$stmt->fetch()) {
            echo json_encode(['status' => 'error', 'message' => 'Unauthorized or event does not exist.']);
            exit;
        }

        // Delete dependencies first (attendees), then the event row itself
        $stmt = $pdo->prepare("DELETE FROM event_attendees WHERE event_id = ?");
        $stmt->execute([$eventId]);

        $stmt = $pdo->prepare("DELETE FROM events WHERE id = ?");
        $stmt->execute([$eventId]);

        echo json_encode(['status' => 'success', 'message' => 'Event removed successfully!']);
        exit;
    }

    // --- EDIT / UPDATE AN EVENT (OWNER ONLY) ---
    if ($action === 'edit') {
        if (!isset($_SESSION['user_id'])) {
            echo json_encode(['status' => 'error', 'message' => 'Authentication required.']);
            exit;
        }

        // Handle both standard multipart/form-data POST or raw json fallback
        $eventId = intval($_POST['event_id'] ?? 0);
        $title = trim($_POST['title'] ?? '');
        $date = trim($_POST['date'] ?? '');
        $time = trim($_POST['time'] ?? '');
        $category = trim($_POST['category'] ?? '');
        $location = trim($_POST['location'] ?? '');
        $description = trim($_POST['description'] ?? '');
        $capacity = intval($_POST['capacity'] ?? 0);
        $userId = $_SESSION['user_id'];

        if (empty($eventId) || empty($title) || empty($date) || empty($time) || empty($location)) {
            echo json_encode(['status' => 'error', 'message' => 'Please fill out all required fields.']);
            exit;
        }

        // Verify that the user executing this edit action actually owns this event record
        $stmt = $pdo->prepare("SELECT image_url FROM events WHERE id = ? AND created_by = ?");
        $stmt->execute([$eventId, $userId]);
        $existingEvent = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$existingEvent) {
            echo json_encode(['status' => 'error', 'message' => 'Unauthorized or event does not exist.']);
            exit;
        }

        // Retain old image by default
        $image_url = $existingEvent['image_url'];

        // Process a replacement image file binary if uploaded
        if (isset($_FILES['event_image']) && $_FILES['event_image']['error'] === UPLOAD_ERR_OK) {
            $fileTmpPath = $_FILES['event_image']['tmp_name'];
            $fileName = $_FILES['event_image']['name'];
            $cleanFileName = time() . '_' . preg_replace("/[^a-zA-Z0-9.\-_]/", "", $fileName);
            $uploadFileDir = './uploads/';
            $dest_path = $uploadFileDir . $cleanFileName;

            if (move_uploaded_file($fileTmpPath, $dest_path)) {
                $image_url = 'uploads/' . $cleanFileName;
            }
        }

        // Perform the full database row update operation
        $stmt = $pdo->prepare("
            UPDATE events 
            SET title = ?, event_date = ?, event_time = ?, category = ?, location = ?, description = ?, capacity = ?, image_url = ? 
            WHERE id = ? AND created_by = ?
        ");
        
        $stmt->execute([$title, $date, $time, $category, $location, $description, $capacity, $image_url, $eventId, $userId]);

        echo json_encode(['status' => 'success', 'message' => 'Event updated successfully!']);
        exit;
    }
}
?>