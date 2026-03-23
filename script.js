/* ========================================
   NAVIGATION & MOBILE MENU
   ======================================== */

// Get DOM elements
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.getElementById('themeToggle');
const scrollTopBtn = document.getElementById('scrollTop');

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
    }
});

/* ========================================
   SMOOTH SCROLLING
   ======================================== */

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80; // Account for fixed navbar
            const targetPosition = target.offsetTop - offset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

/* ========================================
   ACTIVE NAVIGATION HIGHLIGHTING
   ======================================== */

// Highlight active section in navigation
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink?.classList.add('active');
        } else {
            navLink?.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

/* ========================================
   NAVBAR SCROLL EFFECT
   ======================================== */

function handleNavbarScroll() {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', handleNavbarScroll);

/* ========================================
   DARK/LIGHT THEME TOGGLE
   ======================================== */

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', currentTheme);

// Update theme toggle icon
function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

updateThemeIcon(currentTheme);

// Theme toggle functionality
themeToggle.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    
    if (theme === 'light') {
        theme = 'dark';
    } else {
        theme = 'light';
    }
    
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateThemeIcon(theme);
});

/* ========================================
   SCROLL TO TOP BUTTON
   ======================================== */

function handleScrollTopButton() {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
}

window.addEventListener('scroll', handleScrollTopButton);

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

/* ========================================
   INTERSECTION OBSERVER FOR ANIMATIONS
   ======================================== */

// Create intersection observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animations
const animateOnScroll = document.querySelectorAll(
    '.about-text, .stat-item, .skill-category, .cert-card, ' +
    '.timeline-item, .project-card, .education-card, .contact-card'
);

animateOnScroll.forEach((element, index) => {
    // Add stagger class for sequential animation
    element.classList.add(`stagger-${Math.min(index % 6 + 1, 6)}`);
    observer.observe(element);
});

/* ========================================
   TYPING EFFECT FOR HERO SUBTITLE (OPTIONAL)
   ======================================== */

// Uncomment to enable typing effect
/*
const heroSubtitle = document.querySelector('.hero-subtitle');
const subtitleText = heroSubtitle.textContent;
heroSubtitle.textContent = '';

let charIndex = 0;
function typeWriter() {
    if (charIndex < subtitleText.length) {
        heroSubtitle.textContent += subtitleText.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 50);
    }
}

window.addEventListener('load', () => {
    setTimeout(typeWriter, 500);
});
*/

/* ========================================
   SKILL TAG INTERACTION
   ======================================== */

// Add click interaction to skill tags (optional)
const skillTags = document.querySelectorAll('.skill-tag');

skillTags.forEach(tag => {
    tag.addEventListener('click', () => {
        // Toggle active state
        tag.classList.toggle('active');
    });
});

/* ========================================
   PARALLAX EFFECT FOR HERO BACKGROUND
   ======================================== */

const hero = document.querySelector('.hero');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = hero.querySelector('.hero::before');
    
    // Apply parallax effect
    if (scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

/* ========================================
   DYNAMIC YEAR IN FOOTER
   ======================================== */

// Update copyright year
const currentYear = new Date().getFullYear();
const copyrightText = document.querySelector('.footer-content p');
if (copyrightText && copyrightText.textContent.includes('2025')) {
    copyrightText.textContent = copyrightText.textContent.replace('2025', currentYear);
}

/* ========================================
   FORM VALIDATION (IF CONTACT FORM ADDED)
   ======================================== */

// Example contact form validation
/*
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        if (!name || !email || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        if (!isValidEmail(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Submit form or send data
        console.log('Form submitted:', { name, email, message });
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}
*/

/* ========================================
   PRELOADER (OPTIONAL)
   ======================================== */

// Add a preloader if needed
/*
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});
*/

/* ========================================
   PERFORMANCE OPTIMIZATIONS
   ======================================== */

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll handlers
const debouncedHighlight = debounce(highlightNavigation, 100);
const debouncedNavbar = debounce(handleNavbarScroll, 100);
const debouncedScrollTop = debounce(handleScrollTopButton, 100);

window.removeEventListener('scroll', highlightNavigation);
window.removeEventListener('scroll', handleNavbarScroll);
window.removeEventListener('scroll', handleScrollTopButton);

window.addEventListener('scroll', debouncedHighlight);
window.addEventListener('scroll', debouncedNavbar);
window.addEventListener('scroll', debouncedScrollTop);

/* ========================================
   ACCESSIBILITY ENHANCEMENTS
   ======================================== */

// Keyboard navigation for mobile menu
navToggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        navToggle.click();
    }
});

// Focus trap for mobile menu
navMenu.addEventListener('keydown', (e) => {
    if (navMenu.classList.contains('active') && e.key === 'Escape') {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
        navToggle.focus();
    }
});

/* ========================================
   EASTER EGG / FUN INTERACTIONS
   ======================================== */

// Konami code easter egg
let konamiCode = [];
const konamiPattern = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'b', 'a'
];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-konamiPattern.length);
    
    if (JSON.stringify(konamiCode) === JSON.stringify(konamiPattern)) {
        console.log('🎉 Konami Code Activated! You found the easter egg!');
        document.body.style.animation = 'rainbow 2s linear infinite';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
});

/* ========================================
   CONSOLE MESSAGE
   ======================================== */

console.log(
    '%c👋 Welcome to Sourabh\'s Portfolio!',
    'font-size: 20px; font-weight: bold; color: #1e88e5;'
);
console.log(
    '%cInterested in the code? Check out the GitHub repository!',
    'font-size: 14px; color: #26c6da;'
);
console.log(
    '%c💼 Looking for cloud engineering opportunities!',
    'font-size: 14px; color: #ff6f00; font-weight: bold;'
);

/* ========================================
   INITIALIZATION
   ======================================== */

// Initialize everything on DOM load
document.addEventListener('DOMContentLoaded', () => {
    // Run initial checks
    highlightNavigation();
    handleNavbarScroll();
    handleScrollTopButton();
    
    console.log('✅ Portfolio initialized successfully!');
});

// Log page visibility for analytics (optional)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('👋 User left the page');
    } else {
        console.log('👀 User returned to the page');
    }
});
