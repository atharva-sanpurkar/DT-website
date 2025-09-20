// Demo Student Data
const demoStudents = {
    alex: {
        id: 'alex',
        name: 'Alex Chen',
        branch: 'Computer Science',
        year: '3rd Year',
        email: 'alex.chen@university.edu',
        points: 75,
        badges: ['quiz-master', 'first-project'],
        unlockedTiers: ['tier1'],
        bookings: [],
        mentor: null,
        pod: null,
        tasksCompleted: ['quiz-1', 'mini-project-1'],
        psychometricScore: 85,
        personalityScore: 78,
        testStatus: 'completed',
        tierStatus: 'approved',
        notifications: [],
        attendanceRelaxation: 0
    },
    sarah: {
        id: 'sarah',
        name: 'Sarah Johnson',
        branch: 'Electronics & Communication',
        year: '2nd Year',
        email: 'sarah.johnson@university.edu',
        points: 180,
        badges: ['quiz-master', 'first-project', 'iot-expert', 'mentor-helper'],
        unlockedTiers: ['tier1', 'tier2'],
        bookings: [],
        mentor: 'Dr. Smith',
        pod: 'IoT Innovators',
        tasksCompleted: ['quiz-1', 'quiz-2', 'mini-project-1', 'iot-prototype', 'mentoring-session'],
        psychometricScore: 92,
        personalityScore: 88,
        testStatus: 'completed',
        tierStatus: 'approved',
        notifications: [],
        attendanceRelaxation: 25
    },
    mike: {
        id: 'mike',
        name: 'Mike Rodriguez',
        branch: 'Information Technology',
        year: '4th Year',
        email: 'mike.rodriguez@university.edu',
        points: 320,
        badges: ['quiz-master', 'first-project', 'iot-expert', 'mentor-helper', 'demo-day-winner', 'full-stack-master'],
        unlockedTiers: ['tier1', 'tier2', 'tier3'],
        bookings: [
            { kit: 'Arduino Kit 1', date: '2024-01-15', time: '10:00 AM' },
            { kit: 'Raspberry Pi Kit 2', date: '2024-01-20', time: '2:00 PM' }
        ],
        mentor: 'Dr. Brown',
        pod: 'Tech Leaders',
        tasksCompleted: ['quiz-1', 'quiz-2', 'mini-project-1', 'mini-project-2', 'iot-prototype', 'mentoring-session', 'full-stack-project', 'devops-quiz'],
        psychometricScore: 95,
        personalityScore: 92,
        testStatus: 'completed',
        tierStatus: 'approved',
        notifications: [],
        attendanceRelaxation: 50
    }
};

// Pending Students (awaiting approval)
const pendingStudents = {};

// Psychometric Test Questions
const psychometricQuestions = [
    {
        id: 1,
        question: "You're given a complex coding problem with a tight deadline. How do you approach it?",
        options: [
            "Break it down into smaller tasks and tackle them systematically",
            "Jump straight into coding and figure it out as you go",
            "Research similar problems online first",
            "Ask for help from peers or mentors immediately"
        ],
        correct: 0
    },
    {
        id: 2,
        question: "When working in a team project, you prefer to:",
        options: [
            "Take the lead and coordinate everyone's efforts",
            "Focus on your specific tasks and contribute your expertise",
            "Help others with their tasks when they're struggling",
            "Learn from more experienced team members"
        ],
        correct: 1
    },
    {
        id: 3,
        question: "You encounter a bug in your code that you can't immediately solve. Your first step is:",
        options: [
            "Debug step by step using print statements or debugger",
            "Search for the error message online",
            "Ask a colleague or mentor for help",
            "Take a break and come back to it later"
        ],
        correct: 0
    },
    {
        id: 4,
        question: "When learning a new technology, you prefer to:",
        options: [
            "Follow structured tutorials and documentation",
            "Start with a small project and learn as you build",
            "Watch video tutorials and follow along",
            "Read multiple sources and compare approaches"
        ],
        correct: 1
    },
    {
        id: 5,
        question: "In a group discussion about project architecture, you:",
        options: [
            "Present your ideas clearly and defend them with reasoning",
            "Listen to others first, then contribute your thoughts",
            "Ask clarifying questions to understand all perspectives",
            "Suggest compromises when there are conflicting views"
        ],
        correct: 2
    },
    {
        id: 6,
        question: "You're assigned a task outside your comfort zone. You:",
        options: [
            "Embrace the challenge and see it as a learning opportunity",
            "Feel anxious but try to complete it to the best of your ability",
            "Ask for additional resources or training before starting",
            "Suggest an alternative approach that plays to your strengths"
        ],
        correct: 0
    },
    {
        id: 7,
        question: "When prioritizing multiple tasks, you consider:",
        options: [
            "Deadlines and importance to the overall project",
            "Your interest level and motivation for each task",
            "The complexity and time required for each task",
            "The impact on other team members and dependencies"
        ],
        correct: 0
    },
    {
        id: 8,
        question: "You receive feedback that your code could be more efficient. You:",
        options: [
            "Immediately refactor the code to improve performance",
            "Ask for specific examples and suggestions for improvement",
            "Research best practices for that particular problem",
            "Consider the feedback but prioritize meeting deadlines"
        ],
        correct: 1
    },
    {
        id: 9,
        question: "When presenting your work to others, you:",
        options: [
            "Focus on the technical details and implementation",
            "Explain the problem, solution, and results clearly",
            "Highlight the challenges you overcame",
            "Emphasize the learning and growth from the project"
        ],
        correct: 1
    },
    {
        id: 10,
        question: "You have free time to work on a personal project. You choose to:",
        options: [
            "Build something that solves a real problem you've encountered",
            "Learn a new technology or programming language",
            "Contribute to an open-source project",
            "Create something creative or experimental"
        ],
        correct: 0
    }
];

// Personality Test Questions
const personalityQuestions = [
    {
        id: 1,
        question: "I prefer working on projects that:",
        options: [
            "Have clear, well-defined requirements",
            "Allow for creative problem-solving",
            "Involve collaboration with others",
            "Challenge me to learn new skills"
        ]
    },
    {
        id: 2,
        question: "When facing a difficult problem, I:",
        options: [
            "Analyze it systematically and create a plan",
            "Try different approaches until something works",
            "Discuss it with others to get different perspectives",
            "Take breaks and let my subconscious work on it"
        ]
    },
    {
        id: 3,
        question: "I'm most motivated when:",
        options: [
            "I can see clear progress and measurable results",
            "I'm learning something new and interesting",
            "I'm helping others succeed",
            "I'm working on something that matters"
        ]
    },
    {
        id: 4,
        question: "In a team setting, I typically:",
        options: [
            "Take initiative and drive the project forward",
            "Support others and help coordinate efforts",
            "Focus on my specific contributions",
            "Ask questions and learn from the group"
        ]
    },
    {
        id: 5,
        question: "I prefer to receive feedback that is:",
        options: [
            "Direct and specific about what needs improvement",
            "Encouraging and focused on strengths",
            "Balanced between positive and constructive",
            "Focused on growth and development opportunities"
        ]
    },
    {
        id: 6,
        question: "When learning something new, I:",
        options: [
            "Follow structured learning paths and documentation",
            "Experiment and learn through trial and error",
            "Learn best through discussion and collaboration",
            "Need to understand the 'why' behind concepts"
        ]
    },
    {
        id: 7,
        question: "I'm most comfortable when:",
        options: [
            "I have a clear plan and know what to expect",
            "I can be creative and explore different approaches",
            "I'm working with supportive and collaborative people",
            "I'm challenged and pushed outside my comfort zone"
        ]
    },
    {
        id: 8,
        question: "When making decisions, I rely most on:",
        options: [
            "Data, facts, and logical analysis",
            "Intuition and gut feelings",
            "Input from others and team consensus",
            "My values and what feels right"
        ]
    }
];

