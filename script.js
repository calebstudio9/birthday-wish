// Initialize background animations
function initializeBackgroundAnimations() {
    createHearts();
    createBalloons();
    createStars();
    createBlobs();
    createParticles();
    createClouds();
}

// Create floating hearts
function createHearts() {
    const container = document.getElementById('hearts');
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💓'];

    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 15 + 's';
        heart.style.animationDuration = (15 + Math.random() * 10) + 's';
        container.appendChild(heart);
    }
}

// Create floating balloons
function createBalloons() {
    const container = document.getElementById('balloons');
    const colors = ['#FF4F8B', '#A855F7', '#FFD1E4', '#FFFFFF'];

    for (let i = 0; i < 5; i++) {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        balloon.style.left = Math.random() * 100 + '%';
        balloon.style.background = colors[Math.floor(Math.random() * colors.length)];
        balloon.style.animationDelay = Math.random() * 25 + 's';
        balloon.style.animationDuration = (25 + Math.random() * 15) + 's';
        container.appendChild(balloon);
    }
}

// Create glowing stars
function createStars() {
    const container = document.getElementById('stars');

    for (let i = 0; i < 25; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (3 + Math.random() * 2) + 's';
        container.appendChild(star);
    }
}

// Create blurred gradient blobs
function createBlobs() {
    const container = document.getElementById('blobs');
    const colors = ['#FF4F8B', '#A855F7', '#2D1457', '#24134A'];

    for (let i = 0; i < 3; i++) {
        const blob = document.createElement('div');
        blob.className = 'blob';
        blob.style.left = Math.random() * 100 + '%';
        blob.style.top = Math.random() * 100 + '%';
        blob.style.width = (200 + Math.random() * 300) + 'px';
        blob.style.height = (200 + Math.random() * 300) + 'px';
        blob.style.background = colors[Math.floor(Math.random() * colors.length)];
        blob.style.animationDelay = Math.random() * 30 + 's';
        blob.style.animationDuration = (30 + Math.random() * 20) + 's';
        container.appendChild(blob);
    }
}

