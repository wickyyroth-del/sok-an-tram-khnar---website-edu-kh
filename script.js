// Auth Check Helper
function checkAuth() {
    const activeUser = sessionStorage.getItem('loggedStudent');
    if (!activeUser && !window.location.pathname.endsWith('index.html') && window.location.pathname !== '/') {
        window.location.href = 'index.html';
    }
    return activeUser ? JSON.parse(activeUser) : null;
}

// Global Nav Active Class Setter
function setupNavigation() {
    const currentPath = window.location.pathname.split('/').pop() || 'home.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });
}

// Logout function
function logout() {
    sessionStorage.removeItem('loggedStudent');
    window.location.href = 'index.html';
}

// Initialize logic based on current page
document.addEventListener('DOMContentLoaded', () => {
    const currentUser = checkAuth();
    setupNavigation();

    // Login Page Logic
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const inputName = document.getElementById('studentNameInput').value.trim();
            const errorElement = document.getElementById('loginError');

            // Find student in window.studentsDB
            const studentMatch = window.studentsDB.find(s => s.name === inputName);

            if (studentMatch) {
                sessionStorage.setItem('loggedStudent', JSON.stringify(studentMatch));
                window.location.href = 'home.html';
            } else {
                errorElement.style.display = 'block';
                errorElement.textContent = 'មិនមានឈ្មោះនេះក្នុងបញ្ជីសិស្ស';
            }
        });
    }

    // Home Page Logic
    if (document.getElementById('dashWelcomeName')) {
        if (currentUser) {
            document.getElementById('dashWelcomeName').textContent = currentUser.name;
            document.getElementById('dashClassName').textContent = currentUser.class;
            
            const today = new Date();
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            document.getElementById('dashDate').textContent = today.toLocaleDateString('km-KH', options);
        }
    }

    // Student Information Page Logic
    if (document.getElementById('profileName')) {
        if (currentUser) {
            document.getElementById('profileName').textContent = currentUser.name;
            document.getElementById('profileClass').textContent = currentUser.class;
            document.getElementById('profileID').textContent = currentUser.id;
            document.getElementById('profileGender').textContent = currentUser.gender;
            document.getElementById('profileDOB').textContent = currentUser.dob;
            document.getElementById('profileRank').textContent = currentUser.rank;
            document.getElementById('profileAttendance').textContent = currentUser.attendance + " ថ្ងៃ";
        }
    }

    // Classes Page Logic
    if (document.getElementById('classesGridContainer')) {
        renderClassCards();
        renderStudentTable(window.studentsDB);

        // Search & Filter listeners
        document.getElementById('searchInput').addEventListener('input', filterAndSortStudents);
        document.getElementById('sortSelect').addEventListener('change', filterAndSortStudents);
    }
});

// Render class selector cards
function renderClassCards() {
    const classes = ["10A", "10B", "10C", "10D", "10E", "10F"];
    const container = document.getElementById('classesGridContainer');
    container.innerHTML = '';

    classes.forEach(cls => {
        const card = document.createElement('div');
        card.className = 'glass-card class-card';
        card.innerHTML = `
            <h3>${cls}</h3>
            <p>សិស្សសរុប ៤០ នាក់</p>
        `;
        card.onclick = () => filterByClass(cls);
        container.appendChild(card);
    });
}

let currentClassFilter = 'ALL';

function filterByClass(className) {
    currentClassFilter = className;
    document.getElementById('selectedClassTitle').textContent = `បញ្ជីសិស្ស ថ្នាក់ទី ${className}`;
    filterAndSortStudents();
}

function filterAndSortStudents() {
    const searchVal = document.getElementById('searchInput').value.toLowerCase().trim();
    const sortVal = document.getElementById('sortSelect').value;

    let filtered = window.studentsDB.filter(s => {
        const matchesClass = (currentClassFilter === 'ALL') || (s.class === currentClassFilter);
        const matchesSearch = s.name.toLowerCase().includes(searchVal) || s.id.toLowerCase().includes(searchVal);
        return matchesClass && matchesSearch;
    });

    // Sort Logic
    if (sortVal === 'rank') {
        filtered.sort((a, b) => a.rank - b.rank);
    } else if (sortVal === 'attendance') {
        filtered.sort((a, b) => a.attendance - b.attendance);
    } else if (sortVal === 'name') {
        filtered.sort((a, b) => a.name.localeCompare(b.name, 'km'));
    }

    renderStudentTable(filtered);
}

function renderStudentTable(data) {
    const tbody = document.getElementById('studentTableBody');
    tbody.innerHTML = '';

    if (data.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 2rem;">មិនមានទិន្នន័យសិស្ស</td></tr>`;
        return;
    }

    data.forEach((student, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td><strong>${student.name}</strong></td>
            <td>${student.gender}</td>
            <td><span class="glass-card" style="padding: 4px 8px;">${student.class}</span></td>
            <td>ចំណាត់ថ្នាក់៖ ${student.rank}</td>
            <td>អវត្តមាន៖ ${student.attendance} ថ្ងៃ</td>
        `;
        tbody.appendChild(row);
    });
}