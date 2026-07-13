let currentUser = null;
// Sample Events Data
const sampleEvents = [
    {
        id: 1,
        title: "Tech Innovation Summit 2026",
        date: "2026-07-15",
        time: "09:00",
        category: "academic",
        location: "Main Auditorium, Block A",
        description: "Annual technology summit featuring industry leaders and innovative showcases. Network with tech professionals and explore cutting-edge innovations.",
        capacity: 500,
        attendees: 342,
        image: "https://images.pexels.com/photos/1540542/pexels-photo-1540542.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 2,
        title: "Inter-Faculty Basketball Championship",
        date: "2026-07-18",
        time: "14:00",
        category: "sports",
        location: "Sports Complex",
        description: "Watch faculties compete for the championship trophy in this exciting basketball tournament.",
        capacity: 200,
        attendees: 178,
        image: "https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 3,
        title: "Cultural Night: World Festival",
        date: "2026-07-20",
        time: "19:00",
        category: "cultural",
        location: "Open Air Theatre",
        description: "Celebrate diversity with performances, food, and traditions from around the world.",
        capacity: 400,
        attendees: 289,
        image: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 4,
        title: "Python Workshop for Beginners",
        date: "2026-07-12",
        time: "10:00",
        category: "workshop",
        location: "Computer Lab 3, Block B",
        description: "Learn Python programming from scratch. No prior experience required. Materials provided.",
        capacity: 30,
        attendees: 28,
        image: "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 5,
        title: "Research Methods Seminar",
        date: "2026-07-22",
        time: "14:00",
        category: "seminar",
        location: "Seminar Room, Library Building",
        description: "Expert-led seminar on advanced research methodologies for postgraduate students.",
        capacity: 100,
        attendees: 67,
        image: "https://images.pexels.com/photos/256468/pexels-photo-256468.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 6,
        title: "Freshmen Welcome Party",
        date: "2026-07-25",
        time: "18:00",
        category: "social",
        location: "Courtyard, Student Center",
        description: "Welcome new students with music, games, and food. Meet seniors and make new friends!",
        capacity: 300,
        attendees: 245,
        image: "https://images.pexels.com/photos/1547388/pexels-photo-1547388.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 7,
        title: "Career Fair 2026",
        date: "2026-07-28",
        time: "10:00",
        category: "career",
        location: "Grand Hall",
        description: "Meet top employers and explore career opportunities. Bring your resume and dress professionally.",
        capacity: 600,
        attendees: 412,
        image: "https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 8,
        title: "Debate Competition Finals",
        date: "2026-07-30",
        time: "15:00",
        category: "competition",
        location: "Mini Auditorium",
        description: "Watch top debaters compete in the grand finals. This year's topic: AI Ethics in Education.",
        capacity: 150,
        attendees: 89,
        image: "https://images.pexels.com/photos/256417/pexels-photo-256417.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 9,
        title: "Data Science Bootcamp",
        date: "2026-08-02",
        time: "09:00",
        category: "workshop",
        location: "Innovation Hub",
        description: "Intensive 2-day bootcamp covering machine learning, data visualization, and analytics.",
        capacity: 50,
        attendees: 45,
        image: "https://images.pexels.com/photos/265078/pexels-photo-265078.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 10,
        title: "Sustainability Week Opening",
        date: "2026-08-05",
        time: "10:00",
        category: "academic",
        location: "Main Lobby",
        description: "Week-long event promoting environmental awareness with activities, talks, and exhibitions.",
        capacity: 200,
        attendees: 156,
        image: "https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 11,
        title: "Badminton Tournament",
        date: "2026-08-08",
        time: "13:00",
        category: "sports",
        location: "Indoor Sports Hall",
        description: "Singles and doubles badminton tournament with prizes for winners.",
        capacity: 64,
        attendees: 58,
        image: "https://images.pexels.com/photos/1616463/pexels-photo-1616463.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 12,
        title: "Photography Exhibition",
        date: "2026-08-10",
        time: "11:00",
        category: "cultural",
        location: "Art Gallery, Block C",
        description: "Exhibition featuring works by students on the theme 'Campus Life'.",
        capacity: 100,
        attendees: 72,
        image: "https://images.pexels.com/photos/1699161/pexels-photo-1699161.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
];

// Category Configuration
const categoryConfig = {
    academic: { icon: "\uD83D\uDCDA", color: "#3b82f6", name: "Academic" },
    sports: { icon: "\u26BD", color: "#10b981", name: "Sports" },
    cultural: { icon: "\uD83C\uDFAD", color: "#f472b6", name: "Cultural" },
    workshop: { icon: "\uD83D\uDD27", color: "#8b5cf6", name: "Workshop" },
    seminar: { icon: "\uD83D\uDCCA", color: "#06b6d4", name: "Seminar" },
    social: { icon: "\uD83C\uDF89", color: "#f59e0b", name: "Social" },
    career: { icon: "\uD83D\uDCBC", color: "#ec4899", name: "Career" },
    competition: { icon: "\uD83C\uDFC6", color: "#ef4444", name: "Competition" }
};

// State Management (session only - no persistence)
let events = [];
let filteredEvents = [];
let currentFilter = 'all';
let currentView = 'grid';
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let displayedEventCount = 6;

// DOM Elements
const eventsContainer = document.getElementById('eventsContainer');
const noEvents = document.getElementById('noEvents');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const createEventModal = document.getElementById('createEventModal');
const eventDetailsModal = document.getElementById('eventDetailsModal');
const savedEventsModal = document.getElementById('savedEventsModal');
const filterModal = document.getElementById('filterModal');
const toastContainer = document.getElementById('toastContainer');

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initializeEvents();
    initializeNavigation();
    initializeSearch();
    initializeFilters();
    initializeModals();
    initializeCalendar();
    initializeCategories();
    updateStats();
});

