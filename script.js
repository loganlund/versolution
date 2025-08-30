// Gallery Lightbox Functionality
let currentImageIndex = 0;
let galleryImages = [];

// Initialize gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeGallery();
    setupSmoothScrolling();
    setupHeaderScrollEffect();
});

// Initialize gallery functionality
function initializeGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');

    // Store all gallery images
    galleryImages = Array.from(galleryItems);

    galleryItems.forEach((img, index) => {
        img.addEventListener('click', function() {
            openLightbox(index);
        });
    });

    // Close lightbox when clicking outside the image
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox || e.target.classList.contains('close-button')) {
            closeLightbox();
        }
    });

    // Navigate with keyboard
    document.addEventListener('keydown', function(e) {
        if (lightbox.classList.contains('show')) {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowRight') {
                navigateGallery(1);
            } else if (e.key === 'ArrowLeft') {
                navigateGallery(-1);
            }
        }
    });
}

// Open lightbox with specific image
function openLightbox(index) {
    currentImageIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');

    const currentImg = galleryImages[currentImageIndex];
    lightboxImg.src = currentImg.src;
    lightboxImg.alt = currentImg.alt;

    // Get overlay content for caption
    const galleryItem = currentImg.parentElement;
    const overlay = galleryItem.querySelector('.gallery-overlay');
    if (overlay) {
        const title = overlay.querySelector('h4').textContent;
        const description = overlay.querySelector('p').textContent;
        lightboxCaption.innerHTML = `<h4>${title}</h4><p>${description}</p>`;
    }

    lightbox.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Close lightbox
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('show');
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Navigate through gallery images
function navigateGallery(direction) {
    currentImageIndex += direction;

    if (currentImageIndex < 0) {
        currentImageIndex = galleryImages.length - 1;
    } else if (currentImageIndex >= galleryImages.length) {
        currentImageIndex = 0;
    }

    updateLightboxImage();
}

// Update lightbox image without closing animation
function updateLightboxImage() {
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');

    const currentImg = galleryImages[currentImageIndex];
    lightboxImg.src = currentImg.src;
    lightboxImg.alt = currentImg.alt;

    // Update caption
    const galleryItem = currentImg.parentElement;
    const overlay = galleryItem.querySelector('.gallery-overlay');
    if (overlay) {
        const title = overlay.querySelector('h4').textContent;
        const description = overlay.querySelector('p').textContent;
        lightboxCaption.innerHTML = `<h4>${title}</h4><p>${description}</p>`;
    }
}

// Smooth scrolling for navigation and CTA buttons
function setupSmoothScrolling() {
    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Smooth scroll for CTA button in hero section
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.addEventListener('click', function() {
        const targetSection = document.getElementById('contact');
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    });
}

// Header scroll effect
function setupHeaderScrollEffect() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Add background when scrolled
        if (scrollTop > 100) {
            header.style.background = 'rgba(26, 54, 93, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = '#1a365d';
            header.style.backdropFilter = 'none';
        }

        lastScrollTop = scrollTop;
    });
}

// Contact form and scheduling functionality (placeholder for future integration)
document.addEventListener('DOMContentLoaded', function() {
    const scheduleButton = document.getElementById('schedule-button');

    scheduleButton.addEventListener('click', function() {
        // Placeholder for scheduling tool integration
        // For now, show an alert with information about the scheduling tool
        alert('Scheduling tool link will be added here. Please contact us at (123) 456-7890 or info@utahepoxyflooring.com for now.');

        // Uncomment and modify the line below when you have the scheduling link
        // window.location.href = 'YOUR_SCHEDULING_TOOL_URL';
    });
});

// Add intersection observer for animation effects
function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe service cards and gallery items
    const serviceCards = document.querySelectorAll('.service-card');
    const galleryItems = document.querySelectorAll('.gallery-item');

    serviceCards.forEach(card => observer.observe(card));
    galleryItems.forEach(item => observer.observe(item));
}

// Add fade-in effect for elements that come into view
document.addEventListener('DOMContentLoaded', function() {
    setupIntersectionObserver();

    // Add CSS for fade-in animation
    const style = document.createElement('style');
    style.textContent = `
        .service-card, .gallery-item {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .service-card.fade-in, .gallery-item.fade-in {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
});

// Performance optimization - lazy load gallery images
function setupLazyLoading() {
    const galleryImages = document.querySelectorAll('.gallery-item img');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                // In a real scenario, you'd set the src here from a data-src attribute
                observer.unobserve(img);
            }
        });
    });

    galleryImages.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', function() {
    setupLazyLoading();
});

// Set current year in footer
document.addEventListener('DOMContentLoaded', function() {
    const currentYearElement = document.getElementById('current-year');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
});