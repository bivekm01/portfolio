// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Check for saved theme preference or default to dark
const currentTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
    const theme = html.getAttribute('data-theme');
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth Scroll with offset for fixed navbar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(15, 23, 42, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Animated Particles Background
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 4 + 1;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, rgba(99, 102, 241, 0.8), transparent);
            border-radius: 50%;
            left: ${x}%;
            top: ${y}%;
            animation: float ${duration}s ${delay}s infinite ease-in-out;
            pointer-events: none;
        `;
        
        particlesContainer.appendChild(particle);
    }
}

// Add particle animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.5;
        }
        25% {
            transform: translate(20px, -20px) scale(1.1);
            opacity: 0.8;
        }
        50% {
            transform: translate(-20px, 20px) scale(0.9);
            opacity: 0.6;
        }
        75% {
            transform: translate(20px, 20px) scale(1.05);
            opacity: 0.7;
        }
    }
`;
document.head.appendChild(style);

createParticles();

// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // Animate skill bars when they come into view
            if (entry.target.classList.contains('skill-category')) {
                animateSkillBars(entry.target);
            }
        }
    });
}, observerOptions);

// Apply initial styles and observe elements
const animatedElements = document.querySelectorAll('.skill-category, .project-card, .timeline-item, .about-text, .contact-content');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// Animate skill bars
function animateSkillBars(container) {
    const skillBars = container.querySelectorAll('.skill-progress');
    const percentages = container.querySelectorAll('.skill-percentage');
    
    skillBars.forEach((bar, index) => {
        setTimeout(() => {
            const progress = parseInt(bar.getAttribute('data-progress'));
            bar.style.width = progress + '%';
            
            // Animate percentage counter
            const percentageElement = percentages[index];
            if (percentageElement) {
                const target = parseInt(percentageElement.getAttribute('data-target'));
                animateCounter(percentageElement, 0, target, 1500);
            }
        }, index * 100);
    });
}

// Counter animation function
function animateCounter(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16); // 60fps
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.round(current) + '%';
    }, 16);
}

// Form Submission
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    
    // Show success message (you can replace this with actual form submission logic)
    alert('Thank you for your message! I will get back to you soon.');
    contactForm.reset();
    
    // In a real application, you would send the form data to a server here
    // Example:
    // fetch('/api/contact', {
    //     method: 'POST',
    //     body: formData
    // }).then(response => response.json())
    //   .then(data => console.log(data));
});

// Typing Effect for Hero Title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect on page load
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 50);
    }
});

// Add active state to navigation links based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.style.color = 'var(--text-secondary)';
            });
            if (navLink) {
                navLink.style.color = 'var(--primary-color)';
            }
        }
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add hover effect to project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// Cursor trail effect (optional - can be removed if too much)
const coords = { x: 0, y: 0 };
const circles = document.querySelectorAll('.circle');

if (circles.length === 0) {
    // Create cursor trail circles
    for (let i = 0; i < 20; i++) {
        const circle = document.createElement('div');
        circle.className = 'circle';
        circle.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: rgba(99, 102, 241, 0.3);
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.1s ease-out;
        `;
        document.body.appendChild(circle);
    }
}

const allCircles = document.querySelectorAll('.circle');

allCircles.forEach((circle, index) => {
    circle.x = 0;
    circle.y = 0;
});

window.addEventListener('mousemove', (e) => {
    coords.x = e.clientX;
    coords.y = e.clientY;
});

function animateCircles() {
    let x = coords.x;
    let y = coords.y;
    
    allCircles.forEach((circle, index) => {
        circle.style.left = x - 5 + 'px';
        circle.style.top = y - 5 + 'px';
        circle.style.transform = `scale(${(allCircles.length - index) / allCircles.length})`;
        
        circle.x = x;
        circle.y = y;
        
        const nextCircle = allCircles[index + 1] || allCircles[0];
        x += (nextCircle.x - x) * 0.3;
        y += (nextCircle.y - y) * 0.3;
    });
    
    requestAnimationFrame(animateCircles);
}

animateCircles();

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// Console message for recruiters
console.log('%c👋 Hello Recruiter!', 'color: #6366f1; font-size: 24px; font-weight: bold;');
console.log('%cThanks for checking out my portfolio!', 'color: #8b5cf6; font-size: 16px;');
console.log('%cFeel free to reach out if you have any opportunities.', 'color: #ec4899; font-size: 14px;');


// Certificates Modal Functionality
const viewCertificatesBtn = document.getElementById('viewCertificatesBtn');
const certificatesModal = document.getElementById('certificatesModal');
const closeModalBtn = document.getElementById('closeModal');
const certificateLightbox = document.getElementById('certificateLightbox');
const closeLightboxBtn = document.getElementById('closeLightbox');
const lightboxImage = document.getElementById('lightboxImage');
const prevCertificateBtn = document.getElementById('prevCertificate');
const nextCertificateBtn = document.getElementById('nextCertificate');

let currentCertificateIndex = 0;
let certificateCards = [];

// Open certificates modal
viewCertificatesBtn.addEventListener('click', () => {
    certificatesModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Animate certificate cards on open
    const cards = document.querySelectorAll('.certificate-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease-out';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Close certificates modal
closeModalBtn.addEventListener('click', () => {
    certificatesModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside
certificatesModal.addEventListener('click', (e) => {
    if (e.target === certificatesModal) {
        certificatesModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (certificateLightbox.classList.contains('active')) {
            closeLightbox();
        } else if (certificatesModal.classList.contains('active')) {
            certificatesModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
});

// Open certificate in lightbox
certificateCards = document.querySelectorAll('.certificate-card');
certificateCards.forEach((card, index) => {
    card.addEventListener('click', () => {
        currentCertificateIndex = index;
        openLightbox(card);
    });
});

function openLightbox(card) {
    const img = card.querySelector('.certificate-image img');
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    certificateLightbox.classList.add('active');
}

function closeLightbox() {
    certificateLightbox.classList.remove('active');
}

// Close lightbox
closeLightboxBtn.addEventListener('click', closeLightbox);

// Close lightbox when clicking outside image
certificateLightbox.addEventListener('click', (e) => {
    if (e.target === certificateLightbox) {
        closeLightbox();
    }
});

// Navigate to previous certificate
prevCertificateBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    currentCertificateIndex = (currentCertificateIndex - 1 + certificateCards.length) % certificateCards.length;
    const card = certificateCards[currentCertificateIndex];
    const img = card.querySelector('.certificate-image img');
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
});

// Navigate to next certificate
nextCertificateBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    currentCertificateIndex = (currentCertificateIndex + 1) % certificateCards.length;
    const card = certificateCards[currentCertificateIndex];
    const img = card.querySelector('.certificate-image img');
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (certificateLightbox.classList.contains('active')) {
        if (e.key === 'ArrowLeft') {
            prevCertificateBtn.click();
        } else if (e.key === 'ArrowRight') {
            nextCertificateBtn.click();
        }
    }
});

// Smooth scroll for certificates modal
certificatesModal.addEventListener('wheel', (e) => {
    e.stopPropagation();
});

// Add animation to education cards on scroll
const educationCards = document.querySelectorAll('.education-card');
educationCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateX(-30px)';
    observer.observe(card);
});

// Update observer for education cards
const educationObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.transition = 'all 0.6s ease-out';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }, index * 150);
        }
    });
}, observerOptions);

educationCards.forEach(card => {
    educationObserver.observe(card);
});
