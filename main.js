import anime from 'animejs';

document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
    setupDoaModal();
    setupTakbiran();
});

function setupDoaModal() {
    const doaBtn = document.getElementById('doaBtn');
    const doaModal = document.getElementById('doaModal');
    const doaClose = document.getElementById('doaClose');
    const takbiranAudio = document.getElementById('takbiranAudio');

    // Handle opening the prayer modal and playing audio
    doaBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        doaModal.classList.add('show');
        takbiranAudio.play();
    });

    // Close modal and stop audio when close button is pressed
    doaClose.addEventListener('click', (e) => {
        e.stopPropagation();
        doaModal.classList.remove('show');
        takbiranAudio.pause();
        takbiranAudio.currentTime = 0;
    });

    // Close when user clicks outside the modal
    doaModal.addEventListener('click', (e) => {
        if (e.target === doaModal) {
            doaModal.classList.remove('show');
            takbiranAudio.pause();
            takbiranAudio.currentTime = 0;
        }
    });

    // Allow Escape key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && doaModal.classList.contains('show')) {
            doaModal.classList.remove('show');
            takbiranAudio.pause();
            takbiranAudio.currentTime = 0;
        }
    });
}

function setupTakbiran() {
    const takbiranAudio = document.getElementById('takbiranAudio');
    takbiranAudio.src = 'assets/takbiran.mp3';
}

function initializeAnimations() {
    // Make lanterns float up and down smoothly
    const lanterns = document.querySelectorAll('.lantern');
    lanterns.forEach((lantern, index) => {
        anime({
            targets: lantern,
            translateY: [
                { value: -30, duration: 2500, easing: 'easeInOutSine' },
                { value: 0, duration: 2500, easing: 'easeInOutSine' }
            ],
            loop: true,
            defer: index * 200
        });

        // Add gentle swaying to lanterns
        anime({
            targets: lantern,
            rotate: [
                { value: -2, duration: 2000, easing: 'easeInOutSine' },
                { value: 2, duration: 2000, easing: 'easeInOutSine' },
                { value: -2, duration: 2000, easing: 'easeInOutSine' }
            ],
            loop: true,
            defer: index * 300
        });

        // Make the light inside glow and pulse
        const lanternLight = lantern.querySelector('.lantern-light');
        if (lanternLight) {
            anime({
                targets: lanternLight,
                opacity: [
                    { value: 1, duration: 1500, easing: 'easeInOutQuad' },
                    { value: 0.6, duration: 1500, easing: 'easeInOutQuad' }
                ],
                loop: true,
                defer: index * 400
            });

            anime({
                targets: lanternLight,
                boxShadow: [
                    { value: '0 0 35px rgba(255, 232, 128, 0.8)', duration: 1500 },
                    { value: '0 0 15px rgba(255, 232, 128, 0.4)', duration: 1500 }
                ],
                loop: true,
                defer: index * 400
            });
        }
    });

    // Make stars twinkle across the page
    const stars = document.querySelectorAll('.star');
    stars.forEach((star, index) => {
        anime({
            targets: star,
            opacity: [
                { value: 1, duration: 3000, easing: 'easeInOutQuad' },
                { value: 0.3, duration: 3000, easing: 'easeInOutQuad' }
            ],
            loop: true,
            delay: anime.stagger(300, { start: index * 200 })
        });

        anime({
            targets: star,
            scale: [
                { value: 1, duration: 3000, easing: 'easeInOutQuad' },
                { value: 0.8, duration: 3000, easing: 'easeInOutQuad' }
            ],
            loop: true,
            delay: anime.stagger(300, { start: index * 200 })
        });
    });

    // Animate moons to float gently
    const moons = document.querySelectorAll('.moon');
    moons.forEach((moon, index) => {
        anime({
            targets: moon,
            translateY: [
                { value: -15, duration: 3500, easing: 'easeInOutSine' },
                { value: 0, duration: 3500, easing: 'easeInOutSine' }
            ],
            loop: true,
            delay: index * 400
        });

        anime({
            targets: moon,
            opacity: [
                { value: 1, duration: 2500, easing: 'easeInOutQuad' },
                { value: 0.5, duration: 2500, easing: 'easeInOutQuad' }
            ],
            loop: true,
            delay: index * 500
        });
    });

    // Main greeting text animations
    const subtitle = document.querySelector('.subtitle');
    const mainTitle = document.querySelector('.main-title');
    const decorativeText = document.querySelector('.decorative-text');
    const message = document.querySelector('.message');

    // Fade in and scale subtitle
    anime({
        targets: subtitle,
        opacity: [0, 1],
        scale: [0.8, 1],
        duration: 1200,
        easing: 'easeOutExpo'
    });

    // Fade in and scale main title with stagger
    anime({
        targets: mainTitle,
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 1400,
        delay: 300,
        easing: 'easeOutExpo'
    });

    // Decorative text slide in
    anime({
        targets: decorativeText,
        opacity: [0, 1],
        translateX: [-30, 0],
        duration: 1000,
        delay: 700,
        easing: 'easeOutExpo'
    });

    // Message fade in
    anime({
        targets: message,
        opacity: [0, 1],
        translateY: [15, 0],
        duration: 1000,
        delay: 1000,
        easing: 'easeOutExpo'
    });

    // Continuous subtle title animation
    anime({
        targets: mainTitle,
        translateY: [
            { value: -5, duration: 3000, easing: 'easeInOutSine' },
            { value: 0, duration: 3000, easing: 'easeInOutSine' },
            { value: -5, duration: 3000, easing: 'easeInOutSine' }
        ],
        loop: true,
        delay: 1400
    });

    // Decorative text subtle scaling animation
    anime({
        targets: decorativeText,
        scale: [
            { value: 1, duration: 2500, easing: 'easeInOutSine' },
            { value: 1.05, duration: 2500, easing: 'easeInOutSine' },
            { value: 1, duration: 2500, easing: 'easeInOutSine' }
        ],
        loop: true,
        delay: 700
    });

    // Make clouds drift back and forth with opacity changes
    const clouds = document.querySelectorAll('.cloud');
    clouds.forEach((cloud, index) => {
        anime({
            targets: cloud,
            translateX: [
                { value: 20, duration: 4000, easing: 'easeInOutSine' },
                { value: -20, duration: 4000, easing: 'easeInOutSine' },
                { value: 20, duration: 4000, easing: 'easeInOutSine' }
            ],
            loop: true,
            delay: index * 500
        });

        anime({
            targets: cloud,
            opacity: [
                { value: 0.5, duration: 3000 },
                { value: 0.3, duration: 3000 },
                { value: 0.5, duration: 3000 }
            ],
            loop: true,
            delay: index * 600
        });
    });

    // Add gentle floating motion to the mosque image
    const mosque = document.querySelector('.mosque');
    if (mosque) {
        anime({
            targets: mosque,
            translateY: [
                { value: -10, duration: 4000, easing: 'easeInOutSine' },
                { value: 0, duration: 4000, easing: 'easeInOutSine' }
            ],
            loop: true,
            delay: 500
        });
    }

    // Create sparkle particles for visual depth
    createSparkles();
}

