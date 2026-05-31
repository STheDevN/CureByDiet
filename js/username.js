// Global Navigation & Session Controller
document.addEventListener('DOMContentLoaded', function() {
    // 1. Session Protection Check
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }

    const usernameElement = document.getElementById('username');
    if (usernameElement) {
        usernameElement.textContent = `Welcome, ${currentUser}`;
    }

    // 2. Global Logout Handler
    const logoutBtn = document.querySelector('a[href="/"]');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('currentUser');
            window.location.href = 'login.html';
        });
    }

    // 3. Mobile Menu Toggle
    window.toggleMenu = function() {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) {
            navLinks.classList.toggle('active');
        }
    };
});