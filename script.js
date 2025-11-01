// ===== Confetti Animation =====
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');

// Set canvas size
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Confetti particles
let confettiParticles = [];
let confettiActive = false;

class Confetti {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height;
        this.size = Math.random() * 8 + 5;
        this.speedY = Math.random() * 3 + 2;
        this.speedX = Math.random() * 3 - 1.5;
        this.color = this.randomColor();
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 10 - 5;
    }

    randomColor() {
        const colors = [
            '#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24',
            '#f0932b', '#eb4d4b', '#6c5ce7', '#a29bfe',
            '#fd79a8', '#fdcb6e', '#00b894', '#00cec9'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;

        // Gravity effect
        this.speedY += 0.1;

        // Reset when out of bounds
        if (this.y > canvas.height) {
            this.y = -10;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

// Create confetti
function createConfetti(count = 150) {
    confettiParticles = [];
    for (let i = 0; i < count; i++) {
        confettiParticles.push(new Confetti());
    }
}

// Animate confetti
function animateConfetti() {
    if (!confettiActive) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    confettiParticles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    
    requestAnimationFrame(animateConfetti);
}

// Start confetti
function startConfetti() {
    confettiActive = true;
    createConfetti(150);
    animateConfetti();
    
    // Stop confetti after 3 seconds
    setTimeout(() => {
        confettiActive = false;
        confettiParticles = [];
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 3000);
}

// ===== Fireworks Animation =====
class Firework {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.targetY = Math.random() * canvas.height / 2;
        this.speed = 5;
        this.exploded = false;
        this.particles = [];
        this.color = this.randomColor();
    }

    randomColor() {
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6c5ce7', '#a29bfe'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        if (!this.exploded) {
            this.y -= this.speed;
            if (this.y <= this.targetY) {
                this.explode();
            }
        } else {
            this.particles.forEach(particle => {
                particle.x += particle.vx;
                particle.y += particle.vy;
                particle.vy += 0.1; // Gravity
                particle.alpha -= 0.01;
            });
            this.particles = this.particles.filter(p => p.alpha > 0);
        }
    }

    explode() {
        this.exploded = true;
        for (let i = 0; i < 50; i++) {
            const angle = (Math.PI * 2 * i) / 50;
            const speed = Math.random() * 5 + 2;
            this.particles.push({
                x: this.x,
                y: this.y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                alpha: 1,
                color: this.color
            });
        }
    }

    draw() {
        if (!this.exploded) {
            ctx.beginPath();
            ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        } else {
            this.particles.forEach(particle => {
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, 2, 0, Math.PI * 2);
                ctx.fillStyle = particle.color;
                ctx.globalAlpha = particle.alpha;
                ctx.fill();
                ctx.globalAlpha = 1;
            });
        }
    }

    isDone() {
        return this.exploded && this.particles.length === 0;
    }
}

let fireworks = [];
let fireworksActive = false;

function animateFireworks() {
    if (!fireworksActive) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Add new firework randomly
    if (Math.random() < 0.1) {
        fireworks.push(new Firework());
    }
    
    fireworks.forEach(firework => {
        firework.update();
        firework.draw();
    });
    
    fireworks = fireworks.filter(f => !f.isDone());
    
    requestAnimationFrame(animateFireworks);
}

function startFireworks() {
    fireworksActive = true;
    fireworks = [];
    animateFireworks();
    
    // Stop fireworks after 8 seconds
    setTimeout(() => {
        fireworksActive = false;
        fireworks = [];
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 8000);
}

// ===== Event Listeners =====
document.getElementById('celebrate-btn').addEventListener('click', function() {
    startConfetti();
    playSound('celebration');
    this.classList.add('shake');
    setTimeout(() => this.classList.remove('shake'), 500);
    
    // Add glow effect to title
    document.querySelector('.birthday-title').classList.add('glow');
    setTimeout(() => {
        document.querySelector('.birthday-title').classList.remove('glow');
    }, 3000);
});

// Add event listener after DOM is loaded
window.addEventListener('DOMContentLoaded', function() {
    const fireworksBtn = document.getElementById('fireworks-btn');
    if (fireworksBtn) {
        fireworksBtn.addEventListener('click', function() {
            console.log('Fireworks button clicked!');
            startFireworks();
            playSound('firework');
            this.classList.add('shake');
            setTimeout(() => this.classList.remove('shake'), 500);
        });
    }
});

// ===== Gift Opening Function =====
const giftMessages = {
    1: {
        title: "Adventure Awaits! 🗺️",
        message: "May this year be filled with incredible journeys, new experiences, and unforgettable memories!"
    },
    2: {
        title: "Joy & Laughter! 😄",
        message: "Here's to a year full of happiness, endless smiles, and moments that make your heart sing!"
    },
    3: {
        title: "Dreams Come True! ✨",
        message: "May all your wishes be granted and your dreams become reality. Believe in yourself!"
    }
};

function openGift(giftNumber) {
    // Gift handling for gifts 1-3
    const message = giftMessages[giftNumber];
    document.getElementById('gift-title').textContent = message.title;
    document.getElementById('gift-message').textContent = message.message;
    
    const modal = new bootstrap.Modal(document.getElementById('giftModal'));
    modal.show();
    
    playSound('gift');
    
    // Add zoom animation to the opened gift icon
    const giftIcon = document.querySelector('.gift-opened-icon');
    giftIcon.classList.add('zoom-in');
    setTimeout(() => giftIcon.classList.remove('zoom-in'), 600);
}

// ===== Sound Effects (using Web Audio API) =====
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    if (type === 'celebration') {
        // Happy sound
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
        oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
    } else if (type === 'firework') {
        // Explosion sound
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(100, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(1, audioContext.currentTime + 0.5);
    } else if (type === 'gift') {
        // Gift opening sound
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.setValueAtTime(1200, audioContext.currentTime + 0.1);
    }
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}

// ===== Scroll Animations =====
function handleScroll() {
    const elements = document.querySelectorAll('.gift-card, .bouquet-card, .wish-card, .gif-container');
    
    elements.forEach(element => {
        const position = element.getBoundingClientRect();
        
        // If element is in viewport
        if (position.top < window.innerHeight && position.bottom >= 0) {
            element.classList.add('fade-in');
        }
    });
}

window.addEventListener('scroll', handleScroll);
window.addEventListener('load', handleScroll);

// ===== Resize Canvas =====
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ===== Interactive Hover Effects =====
document.querySelectorAll('.gift-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.05)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ===== Cat Card Interactive Effects =====
document.querySelectorAll('.cat-card').forEach(card => {
    card.addEventListener('click', function() {
        // Add bounce effect
        this.classList.add('shake');
        setTimeout(() => this.classList.remove('shake'), 500);
        
        // Create hearts burst from cat
        for (let i = 0; i < 8; i++) {
            createHeartBurst(this, i);
        }
        
        // Play sound
        playSound('celebration');
        
        // Show cat emoji burst
        const catEmojis = ['😺', '😸', '😻', '🐱', '🐈', '💕', '✨'];
        const randomEmoji = catEmojis[Math.floor(Math.random() * catEmojis.length)];
        
        const emojiElement = document.createElement('div');
        emojiElement.textContent = randomEmoji;
        emojiElement.style.position = 'fixed';
        emojiElement.style.left = this.getBoundingClientRect().left + this.offsetWidth / 2 + 'px';
        emojiElement.style.top = this.getBoundingClientRect().top + 'px';
        emojiElement.style.fontSize = '3rem';
        emojiElement.style.zIndex = '9999';
        emojiElement.style.pointerEvents = 'none';
        emojiElement.style.animation = 'floatUp 2s ease-out forwards';
        
        document.body.appendChild(emojiElement);
        
        setTimeout(() => emojiElement.remove(), 2000);
    });
});

function createHeartBurst(element, index) {
    const heart = document.createElement('div');
    heart.textContent = '💖';
    heart.style.position = 'fixed';
    heart.style.left = element.getBoundingClientRect().left + element.offsetWidth / 2 + 'px';
    heart.style.top = element.getBoundingClientRect().top + element.offsetHeight / 2 + 'px';
    heart.style.fontSize = '1.5rem';
    heart.style.zIndex = '9999';
    heart.style.pointerEvents = 'none';
    
    const angle = (index / 8) * Math.PI * 2;
    const distance = 100;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    
    heart.style.animation = `heartBurst${index} 1s ease-out forwards`;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes heartBurst${index} {
            to {
                transform: translate(${x}px, ${y}px) scale(0);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
        style.remove();
    }, 1000);
}

// Add float up animation for cat emojis
const floatUpStyle = document.createElement('style');
floatUpStyle.textContent = `
    @keyframes floatUp {
        to {
            transform: translateY(-200px) scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(floatUpStyle);

// ===== Auto-start confetti on page load =====
window.addEventListener('load', () => {
    setTimeout(() => {
        startConfetti();
    }, 500);
});

// ===== Cursor Trail Effect =====
const cursorTrail = [];
const trailLength = 20;

document.addEventListener('mousemove', (e) => {
    cursorTrail.push({ x: e.clientX, y: e.clientY, time: Date.now() });
    
    // Keep trail length limited
    if (cursorTrail.length > trailLength) {
        cursorTrail.shift();
    }
});

function drawCursorTrail() {
    const now = Date.now();
    
    cursorTrail.forEach((point, index) => {
        const age = now - point.time;
        if (age < 500) { // Trail lasts 500ms
            const opacity = 1 - (age / 500);
            const size = 5 * (1 - index / trailLength);
            
            ctx.beginPath();
            ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 107, 107, ${opacity * 0.5})`;
            ctx.fill();
        }
    });
    
    requestAnimationFrame(drawCursorTrail);
}