// Available Tasks
const availableTasks = [
    {
        id: 'quiz-1',
        title: 'IoT Fundamentals Quiz',
        description: 'Test your knowledge of IoT concepts, sensors, and basic electronics.',
        points: 20,
        type: 'quiz',
        tier: 'tier1'
    },
    {
        id: 'quiz-2',
        title: 'Advanced IoT Quiz',
        description: 'Advanced concepts including MQTT, cloud integration, and security.',
        points: 25,
        type: 'quiz',
        tier: 'tier1'
    },
    {
        id: 'mini-project-1',
        title: 'Temperature Sensor Project',
        description: 'Build a temperature monitoring system using Arduino and display data on web interface.',
        points: 50,
        type: 'project',
        tier: 'tier1'
    },
    {
        id: 'mini-project-2',
        title: 'Smart Home Controller',
        description: 'Create a web-based controller for multiple IoT devices with real-time monitoring.',
        points: 75,
        type: 'project',
        tier: 'tier2'
    },
    {
        id: 'iot-prototype',
        title: 'IoT Prototype Development',
        description: 'Design and implement a complete IoT solution with cloud integration and mobile app.',
        points: 150,
        type: 'milestone',
        tier: 'tier2'
    },
    {
        id: 'full-stack-project',
        title: 'Full-Stack Mini Project',
        description: 'Build a complete web application with frontend, backend, and database integration.',
        points: 100,
        type: 'milestone',
        tier: 'tier2'
    },
    {
        id: 'devops-quiz',
        title: 'DevOps & Deployment Quiz',
        description: 'Test knowledge of containerization, CI/CD, and cloud deployment strategies.',
        points: 30,
        type: 'quiz',
        tier: 'tier2'
    },
    {
        id: 'mentoring-session',
        title: 'Peer Mentoring Session',
        description: 'Conduct a mentoring session with junior students and help them with their projects.',
        points: 30,
        type: 'mentoring',
        tier: 'tier2'
    }
];

// Available Kits
const availableKits = [
    {
        id: 'arduino-1',
        name: 'Arduino Starter Kit',
        description: 'Complete Arduino kit with sensors, LEDs, and components',
        image: '🔧',
        available: true,
        tier: 'tier3'
    },
    {
        id: 'arduino-2',
        name: 'Arduino Advanced Kit',
        description: 'Advanced Arduino kit with WiFi module and additional sensors',
        image: '⚡',
        available: true,
        tier: 'tier3'
    },
    {
        id: 'arduino-3',
        name: 'Arduino IoT Kit',
        description: 'Arduino kit specifically designed for IoT projects',
        image: '🌐',
        available: false,
        tier: 'tier3'
    },
    {
        id: 'pi-1',
        name: 'Raspberry Pi 4 Kit',
        description: 'Raspberry Pi 4 with camera module and GPIO components',
        image: '🍓',
        available: true,
        tier: 'tier3'
    },
    {
        id: 'pi-2',
        name: 'Raspberry Pi IoT Kit',
        description: 'Raspberry Pi kit with sensors and IoT connectivity modules',
        image: '🔌',
        available: true,
        tier: 'tier3'
    }
];

// Available Mentors
const availableMentors = [
    {
        id: 'dr-smith',
        name: 'Dr. Sarah Smith',
        specialty: 'IoT & Embedded Systems',
        status: 'assigned',
        avatar: 'SS'
    },
    {
        id: 'dr-brown',
        name: 'Dr. Michael Brown',
        specialty: 'Full-Stack Development',
        status: 'assigned',
        avatar: 'MB'
    },
    {
        id: 'alex-senior',
        name: 'Alex Senior (Graduate)',
        specialty: 'Machine Learning & IoT',
        status: 'available',
        avatar: 'AS'
    },
    {
        id: 'maria-senior',
        name: 'Maria Garcia (Graduate)',
        specialty: 'Web Development & APIs',
        status: 'available',
        avatar: 'MG'
    },
    {
        id: 'john-senior',
        name: 'John Wilson (Graduate)',
        specialty: 'DevOps & Cloud Computing',
        status: 'available',
        avatar: 'JW'
    }
];

// Time Slots
const timeSlots = [
    { id: 'slot1', day: 'Monday', time: '10:00 AM - 12:00 PM', available: true },
    { id: 'slot2', day: 'Monday', time: '2:00 PM - 4:00 PM', available: true },
    { id: 'slot3', day: 'Tuesday', time: '10:00 AM - 12:00 PM', available: false },
    { id: 'slot4', day: 'Tuesday', time: '2:00 PM - 4:00 PM', available: true },
    { id: 'slot5', day: 'Wednesday', time: '10:00 AM - 12:00 PM', available: true },
    { id: 'slot6', day: 'Wednesday', time: '2:00 PM - 4:00 PM', available: true },
    { id: 'slot7', day: 'Thursday', time: '10:00 AM - 12:00 PM', available: false },
    { id: 'slot8', day: 'Thursday', time: '2:00 PM - 4:00 PM', available: true },
    { id: 'slot9', day: 'Friday', time: '10:00 AM - 12:00 PM', available: true },
    { id: 'slot10', day: 'Friday', time: '2:00 PM - 4:00 PM', available: true }
];

// Badge Definitions
const badgeDefinitions = {
    'quiz-master': { name: 'Quiz Master', icon: '🧠', description: 'Completed 2+ quizzes' },
    'first-project': { name: 'First Project', icon: '🚀', description: 'Completed first project' },
    'iot-expert': { name: 'IoT Expert', icon: '🌐', description: 'Completed IoT prototype' },
    'mentor-helper': { name: 'Mentor Helper', icon: '👥', description: 'Helped other students' },
    'demo-day-winner': { name: 'Demo Day Winner', icon: '🏆', description: 'Won demo day competition' },
    'full-stack-master': { name: 'Full-Stack Master', icon: '💻', description: 'Completed full-stack project' }
};

// Global Variables
let currentUser = null;
let isAdminMode = false;
let currentTestQuestion = 0;
let currentPersonalityQuestion = 0;
let testAnswers = {};
let personalityAnswers = {};
let currentRegistrationData = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadUserData();
});

function initializeApp() {
    // Load data from localStorage or use defaults
    loadStudentData();
    updateLeaderboard();
    renderTasks();
    renderKits();
    renderMentors();
    renderTimeSlots();
    updateAdminView();
}

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showPage(page);
        });
    });

    // Login/Logout
    document.getElementById('loginBtn').addEventListener('click', showLoginModal);
    document.getElementById('logoutBtn').addEventListener('click', logout);

    // Demo student login
    document.querySelectorAll('.btn-demo').forEach(btn => {
        btn.addEventListener('click', function() {
            const studentId = this.getAttribute('data-student');
            loginAsStudent(studentId);
        });
    });

    // Modal close buttons
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });

    // Click outside modal to close
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });

    // Hamburger menu
    document.getElementById('hamburger').addEventListener('click', function() {
        const navMenu = document.getElementById('navMenu');
        navMenu.classList.toggle('active');
    });
}

function loadStudentData() {
    // Load student data from localStorage or use demo data
    const savedData = localStorage.getItem('meritIoTData');
    if (savedData) {
        const data = JSON.parse(savedData);
        Object.assign(demoStudents, data.students || {});
    }
}

function saveStudentData() {
    const data = {
        students: demoStudents,
        lastUpdated: new Date().toISOString()
    };
    localStorage.setItem('meritIoTData', JSON.stringify(data));
}

function showLoginModal() {
    // Show all students including newly registered ones
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    
    // Generate student list
    const studentList = Object.values(demoStudents).map(student => {
        const tierInfo = student.unlockedTiers.length > 0 ? student.unlockedTiers[student.unlockedTiers.length - 1].toUpperCase() : 'No Tier';
        const statusInfo = student.testStatus === 'psychometric_completed' ? 'Awaiting Personality Test' : 
                          student.testStatus === 'completed' ? tierInfo : 'Unknown';
        return `<button class="btn btn-demo" data-student="${student.id}">
                    ${student.name} (${student.branch}, ${student.year}) - ${student.points} pts - ${statusInfo}
                </button>`;
    }).join('');

    modal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <h3>Login as Student</h3>
            <div class="demo-buttons">
                ${studentList}
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // Add event listeners to demo buttons
    modal.querySelectorAll('.btn-demo').forEach(btn => {
        btn.addEventListener('click', function() {
            const studentId = this.getAttribute('data-student');
            loginAsStudent(studentId);
            document.body.removeChild(modal);
        });
    });

    // Close modal
    modal.querySelector('.close').addEventListener('click', function() {
        document.body.removeChild(modal);
    });
}