function createSparkles() {
    const background = document.querySelector('.background');
    const sparkleContainer = document.createElement('div');
    sparkleContainer.className = 'sparkles-container';
    sparkleContainer.style.cssText = `
        position: absolute;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 3;
    `;
    background.appendChild(sparkleContainer);

    // Generate floating sparkle particles with fade animations
    for (let i = 0; i < 15; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: #f5d76e;
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: 0;
            box-shadow: 0 0 6px #f5d76e;
        `;
        sparkleContainer.appendChild(sparkle);

        // Each sparkle fades in, floats up, and fades out
        anime({
            targets: sparkle,
            opacity: [
                { value: 0, duration: 500 },
                { value: 1, duration: 800 },
                { value: 0, duration: 800 }
            ],
            translateY: [
                { value: -40, duration: 2100 }
            ],
            loop: true,
            delay: i * 400
        });
    }
}

// Allow users to replay animations by clicking anywhere on the page
document.addEventListener('click', () => {
    anime.set(['.subtitle', '.main-title', '.decorative-text', '.message'], {
        opacity: 0
    });
    
    // Fade and scale in all text elements
    const subtitle = document.querySelector('.subtitle');
    const mainTitle = document.querySelector('.main-title');
    const decorativeText = document.querySelector('.decorative-text');
    const message = document.querySelector('.message');

    anime({
        targets: subtitle,
        opacity: [0, 1],
        scale: [0.8, 1],
        duration: 1200,
        easing: 'easeOutExpo'
    });

    anime({
        targets: mainTitle,
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 1400,
        delay: 300,
        easing: 'easeOutExpo'
    });

    anime({
        targets: decorativeText,
        opacity: [0, 1],
        translateX: [-30, 0],
        duration: 1000,
        delay: 700,
        easing: 'easeOutExpo'
    });

    anime({
        targets: message,
        opacity: [0, 1],
        translateY: [15, 0],
        duration: 1000,
        delay: 1000,
        easing: 'easeOutExpo'
    });
});

console.log('✨ Eid al-Fitr Greeting Website loaded successfully!');
console.log('🎆 Click anywhere to replay the greeting animations');
