/**
 * =====================================================
 * PORTFOLIO WEBSITE - MAIN JAVASCRIPT
 * Modern, vanilla JS with clean architecture
 * =====================================================
 */

// =====================================================
// INITIALIZATION & DOM READY
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
    initTypingEffect();
    initScrollReveal();
    initSkillBars();
    initStatCounters();
    initContactForm();
    initBackToTop();
    initActiveNavHighlight();
});

// =====================================================
// THEME TOGGLE (DARK/LIGHT MODE)
// =====================================================

function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check for saved theme preference or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        body.setAttribute('data-theme', savedTheme);
    } else if (!systemPrefersDark) {
        body.setAttribute('data-theme', 'light');
    }
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Add a subtle rotation animation to the toggle
        themeToggle.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            themeToggle.style.transform = '';
        }, 300);
    });
}

// =====================================================
// NAVIGATION
// =====================================================

function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        // Add/remove scrolled class for background
        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScrollY = currentScrollY;
    });
    
    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Close mobile menu on outside click
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// =====================================================
// ACTIVE NAVIGATION HIGHLIGHTING
// =====================================================

function initActiveNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -80% 0px',
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => observer.observe(section));
}

// =====================================================
// TYPING EFFECT
// =====================================================

function initTypingEffect() {
    const typingElement = document.getElementById('typing-text');
    const roles = [
        'Full-Stack Developer',
        'Blockchain Enthusiast',
        'AI/ML Explorer',
        'Problem Solver',
        'Open Source Contributor'
    ];
    
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            // Deleting characters
            typingElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            // Typing characters
            typingElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }
        
        // Check if word is complete
        if (!isDeleting && charIndex === currentRole.length) {
            // Pause at end of word
            isDeleting = true;
            typingSpeed = 2000;
        } else if (isDeleting && charIndex === 0) {
            // Move to next word
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500;
        }
        
        setTimeout(type, typingSpeed);
    }
    
    // Start typing effect
    setTimeout(type, 1000);
}

// =====================================================
// SCROLL REVEAL ANIMATIONS
// =====================================================

function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal-item');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered delay based on element index within viewport
                const siblingIndex = Array.from(entry.target.parentElement.children)
                    .filter(el => el.classList.contains('reveal-item'))
                    .indexOf(entry.target);
                
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, siblingIndex * 100);
                
                // Stop observing once revealed
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

// =====================================================
// SKILL PROGRESS BARS ANIMATION
// =====================================================

function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };
    
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const targetWidth = progressBar.getAttribute('data-width');
                
                // Animate the progress bar
                setTimeout(() => {
                    progressBar.style.width = `${targetWidth}%`;
                }, 200);
                
                skillObserver.unobserve(progressBar);
            }
        });
    }, observerOptions);
    
    skillBars.forEach(bar => skillObserver.observe(bar));
}

// =====================================================
// STAT COUNTER ANIMATION
// =====================================================

function initStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };
    
    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target + '+';
                    }
                };
                
                updateCounter();
                countObserver.unobserve(counter);
            }
        });
    }, observerOptions);
    
    statNumbers.forEach(stat => countObserver.observe(stat));
}

// =====================================================
// CONTACT FORM VALIDATION
// =====================================================

function initContactForm() {
    const form = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    
    // Input elements
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    
    // Error message elements
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const subjectError = document.getElementById('subject-error');
    const messageError = document.getElementById('message-error');
    
    // Validation patterns
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Real-time validation
    const validateField = (input, errorElement, validationFn, errorMessage) => {
        const value = input.value.trim();
        const isValid = validationFn(value);
        
        if (!isValid && value !== '') {
            input.classList.add('error');
            errorElement.textContent = errorMessage;
        } else {
            input.classList.remove('error');
            errorElement.textContent = '';
        }
        
        return isValid;
    };
    
    // Validation functions
    const validateName = (value) => value.length >= 2;
    const validateEmail = (value) => emailPattern.test(value);
    const validateSubject = (value) => value.length >= 3;
    const validateMessage = (value) => value.length >= 10;
    
    // Add blur event listeners for real-time validation
    nameInput.addEventListener('blur', () => {
        validateField(nameInput, nameError, validateName, 'Name must be at least 2 characters');
    });
    
    emailInput.addEventListener('blur', () => {
        validateField(emailInput, emailError, validateEmail, 'Please enter a valid email address');
    });
    
    subjectInput.addEventListener('blur', () => {
        validateField(subjectInput, subjectError, validateSubject, 'Subject must be at least 3 characters');
    });
    
    messageInput.addEventListener('blur', () => {
        validateField(messageInput, messageError, validateMessage, 'Message must be at least 10 characters');
    });
    
    // Remove error styling on input
    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
        input.addEventListener('input', () => {
            input.classList.remove('error');
        });
    });
    
    // Form submission
    form.addEventListener('submit', (e) => {

    const isNameValid = validateField(nameInput, nameError, validateName, 'Name must be at least 2 characters');
    const isEmailValid = validateField(emailInput, emailError, validateEmail, 'Please enter a valid email address');
    const isSubjectValid = validateField(subjectInput, subjectError, validateSubject, 'Subject must be at least 3 characters');
    const isMessageValid = validateField(messageInput, messageError, validateMessage, 'Message must be at least 10 characters');

    if (!(isNameValid && isEmailValid && isSubjectValid && isMessageValid)) {
        e.preventDefault();
    }
});
}

// =====================================================
// BACK TO TOP BUTTON
// =====================================================

function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    // Scroll to top on click
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// =====================================================
// UTILITY FUNCTIONS
// =====================================================

/**
 * Debounce function to limit rate of function execution
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, wait = 100) {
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

/**
 * Throttle function to limit function calls
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
function throttle(func, limit = 100) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// =====================================================
// SMOOTH SCROLL FOR ANCHOR LINKS (POLYFILL)
// =====================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// =====================================================
// PRELOADER (OPTIONAL - UNCOMMENT TO ENABLE)
// =====================================================

/*
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});
*/

// =====================================================
// CONSOLE EASTER EGG
// =====================================================

console.log(`
%c👋 Hey there, fellow developer!

%cLooking at the code? Nice! 
Feel free to reach out if you have questions or want to collaborate.

%c- Alex Chen
`, 
'font-size: 20px; font-weight: bold;',
'font-size: 14px; color: #6366f1;',
'font-size: 12px; color: #888;'
);