function loginAsStudent(studentId) {
    currentUser = demoStudents[studentId];
    if (!currentUser) return;

    // Update UI
    document.getElementById('currentUser').textContent = currentUser.name;
    document.getElementById('loginBtn').style.display = 'none';
    document.getElementById('logoutBtn').style.display = 'inline-block';

    // Show admin button for demo purposes
    const adminLink = document.querySelector('.admin-only');
    adminLink.style.display = 'inline-block';

    // Update dashboard
    updateDashboard();
    showPage('dashboard');

    showToast(`Welcome back, ${currentUser.name}!`);
}

function logout() {
    currentUser = null;
    isAdminMode = false;

    // Update UI
    document.getElementById('currentUser').textContent = 'Not Logged In';
    document.getElementById('loginBtn').style.display = 'inline-block';
    document.getElementById('logoutBtn').style.display = 'none';

    // Hide admin button
    const adminLink = document.querySelector('.admin-only');
    adminLink.style.display = 'none';

    // Clear dashboard
    clearDashboard();
    showPage('home');

    showToast('Logged out successfully');
}

function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`[data-page="${pageId}"]`).classList.add('active');

    // Close mobile menu
    document.getElementById('navMenu').classList.remove('active');

    // Load page-specific content
    if (pageId === 'dashboard' && currentUser) {
        updateDashboard();
    } else if (pageId === 'admin') {
        toggleAdminMode();
    }
}

function updateDashboard() {
    if (!currentUser) return;

    // Update user info
    const userInfo = document.getElementById('userInfo');
    userInfo.innerHTML = `
        <div class="profile-info">
            <div class="profile-item">
                <span class="profile-label">Name</span>
                <span class="profile-value">${currentUser.name}</span>
            </div>
            <div class="profile-item">
                <span class="profile-label">Branch</span>
                <span class="profile-value">${currentUser.branch}</span>
            </div>
            <div class="profile-item">
                <span class="profile-label">Year</span>
                <span class="profile-value">${currentUser.year}</span>
            </div>
        </div>
    `;

    // Update profile content
    const profileContent = document.getElementById('profileContent');
    profileContent.innerHTML = `
        <div class="profile-info">
            <div class="profile-item">
                <span class="profile-label">Current Points</span>
                <span class="profile-value">${currentUser.points}</span>
            </div>
            <div class="profile-item">
                <span class="profile-label">Badges Earned</span>
                <span class="profile-value">${currentUser.badges.length}</span>
            </div>
            <div class="profile-item">
                <span class="profile-label">Tiers Unlocked</span>
                <span class="profile-value">${currentUser.unlockedTiers.length}</span>
            </div>
            <div class="profile-item">
                <span class="profile-label">Active Bookings</span>
                <span class="profile-value">${currentUser.bookings.length}</span>
            </div>
        </div>
    `;

    // Update points and progress
    updatePointsDisplay();
    updateBadges();
    updateSkillLadder();
    updateLeaderboard();
    updateGuidanceBoard();
    updateNotifications();
    updatePersonalityTestCard();
    
    // Initialize points chart
    setTimeout(() => {
        initPointsChart();
    }, 100);
}

function updatePointsDisplay() {
    const currentPoints = document.getElementById('currentPoints');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');

    currentPoints.textContent = currentUser.points;

    // Calculate progress to next tier
    let nextTierPoints = 50; // Tier 1
    if (currentUser.points >= 50) nextTierPoints = 150; // Tier 2
    if (currentUser.points >= 150) nextTierPoints = 300; // Tier 3
    if (currentUser.points >= 300) nextTierPoints = 500; // Beyond Tier 3

    const progress = Math.min((currentUser.points / nextTierPoints) * 100, 100);
    progressFill.style.width = `${progress}%`;

    const pointsToNext = Math.max(nextTierPoints - currentUser.points, 0);
    progressText.textContent = `${currentUser.points} / ${nextTierPoints} points (${pointsToNext} to next tier)`;
}

function updateBadges() {
    const badgesGrid = document.getElementById('badgesGrid');
    badgesGrid.innerHTML = '';

    // Show earned badges
    currentUser.badges.forEach(badgeId => {
        const badge = badgeDefinitions[badgeId];
        if (badge) {
            const badgeElement = document.createElement('div');
            badgeElement.className = 'badge earned';
            badgeElement.innerHTML = `
                <i>${badge.icon}</i>
                <div class="badge-name">${badge.name}</div>
            `;
            badgeElement.title = badge.description;
            badgesGrid.appendChild(badgeElement);
        }
    });

    // Show locked badges (for demo purposes)
    Object.keys(badgeDefinitions).forEach(badgeId => {
        if (!currentUser.badges.includes(badgeId)) {
            const badge = badgeDefinitions[badgeId];
            const badgeElement = document.createElement('div');
            badgeElement.className = 'badge';
            badgeElement.innerHTML = `
                <i>${badge.icon}</i>
                <div class="badge-name">${badge.name}</div>
            `;
            badgeElement.title = `${badge.description} (Locked)`;
            badgesGrid.appendChild(badgeElement);
        }
    });
}

function updateSkillLadder() {
    // Update tier status
    const tiers = ['tier1', 'tier2', 'tier3'];
    tiers.forEach(tierId => {
        const tierElement = document.getElementById(tierId);
        if (currentUser.unlockedTiers.includes(tierId)) {
            tierElement.classList.add('unlocked');
            tierElement.classList.remove('locked');
        } else {
            tierElement.classList.add('locked');
            tierElement.classList.remove('unlocked');
        }
    });
}

function updateLeaderboard() {
    const leaderboard = document.getElementById('leaderboard');
    if (!leaderboard) return;

    // Sort students by points
    const sortedStudents = Object.values(demoStudents).sort((a, b) => b.points - a.points);

    leaderboard.innerHTML = '';
    sortedStudents.slice(0, 5).forEach((student, index) => {
        const rank = index + 1;
        const rankClass = rank === 1 ? 'first' : rank === 2 ? 'second' : rank === 3 ? 'third' : '';
        const isCurrentUser = currentUser && student.id === currentUser.id;

        const leaderboardItem = document.createElement('div');
        leaderboardItem.className = `leaderboard-item ${isCurrentUser ? 'current-user' : ''}`;
        leaderboardItem.innerHTML = `
            <span class="rank ${rankClass}">${rank}</span>
            <span class="student-name">${student.name}</span>
            <span class="student-points">${student.points} pts</span>
        `;
        leaderboard.appendChild(leaderboardItem);
    });
}

function renderTasks() {
    const tasksGrid = document.getElementById('tasksGrid');
    if (!tasksGrid) return;

    tasksGrid.innerHTML = '';

    availableTasks.forEach(task => {
        const isCompleted = currentUser && currentUser.tasksCompleted.includes(task.id);
        const canAccess = !task.tier || !currentUser || currentUser.unlockedTiers.includes(task.tier);

        const taskCard = document.createElement('div');
        taskCard.className = 'task-card';
        taskCard.innerHTML = `
            <div class="task-header">
                <h3 class="task-title">${task.title}</h3>
                <span class="task-points">+${task.points} pts</span>
            </div>
            <p class="task-description">${task.description}</p>
            <div class="task-status">
                ${isCompleted ? 
                    '<span class="task-completed">✓ Completed</span>' : 
                    `<button class="btn btn-primary" onclick="completeTask('${task.id}')" ${!canAccess ? 'disabled' : ''}>
                        ${canAccess ? 'Complete Task' : 'Locked - Unlock Tier Required'}
                    </button>`
                }
            </div>
        `;
        tasksGrid.appendChild(taskCard);
    });
}

