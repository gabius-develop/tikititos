// ===== Initialize Lucide Icons =====
lucide.createIcons();

// ===== Mobile Menu Toggle =====
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('active');
    });
});

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ===== Scroll to Top Button =====
const scrollTopBtn = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.transform = 'translateY(0)';
    } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.transform = 'translateY(10px)';
    }
});

// ===== Counter Animation =====
const counters = document.querySelectorAll('.counter');
let countersAnimated = false;

function animateCounters() {
    if (countersAnimated) return;

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current).toLocaleString() + '+';
        }, 16);
    });

    countersAnimated = true;
}

// ===== Scroll Reveal =====
function revealOnScroll() {
    const elements = document.querySelectorAll('.service-card, .stat-card, .gallery-item, .bg-white.rounded-3xl');

    elements.forEach((el, index) => {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        if (rect.top < windowHeight - 80) {
            el.style.transitionDelay = `${index * 0.05}s`;
            el.classList.add('revealed');
        }
    });

    // Check counters
    const statsSection = document.querySelector('.stat-card');
    if (statsSection) {
        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            animateCounters();
        }
    }
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ===== Service Selection (Party Builder) =====
const selectedServices = new Set();
const partyBuilder = document.getElementById('party-builder');
const selectedContainer = document.getElementById('selected-services');

function toggleService(card, serviceName) {
    if (selectedServices.has(serviceName)) {
        selectedServices.delete(serviceName);
        card.classList.remove('selected');
    } else {
        selectedServices.add(serviceName);
        card.classList.add('selected');
        createConfetti(card);
    }

    updatePartyBuilder();
}

function updatePartyBuilder() {
    if (selectedServices.size > 0) {
        partyBuilder.classList.remove('hidden');
        partyBuilder.style.animation = 'fadeIn 0.3s ease-out';
    } else {
        partyBuilder.classList.add('hidden');
    }

    selectedContainer.innerHTML = '';
    selectedServices.forEach(service => {
        const tag = document.createElement('span');
        tag.className = 'party-tag inline-flex items-center gap-1 bg-fiesta-yellow/20 text-fiesta-purple px-3 py-1 rounded-full font-bold text-sm border border-fiesta-yellow/40';

        const emojis = {
            'Brincolines': '🏰',
            'Juegos Inflables': '🦖',
            'Audio': '🔊',
            'Video': '🎬',
            'Decoración': '🎨',
            'Animación': '🤡'
        };

        tag.innerHTML = `${emojis[service] || '🎉'} ${service} <button onclick="removeService('${service}')" class="ml-1 hover:text-fiesta-red transition-colors">✕</button>`;
        selectedContainer.appendChild(tag);
    });

    lucide.createIcons();
}

function removeService(serviceName) {
    selectedServices.delete(serviceName);

    document.querySelectorAll('.service-card').forEach(card => {
        const name = card.querySelector('h4').textContent;
        if (name === serviceName) {
            card.classList.remove('selected');
        }
    });

    updatePartyBuilder();
}

// ===== Gallery Filter =====
const filterBtns = document.querySelectorAll('.gallery-filter');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => {
            b.classList.remove('active');
            b.className = b.className.replace(/bg-gradient-to-r from-fiesta-purple to-fiesta-pink text-white/g, '');
            if (!b.classList.contains('active')) {
                b.classList.add('bg-white', 'text-fiesta-purple');
            }
        });
        btn.classList.add('active');
        btn.classList.remove('bg-white', 'text-fiesta-purple');

        const filter = btn.getAttribute('data-filter');

        galleryItems.forEach(item => {
            const category = item.getAttribute('data-category');

            if (filter === 'all' || category === filter) {
                item.classList.remove('hidden-item');
                item.style.display = '';
                item.style.animation = 'fadeIn 0.5s ease-out';
            } else {
                item.classList.add('hidden-item');
                setTimeout(() => {
                    if (item.classList.contains('hidden-item')) {
                        item.style.display = 'none';
                    }
                }, 500);
            }
        });
    });
});

// ===== Lightbox =====
function openLightbox(item) {
    const img = item.querySelector('img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('active');
    lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    lucide.createIcons();
}

function closeLightbox(event) {
    const lightbox = document.getElementById('lightbox');
    if (event.target === lightbox || event.currentTarget.tagName === 'BUTTON') {
        lightbox.classList.remove('active');
        lightbox.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

// Close lightbox with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const lightbox = document.getElementById('lightbox');
        lightbox.classList.remove('active');
        lightbox.classList.add('hidden');
        document.body.style.overflow = '';
    }
});