// 3. Dynamic Event Fetching from events.php
function initializeEvents() {
    fetch('events.php?action=list')
        .then(response => response.json())
        .then(data => {
            events = data.map(item => ({
                id: parseInt(item.id),
                title: item.title,
                date: item.event_date,
                time: item.event_time,
                category: item.category, 
                location: item.location,
                description: item.description,
                capacity: parseInt(item.capacity),
                attendees: parseInt(item.attendees),
                image: item.image_url,
                is_joined_by_me: parseInt(item.is_joined_by_me),
                
                // ADD THIS LINE HERE:
                created_by_me: parseInt(item.created_by_me || 0)
            }));
            
            filteredEvents = [...events];
            
            if (typeof renderEvents === 'function') renderEvents();
            if (typeof updateStats === 'function') updateStats();
            if (typeof renderCalendar === 'function') renderCalendar();
            initializeCategories();
        })
        .catch(err => {
            console.error('Error fetching events:', err);
        });
}

// Update Statistics
function updateStats() {
    if (!events || !Array.isArray(events)) return;

    // 1. Calculate dynamic counts from your live database array
    const totalEventsCount = events.length;
    
    // Count upcoming events (today or in the future)
    const todayStr = new Date().toISOString().split('T')[0];
    const upcomingEventsCount = events.filter(e => e.date >= todayStr).length;

    // 2. Inject numbers into the top Dashboard Stats cards
    const totalEventsEl = document.getElementById('totalEvents');
    if (totalEventsEl) totalEventsEl.textContent = totalEventsCount;
    
    const upcomingEventsEl = document.getElementById('upcomingEvents');
    if (upcomingEventsEl) upcomingEventsEl.textContent = upcomingEventsCount;

    // 3. Calculate category specific counts
    const counts = {
        academic: events.filter(e => e.category === 'academic').length,
        sports: events.filter(e => e.category === 'sports').length,
        cultural: events.filter(e => e.category === 'cultural').length,
        career: events.filter(e => e.category === 'career').length,
        workshop: events.filter(e => e.category === 'workshop').length,
        seminar: events.filter(e => e.category === 'seminar').length,
        social: events.filter(e => e.category === 'social').length,
        competition: events.filter(e => e.category === 'competition').length
    };

    // 4. Update the counts inside your dedicated Category Page Section
    // We look at all category-item elements and find their count placeholders
    const categoryItems = document.querySelectorAll('.category-item');
    if (categoryItems.length > 0) {
        categoryItems.forEach(item => {
            // Check the onclick attribute or text to determine the category type
            const onClickAttr = item.getAttribute('onclick') || '';
            const headingText = (item.querySelector('h3')?.textContent || '').toLowerCase();
            
            // Find the count element (checking if it uses a class like .category-count or a paragraph)
            const countEl = item.querySelector('.category-count') || item.querySelector('p');
            
            if (countEl) {
                if (onClickAttr.includes('academic') || headingText.includes('academic')) {
                    countEl.textContent = counts.academic;
                } else if (onClickAttr.includes('sports') || headingText.includes('sports')) {
                    countEl.textContent = counts.sports;
                } else if (onClickAttr.includes('cultural') || headingText.includes('cultural')) {
                    countEl.textContent = counts.cultural;
                } else if (onClickAttr.includes('career') || headingText.includes('career')) {
                    countEl.textContent = counts.career;
                } else if (onClickAttr.includes('workshop') || headingText.includes('workshop')) {
                    countEl.textContent = counts.workshop;
                } else if (onClickAttr.includes('seminar') || headingText.includes('seminar')) {
                    countEl.textContent = counts.seminar;
                } else if (onClickAttr.includes('social') || headingText.includes('social')) {
                    countEl.textContent = counts.social;
                } else if (onClickAttr.includes('competition') || headingText.includes('competition')) {
                    countEl.textContent = counts.competition;
                }
            }
        });
    }

    if (events && Array.isArray(events)) {
        // 1. Events Joined
        const joinedCount = events.filter(e => e.is_joined_by_me === 1 || e.is_joined_by_me === true).length;
        
        // 2. Events Created (REPLACED AND SIMPLIFIED HERE)
        // Directly look for the flag provided by your new SQL case execution layer
        const createdCount = events.filter(e => e.created_by_me === 1 || e.created_by_me === true).length;

        // 3. Inject the values into your specific HTML profile modal elements
        const joinedEl = document.getElementById('profileJoinedCount');
        if (joinedEl) joinedEl.textContent = joinedCount;

        const createdEl = document.getElementById('profileCreatedCount');
        if (createdEl) createdEl.textContent = createdCount;
    }
}

// Animate Number
function animateNumber(element, target) {
    let current = 0;
    const increment = Math.ceil(target / 30);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = current;
    }, 50);
}