// Start cursor trail
drawCursorTrail();

// ===== Random Emoji Rain =====
function createEmojiRain() {
    const emojis = ['🎉', '🎊', '🎈', '🎁', '⭐', '✨', '💖', '🌟'];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    
    const emojiElement = document.createElement('div');
    emojiElement.textContent = emoji;
    emojiElement.style.position = 'fixed';
    emojiElement.style.left = Math.random() * 100 + '%';
    emojiElement.style.top = '-50px';
    emojiElement.style.fontSize = '2rem';
    emojiElement.style.zIndex = '9998';
    emojiElement.style.pointerEvents = 'none';
    emojiElement.style.animation = 'float-down 3s linear';
    
    document.body.appendChild(emojiElement);
    
    setTimeout(() => {
        emojiElement.remove();
    }, 3000);
}

// Add CSS for float-down animation
const style = document.createElement('style');
style.textContent = `
    @keyframes float-down {
        to {
            transform: translateY(${window.innerHeight + 100}px) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Trigger emoji rain periodically
setInterval(() => {
    if (Math.random() < 0.3) {
        createEmojiRain();
    }
}, 2000);

// ===== Party Emoji Click Effect =====
document.querySelectorAll('.party-emoji').forEach(emoji => {
    emoji.addEventListener('click', function() {
        this.style.transform = 'scale(1.5) rotate(360deg)';
        setTimeout(() => {
            this.style.transform = 'scale(1) rotate(0deg)';
        }, 500);
        
        playSound('celebration');
        
        // Create burst effect
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const spark = document.createElement('div');
                spark.textContent = '✨';
                spark.style.position = 'fixed';
                spark.style.left = this.getBoundingClientRect().left + 'px';
                spark.style.top = this.getBoundingClientRect().top + 'px';
                spark.style.fontSize = '1.5rem';
                spark.style.zIndex = '9999';
                spark.style.pointerEvents = 'none';
                spark.style.animation = 'sparkBurst 1s ease-out';
                
                document.body.appendChild(spark);
                
                setTimeout(() => spark.remove(), 1000);
            }, i * 100);
        }
    });
});

// Add spark burst animation
const sparkStyle = document.createElement('style');
sparkStyle.textContent = `
    @keyframes sparkBurst {
        to {
            transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(sparkStyle);

// ===== Birthday Countdown (Optional) =====
function updateCountdown() {
    const now = new Date();
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    
    const diff = midnight - now;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    // You can display this somewhere if needed
    console.log(`Time remaining today: ${hours}h ${minutes}m ${seconds}s`);
}

setInterval(updateCountdown, 1000);

// ===== Add shimmer effect to gifts periodically =====
setInterval(() => {
    const gifts = document.querySelectorAll('.gift-icon');
    const randomGift = gifts[Math.floor(Math.random() * gifts.length)];
    
    if (randomGift) {
        randomGift.style.filter = 'brightness(1.5) drop-shadow(0 0 10px gold)';
        setTimeout(() => {
            randomGift.style.filter = 'none';
        }, 1000);
    }
}, 3000);

// ===== Console Message =====
console.log('%c🎉 Happy Birthday! 🎂', 'font-size: 30px; color: #ff6b6b; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);');
console.log('%cHave an amazing day filled with joy and celebration! 🎈', 'font-size: 16px; color: #764ba2;');

