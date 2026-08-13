/* ==========================================================================
   Puerto Princesa Baptist Christian School Inc. - Interactive JavaScript
   Features: Live Clock, Theme Switcher, Form Validation, Student CRUD, 
             Live Table Filtering, Modal Preview & Grade Calculator
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initClock();
    initTheme();
    initMobileNav();
    initStudentStorage();

    // Page-specific initialization
    if (document.getElementById('studentTableBody')) {
        initStudentTable();
    }

    if (document.getElementById('registrationForm')) {
        initRegistrationForm();
    }

    if (document.getElementById('contactForm')) {
        initContactForm();
    }

    if (document.getElementById('gradeCalcForm')) {
        initGradeCalculator();
    }
});

/* ==========================================================================
   1. Live Date & Time Clock Widget
   ========================================================================== */
function initClock() {
    const clockEl = document.getElementById('liveClock');
    if (!clockEl) return;

    function updateClock() {
        const now = new Date();
        const options = { 
            weekday: 'short', 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric',
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit',
            hour12: true 
        };
        clockEl.textContent = now.toLocaleString('en-US', options);
    }

    updateClock();
    setInterval(updateClock, 1000);
}

/* ==========================================================================
   2. Dark / Light Theme Toggle
   ========================================================================== */
function initTheme() {
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const savedTheme = localStorage.getItem('ppbcs_theme') || 'light';

    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('ppbcs_theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }
}

function updateThemeIcon(theme) {
    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) {
        themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
}

/* ==========================================================================
   3. Mobile Navigation Toggle
   ========================================================================== */
function initMobileNav() {
    const navToggle = document.getElementById('mobileNavToggle');
    const navLinks = document.getElementById('navLinks');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-open');
        });

        // Close mobile nav when clicking outside
        document.addEventListener('click', (e) => {
            if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('mobile-open');
            }
        });
    }
}

/* ==========================================================================
   4. LocalStorage Student Data Management
   ========================================================================== */
const STORAGE_KEY = 'ppbcs_students_list';

// Default Sample Student Records for PPBCS
const defaultSampleStudents = [
    {
        id: '2026-0001',
        name: 'Maria Clarissa Santos',
        email: 'clarissa.santos@gmail.com',
        phone: '09451234567',
        course: 'Senior High - STEM',
        year: 'Grade 12',
        gender: 'Female',
        registrationDate: '2026-06-15'
    },
    {
        id: '2026-0002',
        name: 'Juan Gabriel Mendoza',
        email: 'juan.mendoza@yahoo.com',
        phone: '09189876543',
        course: 'Senior High - ABM',
        year: 'Grade 11',
        gender: 'Male',
        registrationDate: '2026-06-16'
    },
    {
        id: '2026-0003',
        name: 'Angelica Grace Reyes',
        email: 'angelica.reyes@gmail.com',
        phone: '09275551234',
        course: 'Junior High School',
        year: 'Grade 10',
        gender: 'Female',
        registrationDate: '2026-06-18'
    },
    {
        id: '2026-0004',
        name: 'Christian Joshua Dela Cruz',
        email: 'joshua.delacruz@outlook.com',
        phone: '09398889900',
        course: 'Elementary Department',
        year: 'Grade 6',
        gender: 'Male',
        registrationDate: '2026-06-20'
    },
    {
        id: '2026-0005',
        name: 'Hannah Beatriz Alvarez',
        email: 'hannah.alvarez@gmail.com',
        phone: '09567772211',
        course: 'Senior High - HUMSS',
        year: 'Grade 12',
        gender: 'Female',
        registrationDate: '2026-06-22'
    }
];

function initStudentStorage() {
    if (!localStorage.getItem(STORAGE_KEY)) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultSampleStudents));
    }
}

function getStudents() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

function saveStudents(students) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function addStudent(student) {
    const students = getStudents();
    students.unshift(student); // Add new record to top
    saveStudents(students);
}

function deleteStudent(id) {
    let students = getStudents();
    students = students.filter(s => s.id !== id);
    saveStudents(students);
}

/* ==========================================================================
   5. Student Directory Table & Live Search/Filter (`students.html`)
   ========================================================================== */