// Render Events
function renderEvents() {
    const eventsToShow = filteredEvents.slice(0, displayedEventCount);

    if (eventsToShow.length === 0) {
        eventsContainer.innerHTML = '';
        noEvents.style.display = 'block';
        loadMoreBtn.style.display = 'none';
        return;
    }

    noEvents.style.display = 'none';
    loadMoreBtn.style.display = filteredEvents.length > displayedEventCount ? 'block' : 'none';

    eventsContainer.innerHTML = eventsToShow.map(event => createEventCard(event)).join('');

    // Add click handlers
    document.querySelectorAll('.event-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.event-card-save')) {
                const eventId = parseInt(card.dataset.id);
                showEventDetails(eventId);
            }
        });
    });
}

// Create Event Card HTML
function createEventCard(event) {
    const dateObj = new Date(event.date);
    const formattedDate = dateObj.toLocaleDateString('en-US', {
        weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
    });

    let buttonHTML = '';

    // 1. If the user created this event, show Edit and Delete buttons
    if (parseInt(event.created_by_me) === 1) {
        buttonHTML = `
            <div class="owner-actions">
                <button class="btn btn-secondary edit-btn" onclick="editEvent(${event.id})">✏️ Edit</button>
                <button class="btn btn-danger delete-btn" onclick="deleteEvent(${event.id})">🗑️ Delete</button>
            </div>
        `;
    } 
    // 2. If already joined, show Unjoin (Optional: remove this block too if you want ALL join/unjoin buttons gone)
    else if (parseInt(event.is_joined_by_me) === 1) {
        buttonHTML = `<button class="btn btn-danger join-btn" onclick="unjoinEvent(${event.id})">Unjoin</button>`;
    }

    return `
        <article class="event-card" data-id="${event.id}">
            <div class="event-card-image" style="background-image: url('${event.image}')">
                <span class="event-card-badge" data-category="${event.category}">
                    ${categoryConfig[event.category]?.name || event.category}
                </span>
            </div>
            <div class="event-card-content">
                <div class="event-card-date">
                    <span>&#128197;</span>
                    <span>${formattedDate} at ${formatTime(event.time)}</span>
                </div>
                <h3 class="event-card-title">${event.title}</h3>
                <div class="event-card-location">
                    <span>&#128205;</span>
                    <span>${event.location}</span>
                </div>
            </div>
            <div class="event-card-footer">
                ${buttonHTML}
                <div class="event-card-attendees"><span>&#128100;</span> ${event.attendees}/${event.capacity}</div>
            </div>
        </article>
    `;
}

// Format Time
function formatTime(time) {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
}

// Show Event Details Modal View Safely
function showEventDetails(eventId) {
    if (typeof events === 'undefined') return;
    
    // 1. Look in the live database array first; fall back to sample events if missing
    let event = events.find(e => e.id === eventId);
    if (!event && typeof sampleEvents !== 'undefined') {
        event = sampleEvents.find(e => e.id === eventId);
    }
    
    // If it still isn't found, exit immediately before running DOM updates
    if (!event) {
        console.warn("Event not found for ID:", eventId);
        return;
    }

    const dateObj = new Date(event.date || event.event_date);
    const formattedDate = dateObj.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });

    // Uses your HTML layout heading container element identifier safely
    const titleEl = document.getElementById('eventDetailsModalTitle');
    if (titleEl) {
        titleEl.textContent = event.title;
    }

    const detailsContainer = document.getElementById('eventDetails');
    if (detailsContainer) {
        detailsContainer.innerHTML = `
            <div class="event-detail-item">
                <div class="event-detail-icon">&#128197;</div>
                <div class="event-detail-text">
                    <h4>Date & Time</h4>
                    <p>${formattedDate} at ${formatTime(event.time || event.event_time)}</p>
                </div>
            </div>
            <div class="event-detail-item">
                <div class="event-detail-icon">&#128205;</div>
                <div class="event-detail-text">
                    <h4>Location</h4>
                    <p>${event.location}</p>
                </div>
            </div>
            <div class="event-detail-item">
                <div class="event-detail-icon">&#128100;</div>
                <div class="event-detail-text">
                    <h4>Attendance</h4>
                    <p>${event.attendees || 0}/${event.capacity} spots filled</p>
                </div>
            </div>
            <div class="event-detail-item">
                <div class="event-detail-icon" style="background: ${categoryConfig[event.category]?.color || '#888'}20; color: ${categoryConfig[event.category]?.color || '#888'}">
                    ${categoryConfig[event.category]?.icon || '&#128196;'}
                </div>
                <div class="event-detail-text">
                    <h4>Category</h4>
                    <p>${categoryConfig[event.category]?.name || event.category}</p>
                </div>
            </div>
            <div class="event-description">
                <h4>Description</h4>
                <p>${event.description || 'No description provided.'}</p>
            </div>
        `;
    }

    const saveBtn = document.getElementById('saveEventBtn');
    if (saveBtn) {
        saveBtn.style.backgroundColor = '';
        saveBtn.style.color = '';
        saveBtn.style.display = 'block';

        // Add defensive fallback properties to avoid reading undefined values
        const createdByMe = event.created_by_me ? parseInt(event.created_by_me) : 0;
        const isJoinedByMe = event.is_joined_by_me ? parseInt(event.is_joined_by_me) : 0;

        if (createdByMe === 1) {
            saveBtn.textContent = '✏️ Edit My Event';
            saveBtn.style.backgroundColor = '#4a90e2';
            saveBtn.style.color = 'white';
            saveBtn.onclick = (e) => {
                if (e) e.stopPropagation();
                const modalEl = document.getElementById('eventDetailsModal');
                if (modalEl && typeof closeModal === 'function') closeModal(modalEl);
                editEvent(event.id); 
            };
        } 
        else if (isJoinedByMe === 1) {
            saveBtn.textContent = 'Unjoin Event';
            saveBtn.style.backgroundColor = '#e02020';
            saveBtn.style.color = 'white';
            saveBtn.onclick = (e) => {
                if (e) e.stopPropagation();
                const modalEl = document.getElementById('eventDetailsModal');
                if (modalEl && typeof closeModal === 'function') closeModal(modalEl);
                unjoinEvent(event.id);
            };
        } 
        else {
            saveBtn.textContent = 'Join Event';
            saveBtn.onclick = (e) => {
                if (e) e.stopPropagation();
                const modalEl = document.getElementById('eventDetailsModal');
                if (modalEl && typeof closeModal === 'function') closeModal(modalEl);
                joinEvent(event.id);
            };
        }
    }

    const detailsModalEl = document.getElementById('eventDetailsModal');
    if (detailsModalEl && typeof openModal === 'function') {
        openModal(detailsModalEl);
    }
}

