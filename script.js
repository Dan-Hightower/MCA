// ===================================
// Christmas Present Unwrapping
// ===================================
let swipeCount = 0;
const requiredSwipes = 3; // Number of swipes needed to unwrap
let swipeStartX = 0;
let swipeStartY = 0;
let swipeEndX = 0;
let swipeEndY = 0;
const minSwipeDistance = 50; // Minimum distance in pixels for a swipe

function initPresentWrapper() {
    const presentWrapper = document.getElementById('presentWrapper');
    const wrappingPaper = document.querySelector('.wrapping-paper');
    
    if (!presentWrapper) return;
    
    // Check if already unwrapped
    const hasUnwrapped = sessionStorage.getItem('presentUnwrapped');
    if (hasUnwrapped) {
        presentWrapper.classList.add('hidden');
        setTimeout(() => {
            presentWrapper.style.display = 'none';
        }, 500);
        return;
    }
    
    // Hide body overflow while wrapper is visible
    document.body.style.overflow = 'hidden';
    
    // Handle touch start
    function handleTouchStart(e) {
        swipeStartX = e.touches[0].clientX;
        swipeStartY = e.touches[0].clientY;
    }
    
    // Handle touch end and detect swipe
    function handleTouchEnd(e) {
        swipeEndX = e.changedTouches[0].clientX;
        swipeEndY = e.changedTouches[0].clientY;
        
        const deltaX = swipeEndX - swipeStartX;
        const deltaY = swipeEndY - swipeStartY;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        
        // Check if it's a valid swipe (minimum distance)
        if (distance >= minSwipeDistance) {
            handleSwipe();
        }
    }
    
    // Handle swipe action
    function handleSwipe() {
        swipeCount++;
        wrappingPaper.classList.add(`swipe-${swipeCount}`);
        
        // Update hint text
        const hintText = document.querySelector('.unwrap-hint p');
        if (hintText && swipeCount < requiredSwipes) {
            hintText.textContent = `${requiredSwipes - swipeCount} more swipe${requiredSwipes - swipeCount > 1 ? 's' : ''} to unwrap`;
        }
        
        // Check if enough swipes to reveal
        if (swipeCount >= requiredSwipes) {
            revealPresent();
        }
    }
    
    // Add touch event listeners
    wrappingPaper.addEventListener('touchstart', handleTouchStart, { passive: true });
    wrappingPaper.addEventListener('touchend', handleTouchEnd, { passive: true });
    
    // Also support mouse drag for desktop testing (optional)
    let isDragging = false;
    wrappingPaper.addEventListener('mousedown', (e) => {
        isDragging = false;
        swipeStartX = e.clientX;
        swipeStartY = e.clientY;
    });
    
    wrappingPaper.addEventListener('mousemove', (e) => {
        if (e.buttons === 1) {
            isDragging = true;
        }
    });
    
    wrappingPaper.addEventListener('mouseup', (e) => {
        if (isDragging) {
            swipeEndX = e.clientX;
            swipeEndY = e.clientY;
            const deltaX = swipeEndX - swipeStartX;
            const deltaY = swipeEndY - swipeStartY;
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            
            if (distance >= minSwipeDistance) {
                handleSwipe();
            }
        }
    });
    
    function revealPresent() {
        sessionStorage.setItem('presentUnwrapped', 'true');
        presentWrapper.classList.add('revealing');
        document.body.style.overflow = '';
        
        setTimeout(() => {
            presentWrapper.classList.add('hidden');
            setTimeout(() => {
                presentWrapper.style.display = 'none';
            }, 500);
        }, 1000);
    }
}

// Initialize present wrapper on page load
document.addEventListener('DOMContentLoaded', function() {
    initPresentWrapper();
});

// ===================================
// Navigation
// ===================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Smooth scroll for anchor links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Intersection Observer for Animations
// ===================================
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe sections for fade-in animations
const sections = document.querySelectorAll('.stage-section, .intro-section, .journey-map-section');
sections.forEach((section, index) => {
    // Don't hide sections initially - let them be visible
    // Just observe for potential future animations
    observer.observe(section);
});

// Show hero section immediately (no animation delay)
const heroSection = document.querySelector('.hero-section');
if (heroSection) {
    heroSection.classList.add('fade-in');
}

// ===================================
// Lightbox Gallery
// ===================================
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const galleryItems = document.querySelectorAll('.gallery-item img');

let currentImageIndex = 0;
let currentGalleryImages = [];

// Initialize gallery images
function initGallery() {
    currentGalleryImages = Array.from(galleryItems).map(img => img.src);
}

// Open lightbox
galleryItems.forEach((img, index) => {
    img.addEventListener('click', () => {
        currentImageIndex = index;
        openLightbox(img.src);
    });
});

function openLightbox(imageSrc) {
    lightboxImage.src = imageSrc;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    updateLightboxButtons();
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function showNextImage() {
    if (currentImageIndex < currentGalleryImages.length - 1) {
        currentImageIndex++;
        lightboxImage.src = currentGalleryImages[currentImageIndex];
        updateLightboxButtons();
    }
}

function showPrevImage() {
    if (currentImageIndex > 0) {
        currentImageIndex--;
        lightboxImage.src = currentGalleryImages[currentImageIndex];
        updateLightboxButtons();
    }
}

function updateLightboxButtons() {
    lightboxPrev.style.opacity = currentImageIndex === 0 ? '0.5' : '1';
    lightboxPrev.style.cursor = currentImageIndex === 0 ? 'not-allowed' : 'pointer';
    
    lightboxNext.style.opacity = currentImageIndex === currentGalleryImages.length - 1 ? '0.5' : '1';
    lightboxNext.style.cursor = currentImageIndex === currentGalleryImages.length - 1 ? 'not-allowed' : 'pointer';
}

// Lightbox event listeners
if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        showPrevImage();
    });
}

if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        showNextImage();
    });
}

// Close lightbox on background click
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            showNextImage();
        } else if (e.key === 'ArrowLeft') {
            showPrevImage();
        }
    }
});

// Initialize gallery on load
document.addEventListener('DOMContentLoaded', () => {
    initGallery();
});

// ===================================
// Parallax Effect for Hero Images
// ===================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImages = document.querySelectorAll('.hero-image, .stage-image');
    
    heroImages.forEach(image => {
        const rect = image.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible && window.innerWidth > 768) {
            // Subtle parallax effect for desktop
            const speed = 0.5;
            const yPos = -(scrolled * speed);
            image.style.transform = `translateY(${yPos}px)`;
        }
    });
});

// ===================================
// Lazy Loading Enhancement
// ===================================
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ===================================
// Smooth Scroll Polyfill for Safari
// ===================================
if (!('scrollBehavior' in document.documentElement.style)) {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/gh/cferdinandi/smooth-scroll@15.0.0/dist/smooth-scroll.polyfills.min.js';
    document.body.appendChild(script);
    
    script.onload = () => {
        const scroll = new SmoothScroll('a[href*="#"]', {
            speed: 500,
            speedAsDuration: true,
            offset: 70
        });
    };
}

// ===================================
// Performance Optimization
// ===================================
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

// Apply debounce to scroll events
const handleScroll = debounce(() => {
    // Scroll-related functions here
}, 10);

window.addEventListener('scroll', handleScroll, { passive: true });

// ===================================
// Mobile Touch Optimization
// ===================================
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

document.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    // Could add swipe gestures for lightbox navigation on mobile
}

