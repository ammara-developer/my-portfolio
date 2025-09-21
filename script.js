// script.js

// Get elements
const mobileMenuBtn = document.getElementById('mobile-menu-button'); // hamburger button
const mobileMenu = document.getElementById('mobile-menu'); // menu container
const closeMenuBtn = document.getElementById('close-menu-button'); // X button

if (mobileMenuBtn && mobileMenu && closeMenuBtn) {
    // --- Open the menu ---
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.add('active');
    });

    // --- Close with X button ---
    closeMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });

    // --- Close when a link is clicked ---
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });
}

/* -------------------
   Smooth Scrolling
------------------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
