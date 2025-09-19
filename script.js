// Global variables
let cheentiClickCount = 0;
let isFluidAnimating = false;
let heartCanvas = null;
let heartCtx = null;

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    // Start typewriter effect
    startTypewriterEffect();
    
    // Initialize memory cards
    initializeMemoryCards();
    
    // Initialize smooth scrolling
    initializeSmoothScrolling();
    
    // Initialize page transitions
    initializePageTransitions();
    
    // Initialize heart animation
    initializeHeartAnimation();
    
    // Initialize flower animations
    initializeFlowerAnimations();
});

// Typewriter effect for hero section
function startTypewriterEffect() {
    const lines = document.querySelectorAll('.typewriter-line');
    lines.forEach((line, index) => {
        line.style.animationDelay = `${index * 2.5}s`;
    });
}

// Open main content with smooth transition
function openMainContent() {
    const hero = document.getElementById('hero');
    const mainContent = document.getElementById('main-content');
    
    // Create page transition effect
    createPageTransition(() => {
        hero.style.transform = 'translateY(-100vh)';
        hero.style.opacity = '0';
        
        setTimeout(() => {
            mainContent.classList.remove('hidden');
            mainContent.style.opacity = '1';
            mainContent.style.transform = 'translateY(0)';
            
            // Animate sections in sequence
            animateSectionsIn();
        }, 400);
    });
}

// Create smooth page transition
function createPageTransition(callback) {
    const transition = document.createElement('div');
    transition.className = 'page-transition';
    document.body.appendChild(transition);
    
    setTimeout(() => {
        transition.classList.add('active');
    }, 10);
    
    setTimeout(() => {
        transition.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(transition);
            if (callback) callback();
        }, 800);
    }, 400);
}

// Animate sections in sequence
function animateSectionsIn() {
    const sections = document.querySelectorAll('.intro-section, .memory-section, .fluid-section, .playlist-section, .note-section, .open-when-section, .easter-egg-section');
    
    sections.forEach((section, index) => {
        setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Memory card flip functionality
function flipCard(card) {
    card.classList.toggle('flipped');
    
    // Add subtle haptic feedback simulation
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
}

// Initialize memory cards with staggered animation
function initializeMemoryCards() {
    const cards = document.querySelectorAll('.memory-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${0.5 + index * 0.2}s`;
    });
}

// Fluid animation - heart filling glass jar
function startFluidAnimation() {
    if (isFluidAnimating) return;
    
    isFluidAnimating = true;
    const liquid = document.getElementById('liquid');
    const heart = document.getElementById('heart');
    const jar = document.getElementById('glass-jar');
    
    // Reset animation
    liquid.style.height = '0%';
    heart.style.opacity = '0';
    heart.style.transform = 'translate(-50%, -50%) rotate(-45deg) scale(0.5)';
    
    // Animate liquid filling
    setTimeout(() => {
        liquid.style.height = '70%';
    }, 100);
    
    // Show heart when liquid reaches certain level
    setTimeout(() => {
        heart.style.opacity = '1';
        heart.style.transform = 'translate(-50%, -50%) rotate(-45deg) scale(1)';
        heart.style.animation = 'heartbeat 1s ease-in-out infinite';
    }, 2000);
    
    // Break glass effect
    setTimeout(() => {
        breakGlass(jar);
    }, 5000);
    
    // Reset after animation
    setTimeout(() => {
        isFluidAnimating = false;
    }, 8000);
}

// Glass breaking effect
function breakGlass(jar) {
    jar.style.animation = 'shake 0.5s ease-in-out';
    
    setTimeout(() => {
        jar.style.opacity = '0';
        jar.style.transform = 'scale(0.8) rotate(5deg)';
        
        // Create glass pieces effect
        createGlassPieces();
        
        // Start text scatter effect
        setTimeout(() => {
            startTextScatter();
        }, 500);
    }, 500);
}

// Create glass pieces animation
function createGlassPieces() {
    const jar = document.getElementById('glass-jar');
    const rect = jar.getBoundingClientRect();
    
    for (let i = 0; i < 15; i++) {
        const piece = document.createElement('div');
        piece.style.position = 'fixed';
        piece.style.width = '20px';
        piece.style.height = '20px';
        piece.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.8), rgba(255,255,255,0.3))';
        piece.style.borderRadius = '50%';
        piece.style.left = rect.left + rect.width / 2 + 'px';
        piece.style.top = rect.top + rect.height / 2 + 'px';
        piece.style.pointerEvents = 'none';
        piece.style.zIndex = '1000';
        
        document.body.appendChild(piece);
        
        // Animate piece falling
        const angle = (Math.PI * 2 * i) / 15;
        const distance = 100 + Math.random() * 100;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance + 200;
        
        piece.animate([
            { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
            { transform: `translate(${x}px, ${y}px) rotate(360deg)`, opacity: 0 }
        ], {
            duration: 2000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => {
            document.body.removeChild(piece);
        };
    }
}

// Text scatter effect
function startTextScatter() {
    const scatterContainer = document.getElementById('text-scatter');
    const texts = scatterContainer.querySelectorAll('.scattered-text');
    
    scatterContainer.classList.remove('hidden');
    
    texts.forEach((text, index) => {
        const randomX = (Math.random() - 0.5) * window.innerWidth;
        const randomY = (Math.random() - 0.5) * window.innerHeight;
        
        text.style.setProperty('--random-x', randomX + 'px');
        text.style.setProperty('--random-y', randomY + 'px');
        text.style.left = '50%';
        text.style.top = '50%';
        text.style.animationDelay = `${index * 0.2}s`;
    });
    
    // Hide after animation
    setTimeout(() => {
        scatterContainer.classList.add('hidden');
    }, 4000);
}

// Reveal main note with confetti
function revealNote() {
    const noteContent = document.getElementById('note-content');
    const noteButton = document.querySelector('.note-button');
    
    // Hide button and show content
    noteButton.style.opacity = '0';
    noteButton.style.transform = 'scale(0.8)';
    
    setTimeout(() => {
        noteButton.style.display = 'none';
        noteContent.classList.remove('hidden');
        noteContent.style.opacity = '1';
        noteContent.style.transform = 'translateY(0)';
        
        // Create confetti effect
        createConfetti();
        
        // Play subtle sound effect (if available)
        playConfettiSound();
    }, 300);
}

// Create confetti animation
function createConfetti() {
    const confettiContainer = document.querySelector('.confetti');
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        
        // Random colors
        const colors = ['#F6C85F', '#E89AA8', '#0F3443', '#ff6b6b'];
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        confettiContainer.appendChild(confetti);
        
        // Remove after animation
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 5000);
    }
}

// Play confetti sound (if available)
function playConfettiSound() {
    // Create a subtle audio context for sound effect
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } catch (e) {
        // Audio not supported, continue silently
    }
}