function joinEvent(eventId) {
    fetch('events.php?action=join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event_id: eventId })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === 'success') {
            showToast('Successfully joined the event!', 'success');
            initializeEvents(); 
        } else {
            showToast(data.message || 'Could not join event.', 'error');
        }
    })
    .catch(err => console.error("Error joining event:", err));
}

function unjoinEvent(eventId) {
    fetch('events.php?action=unjoin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event_id: eventId })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === 'success') {
            showToast('Left the event successfully.', 'warning');
            initializeEvents(); 
        } else {
            showToast(data.message || 'Could not leave event.', 'error');
        }
    })
    .catch(err => console.error("Error leaving event:", err));
}

// Initialize Navigation
function initializeNavigation() {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Smooth scroll for nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    if (navLinks) navLinks.classList.remove('active');
                }
            }
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update active nav link
        const sections = ['home', 'events', 'calendar', 'categories', 'about'];
        let current = '';

        sections.forEach(sectionId => {
            const section = document.getElementById(sectionId);
            if (section) {
                const rect = section.getBoundingClientRect();
                if (rect.top <= 150 && rect.bottom >= 150) {
                    current = sectionId;
                }
            }
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Initialize Search
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    const performSearch = () => {
        const query = searchInput.value.trim().toLowerCase();
        if (query === '') {
            filteredEvents = [...events];
        } else {
            filteredEvents = events.filter(event =>
                event.title.toLowerCase().includes(query) ||
                event.location.toLowerCase().includes(query) ||
                event.description.toLowerCase().includes(query) ||
                event.category.toLowerCase().includes(query)
            );
        }
        displayedEventCount = 6;
        renderEvents();
    };

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

// Initialize Filters
function initializeFilters() {
    // Filter pills
    document.querySelectorAll('.pill[data-filter]').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('.pill[data-filter]').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            currentFilter = pill.dataset.filter;

            if (currentFilter === 'all') {
                filteredEvents = [...events];
            } else {
                filteredEvents = events.filter(e => e.category === currentFilter);
            }
            displayedEventCount = 6;
            renderEvents();
        });
    });

    // View toggle
    document.querySelectorAll('.view-btn[data-view]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.view-btn[data-view]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentView = btn.dataset.view;

            eventsContainer.classList.remove('grid-view', 'list-view');
            eventsContainer.classList.add(`${currentView}-view`);
        });
    });

    // Load more
    loadMoreBtn.addEventListener('click', () => {
        displayedEventCount += 6;
        renderEvents();
    });

    // Apply filters from modal
    document.getElementById('applyFilters').addEventListener('click', applyAdvancedFilters);
    document.getElementById('resetFilters').addEventListener('click', resetFilters);
}

// Apply Advanced Filters
function applyAdvancedFilters() {
    const dateFrom = document.getElementById('filterDateFrom').value;
    const dateTo = document.getElementById('filterDateTo').value;
    const sortBy = document.getElementById('sortEvents').value;
    const location = document.getElementById('filterLocation').value.trim().toLowerCase();

    filteredEvents = events.filter(event => {
        if (dateFrom && event.date < dateFrom) return false;
        if (dateTo && event.date > dateTo) return false;
        if (location && !event.location.toLowerCase().includes(location)) return false;
        if (currentFilter !== 'all' && event.category !== currentFilter) return false;
        return true;
    });

    // Sort
    filteredEvents.sort((a, b) => {
        switch (sortBy) {
            case 'date-asc':
                return a.date.localeCompare(b.date) || a.time.localeCompare(b.time);
            case 'date-desc':
                return b.date.localeCompare(a.date) || b.time.localeCompare(a.time);
            case 'title-asc':
                return a.title.localeCompare(b.title);
            case 'title-desc':
                return b.title.localeCompare(a.title);
            default:
                return 0;
        }
    });

    displayedEventCount = 6;
    renderEvents();
    closeModal(filterModal);
    showToast('Filters applied', 'success');
}

// Reset Filters
function resetFilters() {
    document.getElementById('filterDateFrom').value = '';
    document.getElementById('filterDateTo').value = '';
    document.getElementById('sortEvents').value = 'date-asc';
    document.getElementById('filterLocation').value = '';

    currentFilter = 'all';
    document.querySelectorAll('.pill[data-filter]').forEach(p => p.classList.remove('active'));
    document.querySelector('.pill[data-filter="all"]').classList.add('active');

    filteredEvents = [...events];
    displayedEventCount = 6;
    renderEvents();
    closeModal(filterModal);
    showToast('Filters reset', 'success');
}