// ===== Contact Form =====
function handleSubmit(event) {
    event.preventDefault();

    const form = document.getElementById('contact-form');
    const success = document.getElementById('form-success');

    form.style.display = 'none';
    success.classList.remove('hidden');
    success.classList.add('active');

    // Big confetti burst!
    launchBigConfetti();
}

// ===== Floating Balloons =====
function createBalloon() {
    const container = document.getElementById('balloons-container');
    const balloon = document.createElement('div');
    balloon.className = 'balloon';

    const balloons = ['🎈', '🎀', '⭐', '🦋', '🌟', '🎊', '💫'];
    balloon.textContent = balloons[Math.floor(Math.random() * balloons.length)];

    balloon.style.left = Math.random() * 100 + '%';
    balloon.style.animationDuration = (8 + Math.random() * 12) + 's';
    balloon.style.animationDelay = Math.random() * 2 + 's';
    balloon.style.fontSize = (1.2 + Math.random() * 1.5) + 'rem';

    container.appendChild(balloon);

    setTimeout(() => {
        balloon.remove();
    }, 20000);
}

// Create balloons periodically
setInterval(createBalloon, 3000);

// Initial balloons
for (let i = 0; i < 5; i++) {
    setTimeout(createBalloon, i * 500);
}

// ===== Confetti System =====
const confettiCanvas = document.getElementById('confetti-canvas');
const confettiCtx = confettiCanvas.getContext('2d');
let confettiPieces = [];

function resizeConfettiCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}

resizeConfettiCanvas();
window.addEventListener('resize', resizeConfettiCanvas);

class ConfettiPiece {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 8 + 4;
        this.speedX = (Math.random() - 0.5) * 10;
        this.speedY = (Math.random() - 0.5) * 10 - 5;
        this.gravity = 0.3;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 10;
        this.opacity = 1;
        this.decay = Math.random() * 0.02 + 0.01;

        const colors = ['#FF2D87', '#FFD700', '#00E676', '#00C9FF', '#7B2FFF', '#FF6B35', '#FF1744'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.speedY += this.gravity;
        this.x += this.speedX;
        this.y += this.speedY;
        this.speedX *= 0.99;
        this.rotation += this.rotationSpeed;
        this.opacity -= this.decay;
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

function createConfetti(element) {
    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    for (let i = 0; i < 30; i++) {
        confettiPieces.push(new ConfettiPiece(x, y));
    }
}

function launchBigConfetti() {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            confettiPieces.push(new ConfettiPiece(
                Math.random() * window.innerWidth,
                -20
            ));
        }, i * 20);
    }
}

function animateConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    confettiPieces = confettiPieces.filter(piece => piece.opacity > 0);

    confettiPieces.forEach(piece => {
        piece.update();
        piece.draw(confettiCtx);
    });

    requestAnimationFrame(animateConfetti);
}

animateConfetti();

// ===== Sparkle Cursor Effect (Desktop) =====
if (window.innerWidth > 768) {
    const sparkleColors = ['#FF2D87', '#FFD700', '#00E676', '#00C9FF', '#7B2FFF'];
    let sparkleThrottle = 0;

    document.addEventListener('mousemove', (e) => {
        sparkleThrottle++;
        if (sparkleThrottle % 3 !== 0) return;

        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.background = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];

        document.body.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 600);
    });
}

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Add Reveal Classes on Load =====
document.addEventListener('DOMContentLoaded', () => {
    // Add reveal class to elements that should animate on scroll
    const elementsToReveal = document.querySelectorAll('.service-card, .stat-card, .gallery-item');
    elementsToReveal.forEach(el => {
        el.classList.add('reveal');
    });

    // Initial check
    revealOnScroll();
});

// ===== Fun Sound Effect Simulation (Visual Feedback) =====
document.querySelectorAll('.service-card, .gallery-item').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = card.classList.contains('selected')
            ? 'scale(1.02)'
            : 'scale(1.05)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ===== Parallax Effect on Hero =====
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-gradient');
    if (hero) {
        const scrolled = window.scrollY;
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});