// Open when card functionality
function openWhenCard(card) {
    const content = card.querySelector('.card-content');
    const isOpen = !content.classList.contains('hidden');
    
    if (isOpen) {
        content.classList.add('hidden');
        card.style.transform = 'scale(1)';
    } else {
        content.classList.remove('hidden');
        card.style.transform = 'scale(1.02)';
        
        // Add subtle animation
        content.style.opacity = '0';
        content.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            content.style.opacity = '1';
            content.style.transform = 'translateY(0)';
        }, 100);
    }
}

// Easter egg functionality
function activateEasterEgg() {
    cheentiClickCount++;
    const cheenti = document.getElementById('cheenti');
    
    // Add click animation
    cheenti.style.transform = 'scale(1.3) rotate(20deg)';
    setTimeout(() => {
        cheenti.style.transform = 'scale(1) rotate(0deg)';
    }, 200);
    
    if (cheentiClickCount >= 3) {
        // Activate easter egg
        showEasterEggMessage();
        cheentiClickCount = 0; // Reset counter
    }
}

// Show easter egg message
function showEasterEggMessage() {
    // Create modal for easter egg
    const modal = document.createElement('div');
    modal.style.position = 'fixed';
    modal.style.top = '0';
    modal.style.left = '0';
    modal.style.width = '100%';
    modal.style.height = '100%';
    modal.style.background = 'rgba(0, 0, 0, 0.8)';
    modal.style.display = 'flex';
    modal.style.justifyContent = 'center';
    modal.style.alignItems = 'center';
    modal.style.zIndex = '10000';
    modal.style.opacity = '0';
    modal.style.transition = 'opacity 0.3s ease';
    
    const message = document.createElement('div');
    message.style.background = 'white';
    message.style.padding = '2rem';
    message.style.borderRadius = '20px';
    message.style.textAlign = 'center';
    message.style.maxWidth = '400px';
    message.style.transform = 'scale(0.8)';
    message.style.transition = 'transform 0.3s ease';
    
    message.innerHTML = `
        <h3 style="color: var(--dusty-rose); margin-bottom: 1rem;">🐜 Secret Message 🐜</h3>
        <p style="color: var(--deep-teal); margin-bottom: 1.5rem;">You found the cheenti! Here's a little secret...</p>
        <p style="font-style: italic; color: var(--warm-gold);">"Happy birthday, Ms. Pie... You make even the smallest things feel magical. ✨"</p>
        <button onclick="closeEasterEgg()" style="margin-top: 1rem; padding: 0.5rem 1rem; background: var(--dusty-rose); color: white; border: none; border-radius: 25px; cursor: pointer;">Close</button>
    `;
    
    modal.appendChild(message);
    document.body.appendChild(modal);
    
    // Animate in
    setTimeout(() => {
        modal.style.opacity = '1';
        message.style.transform = 'scale(1)';
    }, 10);
}