// Initialize Modals
function initializeModals() {
    // Helper function to safely add events
    const addSafeListener = (id, event, callback) => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener(event, callback);
        }
    };

    // --- LOGIN MODAL ---
    const loginModal = document.getElementById('loginModal');
    addSafeListener('loginBtn', 'click', () => openModal(loginModal));
    addSafeListener('closeLoginModal', 'click', () => closeModal(loginModal));
    addSafeListener('cancelLogin', 'click', () => closeModal(loginModal));
    addSafeListener('loginForm', 'submit', handleLogin);
    addSafeListener('showSignupLink', 'click', (e) => {
        e.preventDefault();
        closeModal(loginModal);
        setTimeout(() => openModal(document.getElementById('signupModal')), 200);
    });

    // --- SIGNUP MODAL ---
    const signupModal = document.getElementById('signupModal');
    addSafeListener('closeSignupModal', 'click', () => closeModal(signupModal));
    addSafeListener('cancelSignup', 'click', () => closeModal(signupModal));
    addSafeListener('signupForm', 'submit', handleSignup);
    addSafeListener('showLoginLink', 'click', (e) => {
        e.preventDefault();
        closeModal(signupModal);
        setTimeout(() => openModal(loginModal), 200);
    });

    // --- PROFILE MODAL ---
    const profileModal = document.getElementById('profileModal');
    addSafeListener('profileBtn', 'click', () => openModal(profileModal));
    addSafeListener('closeProfileModal', 'click', () => closeModal(profileModal));
    addSafeListener('closeProfileBtn', 'click', () => closeModal(profileModal));
    addSafeListener('loginFromProfileBtn', 'click', () => {
        closeModal(profileModal);
        setTimeout(() => openModal(loginModal), 200);
    });
    addSafeListener('saveProfileBtn', 'click', saveProfile);

    // --- OTHER MODALS ---
    // Look inside your initializeModals() function for the 'createEventBtn' entry:
    addSafeListener('createEventBtn', 'click', () => {
        // RESET STATE BACK TO CREATE MODE:
        currentEditingEventId = null; 
        document.getElementById('createEventForm').reset();

        const modalTitleEl = document.querySelector('#createEventModal h2');
        if (modalTitleEl) modalTitleEl.textContent = 'Create New Event';

        const submitBtnEl = document.querySelector('#createEventForm button[type="submit"]');
        if (submitBtnEl) submitBtnEl.textContent = 'Create Event';

        const dateInput = document.getElementById('eventDate');
        if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
        openModal(createEventModal);
    });
    addSafeListener('closeCreateModal', 'click', () => closeModal(createEventModal));
    addSafeListener('cancelCreate', 'click', () => closeModal(createEventModal));
    addSafeListener('createEventForm', 'submit', handleCreateEvent);

    addSafeListener('closeDetailsModal', 'click', () => closeModal(eventDetailsModal));
    addSafeListener('closeDetailsBtn', 'click', () => closeModal(eventDetailsModal));

    addSafeListener('myEventsBtn', 'click', filterMyEvents);
    addSafeListener('closeSavedModal', 'click', () => closeModal(savedEventsModal));

    addSafeListener('filterEventsBtn', 'click', () => openModal(filterModal));
    addSafeListener('closeFilterModal', 'click', () => closeModal(filterModal));
    addSafeListener('reminderBtn', 'click', () => showToast('Reminder feature coming soon!', 'warning'));

    // --- GLOBAL CLOSING ---
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal(modal);
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.active').forEach(closeModal);
        }
    });
}

// Open Modal
function openModal(modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Handle Login
function handleLogin(e) {
    e.preventDefault();

    const emailInput = document.getElementById('loginEmail')?.value.trim() || '';
    const passwordInput = document.getElementById('loginPassword')?.value || '';

    if (!emailInput || !passwordInput) {
        showToast('Please fill out all fields.', 'error');
        return;
    }

    // CONNECT TO BACKEND: Send login credentials to auth.php
    fetch('auth.php?action=login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email: emailInput,
            password: passwordInput
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === 'success') {
            showToast(data.message, 'success');
            closeModal(document.getElementById('loginModal'));
            document.getElementById('loginForm').reset();
            
            // Reload the page to change the Navbar UI state using the PHP session
            setTimeout(() => window.location.reload(), 800);
        } else {
            showToast(data.message, 'error');
        }
    })
    .catch(err => {
        console.error('Login error:', err);
        showToast('Server connection error during login.', 'error');
    });
}

document.getElementById('loginForm')?.addEventListener('submit', handleLogin);

// Handle Signup
function handleSignup(e) {
    e.preventDefault();

    const fullName = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    const studentId = document.getElementById('signupStudentId').value.trim();
    const agreedTerms = document.getElementById('agreeTerms').checked;

    if (!fullName || !email || !password) {
        showToast('Please fill in all required fields', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showToast('Passwords do not match', 'error');
        return;
    }

    if (password.length < 6) {
        showToast('Password must be at least 6 characters', 'error');
        return;
    }

    if (!agreedTerms) {
        showToast('Please agree to the terms and conditions', 'error');
        return;
    }

    // CONNECT TO BACKEND: Send the data to auth.php
    fetch('auth.php?action=signup', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: fullName,
            email: email,
            password: password,
            student_id: studentId
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === 'success') {
            showToast(data.message, 'success');
            closeModal(document.getElementById('signupModal'));
            document.getElementById('signupForm').reset();
        } else {
            showToast(data.message, 'error');
        }
    })
    .catch(err => {
        console.error('Signup error:', err);
        showToast('Server connection error during signup.', 'error');
    });
}

