// ===== DOM Elements =====
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const closeMenuBtn = document.getElementById('closeMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const header = document.querySelector('.header');
const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');
const consultationForm = document.querySelector('.consultation-form');
const floatingBtn = document.querySelector('.floating-btn');
const fadeElements = document.querySelectorAll('.fade-in');

// ===== Mobile Menu Functionality =====
function toggleMobileMenu() {
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
    
    // Update mobile menu button icon
    const menuIcon = mobileMenuBtn.querySelector('.menu-line');
    if (mobileMenu.classList.contains('active')) {
        menuIcon.style.transform = 'rotate(45deg)';
        menuIcon.style.marginBottom = '-2px';
    } else {
        menuIcon.style.transform = 'rotate(0)';
        menuIcon.style.marginBottom = '0';
    }
}

// Close mobile menu when clicking outside
function closeMobileMenu(e) {
    if (mobileMenu.classList.contains('active') && 
        !mobileMenu.contains(e.target) && 
        e.target !== mobileMenuBtn) {
        toggleMobileMenu();
    }
}

// Event listeners for mobile menu
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
}

if (closeMenuBtn) {
    closeMenuBtn.addEventListener('click', toggleMobileMenu);
}

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (mobileMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
        
        // Update active state
        navLinks.forEach(navLink => navLink.classList.remove('active'));
        link.classList.add('active');
    });
});

// ===== Sticky Header =====
let lastScrollTop = 0;
const headerHeight = header.offsetHeight;

function handleScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add/remove scrolled class
    if (scrollTop > 100) {
        header.classList.add('scrolled');
        header.style.boxShadow = '0 4px 20px rgba(139, 92, 246, 0.1)';
    } else {
        header.classList.remove('scrolled');
        header.style.boxShadow = 'none';
    }
    
    // Hide/show header on scroll
    if (scrollTop > lastScrollTop && scrollTop > headerHeight) {
        // Scrolling down
        header.style.transform = 'translateY(-100%)';
    } else {
        // Scrolling up
        header.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop;
    
    // Update active nav link based on scroll position
    updateActiveNavLink();
}

// ===== Active Navigation Link =====
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ===== Tab Functionality =====
function switchTab(e) {
    e.preventDefault();
    const targetTab = this.getAttribute('data-tab');
    
    // Remove active class from all tabs
    tabBtns.forEach(btn => btn.classList.remove('active'));
    tabPanes.forEach(pane => pane.classList.remove('active'));
    
    // Add active class to clicked tab
    this.classList.add('active');
    document.getElementById(targetTab).classList.add('active');
    
    // Add animation
    const activePane = document.getElementById(targetTab);
    activePane.style.animation = 'none';
    setTimeout(() => {
        activePane.style.animation = 'fadeIn 0.5s ease';
    }, 10);
}

// Event listeners for tabs
tabBtns.forEach(btn => {
    btn.addEventListener('click', switchTab);
});

// ===== Consultation Form Handling =====
function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    
    // Disable submit button
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    
    // Simulate API call (replace with actual API call)
    setTimeout(() => {
        // Show success message
        showNotification('Your consultation request has been sent! We\'ll contact you within 24 hours.', 'success');
        
        // Reset form
        form.reset();
        
        // Re-enable submit button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        
        // Scroll to confirmation message
        window.scrollTo({
            top: form.offsetTop - 100,
            behavior: 'smooth'
        });
    }, 2000);
}

// ===== Notification System =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#8b5cf6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.75rem;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);
}

// ===== Smooth Scrolling =====
function smoothScroll(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (!targetId || targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;
    
    const headerOffset = header.offsetHeight;
    const targetPosition = targetElement.offsetTop - headerOffset;
    
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
    
    // Update URL without page reload
    history.pushState(null, null, targetId);
}

// ===== Fade-in Animations =====
function checkFadeElements() {
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100 && elementBottom > 0) {
            element.classList.add('visible');
        }
    });
}

// ===== Floating Button Animation =====
function animateFloatingButton() {
    floatingBtn.style.animation = 'float 3s ease-in-out infinite';
}

// ===== Form Validation =====
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            // Add validation styles on blur
            input.addEventListener('blur', function() {
                if (this.value.trim() === '' && this.hasAttribute('required')) {
                    this.style.borderColor = '#ef4444';
                    this.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
                } else {
                    this.style.borderColor = '#c4b5fd';
                    this.style.boxShadow = '0 0 0 3px rgba(139, 92, 246, 0.1)';
                }
            });
            
            // Remove validation styles on focus
            input.addEventListener('focus', function() {
                this.style.borderColor = '#8b5cf6';
                this.style.boxShadow = '0 0 0 3px rgba(139, 92, 246, 0.2)';
            });
        });
    });
}