// Create subtle particles
function createParticles() {
    const container = document.getElementById('particles');

    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (20 + Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}

// Create floating clouds
function createClouds() {
    const container = document.getElementById('clouds');

    for (let i = 0; i < 2; i++) {
        const cloud = document.createElement('div');
        cloud.className = 'cloud';
        cloud.style.width = (200 + Math.random() * 200) + 'px';
        cloud.style.height = (60 + Math.random() * 40) + 'px';
        cloud.style.left = Math.random() * 100 + '%';
        cloud.style.animationDelay = Math.random() * 40 + 's';
        cloud.style.animationDuration = (40 + Math.random() * 20) + 's';
        container.appendChild(cloud);
    }
}

// Page navigation with Framer Motion-style transitions
function goToPage(pageId) {
    const pages = document.querySelectorAll('.page');
    const targetPage = document.getElementById(pageId);
    
    if (!targetPage) return;
    
    // Check if this is a question page transition
    const isQuestionPage = targetPage.classList.contains('question-page');
    const currentPage = document.querySelector('.page.active');
    const isCurrentQuestionPage = currentPage && currentPage.classList.contains('question-page');
    
    if (isQuestionPage && isCurrentQuestionPage) {
        // Use horizontal slide for question-to-question transitions
        slideToQuestion(currentPage, targetPage);
    } else {
        // Use fade/slide for other transitions
        fadeTransition(currentPage, targetPage, pageId);
    }
}

// Horizontal slide transition for questions (Framer Motion AnimatePresence style)
function slideToQuestion(currentPage, targetPage) {
    if (!currentPage || !targetPage) return;

    // Get current and target question numbers
    const currentNum = parseInt(currentPage.dataset.question) || 0;
    const targetNum = parseInt(targetPage.dataset.question) || 0;
    const direction = targetNum > currentNum ? 'left' : 'right';

    // Slide out current page
    currentPage.classList.add(direction === 'left' ? 'slide-out-left' : 'slide-out-right');
    currentPage.classList.remove('active');

    // Prepare target page for slide in
    targetPage.classList.add(direction === 'left' ? 'slide-in-right' : 'slide-in-left');
    targetPage.classList.add('active');

    // Trigger reflow
    targetPage.offsetHeight;

    // Animate target page in immediately
    requestAnimationFrame(() => {
        targetPage.classList.remove('slide-in-right', 'slide-in-left');
    });

    // Clean up current page after animation
    setTimeout(() => {
        currentPage.classList.remove('slide-out-left', 'slide-out-right');
    }, 300);
}

// Standard fade transition for non-question pages
function fadeTransition(currentPage, targetPage, pageId) {
    if (currentPage) {
        currentPage.style.opacity = '0';
        currentPage.style.transform = 'translateY(-20px)';
        currentPage.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

        setTimeout(() => {
            currentPage.classList.remove('active');
            currentPage.style.opacity = '';
            currentPage.style.transform = '';
        }, 300);
    }

    setTimeout(() => {
        targetPage.classList.add('active');
        targetPage.style.opacity = '0';
        targetPage.style.transform = 'translateY(20px)';

        // Trigger reflow
        targetPage.offsetHeight;

        targetPage.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        targetPage.style.opacity = '1';
        targetPage.style.transform = 'translateY(0)';

        setTimeout(() => {
            targetPage.style.opacity = '';
            targetPage.style.transform = '';
            targetPage.style.transition = '';
        }, 300);

        // Special handling for loading page
        if (pageId === 'page-loading') {
            setTimeout(() => {
                goToPage('page-birthday');
            }, 3000);
        }

        // Trigger birthday reveal animation on birthday page
        if (pageId === 'page-birthday') {
            addBirthdayBalloons();
            playBirthdayMusic();
            startBirthdayReveal();
        }

        // Trigger end page effects
        if (pageId === 'page-end') {
            addEndPageHearts();
            addWarmLights();
        }

        // Trigger gallery animations
        if (pageId === 'page-gallery') {
            setTimeout(() => {
                animateGalleryCards();
            }, 500);
        }

        // Reset ALL question buttons globally to prevent stuck states
        const allQuestionButtons = document.querySelectorAll('.btn-answer');
        allQuestionButtons.forEach(btn => {
            btn.style.pointerEvents = 'auto';
            btn.style.background = 'rgba(255, 255, 255, 0.1)';
            btn.style.transform = 'scale(1)';
            btn.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
            btn.style.transition = 'all 0.3s ease';
            const ripples = btn.querySelectorAll('span');
            ripples.forEach(ripple => ripple.remove());
        });

        // Pause music when leaving birthday page
        if (currentPage && currentPage.id === 'page-birthday') {
            pauseBirthdayMusic();
        }
    }, currentPage ? 300 : 0);
}

// Update progress glow position
function updateProgressGlow(page) {
    const progressFill = page.querySelector('.progress-fill');
    const progressGlow = page.querySelector('.progress-glow');
    
    if (progressFill && progressGlow) {
        const width = progressFill.style.width;
        progressGlow.style.right = `calc(100% - ${width})`;
    }
}

// Handle answer selection with animation
function selectAnswer(button, nextPageId) {
    const currentPage = document.querySelector('.page.active');
    const buttons = currentPage.querySelectorAll('.btn-answer');
    const questionNumber = currentPage.dataset.question;
    const answerText = button.textContent;
    
    // Save answer to Local Storage
    saveAnswer(questionNumber, answerText);
    
    // Disable all buttons immediately
    buttons.forEach(btn => {
        btn.style.pointerEvents = 'none';
        btn.style.transition = 'all 0.3s ease';
    });
    
    // Add selected state to clicked button
    button.style.background = 'linear-gradient(135deg, var(--primary-pink) 0%, var(--accent-purple) 100%)';
    button.style.transform = 'scale(0.95)';
    button.style.boxShadow = '0 0 30px rgba(255, 79, 139, 0.6)';
    
    // Add ripple effect
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    const ripple = document.createElement('span');
    ripple.style.position = 'absolute';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.width = '0';
    ripple.style.height = '0';
    ripple.style.background = 'rgba(255, 255, 255, 0.5)';
    ripple.style.borderRadius = '50%';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.animation = 'ripple 0.5s ease-out';
    ripple.style.pointerEvents = 'none';
    
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 500);
    
    // Reset buttons before navigating
    setTimeout(() => {
        buttons.forEach(btn => {
            btn.style.pointerEvents = 'auto';
            btn.style.background = 'rgba(255, 255, 255, 0.1)';
            btn.style.transform = 'scale(1)';
            btn.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
        });
        goToPage(nextPageId);
    }, 400);
}

// Save answer to Local Storage
function saveAnswer(questionNumber, answer) {
    const answers = JSON.parse(localStorage.getItem('quizAnswers')) || {};
    answers[`question${questionNumber}`] = answer;
    localStorage.setItem('quizAnswers', JSON.stringify(answers));
    console.log('Answer saved:', answer);
}