function completeTask(taskId) {
    if (!currentUser) {
        showToast('Please log in to complete tasks');
        return;
    }

    const task = availableTasks.find(t => t.id === taskId);
    if (!task) return;

    // Check if already completed
    if (currentUser.tasksCompleted.includes(taskId)) {
        showToast('Task already completed');
        return;
    }

    // Show task completion modal
    showTaskModal(task);
}

function showTaskModal(task) {
    const modal = document.getElementById('taskModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalContent = document.getElementById('modalContent');

    modalTitle.textContent = `Complete: ${task.title}`;
    modalContent.innerHTML = `
        <div class="task-details">
            <p><strong>Description:</strong> ${task.description}</p>
            <p><strong>Points:</strong> +${task.points}</p>
            <p><strong>Type:</strong> ${task.type.charAt(0).toUpperCase() + task.type.slice(1)}</p>
        </div>
        <div class="task-form">
            <h4>Submit Your Work</h4>
            <textarea id="taskSubmission" placeholder="Describe your work, paste code, or provide a link to your project..." rows="4" class="form-input"></textarea>
            <div class="form-actions">
                <button class="btn btn-primary" onclick="submitTask('${task.id}')">Submit & Complete</button>
                <button class="btn btn-secondary" onclick="closeModal('taskModal')">Cancel</button>
            </div>
        </div>
    `;

    modal.style.display = 'block';
}

function submitTask(taskId) {
    const submission = document.getElementById('taskSubmission').value.trim();
    
    if (!submission) {
        showToast('Please provide a submission');
        return;
    }

    const task = availableTasks.find(t => t.id === taskId);
    if (!task) return;

    // Add points
    currentUser.points += task.points;
    currentUser.tasksCompleted.push(taskId);

    // Check for new badges
    checkForNewBadges();

    // Check for tier unlocks
    checkForTierUnlocks();

    // Save data
    saveStudentData();

    // Update UI
    updateDashboard();
    renderTasks();

    // Close modal
    closeModal('taskModal');

    showToast(`Task completed! +${task.points} points earned!`);
}

function checkForNewBadges() {
    const newBadges = [];

    // Quiz Master - Complete 2+ quizzes
    const quizCount = currentUser.tasksCompleted.filter(taskId => 
        availableTasks.find(t => t.id === taskId && t.type === 'quiz')
    ).length;
    if (quizCount >= 2 && !currentUser.badges.includes('quiz-master')) {
        newBadges.push('quiz-master');
    }

    // First Project - Complete first project
    const projectCount = currentUser.tasksCompleted.filter(taskId => 
        availableTasks.find(t => t.id === taskId && t.type === 'project')
    ).length;
    if (projectCount >= 1 && !currentUser.badges.includes('first-project')) {
        newBadges.push('first-project');
    }

    // IoT Expert - Complete IoT prototype
    if (currentUser.tasksCompleted.includes('iot-prototype') && !currentUser.badges.includes('iot-expert')) {
        newBadges.push('iot-expert');
    }

    // Mentor Helper - Complete mentoring session
    if (currentUser.tasksCompleted.includes('mentoring-session') && !currentUser.badges.includes('mentor-helper')) {
        newBadges.push('mentor-helper');
    }

    // Full-Stack Master - Complete full-stack project
    if (currentUser.tasksCompleted.includes('full-stack-project') && !currentUser.badges.includes('full-stack-master')) {
        newBadges.push('full-stack-master');
    }

    // Add new badges
    newBadges.forEach(badgeId => {
        currentUser.badges.push(badgeId);
        const badge = badgeDefinitions[badgeId];
        showToast(`🎉 New Badge Earned: ${badge.name}!`);
    });
}

function checkForTierUnlocks() {
    const newTiers = [];

    // Tier 1 - 50+ points
    if (currentUser.points >= 50 && !currentUser.unlockedTiers.includes('tier1')) {
        newTiers.push('tier1');
    }

    // Tier 2 - 150+ points
    if (currentUser.points >= 150 && !currentUser.unlockedTiers.includes('tier2')) {
        newTiers.push('tier2');
    }

    // Tier 3 - 300+ points
    if (currentUser.points >= 300 && !currentUser.unlockedTiers.includes('tier3')) {
        newTiers.push('tier3');
    }

    // Add new tiers
    newTiers.forEach(tierId => {
        currentUser.unlockedTiers.push(tierId);
        const tierNames = { tier1: 'Tier 1 - Foundation', tier2: 'Tier 2 - Advanced', tier3: 'Tier 3 - Expert' };
        showToast(`🎉 ${tierNames[tierId]} Unlocked!`);
    });
}

function renderKits() {
    const kitsGrid = document.getElementById('kitsGrid');
    if (!kitsGrid) return;

    kitsGrid.innerHTML = '';

    availableKits.forEach(kit => {
        const canBook = currentUser && currentUser.unlockedTiers.includes(kit.tier);
        const isBooked = currentUser && currentUser.bookings.some(booking => booking.kit === kit.name);

        const kitCard = document.createElement('div');
        kitCard.className = `kit-card ${!kit.available ? 'unavailable' : ''}`;
        kitCard.innerHTML = `
            <div class="kit-image">${kit.image}</div>
            <h3 class="kit-name">${kit.name}</h3>
            <p class="kit-description">${kit.description}</p>
            <div class="kit-status ${kit.available ? 'available' : 'unavailable'}">
                ${kit.available ? 'Available' : 'Unavailable'}
            </div>
            ${canBook && kit.available ? 
                `<button class="btn btn-primary" onclick="bookKit('${kit.id}')">Book Kit</button>` :
                !canBook ? 
                    '<p class="text-muted">Unlock Tier 3 to book</p>' :
                    '<p class="text-muted">Currently unavailable</p>'
            }
        `;
        kitsGrid.appendChild(kitCard);
    });
}

function bookKit(kitId) {
    if (!currentUser) {
        showToast('Please log in to book kits');
        return;
    }

    const kit = availableKits.find(k => k.id === kitId);
    if (!kit) return;

    if (!currentUser.unlockedTiers.includes('tier3')) {
        showToast('You need to unlock Tier 3 to book kits');
        return;
    }

    // Show booking modal
    showBookingModal(kit);
}

function showBookingModal(kit) {
    const modal = document.getElementById('bookingModal');
    const bookingContent = document.getElementById('bookingContent');

    bookingContent.innerHTML = `
        <div class="booking-details">
            <h4>${kit.name}</h4>
            <p>${kit.description}</p>
            <div class="time-slot-selection">
                <h5>Select Time Slot:</h5>
                <div class="time-slots" id="modalTimeSlots">
                    ${timeSlots.map(slot => `
                        <div class="time-slot ${!slot.available ? 'booked' : ''}" 
                             onclick="${slot.available ? `selectTimeSlot('${slot.id}', '${kit.id}')` : ''}">
                            <h4>${slot.day}</h4>
                            <p>${slot.time}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;

    modal.style.display = 'block';
}

function selectTimeSlot(slotId, kitId) {
    const slot = timeSlots.find(s => s.id === slotId);
    const kit = availableKits.find(k => k.id === kitId);
    
    if (!slot || !kit) return;

    // Create booking
    const booking = {
        kit: kit.name,
        date: slot.day,
        time: slot.time,
        slotId: slotId
    };

    // Add to user's bookings
    currentUser.bookings.push(booking);

    // Mark slot as unavailable
    slot.available = false;

    // Save data
    saveStudentData();

    // Update UI
    renderKits();
    updateDashboard();

    // Close modal
    closeModal('bookingModal');

    showToast(`Kit booked successfully! ${kit.name} for ${slot.day} ${slot.time}`);

    // Show QR code simulation
    setTimeout(() => {
        showQRConfirmation(booking);
    }, 1000);
}

function showQRConfirmation(booking) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <h3>Booking Confirmation</h3>
            <div class="qr-confirmation">
                <div class="qr-code">
                    <div class="qr-placeholder">
                        <i class="fas fa-qrcode" style="font-size: 4rem; color: #333;"></i>
                    </div>
                </div>
                <div class="booking-details">
                    <h4>${booking.kit}</h4>
                    <p><strong>Date:</strong> ${booking.date}</p>
                    <p><strong>Time:</strong> ${booking.time}</p>
                    <p><strong>Student:</strong> ${currentUser.name}</p>
                </div>
                <p class="text-muted">Show this QR code at the makerspace for kit pickup</p>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Close modal
    modal.querySelector('.close').addEventListener('click', function() {
        document.body.removeChild(modal);
    });
}