// ===== Session Type Selection =====
function initSessionSelection() {
    const sessionSelect = document.querySelector('select');
    if (!sessionSelect) return;
    
    sessionSelect.addEventListener('change', function() {
        const selectedOption = this.options[this.selectedIndex];
        const optionText = selectedOption.text;
        
        // Update any related elements if needed
        const sessionTypeDisplay = document.querySelector('.session-type-display');
        if (sessionTypeDisplay) {
            sessionTypeDisplay.textContent = `Selected: ${optionText}`;
        }
    });
}

// ===== Back to Top Button =====
function createBackToTopButton() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 80px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #8b5cf6, #6d28d9);
        color: white;
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.25rem;
        box-shadow: 0 4px 20px rgba(139, 92, 246, 0.3);
        z-index: 999;
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(backToTopBtn);
    
    // Show/hide button based on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.transform = 'translateY(0)';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.transform = 'translateY(20px)';
        }
    });
    
    // Scroll to top functionality
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== Office Gallery Lightbox =====
function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', function() {
            const imgSrc = this.querySelector('img').src;
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <img src="${imgSrc}" alt="Office Image">
                    <button class="lightbox-close">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
            
            document.body.appendChild(lightbox);
            
            // Add styles
            lightbox.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            
            const lightboxContent = lightbox.querySelector('.lightbox-content');
            lightboxContent.style.cssText = `
                position: relative;
                max-width: 90%;
                max-height: 90%;
            `;
            
            lightboxContent.querySelector('img').style.cssText = `
                width: 100%;
                height: auto;
                border-radius: 1rem;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            `;
            
            const closeBtn = lightbox.querySelector('.lightbox-close');
            closeBtn.style.cssText = `
                position: absolute;
                top: -40px;
                right: 0;
                background: none;
                border: none;
                color: white;
                font-size: 1.5rem;
                cursor: pointer;
                padding: 0.5rem;
            `;
            
            // Animate in
            setTimeout(() => {
                lightbox.style.opacity = '1';
            }, 10);
            
            // Close functionality
            function closeLightbox() {
                lightbox.style.opacity = '0';
                setTimeout(() => {
                    lightbox.remove();
                }, 300);
            }
            
            closeBtn.addEventListener('click', closeLightbox);
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    closeLightbox();
                }
            });
            
            // Close with Escape key
            document.addEventListener('keydown', function closeOnEscape(e) {
                if (e.key === 'Escape') {
                    closeLightbox();
                    document.removeEventListener('keydown', closeOnEscape);
                }
            });
        });
    });
}

// ===== Statistics Counter Animation =====
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        
        let current = 0;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target + (counter.textContent.includes('+') ? '+' : '');
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current) + (counter.textContent.includes('+') ? '+' : '');
            }
        }, 16);
    });
}

// ===== Initialize Everything =====
function init() {
    // Event listeners
    window.addEventListener('scroll', handleScroll);
    document.addEventListener('click', closeMobileMenu);
    
    // Form submission
    if (consultationForm) {
        consultationForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', smoothScroll);
    });
    
    // Initialize components
    checkFadeElements();
    animateFloatingButton();
    initFormValidation();
    initSessionSelection();
    createBackToTopButton();
    initGalleryLightbox();
    
    // Start counters when in view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                initCounters();
                observer.unobserve(entry.target);
            }
        });
    });
    
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        observer.observe(statsSection);
    }
    
    // Check fade elements on scroll
    window.addEventListener('scroll', checkFadeElements);
    
    // Initial checks
    handleScroll();
    checkFadeElements();
    
    console.log('Website initialized successfully!');
}

// ===== Load Event =====
window.addEventListener('load', init);

// ===== Error Handling =====
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
});

// ===== Keyboard Navigation =====
document.addEventListener('keydown', function(e) {
    // Close mobile menu with Escape
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
        toggleMobileMenu();
    }
    
    // Tab navigation for forms
    if (e.key === 'Tab') {
        const activeElement = document.activeElement;
        if (activeElement && activeElement.tagName === 'INPUT') {
            activeElement.style.outline = '2px solid #8b5cf6';
            activeElement.style.outlineOffset = '2px';
        }
    }
});

// ===== Preloader (Optional) =====
window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
        }, 500);
    }
});

// ===== Add CSS for animations =====
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translateY(0);
        }
        50% {
            transform: translateY(-10px);
        }
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .fade-in {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    
    .fade-in.visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    .notification {
        animation: slideIn 0.3s ease;
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(400px);
        }
        to {
            transform: translateX(0);
        }
    }
    
    .lightbox {
        animation: fadeIn 0.3s ease;
    }
    
    .menu-line {
        transition: all 0.3s ease;
    }
    
    .menu-line:nth-child(1),
    .menu-line:nth-child(3) {
        transform-origin: center;
    }
`;
document.head.appendChild(style);