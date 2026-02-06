// DOM Elements
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const valentineCard = document.getElementById('valentineCard');
const successContainer = document.getElementById('successContainer');
const romanticSong = document.getElementById('romanticSong');
const confettiCanvas = document.getElementById('confettiCanvas');
const floatingHearts = document.getElementById('floatingHearts');
const vinylContainer = document.getElementById('vinylContainer');
const vinylImage = document.getElementById('vinylImage');
const vinylPauseBtn = document.getElementById('vinylPauseBtn');
let isPlaying = true;

// Initialize floating hearts
function createFloatingHearts() {
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💘'];
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 15 + 's';
        heart.style.animationDuration = (15 + Math.random() * 10) + 's';
        heart.style.fontSize = (15 + Math.random() * 20) + 'px';
        floatingHearts.appendChild(heart);
    }
}

// Move NO button away on hover
function moveNoButton() {
    const cardRect = valentineCard.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    
    const maxX = cardRect.width - btnRect.width;
    const maxY = cardRect.height - btnRect.height;
    
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;
    
    noBtn.style.position = 'absolute';
    noBtn.style.left = newX + 'px';
    noBtn.style.top = newY + 'px';
    noBtn.style.transition = 'all 0.3s ease';
}

// Handle YES button click
function handleYes() {
    romanticSong.volume = 0.5;
    romanticSong.play().catch(error => {
        console.log('Audio autoplay blocked:', error);
    });
    
    // Show vinyl record
    vinylContainer.classList.add('active');
    
    valentineCard.style.display = 'none';
    successContainer.style.display = 'block';
    
    startConfetti();
    createCelebrationHearts();
    
    // Save response to server
    saveResponseToServer();
}

// Save response to local server
function saveResponseToServer() {
    fetch('/api/yes', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            response: 'YES',
            timestamp: new Date().toISOString()
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log('Response saved:', data);
    })
    .catch(error => {
        console.log('Failed to save response:', error);
    });
}

// Toggle music play/pause
function toggleMusic() {
    if (isPlaying) {
        romanticSong.pause();
        vinylImage.classList.add('paused');
        vinylPauseBtn.textContent = '▶️';
        isPlaying = false;
    } else {
        romanticSong.play();
        vinylImage.classList.remove('paused');
        vinylPauseBtn.textContent = '⏸️';
        isPlaying = true;
    }
}

// Confetti Celebration
function startConfetti() {
    const ctx = confettiCanvas.getContext('2d');
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    
    const particles = [];
    const colors = ['#e91e63', '#ff5722', '#ffc107', '#4caf50', '#2196f3', '#9c27b0'];
    const shapes = ['❤️', '💕', '💖', '💗', '💓', '💘'];
    
    class Particle {
        constructor() {
            this.x = Math.random() * confettiCanvas.width;
            this.y = -20;
            this.size = Math.random() * 20 + 10;
            this.speedY = Math.random() * 3 + 2;
            this.speedX = Math.random() * 2 - 1;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.shape = shapes[Math.floor(Math.random() * shapes.length)];
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 10 - 5;
            this.opacity = 1;
            this.fadeSpeed = Math.random() * 0.01 + 0.005;
        }
        
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotationSpeed;
            this.opacity -= this.fadeSpeed;
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.font = `${this.size}px Arial`;
            ctx.fillText(this.shape, this.x, this.y);
            ctx.restore();
        }
    }
    
    for (let i = 0; i < 150; i++) {
        setTimeout(() => {
            particles.push(new Particle());
        }, i * 30);
    }
    
    function animate() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        
        for (let i = particles.length - 1; i >= 0; i--) {
            particles[i].update();
            particles[i].draw();
            
            if (particles[i].opacity <= 0 || particles[i].y > confettiCanvas.height + 50) {
                particles.splice(i, 1);
            }
        }
        
        if (particles.length > 0) {
            requestAnimationFrame(animate);
        }
    }
    
    animate();
    
    setTimeout(() => {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }, 8000);
}

// Celebration hearts burst
function createCelebrationHearts() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = ['❤️', '💕', '💖', '💗'][Math.floor(Math.random() * 4)];
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = '100%';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            heart.style.animation = `celebrationHeart ${2 + Math.random() * 2}s ease-out forwards`;
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1000';
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 4000);
        }, i * 100);
    }
}

// Add celebration heart animation
const style = document.createElement('style');
style.textContent = `
    @keyframes celebrationHeart {
        0% {
            transform: translateY(0) scale(0);
            opacity: 1;
        }
        50% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) scale(1.5) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Ripple effect
function createRipple(event, button) {
    const ripple = document.createElement('span');
    ripple.style.cssText = `
        position: absolute;
        background: rgba(255, 255, 255, 0.6);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleEffect 0.6s linear;
        pointer-events: none;
    `;
    
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = event.clientX - rect.left - size / 2 + 'px';
    ripple.style.top = event.clientY - rect.top - size / 2 + 'px';
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

yesBtn.addEventListener('click', createRipple);
noBtn.addEventListener('click', createRipple);

window.addEventListener('resize', () => {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
});

noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});

document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    noBtn.style.position = 'relative';
    noBtn.style.left = 'auto';
    noBtn.style.top = 'auto';
});