// Close easter egg
function closeEasterEgg() {
    const modal = document.querySelector('[style*="z-index: 10000"]');
    if (modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    }
}

// Initialize smooth scrolling
function initializeSmoothScrolling() {
    // Add smooth scrolling behavior
    document.documentElement.style.scrollBehavior = 'smooth';
}

// Initialize page transitions
function initializePageTransitions() {
    // Add intersection observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Add heartbeat animation for heart
const style = document.createElement('style');
style.textContent = `
    @keyframes heartbeat {
        0%, 100% { transform: translate(-50%, -50%) rotate(-45deg) scale(1); }
        50% { transform: translate(-50%, -50%) rotate(-45deg) scale(1.1); }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px) rotate(-1deg); }
        75% { transform: translateX(5px) rotate(1deg); }
    }
`;
document.head.appendChild(style);

// Add mobile touch support
document.addEventListener('touchstart', function(e) {
    // Add touch feedback for interactive elements
    if (e.target.classList.contains('memory-card') || 
        e.target.classList.contains('open-when-card') ||
        e.target.classList.contains('cheenti')) {
        e.target.style.transform = 'scale(0.95)';
        setTimeout(() => {
            e.target.style.transform = '';
        }, 150);
    }
});

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.classList.contains('cta-button') || 
            e.target.classList.contains('animate-button') ||
            e.target.classList.contains('note-button')) {
            e.preventDefault();
            e.target.click();
        }
    }
});

// Performance optimization: Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Initialize Heart Animation
function initializeHeartAnimation() {
    heartCanvas = document.getElementById('heartCanvas');
    if (!heartCanvas) return;
    
    heartCtx = heartCanvas.getContext('2d');
    resizeHeartCanvas();
    
    // Start the heart animation
    animateHeart();
    
    // Handle window resize
    window.addEventListener('resize', resizeHeartCanvas);
}

function resizeHeartCanvas() {
    if (!heartCanvas) return;
    
    const dpr = window.devicePixelRatio || 1;
    heartCanvas.width = window.innerWidth * dpr;
    heartCanvas.height = window.innerHeight * dpr;
    heartCanvas.style.width = window.innerWidth + 'px';
    heartCanvas.style.height = window.innerHeight + 'px';
    heartCtx.scale(dpr, dpr);
}

function animateHeart() {
    if (!heartCtx) return;
    
    const time = Date.now() * 0.001;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    // Clear canvas
    heartCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    
    // Create floating hearts
    for (let i = 0; i < 5; i++) {
        const x = centerX + Math.sin(time + i) * 100;
        const y = centerY + Math.cos(time + i) * 50;
        const size = 10 + Math.sin(time * 2 + i) * 5;
        
        drawHeart(x, y, size, 0.3);
    }
    
    requestAnimationFrame(animateHeart);
}

function drawHeart(x, y, size, opacity) {
    heartCtx.save();
    heartCtx.globalAlpha = opacity;
    heartCtx.fillStyle = '#ff6b6b';
    
    heartCtx.beginPath();
    const topCurveHeight = size * 0.3;
    heartCtx.moveTo(x, y + topCurveHeight);
    
    // Left curve
    heartCtx.bezierCurveTo(
        x, y,
        x - size / 2, y,
        x - size / 2, y + topCurveHeight
    );
    
    // Left bottom curve
    heartCtx.bezierCurveTo(
        x - size / 2, y + (size + topCurveHeight) / 2,
        x, y + (size + topCurveHeight) / 2,
        x, y + size
    );
    
    // Right bottom curve
    heartCtx.bezierCurveTo(
        x, y + (size + topCurveHeight) / 2,
        x + size / 2, y + (size + topCurveHeight) / 2,
        x + size / 2, y + topCurveHeight
    );
    
    // Right curve
    heartCtx.bezierCurveTo(
        x + size / 2, y,
        x, y,
        x, y + topCurveHeight
    );
    
    heartCtx.fill();
    heartCtx.restore();
}

// Initialize Flower Animations
function initializeFlowerAnimations() {
    const flowers = document.querySelectorAll('.flower-container .flower');
    flowers.forEach((flower, index) => {
        // Add random floating animation
        flower.style.animationDelay = `${index * 2}s`;
        flower.style.animationDuration = `${6 + index * 2}s`;
        
        // Add click interaction
        flower.addEventListener('click', () => {
            createFlowerBurst(flower);
        });
    });
}

function createFlowerBurst(flower) {
    const rect = flower.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.innerHTML = '🌸';
        particle.style.position = 'fixed';
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        particle.style.fontSize = '20px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1000';
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 8;
        const distance = 100;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${x}px, ${y}px) scale(0.5)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => {
            document.body.removeChild(particle);
        };
    }
}
