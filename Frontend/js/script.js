document.addEventListener("DOMContentLoaded", function () {
    // Scroll to the top (Home) on refresh
    if (window.location.hash) {
        history.replaceState(null, null, " ");
    }
    window.scrollTo(0, 0);

    // Navigation scroll effect
    const header = document.getElementById("header");
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.getElementById('nav-links');
    const searchInput = document.getElementById('nav-search-input');
    
    window.toggleMenu = function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    }

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.hamburger-menu') && 
            !event.target.closest('.nav-links') && 
            navLinks.classList.contains('active')) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });

    // Close menu when clicking a link
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Categories chip active state and simple navigation
    const chips = document.querySelectorAll('.chip');
    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            const category = chip.getAttribute('data-category');
            // If products page exists, you could redirect with a query param
            // location.href = `products.html?category=${encodeURIComponent(category)}`;
        });
    });

    // Basic search interaction (non-blocking placeholder)
    if (searchInput) {
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const q = searchInput.value.trim();
                if (q) {
                    // location.href = `products.html?search=${encodeURIComponent(q)}`;
                }
            }
        });
    }

    // removed hero slider
});
