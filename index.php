<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Taylor's University - Event Management</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <!-- Navigation -->
    <nav class="navbar">
        <div class="nav-container">
            <div class="logo">
                <img src="images/Taylors.png" alt="Taylor's University" style="height: 40px; width: auto; display: block;">
                <span class="logo-text">Taylor's University</span>
            </div>
            <ul class="nav-links">
                <li><a href="#home" class="nav-link active">Home</a></li>
                <li><a href="#events" class="nav-link">Events</a></li>
                <li><a href="#calendar" class="nav-link">Calendar</a></li>
                <li><a href="#browseCategories" class="nav-link">Categories</a></li>
                <li><a href="#about" class="nav-link">About</a></li>
                <li><button class="nav-login-btn" id="loginBtn">Login</button></li>
                <li><button class="nav-profile-btn" id="profileBtn">User Profile</button></li>
            </ul>
            <button class="mobile-menu-btn" aria-label="Toggle menu">
                <span></span>
                <span></span>
                <span></span>
            </button>
        </div>
    </nav>

    <!-- Hero Section -->
    <header id="home" class="hero">
        <div class="hero-content">
            <h1 class="hero-title">Discover Amazing Events</h1>
            <p class="hero-subtitle">Your gateway to academic, social, and cultural experiences at Taylor's University</p>
            <div class="hero-search">
                <input type="text" id="searchInput" placeholder="Search events..." class="search-input">
                <button id="searchBtn" class="search-btn">Search</button>
            </div>
            <div class="hero-stats">
                <div class="stat">
                    <span class="stat-number" id="totalEvents">0</span>
                    <span class="stat-label">Events</span>
                </div>
                <div class="stat">
                    <span class="stat-number" id="upcomingEvents">0</span>
                    <span class="stat-label">Upcoming</span>
                </div>
                <div class="stat">
                    <span class="stat-number" id="categories">8</span>
                    <span class="stat-label">Categories</span>
                </div>
            </div>
        </div>
        <div class="hero-scroll">
            <span>Scroll to explore</span>
            <div class="scroll-indicator"></div>
        </div>
    </header>

    <!-- Quick Actions -->
    <section class="quick-actions">
        <div class="container">
            <div class="action-cards">
                <button class="action-card" id="createEventBtn">
                    <div class="action-icon create">+</div>
                    <h3>Create Event</h3>
                    <p>Organize a new event</p>
                </button>
                <button class="action-card" id="filterEventsBtn">
                    <div class="action-icon filter">&#9635;</div>
                    <h3>Filter Events</h3>
                    <p>Find specific events</p>
                </button>
                <button class="action-card" id="myEventsBtn" onclick="filterMyEvents()">
                    <div class="action-icon saved">&#128100;</div>
                    <h3>My Events</h3>
                    <p>View event information</p>
                </button>
            </div>
        </div>
    </section>

    <!-- Featured Events -->
    <section id="events" class="events-section">
        <div class="container">
            <div class="section-header">
                <h2 class="section-title">Featured Events</h2>
                <div class="view-toggle">
                    <button class="view-btn active" data-view="grid">Grid</button>
                    <button class="view-btn" data-view="list">List</button>
                </div>
            </div>

            <!-- Filter Pills -->
            <div class="filter-pills" id="filterPills">
                <button class="pill active" data-filter="all">All Events</button>
                <button class="pill" data-filter="academic">Academic</button>
                <button class="pill" data-filter="sports">Sports</button>
                <button class="pill" data-filter="cultural">Cultural</button>
                <button class="pill" data-filter="workshop">Workshop</button>
                <button class="pill" data-filter="seminar">Seminar</button>
                <button class="pill" data-filter="social">Social</button>
                <button class="pill" data-filter="career">Career</button>
                <button class="pill" data-filter="competition">Competition</button>
            </div>

            <!-- Events Grid -->
            <div class="events-container grid-view" id="eventsContainer">
                <!-- Events will be dynamically loaded -->
            </div>

            <!-- No Events Message -->
            <div class="no-events" id="noEvents" style="display: none;">
                <div class="no-events-icon">&#128197;</div>
                <h3>No events found</h3>
                <p>Try adjusting your filters or create a new event</p>
            </div>

            <!-- Load More -->
            <div class="load-more-container">
                <button class="load-more-btn" id="loadMoreBtn">Load More Events</button>
            </div>
        </div>
    </section>

    <!-- Calendar Section -->
    <section id="calendar" class="calendar-section">
        <div class="container">
            <h2 class="section-title">Event Calendar</h2>
            <div class="calendar-container">
                <div class="calendar-header">
                    <button class="cal-nav-btn" id="prevMonth">&laquo;</button>
                    <h3 id="currentMonth">July 2026</h3>
                    <button class="cal-nav-btn" id="nextMonth">&raquo;</button>
                </div>
                <div class="calendar-grid">
                    <div class="calendar-day-header">Sun</div>
                    <div class="calendar-day-header">Mon</div>
                    <div class="calendar-day-header">Tue</div>
                    <div class="calendar-day-header">Wed</div>
                    <div class="calendar-day-header">Thu</div>
                    <div class="calendar-day-header">Fri</div>
                    <div class="calendar-day-header">Sat</div>
                    <div class="calendar-days" id="calendarDays">
                        <!-- Calendar days will be generated -->
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Categories Section -->
    <section id="browseCategories" class="categories-section">
        <div class="container">
            <h2 class="section-title">Event Categories</h2>
            <div class="categories-grid" id="categoriesGrid">
                <!-- Categories will be generated -->
            </div>
        </div>
    </section>

    <!-- About Section -->
    <section id="about" class="about-section">
        <div class="container">
            <div class="about-content">
                <div class="about-text">
                    <h2>About Taylor's Events</h2>
                    <p>Taylor's University Event Management System is your comprehensive platform for discovering, organizing, and participating in campus events. From academic seminars to cultural celebrations, sports tournaments to career fairs - find everything in one place.</p>
                    <ul class="features-list">
                        <li>Discover events across 8 categories</li>
                        <li>Create and manage your own events</li>
                        <li>Save events and set reminders</li>
                        <li>Interactive calendar view</li>
                        <li>Real-time event updates</li>
                    </ul>
                </div>
                <div class="about-image">
                    <img src="images/TaylorsCampus.jpg" alt="University Campus">
                </div>
            </div>
        </div>
    </section>

    <!-- Create Event Modal -->
    <div class="modal" id="createEventModal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>Create New Event</h2>
                <button class="modal-close" id="closeCreateModal">&times;</button>
            </div>
            <form id="createEventForm" class="event-form" enctype="multipart/form-data">
                <div class="form-group">
                    <label for="eventTitle">Event Title *</label>
                    <input type="text" id="eventTitle" required placeholder="Enter event title">
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="eventDate">Date *</label>
                        <input type="date" id="eventDate" required>
                    </div>
                    <div class="form-group">
                        <label for="eventTime">Time *</label>
                        <input type="time" id="eventTime" required>
                    </div>
                </div>
                <div class="form-group">
                    <label for="eventCategory">Category *</label>
                    <select id="eventCategory" required>
                        <option value="">Select category</option>
                        <option value="academic">Academic</option>
                        <option value="sports">Sports</option>
                        <option value="cultural">Cultural</option>
                        <option value="workshop">Workshop</option>
                        <option value="seminar">Seminar</option>
                        <option value="social">Social</option>
                        <option value="career">Career</option>
                        <option value="competition">Competition</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="eventLocation">Location *</label>
                    <input type="text" id="eventLocation" required placeholder="Enter venue/location">
                </div>
                <div class="form-group">
                    <label for="eventDescription">Description</label>
                    <textarea id="eventDescription" rows="3" placeholder="Describe your event"></textarea>
                </div>
                <div class="form-group">
                    <label for="eventCapacity">Capacity</label>
                    <input type="number" id="eventCapacity" placeholder="Maximum attendees (optional)">
                </div>
                <div class="form-group">
                    <label for="eventImageFile">Upload Event Cover Image</label>
                    <input type="file" id="eventImageFile" accept="image/*">
                    <small style="color: var(--neutral-400); font-size: 11px;">Select a JPG or PNG from your local drive.</small>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" id="cancelCreate">Cancel</button>
                    <button type="submit" class="btn btn-primary">Create Event</button>
                </div>
            </form>
        </div>
    </div>

    <!-- Event Details Modal -->
    <div class="modal" id="eventDetailsModal">
        <div class="modal-content">
            <div class="modal-header">
                <h2 id="detailEventTitle">Event Title</h2>
                <button class="modal-close" id="closeDetailsModal">&times;</button>
            </div>
            <div class="event-details" id="eventDetails">
                <!-- Event details will be populated -->
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" id="closeDetailsBtn">Close</button>
                <button class="btn btn-primary" id="saveEventBtn">Join Event</button>
            </div>
        </div>
    </div>

    <!-- Event Info Modal -->
    <div class="modal" id="savedEventsModal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>My Events</h2>
                <button class="modal-close" id="closeSavedModal">&times;</button>
            </div>
            <div class="saved-events-container" id="savedEventsContainer">
                <!-- Event info will be shown -->
            </div>
        </div>
    </div>

    <!-- Filter Modal -->
    <div class="modal" id="filterModal">
        <div class="modal-content modal-small">
            <div class="modal-header">
                <h2>Filter Events</h2>
                <button class="modal-close" id="closeFilterModal">&times;</button>
            </div>
            <div class="filter-options">
                <div class="filter-group">
                    <label>Date Range</label>
                    <div class="date-range">
                        <input type="date" id="filterDateFrom" placeholder="From">
                        <span>to</span>
                        <input type="date" id="filterDateTo" placeholder="To">
                    </div>
                </div>
                <div class="filter-group">
                    <label>Sort By</label>
                    <select id="sortEvents">
                        <option value="date-asc">Date (Earliest)</option>
                        <option value="date-desc">Date (Latest)</option>
                        <option value="title-asc">Title (A-Z)</option>
                        <option value="title-desc">Title (Z-A)</option>
                    </select>
                </div>
                <div class="filter-group">
                    <label>Location</label>
                    <input type="text" id="filterLocation" placeholder="Filter by location">
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" id="resetFilters">Reset</button>
                <button class="btn btn-primary" id="applyFilters">Apply Filters</button>
            </div>
        </div>
    </div>

    <!-- Toast Notification -->
    <div class="toast-container" id="toastContainer"></div>

    <!-- Login Modal -->
    <div class="modal" id="loginModal">
        <div class="modal-content modal-small">
            <div class="modal-header">
                <h2>Login to Your Account</h2>
                <button class="modal-close" id="closeLoginModal">&times;</button>
            </div>
            <form id="loginForm" class="auth-form">
                <div class="form-group">
                    <label for="loginEmail">Email Address</label>
                    <input type="email" id="loginEmail" required placeholder="Enter your email">
                </div>
                <div class="form-group">
                    <label for="loginPassword">Password</label>
                    <input type="password" id="loginPassword" required placeholder="Enter your password">
                </div>
                <div class="form-group">
                    <label class="checkbox-label">
                        <input type="checkbox" id="rememberMe">
                        <span>Remember me</span>
                    </label>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" id="cancelLogin">Cancel</button>
                    <button type="submit" class="btn btn-primary">Sign In</button>
                </div>
                <p class="auth-switch">Don't have an account? <a href="#" class="auth-link" id="showSignupLink">Sign up</a></p>
            </form>
        </div>
    </div>

    <!-- Signup Modal -->
    <div class="modal" id="signupModal">
        <div class="modal-content modal-small">
            <div class="modal-header">
                <h2>Create Your Account</h2>
                <button class="modal-close" id="closeSignupModal">&times;</button>
            </div>
            <form id="signupForm" class="auth-form">
                <div class="form-group">
                    <label for="signupName">Full Name</label>
                    <input type="text" id="signupName" required placeholder="Enter your full name">
                </div>
                <div class="form-group">
                    <label for="signupEmail">Email Address</label>
                    <input type="email" id="signupEmail" required placeholder="Enter your email">
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="signupPassword">Password</label>
                        <input type="password" id="signupPassword" required placeholder="Create password" minlength="6">
                    </div>
                    <div class="form-group">
                        <label for="signupConfirmPassword">Confirm Password</label>
                        <input type="password" id="signupConfirmPassword" required placeholder="Confirm password">
                    </div>
                </div>
                <div class="form-group">
                    <label for="signupStudentId">Student ID (Optional)</label>
                    <input type="text" id="signupStudentId" placeholder="Enter your student ID">
                </div>
                <div class="form-group">
                    <label class="checkbox-label">
                        <input type="checkbox" id="agreeTerms" required>
                        <span>I agree to the <a href="#" class="auth-link">Terms of Service</a> and <a href="#" class="auth-link">Privacy Policy</a></span>
                    </label>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" id="cancelSignup">Cancel</button>
                    <button type="submit" class="btn btn-primary">Create Account</button>
                </div>
                <p class="auth-switch">Already have an account? <a href="#" class="auth-link" id="showLoginLink">Sign in</a></p>
            </form>
        </div>
    </div>

    <!-- User Profile Modal -->
    <div class="modal" id="profileModal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>User Profile</h2>
                <button class="modal-close" id="closeProfileModal">&times;</button>
            </div>
            <div class="profile-content-wrapper">
                <div class="profile-avatar-display">
                    <div class="profile-avatar-circle">
                        <span id="profileInitials">GU</span>
                    </div>
                    <h3 id="profileDisplayName">Guest User</h3>
                    <p id="profileDisplayEmail">Not logged in</p>
                </div>
                <div class="profile-tabs">
                    <button class="profile-tab active" data-tab="overview">Overview</button>
                    <button class="profile-tab" data-tab="settings">Settings</button>
                </div>
                <div class="profile-tab-content active" id="overviewTab">
                    <div class="profile-stats-grid">
                        <div class="profile-stat-card">
                            <span class="profile-stat-value" id="profileJoinedCount">0</span>
                            <span class="profile-stat-label">Events Joined</span>
                        </div>
                        <div class="profile-stat-card">
                            <span class="profile-stat-value" id="profileCreatedCount">0</span>
                            <span class="profile-stat-label">Events Created</span>
                        </div>
                        <div class="profile-stat-card">
                            <span class="profile-stat-value">0</span>
                            <span class="profile-stat-label">Reminders</span>
                        </div>
                    </div>
                    <div class="profile-section-box">
                        <h4>Recent Activity</h4>
                        <p class="profile-empty-state">No recent activity. Start exploring events!</p>
                    </div>
                </div>
                <div class="profile-tab-content" id="settingsTab">
                    <div class="profile-settings-form">
                        <div class="form-group">
                            <label for="profileName">Display Name</label>
                            <input type="text" id="profileName" placeholder="Enter your display name">
                        </div>
                        <div class="form-group">
                            <label for="profileEmail">Email Address</label>
                            <input type="email" id="profileEmail" placeholder="Enter your email" readonly>
                        </div>
                        <div class="form-group">
                            <label for="profileBio">Bio</label>
                            <textarea id="profileBio" rows="3" placeholder="Tell us about yourself"></textarea>
                        </div>
                        <div class="form-group">
                            <label class="checkbox-label">
                                <input type="checkbox" id="profileNotifications">
                                <span>Enable email notifications for events</span>
                            </label>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn btn-primary" id="saveProfileBtn">Save Changes</button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" id="closeProfileBtn">Close</button>
                <button class="btn btn-primary" id="loginFromProfileBtn">Login to Account</button>
            </div>
        </div>
    </div>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-brand">
                    <div class="logo">
                        <span class="logo-icon">T</span>
                        <span class="logo-text">Taylor's University</span>
                    </div>
                    <p>Empowering students through exceptional events and experiences.</p>
                </div>
                <div class="footer-links">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#events">Events</a></li>
                        <li><a href="#calendar">Calendar</a></li>
                        <li><a href="#categories">Categories</a></li>
                    </ul>
                </div>
                <div class="footer-links">
                    <h4>Support</h4>
                    <ul>
                        <li><a href="#">Help Center</a></li>
                        <li><a href="#">Contact Us</a></li>
                        <li><a href="#">FAQ</a></li>
                    </ul>
                </div>
                <div class="footer-links">
                    <h4>Legal</h4>
                    <ul>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Terms of Service</a></li>
                        <li><a href="#">Cookie Policy</a></li>
                    </ul>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 Taylor's University Event Management. All rights reserved.</p>
            </div>
        </div>
    </footer>
    <script>
    // Injects the active session user ID cleanly straight into JavaScript
    const currentUserId = <?php echo isset($_SESSION['user_id']) ? $_SESSION['user_id'] : 'null'; ?>;
    </script>
    <script src="main.js"></script>
</body>
</html>
