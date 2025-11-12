/**
 * Corporate Modernism Website JavaScript
 * Handles navigation, form validation, and interactive features
 */

(function() {
    'use strict';

    // DOM Elements
    const navToggle = document.querySelector('.nav__toggle');
    const navMenu = document.querySelector('.nav__menu');
    const navLinks = document.querySelectorAll('.nav__link');
    const contactForm = document.querySelector('.contact__form');
    const formInputs = document.querySelectorAll('.form__input, .form__textarea');

    // Initialize all functionality
    function init() {
        setupNavigation();
        setupSmoothScrolling();
        setupFormValidation();
        setupAccessibility();
        setupPerformanceOptimizations();
    }

    // Navigation functionality
    function setupNavigation() {
        if (!navToggle || !navMenu) return;

        // Mobile menu toggle
        navToggle.addEventListener('click', toggleMobileMenu);

        // Close mobile menu when clicking nav links
        navLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.nav') && navMenu.classList.contains('nav__menu--open')) {
                closeMobileMenu();
            }
        });

        // Handle escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('nav__menu--open')) {
                closeMobileMenu();
                navToggle.focus();
            }
        });
    }

    function toggleMobileMenu() {
        const isOpen = navMenu.classList.contains('nav__menu--open');
        
        if (isOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    }

    function openMobileMenu() {
        navMenu.classList.add('nav__menu--open');
        navToggle.setAttribute('aria-expanded', 'true');
        navToggle.classList.add('nav__toggle--open');
        
        // Focus first menu item
        const firstLink = navMenu.querySelector('.nav__link');
        if (firstLink) firstLink.focus();
        
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        navMenu.classList.remove('nav__menu--open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.classList.remove('nav__toggle--open');
        
        // Restore body scroll
        document.body.style.overflow = '';
    }

    // Smooth scrolling for anchor links
    function setupSmoothScrolling() {
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                if (href.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    
                    if (target) {
                        const headerHeight = document.querySelector('.header').offsetHeight;
                        const targetPosition = target.offsetTop - headerHeight - 20;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }

    // Form validation and submission
    function setupFormValidation() {
        if (!contactForm) return;

        // Real-time validation
        formInputs.forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearFieldError(input));
        });

        // Form submission
        contactForm.addEventListener('submit', handleFormSubmission);
    }

    function validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        let isValid = true;
        let errorMessage = '';

        // Clear previous errors
        clearFieldError(field);

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = `${getFieldLabel(field)} is required.`;
        }

        // Email validation
        if (fieldName === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address.';
            }
        }

        // Name validation
        if (fieldName === 'name' && value) {
            if (value.length < 2) {
                isValid = false;
                errorMessage = 'Name must be at least 2 characters long.';
            }
        }

        // Message validation
        if (fieldName === 'message' && value) {
            if (value.length < 10) {
                isValid = false;
                errorMessage = 'Message must be at least 10 characters long.';
            }
        }

        if (!isValid) {
            showFieldError(field, errorMessage);
        }

        return isValid;
    }

    function showFieldError(field, message) {
        const errorElement = document.getElementById(`${field.name}-error`);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
        
        field.classList.add('form__input--error');
        field.setAttribute('aria-invalid', 'true');
    }

    function clearFieldError(field) {
        const errorElement = document.getElementById(`${field.name}-error`);
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
        }
        
        field.classList.remove('form__input--error');
        field.setAttribute('aria-invalid', 'false');
    }

    function getFieldLabel(field) {
        const label = document.querySelector(`label[for="${field.id}"]`);
        return label ? label.textContent.replace('*', '').trim() : field.name;
    }

    function handleFormSubmission(e) {
        e.preventDefault();
        
        let isFormValid = true;
        const formData = new FormData(contactForm);
        
        // Validate all fields
        formInputs.forEach(input => {
            if (!validateField(input)) {
                isFormValid = false;
            }
        });

        if (!isFormValid) {
            // Focus first invalid field
            const firstError = contactForm.querySelector('.form__input--error');
            if (firstError) firstError.focus();
            return;
        }

        // Simulate form submission (replace with actual submission logic)
        submitForm(formData);
    }

    function submitForm(formData) {
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        // Show loading state
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        
        // Simulate API call (replace with actual submission)
        setTimeout(() => {
            // Success simulation
            showFormSuccess();
            contactForm.reset();
            
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 2000);
    }

    function showFormSuccess() {
        // Create success message
        const successMessage = document.createElement('div');
        successMessage.className = 'form__success';
        successMessage.innerHTML = `
            <div style="
                background: #10b981;
                color: white;
                padding: 1rem;
                border-radius: 0.5rem;
                margin-bottom: 1rem;
                text-align: center;
            ">
                ✓ Thank you! Your message has been sent successfully.
            </div>
        `;
        
        contactForm.insertBefore(successMessage, contactForm.firstChild);
        
        // Remove success message after 5 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // Accessibility enhancements
    function setupAccessibility() {
        // Add focus indicators for keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }
        });

        document.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-navigation');
        });

        // Announce page changes for screen readers
        const sections = document.querySelectorAll('section[id]');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionTitle = entry.target.querySelector('h1, h2, h3');
                    if (sectionTitle) {
                        announceToScreenReader(`Entered ${sectionTitle.textContent} section`);
                    }
                }
            });
        }, { threshold: 0.5 });

        sections.forEach(section => observer.observe(section));
    }

    function announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        
        document.body.appendChild(announcement);
        
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }

    // Performance optimizations
    function setupPerformanceOptimizations() {
        // Lazy load images when they come into view
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));

        // Preload critical resources
        const criticalLinks = document.querySelectorAll('a[href^="#"]');
        criticalLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                const href = link.getAttribute('href');
                const target = document.querySelector(href);
                if (target) {
                    // Preload section content
                    target.style.willChange = 'transform';
                    setTimeout(() => {
                        target.style.willChange = 'auto';
                    }, 1000);
                }
            });
        });
    }

    // Add mobile menu styles dynamically
    function addMobileMenuStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @media (max-width: 767px) {
                .nav__menu {
                    position: fixed;
                    top: 100%;
                    left: 0;
                    right: 0;
                    background: white;
                    border-top: 1px solid var(--color-border);
                    box-shadow: var(--shadow-lg);
                    transform: translateY(-100%);
                    opacity: 0;
                    visibility: hidden;
                    transition: all var(--transition-normal);
                    flex-direction: column;
                    padding: var(--space-6);
                    z-index: 1000;
                }
                
                .nav__menu--open {
                    transform: translateY(0);
                    opacity: 1;
                    visibility: visible;
                    display: flex;
                }
                
                .nav__toggle--open .nav__toggle-line:nth-child(1) {
                    transform: rotate(45deg) translate(5px, 5px);
                }
                
                .nav__toggle--open .nav__toggle-line:nth-child(2) {
                    opacity: 0;
                }
                
                .nav__toggle--open .nav__toggle-line:nth-child(3) {
                    transform: rotate(-45deg) translate(7px, -6px);
                }
                
                .form__input--error,
                .form__textarea--error {
                    border-color: #dc2626;
                    box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
                }
                
                .keyboard-navigation *:focus {
                    outline: 2px solid var(--color-accent);
                    outline-offset: 2px;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            addMobileMenuStyles();
            init();
        });
    } else {
        addMobileMenuStyles();
        init();
    }

    // Export for testing purposes
    window.CorporateModernism = {
        init,
        validateField,
        toggleMobileMenu
    };

})();