function renderMentors() {
    const mentorsGrid = document.getElementById('mentorsGrid');
    if (!mentorsGrid) return;

    mentorsGrid.innerHTML = '';

    availableMentors.forEach(mentor => {
        const isAssigned = currentUser && currentUser.mentor === mentor.name;
        const canRequest = currentUser && currentUser.unlockedTiers.includes('tier2') && mentor.status === 'available';

        const mentorCard = document.createElement('div');
        mentorCard.className = 'mentor-card';
        mentorCard.innerHTML = `
            <div class="mentor-avatar">${mentor.avatar}</div>
            <h3 class="mentor-name">${mentor.name}</h3>
            <p class="mentor-specialty">${mentor.specialty}</p>
            <div class="mentor-status ${mentor.status}">
                ${isAssigned ? 'Your Mentor' : mentor.status === 'available' ? 'Available' : 'Assigned'}
            </div>
            ${canRequest ? 
                `<button class="btn btn-primary" onclick="requestMentor('${mentor.id}')">Request Mentor</button>` :
                isAssigned ?
                    '<p class="text-success">✓ Your assigned mentor</p>' :
                    '<p class="text-muted">Unlock Tier 2 to request mentors</p>'
            }
        `;
        mentorsGrid.appendChild(mentorCard);
    });
}

function requestMentor(mentorId) {
    if (!currentUser) {
        showToast('Please log in to request mentors');
        return;
    }

    const mentor = availableMentors.find(m => m.id === mentorId);
    if (!mentor) return;

    if (!currentUser.unlockedTiers.includes('tier2')) {
        showToast('You need to unlock Tier 2 to request mentors');
        return;
    }

    // Assign mentor
    currentUser.mentor = mentor.name;
    mentor.status = 'assigned';

    // Save data
    saveStudentData();

    // Update UI
    renderMentors();
    updateDashboard();

    showToast(`Mentor ${mentor.name} assigned successfully!`);
}

function createPod() {
    if (!currentUser) {
        showToast('Please log in to create pods');
        return;
    }

    if (!currentUser.unlockedTiers.includes('tier2')) {
        showToast('You need to unlock Tier 2 to create project pods');
        return;
    }

    const podName = document.getElementById('podName').value.trim();
    const members = [
        document.getElementById('member1').value.trim(),
        document.getElementById('member2').value.trim(),
        document.getElementById('member3').value.trim(),
        document.getElementById('member4').value.trim()
    ].filter(name => name);

    if (!podName) {
        showToast('Please enter a pod name');
        return;
    }

    if (members.length < 2) {
        showToast('Please enter at least 2 member names');
        return;
    }

    // Create pod
    const pod = {
        name: podName,
        members: [currentUser.name, ...members],
        totalPoints: currentUser.points
    };

    currentUser.pod = pod.name;

    // Save data
    saveStudentData();

    // Clear form
    document.getElementById('podName').value = '';
    document.getElementById('member1').value = '';
    document.getElementById('member2').value = '';
    document.getElementById('member3').value = '';
    document.getElementById('member4').value = '';

    showToast(`Project Pod "${podName}" created successfully!`);
}

function toggleAdminMode() {
    isAdminMode = !isAdminMode;
    updateAdminView();
    
    if (isAdminMode) {
        showToast('Admin mode activated');
    } else {
        showToast('Admin mode deactivated');
    }
}

function updateAdminView() {
    const adminStudentList = document.getElementById('adminStudentList');
    const awardStudent = document.getElementById('awardStudent');
    const utilizationStats = document.getElementById('utilizationStats');

    if (!adminStudentList || !awardStudent || !utilizationStats) return;

    // Update student list
    adminStudentList.innerHTML = '';
    Object.values(demoStudents).forEach(student => {
        const studentItem = document.createElement('div');
        studentItem.className = 'student-item';
        studentItem.innerHTML = `
            <div class="student-info">
                <div class="student-name">${student.name}</div>
                <div class="student-details">${student.branch} • ${student.year} • ${student.points} pts</div>
            </div>
            <div class="student-actions">
                <button class="btn btn-sm btn-primary" onclick="awardPointsToStudent('${student.id}')">Award Points</button>
            </div>
        `;
        adminStudentList.appendChild(studentItem);
    });

    // Update award student dropdown
    awardStudent.innerHTML = '<option value="">Select Student</option>';
    Object.values(demoStudents).forEach(student => {
        const option = document.createElement('option');
        option.value = student.id;
        option.textContent = `${student.name} (${student.points} pts)`;
        awardStudent.appendChild(option);
    });

    // Update utilization stats
    const totalBookings = Object.values(demoStudents).reduce((sum, student) => sum + student.bookings.length, 0);
    const totalPoints = Object.values(demoStudents).reduce((sum, student) => sum + student.points, 0);
    const activeMentors = availableMentors.filter(m => m.status === 'assigned').length;

    utilizationStats.innerHTML = `
        <div class="stat-card">
            <span class="stat-number">${totalBookings}</span>
            <span class="stat-label">Total Bookings</span>
        </div>
        <div class="stat-card">
            <span class="stat-number">${totalPoints}</span>
            <span class="stat-label">Total Points</span>
        </div>
        <div class="stat-card">
            <span class="stat-number">${activeMentors}</span>
            <span class="stat-label">Active Mentors</span>
        </div>
        <div class="stat-card">
            <span class="stat-number">${Object.keys(demoStudents).length}</span>
            <span class="stat-label">Total Students</span>
        </div>
    `;
}

function awardPoints() {
    const studentId = document.getElementById('awardStudent').value;
    const points = parseInt(document.getElementById('awardPoints').value);

    if (!studentId || !points || points <= 0) {
        showToast('Please select a student and enter valid points');
        return;
    }

    const student = demoStudents[studentId];
    if (!student) return;

    // Award points
    student.points += points;

    // Check for tier unlocks
    checkForTierUnlocks();

    // Save data
    saveStudentData();

    // Update UI
    updateDashboard();
    updateLeaderboard();
    updateAdminView();

    // Clear form
    document.getElementById('awardStudent').value = '';
    document.getElementById('awardPoints').value = '';

    showToast(`Awarded ${points} points to ${student.name}`);
}

function awardPointsToStudent(studentId) {
    document.getElementById('awardStudent').value = studentId;
    document.getElementById('awardPoints').focus();
}

function renderTimeSlots() {
    const timeSlotsContainer = document.getElementById('timeSlots');
    if (!timeSlotsContainer) return;

    timeSlotsContainer.innerHTML = '';

    timeSlots.forEach(slot => {
        const slotElement = document.createElement('div');
        slotElement.className = `time-slot ${!slot.available ? 'booked' : ''}`;
        slotElement.innerHTML = `
            <h4>${slot.day}</h4>
            <p>${slot.time}</p>
            <p class="text-muted">${slot.available ? 'Available' : 'Booked'}</p>
        `;
        timeSlotsContainer.appendChild(slotElement);
    });
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function clearDashboard() {
    // Clear all dashboard content
    const elements = ['userInfo', 'profileContent', 'currentPoints', 'progressFill', 'progressText', 'badgesGrid', 'leaderboard'];
    elements.forEach(id => {
        const element = document.getElementById(id);
        if (element) element.innerHTML = '';
    });

    // Reset skill ladder
    ['tier1', 'tier2', 'tier3'].forEach(tierId => {
        const tier = document.getElementById(tierId);
        if (tier) {
            tier.classList.remove('unlocked', 'locked');
        }
    });
}

function loadUserData() {
    // Load any saved user data from localStorage
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        const userData = JSON.parse(savedUser);
        currentUser = userData;
        updateDashboard();
    }
}