function initStudentTable() {
    const tableBody = document.getElementById('studentTableBody');
    const searchInput = document.getElementById('searchInput');
    const courseFilter = document.getElementById('courseFilter');
    const yearFilter = document.getElementById('yearFilter');
    const studentCountBadge = document.getElementById('studentCountBadge');

    function renderTable() {
        const students = getStudents();
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const selectedCourse = courseFilter ? courseFilter.value : '';
        const selectedYear = yearFilter ? yearFilter.value : '';

        const filtered = students.filter(student => {
            const matchesSearch = student.id.toLowerCase().includes(query) || 
                                  student.name.toLowerCase().includes(query) ||
                                  student.email.toLowerCase().includes(query);
            const matchesCourse = selectedCourse === '' || student.course === selectedCourse;
            const matchesYear = selectedYear === '' || student.year === selectedYear;

            return matchesSearch && matchesCourse && matchesYear;
        });

        // Update count badge
        if (studentCountBadge) {
            studentCountBadge.innerHTML = `<i class="fa-solid fa-users"></i> ${filtered.length} Students`;
        }

        if (filtered.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="7" style="text-align: center; padding: 2.5rem; color: var(--text-muted);">
                        <i class="fa-solid fa-magnifying-glass" style="font-size: 1.5rem; margin-bottom: 0.5rem; display: block;"></i>
                        No matching student records found. Try adjusting your search criteria.
                    </td>
                </tr>
            `;
            return;
        }

        tableBody.innerHTML = filtered.map(student => `
            <tr>
                <td><strong>${escapeHtml(student.id)}</strong></td>
                <td>${escapeHtml(student.name)}</td>
                <td>${escapeHtml(student.course)}</td>
                <td><span class="badge badge-gold">${escapeHtml(student.year)}</span></td>
                <td>${escapeHtml(student.gender)}</td>
                <td>${escapeHtml(student.email)}</td>
                <td>
                    <div style="display: flex; gap: 0.4rem;">
                        <button class="btn btn-sm btn-outline-dark" onclick="viewProfileCard('${escapeHtml(student.id)}')">
                            <i class="fa-solid fa-eye"></i> View
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="handleDeleteStudent('${escapeHtml(student.id)}')">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    // Attach listeners
    if (searchInput) searchInput.addEventListener('input', renderTable);
    if (courseFilter) courseFilter.addEventListener('change', renderTable);
    if (yearFilter) yearFilter.addEventListener('change', renderTable);

    // Initial render
    renderTable();
}

window.handleDeleteStudent = function(id) {
    if (confirm(`Are you sure you want to remove student ID: ${id}?`)) {
        deleteStudent(id);
        initStudentTable();
    }
};

window.viewProfileCard = function(id) {
    const students = getStudents();
    const student = students.find(s => s.id === id);
    if (!student) return;

    const modalOverlay = document.getElementById('profileModal');
    if (!modalOverlay) return;

    document.getElementById('modalAvatar').textContent = student.name.charAt(0).toUpperCase();
    document.getElementById('modalName').textContent = student.name;
    document.getElementById('modalId').textContent = student.id;
    document.getElementById('modalCourse').textContent = student.course;
    document.getElementById('modalYear').textContent = student.year;
    document.getElementById('modalGender').textContent = student.gender;
    document.getElementById('modalEmail').textContent = student.email;
    document.getElementById('modalPhone').textContent = student.phone || 'N/A';
    document.getElementById('modalRegDate').textContent = student.registrationDate || '2026-06-01';

    modalOverlay.classList.add('active');
};

window.closeProfileModal = function() {
    const modalOverlay = document.getElementById('profileModal');
    if (modalOverlay) {
        modalOverlay.classList.remove('active');
    }
};

/* ==========================================================================
   6. Registration Form Validation (`registration.html`)
   ========================================================================== */
function initRegistrationForm() {
    const form = document.getElementById('registrationForm');
    const alertBox = document.getElementById('registrationAlert');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Inputs
        const studentIdInput = document.getElementById('studentId');
        const fullNameInput = document.getElementById('fullName');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        const courseSelect = document.getElementById('course');
        const yearSelect = document.getElementById('year');
        const genderRadios = document.getElementsByName('gender');

        let isValid = true;

        // ID Validation
        if (!studentIdInput.value.trim()) {
            showError(studentIdInput, 'Student ID is required');
            isValid = false;
        } else {
            clearError(studentIdInput);
        }

        // Full Name Validation
        if (!fullNameInput.value.trim() || fullNameInput.value.trim().length < 3) {
            showError(fullNameInput, 'Please enter a valid full name (at least 3 characters)');
            isValid = false;
        } else {
            clearError(fullNameInput);
        }

        // Email Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
            showError(emailInput, 'Please enter a valid email address');
            isValid = false;
        } else {
            clearError(emailInput);
        }

        // Phone Validation
        const phoneRegex = /^09\d{9}$/;
        if (!phoneInput.value.trim() || !phoneRegex.test(phoneInput.value.trim())) {
            showError(phoneInput, 'Please enter a 11-digit PH mobile number starting with 09');
            isValid = false;
        } else {
            clearError(phoneInput);
        }

        // Course & Year Validation
        if (!courseSelect.value) {
            showError(courseSelect, 'Please select a program/course');
            isValid = false;
        } else {
            clearError(courseSelect);
        }

        if (!yearSelect.value) {
            showError(yearSelect, 'Please select a year/grade level');
            isValid = false;
        } else {
            clearError(yearSelect);
        }

        // Gender Validation
        let selectedGender = '';
        for (const radio of genderRadios) {
            if (radio.checked) {
                selectedGender = radio.value;
                break;
            }
        }
        if (!selectedGender) {
            const genderContainer = document.getElementById('genderContainer');
            if (genderContainer) showError(genderContainer, 'Please select a gender option');
            isValid = false;
        }

        if (!isValid) return;

        // Process successful registration
        const newStudent = {
            id: studentIdInput.value.trim(),
            name: fullNameInput.value.trim(),
            email: emailInput.value.trim(),
            phone: phoneInput.value.trim(),
            course: courseSelect.value,
            year: yearSelect.value,
            gender: selectedGender,
            registrationDate: new Date().toISOString().split('T')[0]
        };

        addStudent(newStudent);

        if (alertBox) {
            alertBox.className = 'alert alert-success';
            alertBox.innerHTML = `<i class="fa-solid fa-circle-check"></i> <strong>Success!</strong> Student record for <strong>${escapeHtml(newStudent.name)}</strong> (ID: ${newStudent.id}) has been registered! You can now view it in the Student Directory.`;
            alertBox.style.display = 'block';
        }

        form.reset();

        // Scroll to alert
        alertBox.scrollIntoView({ behavior: 'smooth' });
    });
}