// Save Profile
function saveProfile() {
    const name = document.getElementById('profileName').value.trim();
    const email = document.getElementById('profileEmail').value.trim();
    const bio = document.getElementById('profileBio').value.trim();
    const notifications = document.getElementById('profileNotifications').checked;

    if (!name) {
        showToast('Please enter a display name', 'error');
        return;
    }

    // Update display
    document.getElementById('profileDisplayName').textContent = name;
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    document.getElementById('profileInitials').textContent = initials || 'GU';

    showToast('Profile settings saved!', 'success');
}

function handleCreateEvent(e) {
    e.preventDefault();

    // Use FormData instead of standard JSON object strings to handle binary image file data uploads seamlessly
    const formData = new FormData();
    
    // Append standard form strings
    formData.append('title', document.getElementById('eventTitle').value);
    formData.append('date', document.getElementById('eventDate').value);
    formData.append('time', document.getElementById('eventTime').value);
    formData.append('category', document.getElementById('eventCategory').value);
    formData.append('location', document.getElementById('eventLocation').value);
    formData.append('description', document.getElementById('eventDescription').value);
    formData.append('capacity', document.getElementById('eventCapacity').value);

    // Grab the actual uploaded image file bundle if selected
    const fileInput = document.getElementById('eventImageFile');
    if (fileInput && fileInput.files.length > 0) {
        formData.append('event_image', fileInput.files[0]);
    }

    // Determine whether we are Updating an old entry or Creating a completely new one
    let targetUrl = 'events.php?action=create';
    if (currentEditingEventId !== null) {
        targetUrl = 'events.php?action=edit';
        formData.append('event_id', currentEditingEventId); // Pass along target ID context to the update block
    }

    // Send payload data directly to events.php
    fetch(targetUrl, {
        method: 'POST',
        body: formData // Let browser manage form boundary configurations automatically
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === 'success') {
            showToast(data.message, 'success');
            closeModal(document.getElementById('createEventModal'));
            document.getElementById('createEventForm').reset();
            
            // Reset our tracking state back to default
            currentEditingEventId = null;
            
            initializeEvents(); // Instantly refresh and re-render modified changes onto the browse card deck!
        } else {
            showToast(data.message, 'error');
        }
    })
    .catch(err => {
        console.error("Error managing event submission:", err);
        showToast("Server operation failure encountered.", "error");
    });
}

// Get Random Event Image by Category
function getRandomEventImage(category) {
    const images = {
        academic: 'https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg?auto=compress&cs=tinysrgb&w=600',
        sports: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-46798.jpeg?auto=compress&cs=tinysrgb&w=600',
        cultural: 'https://images.pexels.com/photos/1174298/pexels-photo-1174298.jpeg?auto=compress&cs=tinysrgb&w=600',
        workshop: 'https://images.pexels.com/photos/256417/pexels-photo-256417.jpeg?auto=compress&cs=tinysrgb&w=600',
        seminar: 'https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg?auto=compress&cs=tinysrgb&w=600',
        social: 'https://images.pexels.com/photos/1114425/pexels-photo-1114425.jpeg?auto=compress&cs=tinysrgb&w=600',
        career: 'https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg?auto=compress&cs=tinysrgb&w=600',
        competition: 'https://images.pexels.com/photos/1666069/pexels-photo-1666069.jpeg?auto=compress&cs=tinysrgb&w=600'
    };
    return images[category] || images.academic;
}

// Initialize Calendar
function initializeCalendar() {
    document.getElementById('prevMonth').addEventListener('click', () => {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar();
    });

    document.getElementById('nextMonth').addEventListener('click', () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar();
    });

    renderCalendar();
}

// Render Calendar
function renderCalendar() {
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];

    document.getElementById('currentMonth').textContent = `${monthNames[currentMonth]} ${currentYear}`;

    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const startingDay = firstDay.getDay();
    const totalDays = lastDay.getDate();

    const today = new Date();
    const isCurrentMonth = today.getMonth() === currentMonth && today.getFullYear() === currentYear;

    let calendarHTML = '';

    // Previous month days
    const prevMonthLastDay = new Date(currentYear, currentMonth, 0).getDate();
    for (let i = startingDay - 1; i >= 0; i--) {
        calendarHTML += `<div class="calendar-day other-month" style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 50px; opacity: 0.4;">${prevMonthLastDay - i}</div>`;
    }

    // Current month days
   // Current month days
    for (let day = 1; day <= totalDays; day++) {
        const isToday = isCurrentMonth && today.getDate() === day;
        
        // Construct the full YYYY-MM-DD string for this specific day slot
        const currentSlotDateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

        // Check if AT LEAST ONE event matches this exact date string
        const hasEvents = events.some(e => e.date === currentSlotDateStr);

        // We use an explicit, custom class name 'js-single-orange-dot' to enforce 1 single dot
        const dotHTML = hasEvents ? '<span class="js-single-orange-dot" style="width: 6px; height: 6px; background-color: #ff9800; border-radius: 50%; margin-top: 4px; display: inline-block !important; visibility: visible !important;"></span>' : '';

        calendarHTML += `
            <div class="calendar-day ${isToday ? 'today' : ''}"
                 data-date="${currentSlotDateStr}"
                 style="display: flex !important; flex-direction: column !important; align-items: center !important; justify-content: center !important; min-height: 50px; cursor: pointer; position: relative;">
                <span class="day-number" style="font-weight: ${isToday ? 'bold' : 'normal'};">${day}</span>
                ${dotHTML}
            </div>
        `;
    }
    // Next month days
    const remainingDays = 42 - (startingDay + totalDays);
    for (let i = 1; i <= remainingDays; i++) {
        calendarHTML += `<div class="calendar-day other-month" style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 50px; opacity: 0.4;">${i}</div>`;
    }

    document.getElementById('calendarDays').innerHTML = calendarHTML;

    // Add click handlers
    document.querySelectorAll('.calendar-day:not(.other-month)').forEach(day => {
        day.addEventListener('click', () => {
            const date = day.dataset.date;
            const dayEvents = events.filter(e => e.date === date);

            if (dayEvents.length > 0) {
                if (typeof showDayEvents === 'function') {
                    showDayEvents(dayEvents, date);
                }
            }
        });
    });
}