// Get all answers from Local Storage
function getAnswers() {
    return JSON.parse(localStorage.getItem('quizAnswers')) || {};
}

// Clear all answers from Local Storage
function clearAnswers() {
    localStorage.removeItem('quizAnswers');
    console.log('All answers cleared');
}

// Animate question elements on page load
function animateQuestionElements() {
    const currentPage = document.querySelector('.page.active');
    if (!currentPage || !currentPage.classList.contains('question-page')) return;
    
    const questionCard = currentPage.querySelector('.question-card');
    const buttons = currentPage.querySelectorAll('.btn-answer');
    
    // Reset button styles completely
    buttons.forEach(btn => {
        // Force reset to default values
        btn.style.pointerEvents = 'auto';
        btn.style.background = 'rgba(255, 255, 255, 0.1)';
        btn.style.transform = 'scale(1)';
        btn.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
        btn.style.transition = 'all 0.3s ease';
        
        // Remove any ripple elements
        const ripples = btn.querySelectorAll('span');
        ripples.forEach(ripple => ripple.remove());
    });
}

// Trigger confetti celebration
function triggerConfetti() {
    const duration = 5000;
    const animationEnd = Date.now() + duration;
    const defaults = {
        startVelocity: 30,
        spread: 360,
        ticks: 60,
        gravity: 0,
        colors: ['#FF4F8B', '#A855F7', '#FFD1E4', '#FFFFFF']
    };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        
        confetti(Object.assign({}, defaults, { 
            particleCount, 
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } 
        }));
        confetti(Object.assign({}, defaults, { 
            particleCount, 
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } 
        }));
    }, 250);
}

// Typewriter effect for birthday message
function typeWriter(text, elementId, speed = 50) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    element.textContent = '';
    let i = 0;
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Birthday page reveal animation sequence
function startBirthdayReveal() {
    const birthdayTitle = document.getElementById('birthdayTitle');
    const typewriterText = document.getElementById('typewriter-text');
    const revealBtn = document.getElementById('birthdayRevealBtn');
    
    const birthdayMessage = `# 🎉 Happy Birthday, Princess! 🎂💖

Hey Princess,

**Making it through this little surprise means you've reached the most important part.** 😊

Happy Birthday to one of the most amazing people I know! 🥳

I'm so grateful to have you as my best friend. Thank you for all the laughter, support, and wonderful memories we've shared. Your kindness and beautiful spirit make life brighter for the people around you.

As you celebrate today, I pray that this new year brings you happiness, good health, success, and countless blessings. May all your dreams come true, and may you always have a reason to smile.

Never stop believing in yourself—you have so much greatness ahead of you.

Enjoy your special day, make beautiful memories, and remember that you are truly appreciated.

**Happy Birthday once again, Princess!** ❤️🎈`;
    
    // Reset all elements
    birthdayTitle.style.animation = 'none';
    birthdayTitle.offsetHeight; // Trigger reflow
    birthdayTitle.style.animation = 'birthdayTitleReveal 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards, headingGlow 3s ease-in-out infinite';
    
    typewriterText.classList.remove('visible');
    typewriterText.textContent = '';
    revealBtn.classList.remove('visible');
    
    // Initial confetti burst
    setTimeout(() => {
        triggerConfetti();
    }, 500);
    
    // Start typewriter after heading appears
    setTimeout(() => {
        typewriterText.classList.add('visible');
        typeWriter(birthdayMessage, 'typewriter-text', 25);
    }, 1200);
    
    // Continue lighter confetti bursts during typing
    let confettiInterval = setInterval(() => {
        const defaults = {
            startVelocity: 20,
            spread: 180,
            particleCount: 30,
            gravity: 0.5,
            colors: ['#FF4F8B', '#A855F7', '#FFD1E4', '#FFFFFF']
        };
        confetti(Object.assign({}, defaults, { origin: { x: Math.random(), y: Math.random() - 0.2 } }));
    }, 2500);
    
    // Stop confetti after typing finishes (approximately 5 seconds)
    setTimeout(() => {
        clearInterval(confettiInterval);
    }, 6500);
    
    // Show reveal button after typing finishes
    setTimeout(() => {
        revealBtn.classList.add('visible');
    }, 6800);
}

// Music control
let isMusicPlaying = false;
let savedPlaybackTime = 0;
const birthdayMusic = document.getElementById('birthdayMusic');