/* Helper functions for form errors */
function showError(element, message) {
    element.classList.add('is-invalid');
    const parent = element.closest('.form-group') || element.parentElement;
    let feedback = parent.querySelector('.error-feedback');
    if (!feedback) {
        feedback = document.createElement('div');
        feedback.className = 'error-feedback';
        parent.appendChild(feedback);
    }
    feedback.textContent = message;
    feedback.classList.add('show');
}

function clearError(element) {
    element.classList.remove('is-invalid');
    element.classList.add('is-valid');
    const parent = element.closest('.form-group') || element.parentElement;
    const feedback = parent.querySelector('.error-feedback');
    if (feedback) {
        feedback.classList.remove('show');
    }
}

/* ==========================================================================
   7. Contact Form Validation (`contact.html`)
   ========================================================================== */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const contactAlert = document.getElementById('contactAlert');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const senderName = document.getElementById('senderName');
        const senderEmail = document.getElementById('senderEmail');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');

        if (!senderName.value.trim() || !senderEmail.value.trim() || !message.value.trim()) {
            if (contactAlert) {
                contactAlert.className = 'alert alert-danger';
                contactAlert.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> <strong>Error:</strong> Please fill out all required contact fields.`;
                contactAlert.style.display = 'block';
            }
            return;
        }

        if (contactAlert) {
            contactAlert.className = 'alert alert-success';
            contactAlert.innerHTML = `<i class="fa-solid fa-paper-plane"></i> <strong>Thank you, ${escapeHtml(senderName.value)}!</strong> Your message has been sent to Puerto Princesa Baptist Christian School office. We will reply shortly.`;
            contactAlert.style.display = 'block';
        }

        contactForm.reset();
    });
}

/* ==========================================================================
   8. Grade Calculator Challenge Tool (`registration.html`)
   ========================================================================== */
function initGradeCalculator() {
    const form = document.getElementById('gradeCalcForm');
    const resultBox = document.getElementById('calcResultBox');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const g1 = parseFloat(document.getElementById('grade1').value) || 0;
        const g2 = parseFloat(document.getElementById('grade2').value) || 0;
        const g3 = parseFloat(document.getElementById('grade3').value) || 0;
        const g4 = parseFloat(document.getElementById('grade4').value) || 0;

        const average = (g1 + g2 + g3 + g4) / 4;
        let letterGrade = 'F';
        let honorText = 'Needs Improvement';

        if (average >= 90) {
            letterGrade = 'A';
            honorText = '<i class="fa-solid fa-crown" style="color: var(--accent-gold);"></i> With Highest Honors!';
        } else if (average >= 85) {
            letterGrade = 'B';
            honorText = '<i class="fa-solid fa-star" style="color: var(--accent-gold);"></i> With Honors';
        } else if (average >= 80) {
            letterGrade = 'C';
            honorText = '<i class="fa-solid fa-thumbs-up"></i> Satisfactory';
        } else if (average >= 75) {
            letterGrade = 'D';
            honorText = '<i class="fa-solid fa-check"></i> Passing';
        }

        resultBox.style.display = 'block';
        document.getElementById('averageScore').textContent = average.toFixed(2);
        document.getElementById('letterGrade').textContent = `Grade Level: ${letterGrade}`;
        document.getElementById('honorStatus').innerHTML = honorText;
    });
}

/* Utility to escape HTML strings */
function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, (m) => {
        return {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        }[m];
    });
}
