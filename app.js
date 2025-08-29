// Multi-page Navigation System
class MultiPageApp {
    constructor() {
        this.currentPage = 'home';
        this.pages = ['home', 'services', 'gallery', 'about', 'contact'];
        this.currentTestimonialIndex = 0;
        this.testimonialSlides = [];
        this.testimonialDots = [];
        this.init();
    }

    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initializeApp());
        } else {
            this.initializeApp();
        }
    }

    initializeApp() {
        this.setupNavigation();
        this.setupBreadcrumbs();
        this.setupGallery();
        this.setupTestimonials();
        this.setupForms();
        this.setupMobileMenu();
        this.setupWhatsApp();
        this.setupAnimations();
        
        // Show initial page based on URL hash or default to home
        const hash = window.location.hash.substring(1);
        const initialPage = hash && this.pages.includes(hash) ? hash : 'home';
        this.showPage(initialPage, false);
        
        // Initialize bubble animation
        this.createRandomBubbles();
        
        console.log('🚗✨ Sparkle Shine Car Wash - Multi-page App Initialized!');
    }

    setupNavigation() {
        // Handle navigation clicks with event delegation
        document.addEventListener('click', (e) => {
            const link = e.target.closest('[data-page]');
            if (link) {
                e.preventDefault();
                const targetPage = link.getAttribute('data-page');
                if (targetPage && this.pages.includes(targetPage)) {
                    this.showPage(targetPage);
                }
            }
        });

        // Handle browser back/forward
        window.addEventListener('popstate', (e) => {
            const page = e.state ? e.state.page : 'home';
            this.showPage(page, false);
        });
    }

    showPage(pageName, updateHistory = true) {
        if (!this.pages.includes(pageName)) {
            console.warn(`Page ${pageName} not found`);
            return;
        }

        console.log(`Showing page: ${pageName}`);

        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        // Show target page with animation
        const targetPage = document.getElementById(`${pageName}-page`);
        if (targetPage) {
            // Small delay for smooth transition
            setTimeout(() => {
                targetPage.classList.add('active');
            }, 50);
        } else {
            console.error(`Page element ${pageName}-page not found`);
        }

        // Update navigation
        this.updateNavigation(pageName);
        
        // Update breadcrumbs
        this.updateBreadcrumbs(pageName);
        
        // Update browser history
        if (updateHistory) {
            const pageTitle = this.getPageTitle(pageName);
            history.pushState({ page: pageName }, pageTitle, `#${pageName}`);
            document.title = `${pageTitle} - Sparkle Shine Car Wash`;
        }

        // Close mobile menu if open
        this.closeMobileMenu();

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });

        this.currentPage = pageName;

        // Run page-specific initialization
        setTimeout(() => {
            this.initializePage(pageName);
        }, 100);
    }

    updateNavigation(activePage) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === activePage) {
                link.classList.add('active');
            }
        });
    }

    updateBreadcrumbs(pageName) {
        const breadcrumbs = document.getElementById('breadcrumbs');
        const breadcrumbCurrent = document.getElementById('breadcrumb-current');
        
        if (breadcrumbs && breadcrumbCurrent) {
            if (pageName === 'home') {
                breadcrumbs.classList.remove('show');
            } else {
                breadcrumbs.classList.add('show');
                breadcrumbCurrent.textContent = this.getPageTitle(pageName);
            }
        }
    }

    getPageTitle(pageName) {
        const titles = {
            home: 'Home',
            services: 'Services',
            gallery: 'Gallery',
            about: 'About Us',
            contact: 'Contact'
        };
        return titles[pageName] || 'Home';
    }

    initializePage(pageName) {
        switch (pageName) {
            case 'gallery':
                this.initializeGallery();
                break;
            case 'about':
                this.initializeTestimonials();
                break;
            case 'home':
                this.initializeHome();
                break;
        }
    }

    initializeHome() {
        // Ensure bubbles are animating
        this.createRandomBubbles();
    }

    initializeGallery() {
        // Reset to first tab
        this.showGalleryTab('before-after');
    }

    initializeTestimonials() {
        // Reset testimonials
        this.setupTestimonials();
        if (this.testimonialSlides.length > 0) {
            this.showTestimonialSlide(0);
        }
    }

    // Mobile Menu Functions
    setupMobileMenu() {
        const mobileMenu = document.getElementById('mobile-menu');
        const navMenu = document.querySelector('.nav-menu');

        if (mobileMenu && navMenu) {
            mobileMenu.addEventListener('click', (e) => {
                e.stopPropagation();
                mobileMenu.classList.toggle('active');
                navMenu.classList.toggle('active');
            });

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!navMenu.contains(e.target) && !mobileMenu.contains(e.target)) {
                    this.closeMobileMenu();
                }
            });
        }
    }

    closeMobileMenu() {
        const mobileMenu = document.getElementById('mobile-menu');
        const navMenu = document.querySelector('.nav-menu');
        
        if (mobileMenu && navMenu) {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }

    // Gallery Functions
    setupGallery() {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('gallery-tab')) {
                const galleryType = e.target.getAttribute('data-gallery');
                if (galleryType) {
                    this.showGalleryTab(galleryType);
                }
            }
        });
    }

    showGalleryTab(galleryType) {
        console.log(`Showing gallery tab: ${galleryType}`);
        
        // Update tab buttons
        document.querySelectorAll('.gallery-tab').forEach(tab => {
            tab.classList.remove('active');
            if (tab.getAttribute('data-gallery') === galleryType) {
                tab.classList.add('active');
            }
        });

        // Update gallery content
        document.querySelectorAll('.gallery-content').forEach(content => {
            content.classList.remove('active');
        });

        const targetContent = document.getElementById(`${galleryType}-gallery`);
        if (targetContent) {
            targetContent.classList.add('active');
        }
    }

    // Testimonial Functions
    setupTestimonials() {
        this.testimonialSlides = document.querySelectorAll('.testimonial-slide');
        this.testimonialDots = document.querySelectorAll('.testimonial-dot');
        
        if (this.testimonialSlides.length === 0) {
            return;
        }
        
        // Set up navigation buttons
        const prevBtn = document.querySelector('.testimonial-nav.prev');
        const nextBtn = document.querySelector('.testimonial-nav.next');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.previousTestimonial());
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextTestimonial());
        }
        
        // Set up dots
        this.testimonialDots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.currentTestimonialSlide(index + 1));
        });
        
        // Auto-rotate testimonials every 5 seconds
        setInterval(() => {
            if (this.currentPage === 'about' && this.testimonialSlides.length > 0) {
                this.nextTestimonial();
            }
        }, 5000);
        
        // Initialize first testimonial
        this.currentTestimonialIndex = 0;
        this.showTestimonialSlide(0);
    }

    currentTestimonialSlide(index) {
        this.currentTestimonialIndex = index - 1;
        this.showTestimonialSlide(this.currentTestimonialIndex);
    }

    nextTestimonial() {
        this.currentTestimonialIndex = (this.currentTestimonialIndex + 1) % this.testimonialSlides.length;
        this.showTestimonialSlide(this.currentTestimonialIndex);
    }

    previousTestimonial() {
        this.currentTestimonialIndex = (this.currentTestimonialIndex - 1 + this.testimonialSlides.length) % this.testimonialSlides.length;
        this.showTestimonialSlide(this.currentTestimonialIndex);
    }

    showTestimonialSlide(index) {
        if (this.testimonialSlides.length === 0) return;
        
        // Hide all slides
        this.testimonialSlides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Remove active class from all dots
        this.testimonialDots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show current slide and dot
        if (this.testimonialSlides[index]) {
            this.testimonialSlides[index].classList.add('active');
        }
        
        if (this.testimonialDots[index]) {
            this.testimonialDots[index].classList.add('active');
        }
    }

    // Form Functions
    setupForms() {
        document.addEventListener('submit', (e) => {
            if (e.target.id === 'contact-form') {
                e.preventDefault();
                this.handleContactForm(e.target);
            }
        });
    }

    handleContactForm(form) {
        const formData = new FormData(form);
        const name = formData.get('name');
        const phone = formData.get('phone');
        const email = formData.get('email');
        const service = formData.get('service');
        const message = formData.get('message');

        // Basic validation
        if (!name || !phone || !email) {
            this.showAlert('Please fill in all required fields.', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            this.showAlert('Please enter a valid email address.', 'error');
            return;
        }

        // Create WhatsApp message
        let whatsappMessage = `Hi Sparkle Shine Car Wash! 🚗✨\n\nI'd like to inquire about your services:\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}`;
        
        if (service) {
            whatsappMessage += `\nService: ${service}`;
        }
        
        if (message) {
            whatsappMessage += `\nMessage: ${message}`;
        }
        
        whatsappMessage += `\n\nPlease contact me to discuss further.\n\nThank you!`;

        // Open WhatsApp
        this.openWhatsApp(whatsappMessage);

        // Show success message
        const submitBtn = form.querySelector('.form-submit');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '✅ Opening WhatsApp...';
        submitBtn.style.background = 'linear-gradient(45deg, #10b981, #059669)';

        // Reset form
        setTimeout(() => {
            form.reset();
            this.showAlert('Form submitted! WhatsApp should be opening...', 'success');
        }, 1000);

        // Reset button
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = 'linear-gradient(45deg, #3b82f6, #06b6d4)';
        }, 3000);
    }

    // WhatsApp Integration
    setupWhatsApp() {
        // Use event delegation for all WhatsApp related clicks
        document.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Service booking buttons
            if (e.target.matches('.service-btn') || e.target.closest('.service-btn')) {
                const button = e.target.matches('.service-btn') ? e.target : e.target.closest('.service-btn');
                const card = button.closest('.service-card-detailed') || button.closest('.service-card-preview');
                
                if (card) {
                    const serviceName = card.querySelector('.service-name')?.textContent || 'Service';
                    const servicePrice = card.querySelector('.service-price')?.textContent || 'Price';
                    this.bookService(serviceName, servicePrice);
                }
                return;
            }

            // WhatsApp float button
            if (e.target.matches('.whatsapp-float') || e.target.closest('.whatsapp-float')) {
                const message = 'Hi Sparkle Shine Car Wash! 🚗✨\n\nI\'d like to book a car wash service. Please share your available packages and timings.\n\nThank you!';
                this.openWhatsApp(message);
                return;
            }

            // Mobile CTA
            if (e.target.matches('.mobile-cta a') || e.target.closest('.mobile-cta a')) {
                const message = 'Hi Sparkle Shine Car Wash! 🚗✨\n\nI\'d like to book a car wash service from your mobile website. Please let me know your available packages.\n\nThank you!';
                this.openWhatsApp(message);
                return;
            }

            // General WhatsApp links
            if (e.target.matches('a[href*="wa.me"]') || e.target.closest('a[href*="wa.me"]')) {
                const link = e.target.matches('a[href*="wa.me"]') ? e.target : e.target.closest('a[href*="wa.me"]');
                // Let the default behavior handle WhatsApp links
                e.preventDefault();
                window.open(link.href, '_blank');
                return;
            }

            // Contact buttons
            if (e.target.matches('.contact-btn.whatsapp') || e.target.closest('.contact-btn.whatsapp')) {
                const message = 'Hi Sparkle Shine Car Wash! 🚗✨\n\nI\'d like to get in touch regarding your car wash services.\n\nThank you!';
                this.openWhatsApp(message);
                return;
            }

            // Primary CTA buttons (Book a Wash, etc.)
            if ((e.target.matches('.btn-primary') || e.target.closest('.btn-primary')) && 
                (e.target.textContent.includes('Book') || e.target.closest('.btn-primary')?.textContent.includes('Book'))) {
                const message = 'Hi Sparkle Shine Car Wash! 🚗✨\n\nI\'d like to book a car wash service. Please let me know your available packages and timings.\n\nThank you!';
                this.openWhatsApp(message);
                return;
            }
        });
    }

    bookService(serviceName, servicePrice) {
        const message = `Hi Sparkle Shine Car Wash! 🚗✨\n\nI'd like to book the ${serviceName} package (${servicePrice}).\n\nPlease confirm availability and let me know the next steps.\n\nThank you!`;
        this.openWhatsApp(message);
        
        // Visual feedback
        this.showAlert(`Booking ${serviceName} - Opening WhatsApp...`, 'success');
    }

    openWhatsApp(message) {
        const phoneNumber = '919876543210';
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
        
        console.log('Opening WhatsApp with message:', message);
        
        try {
            window.open(whatsappUrl, '_blank');
        } catch (error) {
            console.error('Failed to open WhatsApp:', error);
            // Fallback
            this.showAlert(`Please contact us on WhatsApp at +91 98765 43210`, 'info');
        }
    }

    // Animation Functions
    setupAnimations() {
        this.setupScrollAnimations();
        this.setupHoverEffects();
        
        // Navbar background on scroll
        window.addEventListener('scroll', this.debounce(() => {
            const navbar = document.querySelector('.navbar');
            if (navbar) {
                if (window.scrollY > 50) {
                    navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                    navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
                } else {
                    navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                    navbar.style.boxShadow = 'none';
                }
            }
            
            // Handle mobile CTA
            this.handleMobileCTA();
        }, 10));
    }

    setupScrollAnimations() {
        if ('IntersectionObserver' in window) {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, observerOptions);

            // Observe elements that should animate
            const animatedElements = document.querySelectorAll('.service-card-preview, .service-card-detailed, .feature-item, .team-member, .value-item, .process-item, .faq-item');
            animatedElements.forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                el.style.transition = 'all 0.6s ease';
                observer.observe(el);
            });
        }
    }

    setupHoverEffects() {
        // Service card hover effects using event delegation
        document.addEventListener('mouseenter', (e) => {
            if (e.target.matches('.service-card-preview, .service-card-detailed, .feature-item, .team-member, .value-item')) {
                e.target.style.transform = 'translateY(-10px) scale(1.02)';
                if (e.target.matches('.feature-item')) {
                    e.target.style.boxShadow = '0 15px 35px rgba(59, 130, 246, 0.2)';
                }
            }
        }, true);

        document.addEventListener('mouseleave', (e) => {
            if (e.target.matches('.service-card-preview, .service-card-detailed, .feature-item, .team-member, .value-item')) {
                e.target.style.transform = 'translateY(0) scale(1)';
                if (e.target.matches('.feature-item')) {
                    e.target.style.boxShadow = '0 10px 30px rgba(59, 130, 246, 0.15)';
                }
            }
        }, true);
    }

    // Dynamic Bubble Creation
    createRandomBubbles() {
        const bubbleContainer = document.querySelector('.bubble-container');
        if (!bubbleContainer) return;

        const createBubble = () => {
            if (this.currentPage !== 'home') return;
            
            const bubble = document.createElement('div');
            bubble.className = 'bubble';
            
            // Random size between 20px and 100px
            const size = Math.random() * 80 + 20;
            bubble.style.width = size + 'px';
            bubble.style.height = size + 'px';
            
            // Random horizontal position
            bubble.style.left = Math.random() * 100 + '%';
            
            // Random animation duration between 4s and 8s
            const duration = Math.random() * 4 + 4;
            bubble.style.animationDuration = duration + 's';
            
            // Random delay
            const delay = Math.random() * 2;
            bubble.style.animationDelay = delay + 's';
            
            bubbleContainer.appendChild(bubble);
            
            // Remove bubble after animation completes
            setTimeout(() => {
                if (bubble.parentNode) {
                    bubble.parentNode.removeChild(bubble);
                }
            }, (duration + delay) * 1000);
        };

        // Create initial bubbles
        for (let i = 0; i < 6; i++) {
            setTimeout(createBubble, i * 500);
        }

        // Create new bubbles periodically
        setInterval(createBubble, 3000);
    }

    // Utility Functions
    debounce(func, wait, immediate) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                timeout = null;
                if (!immediate) func.apply(this, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(this, args);
        };
    }

    showAlert(message, type = 'info') {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type}`;
        alertDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            max-width: 400px;
            animation: slideInAlert 0.3s ease;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        `;

        switch (type) {
            case 'success':
                alertDiv.style.background = '#10b981';
                break;
            case 'error':
                alertDiv.style.background = '#ef4444';
                break;
            case 'info':
            default:
                alertDiv.style.background = '#3b82f6';
                break;
        }

        alertDiv.textContent = message;
        document.body.appendChild(alertDiv);

        // Add animation styles if not present
        if (!document.getElementById('alert-styles')) {
            const style = document.createElement('style');
            style.id = 'alert-styles';
            style.textContent = `
                @keyframes slideInAlert {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        // Remove alert after 4 seconds
        setTimeout(() => {
            alertDiv.style.animation = 'slideInAlert 0.3s ease reverse';
            setTimeout(() => {
                if (alertDiv.parentNode) {
                    alertDiv.parentNode.removeChild(alertDiv);
                }
            }, 300);
        }, 4000);
    }

    handleMobileCTA() {
        const mobileCTA = document.querySelector('.mobile-cta');
        const footer = document.querySelector('.footer');
        
        if (!mobileCTA || !footer) return;
        
        const footerRect = footer.getBoundingClientRect();
        const isFooterVisible = footerRect.top <= window.innerHeight;
        
        if (isFooterVisible) {
            mobileCTA.style.display = 'none';
        } else {
            mobileCTA.style.display = 'block';
        }
    }
}

// Global variables
let app;

// Global functions for testimonials (called from HTML)
function currentTestimonialSlide(index) {
    if (app) {
        app.currentTestimonialSlide(index);
    }
}

function nextTestimonial() {
    if (app) {
        app.nextTestimonial();
    }
}

function previousTestimonial() {
    if (app) {
        app.previousTestimonial();
    }
}

// Initialize the app
app = new MultiPageApp();

// Button ripple effect
function createRipple(event) {
    const button = event.currentTarget;
    if (!button) return;
    
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    `;
    
    const existingRipple = button.querySelector('.button-ripple');
    if (existingRipple) {
        existingRipple.remove();
    }
    
    ripple.className = 'button-ripple';
    button.appendChild(ripple);
    
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.remove();
        }
    }, 600);
}

// Add global styles and event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Add ripple animation styles
    if (!document.getElementById('ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'ripple-styles';
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
            .btn, .service-btn, .form-submit, .contact-btn {
                position: relative;
                overflow: hidden;
            }
        `;
        document.head.appendChild(style);
    }

    // Add ripple effect to buttons
    document.addEventListener('click', (e) => {
        const button = e.target.closest('.btn, .service-btn, .form-submit, .contact-btn');
        if (button) {
            createRipple({ ...e, currentTarget: button });
        }
    });

    // Enhanced mobile interactions
    if ('ontouchstart' in window) {
        document.addEventListener('touchstart', (e) => {
            const element = e.target.closest('.btn, .service-btn, .service-card-preview, .service-card-detailed, .feature-item, .team-member, .value-item');
            if (element) {
                element.style.transform = 'scale(0.98)';
            }
        });
        
        document.addEventListener('touchend', (e) => {
            const element = e.target.closest('.btn, .service-btn, .service-card-preview, .service-card-detailed, .feature-item, .team-member, .value-item');
            if (element) {
                setTimeout(() => {
                    element.style.transform = '';
                }, 150);
            }
        });
    }
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
});