// Export functions for CSV (bonus feature)
function exportBookings() {
    if (!currentUser || currentUser.bookings.length === 0) {
        showToast('No bookings to export');
        return;
    }

    const csvContent = [
        ['Kit', 'Date', 'Time'],
        ...currentUser.bookings.map(booking => [booking.kit, booking.date, booking.time])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentUser.name}_bookings.csv`;
    a.click();
    window.URL.revokeObjectURL(url);

    showToast('Bookings exported successfully');
}

// Initialize Chart.js for points trend (bonus feature)
function initPointsChart() {
    if (!currentUser) return;

    const ctx = document.getElementById('pointsChart');
    if (!ctx) return;

    // Sample data for points trend
    const pointsHistory = [0, 20, 45, 75, 120, 180, 250, currentUser.points];
    const labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Current'];

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Points Progress',
                data: pointsHistory,
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Your Points Progress Over Time'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Points'
                    }
                }
            }
        }
    });
}

// Registration and Testing Functions
function setupRegistrationForm() {
    const form = document.getElementById('registrationForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleRegistration();
        });
    }
}

function handleRegistration() {
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        course: document.getElementById('course').value,
        year: document.getElementById('year').value,
        skills: document.getElementById('skills').value,
        interests: document.getElementById('interests').value
    };

    currentRegistrationData = formData;
    showPage('psychometricTest');
    startPsychometricTest();
}

function startPsychometricTest() {
    currentTestQuestion = 0;
    testAnswers = {};
    showPsychometricQuestion();
}

function showPsychometricQuestion() {
    const question = psychometricQuestions[currentTestQuestion];
    const testContent = document.getElementById('testContent');
    const progressFill = document.getElementById('testProgress');
    const progressText = document.getElementById('testProgressText');
    const prevBtn = document.getElementById('prevQuestion');
    const nextBtn = document.getElementById('nextQuestion');
    const submitBtn = document.getElementById('submitTest');

    // Update progress
    const progress = ((currentTestQuestion + 1) / psychometricQuestions.length) * 100;
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `Question ${currentTestQuestion + 1} of ${psychometricQuestions.length}`;

    // Show question
    testContent.innerHTML = `
        <div class="question">
            <h3>${question.question}</h3>
            <div class="answer-options">
                ${question.options.map((option, index) => `
                    <div class="answer-option ${testAnswers[currentTestQuestion] === index ? 'selected' : ''}" 
                         onclick="selectPsychometricAnswer(${index})">
                        <input type="radio" name="answer" value="${index}" ${testAnswers[currentTestQuestion] === index ? 'checked' : ''}>
                        <span>${option}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    // Update buttons
    prevBtn.disabled = currentTestQuestion === 0;
    nextBtn.style.display = currentTestQuestion === psychometricQuestions.length - 1 ? 'none' : 'inline-block';
    submitBtn.style.display = currentTestQuestion === psychometricQuestions.length - 1 ? 'inline-block' : 'none';
}

function selectPsychometricAnswer(answerIndex) {
    testAnswers[currentTestQuestion] = answerIndex;
    showPsychometricQuestion();
}

function nextQuestion() {
    if (currentTestQuestion < psychometricQuestions.length - 1) {
        currentTestQuestion++;
        showPsychometricQuestion();
    }
}

function previousQuestion() {
    if (currentTestQuestion > 0) {
        currentTestQuestion--;
        showPsychometricQuestion();
    }
}

function submitPsychometricTest() {
    const score = calculatePsychometricScore();
    currentRegistrationData.psychometricScore = score;
    
    // Create student profile and store in demoStudents
    const studentId = generateStudentId();
    const newStudent = {
        ...currentRegistrationData,
        id: studentId,
        points: 0,
        badges: [],
        unlockedTiers: [],
        bookings: [],
        mentor: null,
        pod: null,
        tasksCompleted: [],
        psychometricScore: score,
        personalityScore: null,
        testStatus: 'psychometric_completed',
        tierStatus: 'pending_personality_test',
        notifications: [],
        attendanceRelaxation: 0,
        personalityTestRequested: false,
        personalityTestScheduled: false
    };

    demoStudents[studentId] = newStudent;
    saveStudentData();

    showToast(`Psychometric test completed! Score: ${score}/100. You can now login and request a personality test.`);
    showPage('home');
}

function calculatePsychometricScore() {
    let score = 0;
    psychometricQuestions.forEach((question, index) => {
        if (testAnswers[index] === question.correct) {
            score += 10;
        }
    });
    return score;
}

function startPersonalityTest() {
    currentPersonalityQuestion = 0;
    personalityAnswers = {};
    showPersonalityQuestion();
}

function showPersonalityQuestion() {
    const question = personalityQuestions[currentPersonalityQuestion];
    const testContent = document.getElementById('personalityContent');
    const progressFill = document.getElementById('personalityProgress');
    const progressText = document.getElementById('personalityProgressText');
    const prevBtn = document.getElementById('prevPersonalityQuestion');
    const nextBtn = document.getElementById('nextPersonalityQuestion');
    const submitBtn = document.getElementById('submitPersonalityTest');

    // Update progress
    const progress = ((currentPersonalityQuestion + 1) / personalityQuestions.length) * 100;
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `Question ${currentPersonalityQuestion + 1} of ${personalityQuestions.length}`;

    // Show question
    testContent.innerHTML = `
        <div class="question">
            <h3>${question.question}</h3>
            <div class="answer-options">
                ${question.options.map((option, index) => `
                    <div class="answer-option ${personalityAnswers[currentPersonalityQuestion] === index ? 'selected' : ''}" 
                         onclick="selectPersonalityAnswer(${index})">
                        <input type="radio" name="personalityAnswer" value="${index}" ${personalityAnswers[currentPersonalityQuestion] === index ? 'checked' : ''}>
                        <span>${option}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    // Update buttons
    prevBtn.disabled = currentPersonalityQuestion === 0;
    nextBtn.style.display = currentPersonalityQuestion === personalityQuestions.length - 1 ? 'none' : 'inline-block';
    submitBtn.style.display = currentPersonalityQuestion === personalityQuestions.length - 1 ? 'inline-block' : 'none';
}

function selectPersonalityAnswer(answerIndex) {
    personalityAnswers[currentPersonalityQuestion] = answerIndex;
    showPersonalityQuestion();
}

function nextPersonalityQuestion() {
    if (currentPersonalityQuestion < personalityQuestions.length - 1) {
        currentPersonalityQuestion++;
        showPersonalityQuestion();
    }
}

function previousPersonalityQuestion() {
    if (currentPersonalityQuestion > 0) {
        currentPersonalityQuestion--;
        showPersonalityQuestion();
    }
}

function submitPersonalityTest() {
    const score = calculatePersonalityScore();
    currentRegistrationData.personalityScore = score;
    
    // Determine tier based on combined scores
    const psychometricScore = currentRegistrationData.psychometricScore;
    const combinedScore = (psychometricScore + score) / 2;
    
    let tier = 'tier1';
    if (combinedScore >= 85) tier = 'tier3';
    else if (combinedScore >= 75) tier = 'tier2';

    // Create student profile
    const studentId = generateStudentId();
    const newStudent = {
        ...currentRegistrationData,
        id: studentId,
        points: 0,
        badges: [],
        unlockedTiers: [tier],
        bookings: [],
        mentor: null,
        pod: null,
        tasksCompleted: [],
        psychometricScore: psychometricScore,
        personalityScore: score,
        testStatus: 'completed',
        tierStatus: 'approved',
        notifications: [],
        attendanceRelaxation: tier === 'tier2' ? 25 : tier === 'tier3' ? 50 : 0
    };

    demoStudents[studentId] = newStudent;
    saveStudentData();

    showToast(`Personality test completed! You've been assigned to ${tier.toUpperCase()}. Welcome to the platform!`);
    loginAsStudent(studentId);
}

function calculatePersonalityScore() {
    // Simple scoring based on answer patterns
    let score = 0;
    personalityQuestions.forEach((question, index) => {
        const answer = personalityAnswers[index];
        if (answer !== undefined) {
            score += (answer + 1) * 12.5; // Scale to 0-100
        }
    });
    return Math.min(Math.round(score), 100);
}

function generateStudentId() {
    return 'student_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// Enhanced Dashboard Functions
function updateGuidanceBoard() {
    const guidanceBoard = document.getElementById('guidanceBoard');
    const guidanceContent = document.getElementById('guidanceContent');
    
    if (!currentUser || !currentUser.unlockedTiers.includes('tier1')) {
        if (guidanceBoard) guidanceBoard.style.display = 'none';
        return;
    }

    if (guidanceBoard) guidanceBoard.style.display = 'block';
    
    const guidanceItems = [
        {
            title: "Learning Path: Web Development Fundamentals",
            description: "Start your journey with HTML, CSS, and JavaScript basics",
            links: [
                { text: "FreeCodeCamp HTML Course", url: "https://freecodecamp.org" },
                { text: "MDN Web Docs", url: "https://developer.mozilla.org" }
            ]
        },
        {
            title: "IoT Basics Tutorial",
            description: "Learn about sensors, microcontrollers, and basic electronics",
            links: [
                { text: "Arduino Getting Started", url: "https://arduino.cc" },
                { text: "Raspberry Pi Tutorials", url: "https://raspberrypi.org" }
            ]
        },
        {
            title: "Programming Practice",
            description: "Improve your coding skills with hands-on exercises",
            links: [
                { text: "LeetCode Practice", url: "https://leetcode.com" },
                { text: "HackerRank Challenges", url: "https://hackerrank.com" }
            ]
        },
        {
            title: "Upcoming Seminars",
            description: "Join our weekly learning sessions",
            links: [
                { text: "This Week: Introduction to Machine Learning", url: "#" },
                { text: "Next Week: IoT Security Best Practices", url: "#" }
            ]
        }
    ];

    if (guidanceContent) {
        guidanceContent.innerHTML = guidanceItems.map(item => `
            <div class="guidance-item">
                <h4>${item.title}</h4>
                <p>${item.description}</p>
                <div>
                    ${item.links.map(link => `<a href="${link.url}" target="_blank">${link.text}</a>`).join(' • ')}
                </div>
            </div>
        `).join('');
    }
}

function updateNotifications() {
    const notificationsList = document.getElementById('notificationsList');
    if (!notificationsList) return;

    const notifications = currentUser ? currentUser.notifications : [];
    
    if (notifications.length === 0) {
        notificationsList.innerHTML = '<p class="text-muted">No new notifications</p>';
        return;
    }

    notificationsList.innerHTML = notifications.map(notification => `
        <div class="notification">
            <div class="notification-icon">${notification.icon || '🔔'}</div>
            <div class="notification-content">
                <div class="notification-title">${notification.title}</div>
                <div class="notification-message">${notification.message}</div>
                <div class="notification-time">${notification.time}</div>
            </div>
        </div>
    `).join('');
}

function updatePersonalityTestCard() {
    const personalityTestCard = document.getElementById('personalityTestCard');
    const personalityTestContent = document.getElementById('personalityTestContent');
    
    if (!currentUser || currentUser.testStatus !== 'psychometric_completed') {
        if (personalityTestCard) personalityTestCard.style.display = 'none';
        return;
    }

    if (personalityTestCard) personalityTestCard.style.display = 'block';
    
    if (currentUser.personalityTestRequested) {
        personalityTestContent.innerHTML = `
            <div class="personality-test-status">
                <p><i class="fas fa-clock"></i> Personality test request submitted</p>
                <p class="text-muted">Awaiting admin approval and scheduling</p>
                <p><strong>Psychometric Score:</strong> ${currentUser.psychometricScore}/100</p>
            </div>
        `;
    } else {
        personalityTestContent.innerHTML = `
            <div class="personality-test-request">
                <p>You have completed the psychometric test with a score of <strong>${currentUser.psychometricScore}/100</strong>.</p>
                <p>To proceed with tier assignment, you need to complete the personality test.</p>
                <button class="btn btn-primary" onclick="requestPersonalityTest()">
                    <i class="fas fa-brain"></i> Request Personality Test
                </button>
            </div>
        `;
    }
}

function requestPersonalityTest() {
    if (!currentUser) return;
    
    currentUser.personalityTestRequested = true;
    saveStudentData();
    
    addNotification(
        'Personality Test Requested',
        'Your personality test request has been submitted. Admin will schedule it soon.',
        '🧠'
    );
    
    updatePersonalityTestCard();
    showToast('Personality test request submitted successfully!');
}

function addNotification(title, message, icon = '🔔') {
    if (!currentUser) return;
    
    const notification = {
        title,
        message,
        icon,
        time: new Date().toLocaleString()
    };
    
    currentUser.notifications.unshift(notification);
    
    // Keep only last 10 notifications
    if (currentUser.notifications.length > 10) {
        currentUser.notifications = currentUser.notifications.slice(0, 10);
    }
    
    updateNotifications();
    saveStudentData();
}

// Admin Functions
function showAdminTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    const tabElement = document.getElementById('admin' + tabName.charAt(0).toUpperCase() + tabName.slice(1));
    if (tabElement) tabElement.classList.add('active');
    
    const tabButton = document.querySelector(`[onclick="showAdminTab('${tabName}')"]`);
    if (tabButton) tabButton.classList.add('active');
    
    // Load tab-specific content
    if (tabName === 'tests') {
        loadTestResults();
    } else if (tabName === 'seminars') {
        loadSeminars();
    }
}

function loadTestResults() {
    const psychometricResults = document.getElementById('psychometricResults');
    const personalityResults = document.getElementById('personalityResults');
    
    // Show students who completed psychometric test and requested personality test
    const psychometricCompleted = Object.values(demoStudents).filter(s => s.testStatus === 'psychometric_completed');
    if (psychometricResults) {
        psychometricResults.innerHTML = psychometricCompleted.map(student => `
            <div class="test-result">
                <div class="test-result-info">
                    <div class="test-result-name">${student.name}</div>
                    <div class="test-result-score">Score: ${student.psychometricScore}/100</div>
                    <div class="test-result-status">
                        ${student.personalityTestRequested ? 
                            '<span class="text-warning">Personality Test Requested</span>' : 
                            '<span class="text-muted">No personality test request yet</span>'
                        }
                    </div>
                </div>
                <div class="test-result-actions">
                    ${student.personalityTestRequested ? 
                        `<button class="btn btn-primary btn-sm" onclick="schedulePersonalityTest('${student.id}')">Schedule Personality Test</button>
                         <button class="btn btn-success btn-sm" onclick="approveForPersonalityTest('${student.id}')">Approve & Schedule</button>` :
                        '<span class="text-muted">Awaiting request</span>'
                    }
                    <button class="btn btn-danger btn-sm" onclick="rejectStudent('${student.id}')">Reject</button>
                </div>
            </div>
        `).join('') || '<p class="text-muted">No psychometric test completions</p>';
    }

    // Show students who completed personality test and need tier assignment
    const personalityCompleted = Object.values(demoStudents).filter(s => s.testStatus === 'completed' && s.personalityScore !== null);
    if (personalityResults) {
        personalityResults.innerHTML = personalityCompleted.map(student => `
            <div class="test-result">
                <div class="test-result-info">
                    <div class="test-result-name">${student.name}</div>
                    <div class="test-result-score">Psychometric: ${student.psychometricScore}/100, Personality: ${student.personalityScore}/100</div>
                    <div class="test-result-status">
                        <span class="text-success">Both tests completed</span>
                    </div>
                </div>
                <div class="test-result-actions">
                    <button class="btn btn-success btn-sm" onclick="assignTierBasedOnScores('${student.id}')">Assign Tier Based on Scores</button>
                    <button class="btn btn-warning btn-sm" onclick="assignTier('${student.id}', 'tier1')">Force Tier 1</button>
                </div>
            </div>
        `).join('') || '<p class="text-muted">No completed personality tests</p>';
    }
}

function schedulePersonalityTest(studentId) {
    const student = demoStudents[studentId];
    if (!student) return;
    
    // Show scheduling modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <h3>Schedule Personality Test for ${student.name}</h3>
            <div class="scheduling-form">
                <div class="form-group">
                    <label>Test Date & Time</label>
                    <input type="datetime-local" id="testDateTime" class="form-input">
                </div>
                <div class="form-group">
                    <label>Test Location/Platform</label>
                    <input type="text" id="testLocation" placeholder="e.g., Room 101, Online Meeting" class="form-input">
                </div>
                <div class="form-group">
                    <label>Instructions</label>
                    <textarea id="testInstructions" placeholder="Special instructions for the student" class="form-input" rows="3"></textarea>
                </div>
                <div class="form-actions">
                    <button class="btn btn-primary" onclick="confirmSchedulePersonalityTest('${studentId}')">Schedule Test</button>
                    <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    
    // Close modal handlers
    modal.querySelector('.close').addEventListener('click', () => document.body.removeChild(modal));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) document.body.removeChild(modal);
    });
}

function confirmSchedulePersonalityTest(studentId) {
    const student = demoStudents[studentId];
    if (!student) return;
    
    const testDateTime = document.getElementById('testDateTime').value;
    const testLocation = document.getElementById('testLocation').value;
    const testInstructions = document.getElementById('testInstructions').value;
    
    if (!testDateTime || !testLocation) {
        showToast('Please fill in all required fields');
        return;
    }
    
    // Update student status
    student.personalityTestScheduled = true;
    student.scheduledTestDateTime = testDateTime;
    student.testLocation = testLocation;
    student.testInstructions = testInstructions;
    
    // Add notification to student
    addNotification(
        'Personality Test Scheduled',
        `Your personality test has been scheduled for ${new Date(testDateTime).toLocaleString()} at ${testLocation}. ${testInstructions}`,
        '📅'
    );
    
    saveStudentData();
    showToast(`Personality test scheduled for ${student.name}`);
    
    // Close modal
    document.querySelector('.modal').remove();
    loadTestResults();
}

function approveForPersonalityTest(studentId) {
    const student = demoStudents[studentId];
    if (student) {
        student.testStatus = 'approved_for_personality';
        addNotification(
            'Personality Test Approved',
            'You have been approved to take the personality test. Please complete it to finalize your tier assignment.',
            '✅'
        );
        showToast(`Approved ${student.name} for personality test`);
        saveStudentData();
        loadTestResults();
    }
}

function rejectStudent(studentId) {
    const student = demoStudents[studentId];
    if (student) {
        student.testStatus = 'rejected';
        addNotification(
            'Application Rejected',
            'Your application has been rejected. Please contact admin for more information.',
            '❌'
        );
        showToast(`Rejected ${student.name}`);
        saveStudentData();
        loadTestResults();
    }
}

function assignTierBasedOnScores(studentId) {
    const student = demoStudents[studentId];
    if (!student) return;
    
    const combinedScore = (student.psychometricScore + student.personalityScore) / 2;
    let tier = 'tier1';
    if (combinedScore >= 85) tier = 'tier3';
    else if (combinedScore >= 75) tier = 'tier2';
    
    // Update student
    student.unlockedTiers = [tier];
    student.testStatus = 'completed';
    student.tierStatus = 'approved';
    student.attendanceRelaxation = tier === 'tier2' ? 25 : tier === 'tier3' ? 50 : 0;
    
    addNotification(
        'Tier Assignment Complete',
        `You have been assigned to ${tier.toUpperCase()} based on your test scores. Combined score: ${Math.round(combinedScore)}/100`,
        '🎉'
    );
    
    saveStudentData();
    showToast(`Assigned ${student.name} to ${tier.toUpperCase()}`);
    loadTestResults();
}

function assignTier(studentId, tier) {
    const student = demoStudents[studentId];
    if (!student) return;
    
    // Update student
    student.unlockedTiers = [tier];
    student.testStatus = 'completed';
    student.tierStatus = 'approved';
    student.attendanceRelaxation = tier === 'tier2' ? 25 : tier === 'tier3' ? 50 : 0;
    
    addNotification(
        'Tier Assignment Complete',
        `You have been assigned to ${tier.toUpperCase()}. Welcome to the platform!`,
        '🎉'
    );
    
    saveStudentData();
    showToast(`Assigned ${student.name} to ${tier.toUpperCase()}`);
    loadTestResults();
}

function approveStudent(studentId) {
    const student = pendingStudents[studentId];
    if (student) {
        // Determine tier based on scores
        const combinedScore = (student.psychometricScore + student.personalityScore) / 2;
        let tier = 'tier1';
        if (combinedScore >= 85) tier = 'tier3';
        else if (combinedScore >= 75) tier = 'tier2';

        // Create approved student
        const approvedStudent = {
            ...student,
            unlockedTiers: [tier],
            testStatus: 'completed',
            tierStatus: 'approved',
            attendanceRelaxation: tier === 'tier2' ? 25 : tier === 'tier3' ? 50 : 0
        };

        demoStudents[studentId] = approvedStudent;
        delete pendingStudents[studentId];
        
        saveStudentData();
        showToast(`Approved ${student.name} and assigned to ${tier.toUpperCase()}`);
        loadTestResults();
    }
}

function loadSeminars() {
    const seminarsList = document.getElementById('seminarsList');
    if (!seminarsList) return;
    
    const seminars = [
        {
            id: 1,
            title: "Introduction to Machine Learning",
            speaker: "Dr. Sarah Wilson",
            date: "2024-01-20T14:00:00",
            tier: "tier1",
            attendees: 25
        },
        {
            id: 2,
            title: "Advanced IoT Security",
            speaker: "Prof. Michael Chen",
            date: "2024-01-25T10:00:00",
            tier: "tier2",
            attendees: 15
        },
        {
            id: 3,
            title: "Industry Panel: Career Paths in Tech",
            speaker: "Various Industry Experts",
            date: "2024-01-30T16:00:00",
            tier: "tier3",
            attendees: 8
        }
    ];

    seminarsList.innerHTML = seminars.map(seminar => `
        <div class="seminar-card">
            <div class="seminar-title">${seminar.title}</div>
            <div class="seminar-details">
                <strong>Speaker:</strong> ${seminar.speaker}<br>
                <strong>Date:</strong> ${new Date(seminar.date).toLocaleString()}<br>
                <strong>Tier:</strong> ${seminar.tier.toUpperCase()}<br>
                <strong>Attendees:</strong> ${seminar.attendees}
            </div>
            <div class="seminar-actions">
                <button class="btn btn-primary btn-sm" onclick="editSeminar(${seminar.id})">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteSeminar(${seminar.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

function createSeminar() {
    const title = document.getElementById('seminarTitle').value;
    const speaker = document.getElementById('seminarSpeaker').value;
    const date = document.getElementById('seminarDate').value;
    const tier = document.getElementById('seminarTier').value;

    if (!title || !speaker || !date) {
        showToast('Please fill in all fields');
        return;
    }

    // Add seminar to list (in real app, this would be saved to database)
    showToast(`Seminar "${title}" created successfully`);
    
    // Clear form
    document.getElementById('seminarTitle').value = '';
    document.getElementById('seminarSpeaker').value = '';
    document.getElementById('seminarDate').value = '';
    document.getElementById('seminarTier').value = 'tier1';
    
    loadSeminars();
}

// Update the setupEventListeners function to include registration form
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showPage(page);
        });
    });

    // Login/Logout
    document.getElementById('loginBtn').addEventListener('click', showLoginModal);
    document.getElementById('logoutBtn').addEventListener('click', logout);

    // Demo student login
    document.querySelectorAll('.btn-demo').forEach(btn => {
        btn.addEventListener('click', function() {
            const studentId = this.getAttribute('data-student');
            loginAsStudent(studentId);
        });
    });

    // Modal close buttons
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });

    // Click outside modal to close
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });

    // Hamburger menu
    document.getElementById('hamburger').addEventListener('click', function() {
        const navMenu = document.getElementById('navMenu');
        navMenu.classList.toggle('active');
    });

    // Setup registration form
    setupRegistrationForm();
}