// Show Day Events
function showDayEvents(dayEvents, date) {
    const dateObj = new Date(date);
    const formattedDate = dateObj.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });

    showToast(`${dayEvents.length} event(s) on ${formattedDate}`, 'info');

    // Filter to show only events on this date
    filteredEvents = dayEvents;
    displayedEventCount = 6;
    renderEvents();

    // Scroll to events section
    document.getElementById('events').scrollIntoView({ behavior: 'smooth' });
}

function initializeCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    if (!categoriesGrid) return; // Guard clause in case element doesn't exist yet

    const categoryIcons = {
        academic: '&#128218;',
        sports: '&#9917;',
        cultural: '&#127917;',
        workshop: '&squ;',
        seminar: '&#128202;',
        social: '&#127881;',
        career: '&#128188;',
        competition: '&#127942;'
    };

    // Safeguard to make sure events array exists before filtering
    const liveEvents = (typeof events !== 'undefined' && Array.isArray(events)) ? events : [];

    const categoryHTML = Object.entries(categoryConfig).map(([key, config]) => {
        // Dynamically get the count matching this category
        const count = liveEvents.filter(e => e.category === key).length;
        
        return `
            <div class="category-card" data-category="${key}" style="--cat-color: ${config.color}; cursor: pointer;">
                <div class="category-icon" style="background: ${config.color}20; color: ${config.color}">
                    ${categoryIcons[key] || '📅'}
                </div>
                <div class="category-info">
                    <h3>${config.name}</h3>
                    <span>${count} events</span>
                </div>
            </div>
        `;
    }).join('');

    categoriesGrid.innerHTML = categoryHTML;

    // Add click handlers matching your layout logic
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            currentFilter = category;

            document.querySelectorAll('.pill[data-filter]').forEach(p => p.classList.remove('active'));
            const targetPill = document.querySelector(`.pill[data-filter="${category}"]`);
            if (targetPill) targetPill.classList.add('active');

            if (typeof events !== 'undefined') {
                filteredEvents = events.filter(e => e.category === category);
            }
            displayedEventCount = 6;
            
            if (typeof renderEvents === 'function') renderEvents();

            const eventsEl = document.getElementById('events');
            if (eventsEl) {
                eventsEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Show Toast Notification
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('hiding');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize core UI & Data
    //initializeEvents(); // Must be first so 'events' array is populated
    
    // 2. Initialize Features
    initializeNavigation();
    initializeSearch();
    initializeFilters();
    
    // 3. Initialize Modals and Listeners (Attach these last)
    initializeModals();
    
    // 4. Initialize components that rely on 'events' data
    initializeCalendar();
    initializeCategories();
    
    // 5. Auth
    checkAuthStatus();
});

// 1. Verify Authentication Status with auth.php
function checkAuthStatus() {
    fetch('auth.php?action=status')
        .then(res => res.json())
        .then(data => {
            // Target the main header navbar login button
            const loginBtn = document.getElementById('loginBtn') || document.querySelector('.nav-login-btn');
            
            // Target all the elements inside your profile modal HTML snippet
            const profileInitials = document.getElementById('profileInitials');
            const profileDisplayName = document.getElementById('profileDisplayName');
            const profileDisplayEmail = document.getElementById('profileDisplayEmail');
            const profileNameInput = document.getElementById('profileName');
            const profileEmailInput = document.getElementById('profileEmail');
            const loginFromProfileBtn = document.getElementById('loginFromProfileBtn');

            if (data.logged_in) {
                currentUser = data.user;
                // 1. Update Navbar login button to a Logout action
                if (loginBtn) {
                    loginBtn.textContent = 'Logout';
                    loginBtn.onclick = (e) => {
                        e.preventDefault();
                        handleLogout();
                    };
                }

                // 2. Generate student initials (e.g., "John Doe" -> "JD")
                let initials = "U";
                if (data.user.name) {
                    const parts = data.user.name.trim().split(" ");
                    initials = parts.length > 1 
                        ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
                        : parts[0][0].toUpperCase();
                }

                // 3. Update the Profile Modal Card UI with real data
                if (profileInitials) profileInitials.textContent = initials;
                if (profileDisplayName) profileDisplayName.textContent = data.user.name;
                if (profileDisplayEmail) profileDisplayEmail.textContent = data.user.email;

                // 4. Update the Profile Settings Form fields
                if (profileNameInput) profileNameInput.value = data.user.name;
                if (profileEmailInput) profileEmailInput.value = data.user.email;

                // 5. Hide the unnecessary "Login to Account" button inside the modal when already logged in
                if (loginFromProfileBtn) {
                    loginFromProfileBtn.style.display = 'none';
                }
                
                showToast(`Welcome back, ${data.user.name}!`, 'success');
            } else {
                currentUser = null;
                // Guest / Logged Out State Defaults
                if (loginBtn) {
                    loginBtn.textContent = 'Login';
                    loginBtn.onclick = (e) => {
                        e.preventDefault();
                        const loginModal = document.getElementById('loginModal');
                        if (loginModal && typeof openModal === 'function') openModal(loginModal);
                    };
                }

                // Revert profile elements to defaults
                if (profileInitials) profileInitials.textContent = 'GU';
                if (profileDisplayName) profileDisplayName.textContent = 'Guest User';
                if (profileDisplayEmail) profileDisplayEmail.textContent = 'Not logged in';
                if (profileNameInput) profileNameInput.value = '';
                if (profileEmailInput) profileEmailInput.value = '';
                
                // Show the "Login to Account" button again for guest sessions
                if (loginFromProfileBtn) {
                    loginFromProfileBtn.style.display = 'inline-block';
                }
            }
        })
        .catch(err => console.error("Error verifying auth state:", err));
}