function toggleMusic() {
    const musicIcon = document.getElementById('musicIcon');

    if (isMusicPlaying) {
        savedPlaybackTime = birthdayMusic.currentTime;
        birthdayMusic.pause();
        musicIcon.textContent = '🔇';
        isMusicPlaying = false;
    } else {
        birthdayMusic.currentTime = savedPlaybackTime;
        birthdayMusic.play().catch(e => console.log('Audio play failed:', e));
        musicIcon.textContent = '🔊';
        isMusicPlaying = true;
    }
}

// Auto-play music when entering birthday page
function playBirthdayMusic() {
    if (savedPlaybackTime > 0) {
        birthdayMusic.currentTime = savedPlaybackTime;
    }
    birthdayMusic.play().then(() => {
        isMusicPlaying = true;
        document.getElementById('musicIcon').textContent = '🔊';
    }).catch(e => {
        console.log('Audio play failed:', e);
        // Try to load and play again
        birthdayMusic.load();
        birthdayMusic.play().then(() => {
            isMusicPlaying = true;
            document.getElementById('musicIcon').textContent = '🔊';
        }).catch(err => console.log('Audio play retry failed:', err));
    });
}

// Save playback time when leaving birthday page
function pauseBirthdayMusic() {
    if (isMusicPlaying) {
        savedPlaybackTime = birthdayMusic.currentTime;
        birthdayMusic.pause();
        isMusicPlaying = false;
        document.getElementById('musicIcon').textContent = '🔇';
    }
}

// Add extra balloons for birthday page
function addBirthdayBalloons() {
    const container = document.getElementById('balloons');
    const colors = ['#FF4F8B', '#A855F7', '#FFD1E4', '#FFFFFF', '#FFD700'];

    for (let i = 0; i < 8; i++) {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        balloon.style.left = Math.random() * 100 + '%';
        balloon.style.background = colors[Math.floor(Math.random() * colors.length)];
        balloon.style.animationDelay = Math.random() * 20 + 's';
        balloon.style.animationDuration = (20 + Math.random() * 10) + 's';
        balloon.style.width = (25 + Math.random() * 20) + 'px';
        balloon.style.height = (35 + Math.random() * 25) + 'px';
        container.appendChild(balloon);
    }
}

// Add enhanced hearts for end page
function addEndPageHearts() {
    const container = document.getElementById('hearts');

    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = '❤️';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 8 + 's';
        heart.style.animationDuration = (8 + Math.random() * 5) + 's';
        container.appendChild(heart);
    }
}

// Add warm glowing lights for end page
function addWarmLights() {
    const container = document.getElementById('blobs');

    for (let i = 0; i < 4; i++) {
        const light = document.createElement('div');
        light.className = 'warm-light';
        light.style.left = Math.random() * 100 + '%';
        light.style.top = Math.random() * 100 + '%';
        light.style.animationDelay = Math.random() * 4 + 's';
        light.style.animationDuration = (4 + Math.random() * 2) + 's';
        container.appendChild(light);
    }
}

// Animate gallery cards sequentially
function animateGalleryCards() {
    const cards = document.querySelectorAll('.memory-card');
    const continueBtn = document.getElementById('galleryContinueBtn');
    
    // Reset cards to initial state
    cards.forEach(card => {
        card.classList.remove('visible');
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9) translateY(30px)';
    });
    
    // Hide continue button initially
    if (continueBtn) {
        continueBtn.classList.remove('visible');
    }
    
    // Animate cards with staggered delay
    cards.forEach((card, index) => {
        const delay = index * 400; // 400ms delay between each card
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'scale(1) translateY(0)';
            
            // Show caption after card appears
            setTimeout(() => {
                card.classList.add('visible');
            }, 300);
            
            // Show continue button after last card
            if (index === cards.length - 1) {
                setTimeout(() => {
                    if (continueBtn) {
                        continueBtn.classList.add('visible');
                    }
                }, 1000);
            }
        }, delay);
    });
}

// Add ripple effect to buttons
function addRippleEffect() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-option');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.width = '0';
            ripple.style.height = '0';
            ripple.style.background = 'rgba(255, 255, 255, 0.5)';
            ripple.style.borderRadius = '50%';
            ripple.style.transform = 'translate(-50%, -50%)';
            ripple.style.animation = 'ripple 0.6s ease-out';
            ripple.style.pointerEvents = 'none';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// Add CSS for ripple animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            width: 300px;
            height: 300px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    initializeBackgroundAnimations();
    addRippleEffect();
    goToPage('page-welcome');
});