// 2. Handle Logout Action
function handleLogout() {
    fetch('auth.php?action=logout')
        .then(res => res.json())
        .then(data => {
            showToast('Logged out successfully', 'info');
            setTimeout(() => window.location.reload(), 1000);
        });
}

function filterMyEvents() {
    if (!events || !Array.isArray(events)) return;

    // 1. Filter the live data array to ONLY include events you created
    filteredEvents = events.filter(e => e.created_by_me === 1 || e.created_by_me === true);

    // 2. Reset the display pagination threshold window
    displayedEventCount = 6;

    // 3. Clear 'active' class from all category pills so they don't look selected
    document.querySelectorAll('.pill[data-filter]').forEach(p => p.classList.remove('active'));

    // 4. Force your existing events grid renderer function to run with the new filtered array
    if (typeof renderEvents === 'function') {
        renderEvents();
    }

    // 5. Smoothly scroll down directly to your events section grid layout view
    const eventsSection = document.getElementById('events');
    if (eventsSection) {
        eventsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function unjoinEvent(eventId) {
    // FIX: Using action=unjoin to match your events.php server layer precisely
    fetch(`events.php?action=unjoin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event_id: eventId })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === 'success') {
            showToast('Successfully left the event.', 'warning');
            initializeEvents(); // Force layout update
        } else {
            showToast(data.message || 'Could not leave event.', 'error');
        }
    })
    .catch(err => {
        console.error("Unjoin event failed:", err);
        showToast("Server request failed.", "error");
    });
}

function joinEvent(eventId) {
    // FIX: Using action=join to match your events.php server layer precisely
    fetch(`events.php?action=join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event_id: eventId })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === 'success') {
            showToast('Successfully joined the event!', 'success');
            initializeEvents(); // Force layout update
        } else {
            showToast(data.message || 'Could not join event.', 'error');
        }
    })
    .catch(err => {
        console.error("Join event failed:", err);
        showToast("Server request failed.", "error");
    });
}

function deleteEvent(eventId) {
    if (!confirm("Are you sure you want to permanently delete this event? This action cannot be undone.")) return;

    fetch('events.php?action=delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event_id: eventId })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === 'success') {
            showToast(data.message, 'success');
            initializeEvents(); // Instantly refresh data and update browse deck elements!
        } else {
            showToast(data.message, 'error');
        }
    })
    .catch(err => console.error("Error deleting event:", err));
}

let currentEditingEventId = null; // Tracks if the modal is currently in "Create" or "Edit" mode

function editEvent(eventId) {
    // 1. Locate the event data object locally from our pre-fetched cache array
    const event = events.find(e => e.id === eventId);
    if (!event) {
        showToast("Event data not found.", "error");
        return;
    }

    // 2. Set our state variable tracker
    currentEditingEventId = eventId;

    // 3. Pre-fill every existing form data item into your create form elements
    document.getElementById('eventTitle').value = event.title;
    document.getElementById('eventDate').value = event.date;
    document.getElementById('eventTime').value = event.time;
    document.getElementById('eventCategory').value = event.category;
    document.getElementById('eventLocation').value = event.location;
    document.getElementById('eventDescription').value = event.description || '';
    document.getElementById('eventCapacity').value = event.capacity;

    // Clear previous image file input selection
    const fileInput = document.getElementById('eventImageFile');
    if (fileInput) fileInput.value = '';

    // 4. Change the layout text values of the form modal dynamically to reflect "Edit Mode"
    const modalTitleEl = document.querySelector('#createEventModal h2');
    if (modalTitleEl) modalTitleEl.textContent = '✏️ Edit Event Details';

    const submitBtnEl = document.querySelector('#createEventForm button[type="submit"]');
    if (submitBtnEl) submitBtnEl.textContent = 'Save Changes';

    // 5. Open up the modal view
    const createModal = document.getElementById('createEventModal');
    if (typeof openModal === 'function') {
        openModal(createModal);
    }
}