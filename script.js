document.addEventListener('DOMContentLoaded', () => {
    // --- Audio Logic ---
    const bgm = document.getElementById('bgm');
    const startBtn = document.getElementById('start-btn');

    startBtn.addEventListener('click', () => {
        // Try to play audio. NOTE: User must interact with document first, which this click satisfies.
        bgm.volume = 0.5;
        bgm.play().catch(e => console.log("Audio play failed (file might be missing):", e));

        // Scroll to next section
        document.getElementById('s2').scrollIntoView({ behavior: 'smooth' });
    });

    // --- Lock Screen Logic ---
    const lockScreen = document.getElementById('lock-screen');
    const lockInput = document.getElementById('lock-input');
    const unlockBtn = document.getElementById('unlock-btn');
    const lockError = document.getElementById('lock-error');
    const mainContainer = document.querySelector('.container');

    // Check for "unlock=true" (returning from Angry page)
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('unlock') === 'true') {
        lockScreen.style.display = 'none';
        mainContainer.classList.remove('hidden-initially');
        mainContainer.style.filter = 'none';
        mainContainer.style.pointerEvents = 'auto';
    }

    function checkPass() {
        const input = lockInput.value.toLowerCase().trim();
        // Check for variations of Sep 8 AND 2025
        const dateCorrect = (input.includes('sep') && input.includes('8')) ||
            (input.includes('09') && input.includes('08')) ||
            (input.includes('9') && input.includes('8'));

        const yearCorrect = input.includes('2025');

        if (dateCorrect && yearCorrect) {

            // Success
            lockScreen.style.opacity = '0';
            setTimeout(() => {
                lockScreen.style.display = 'none';
                mainContainer.classList.remove('hidden-initially');
                mainContainer.style.filter = 'none';
                mainContainer.style.pointerEvents = 'auto';
                // Force scroll to top (Start of journey)
                window.scrollTo(0, 0);
            }, 500);
        } else {
            // Fail
            lockError.classList.remove('hidden');
            lockInput.style.borderColor = 'red';
            lockInput.classList.add('shake');
            setTimeout(() => lockInput.classList.remove('shake'), 500);
        }
    }

    unlockBtn.addEventListener('click', checkPass);
    lockInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkPass();
    });

    // --- Intersection Observer for Animations ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Specific logic for Letter Section
                if (entry.target.id === 's4' || entry.target.closest('#s4')) {
                    startTypewriter();
                }
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));
    observer.observe(document.getElementById('s4')); // Observe section 4 for typewriter

    // --- Polaroid Gallery Logic ---
    window.nextPhoto = function (el) {
        // Animate off screen
        el.style.transform = 'translateY(-100vh) rotate(45deg)';
        el.style.opacity = '0';

        // Disable clicks after animation
        setTimeout(() => {
            el.style.display = 'none';
        }, 500);
    };

    // --- Typewriter Effect ---
    const message = "My Dearest,\n\nWhen we first met, I didn't know how important you would become to me. We started as friends, but you quickly became my favorite person.\n\nEven when we weren't that close yet, you always kept me by your side. When I felt like nobody else remembered me, you never forgot. That was the moment I first felt truly special, and I knew right then that I wanted to protect you.\n\nAs we got closer, I started falling for you before I even realized it. I was so scared to say anything because—you know 😅—I was terrified of ruining our friendship. But I couldn't stop my heart from choosing you.\n\nLooking back, everything was so worthwhile—from our first date when you gave me that flower, to our first trip to the Taj Mahal. I truly loved every moment of those few days we got to stay together.\n\nYou have brought so much color into my world. You are the most precious and beautiful part of me. Every laugh we share means everything, and I want to be with you forever.\n\nI just wanted to ask you one thing...";
    const typewriterElement = document.getElementById('typewriter');
    let hasTyped = false;

    function startTypewriter() {
        if (hasTyped) return;
        hasTyped = true;

        let i = 0;
        typewriterElement.innerHTML = ''; // sensitive to re-runs

        function type() {
            if (i < message.length) {
                typewriterElement.innerHTML += message.charAt(i) === '\n' ? '<br>' : message.charAt(i);
                i++;
                setTimeout(type, 50);
            }
        }
        type();
    }

    // --- Question Logic (Yes/No Buttons) ---
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');
    const questionContainer = document.getElementById('question-container');
    const successContainer = document.getElementById('success-container');

    // 'No' Button Redirect Logic
    noBtn.addEventListener('click', () => {
        window.location.href = 'angry.html';
    });

    // 'Yes' Button Celebration
    yesBtn.addEventListener('click', () => {
        // Fire confetti
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#FF6B6B', '#FFD1DC', '#FFF']
        });


        // Hide buttons, show success
        questionContainer.style.display = 'none';
        successContainer.classList.remove('hidden');

        // Reveal WhatsApp button after 3 seconds
        setTimeout(() => {
            const waBtn = document.getElementById('whatsapp-btn');
            waBtn.classList.remove('hidden');
            waBtn.classList.add('fade-in-up');
            // Allow browser to register 'fade-in-up' (opacity 0) before adding 'visible'
            requestAnimationFrame(() => {
                waBtn.classList.add('visible');
            });
        }, 3000);

        // Continuous Fireworks
        let duration = 5 * 1000;
        let animationEnd = Date.now() + duration;
        let defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function random(min, max) {
            return Math.random() * (max - min) + min;
        }

        let interval = setInterval(function () {
            let timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            let particleCount = 50 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
    });

    // --- Days Together Counter ---
    const startDate = new Date('2025-09-08'); // Sep 8, 2025
    const today = new Date();
    const timeDiff = today - startDate;
    const daysDiff = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

    // Animate the number
    const counterElement = document.getElementById('days-count');
    if (counterElement) {
        let currentCount = 0;
        const targetCount = daysDiff > 0 ? daysDiff : 0; // Prevent negative if testing
        const step = Math.ceil(targetCount / 50); // Speed of count

        function updateCounter() {
            currentCount += step;
            if (currentCount >= targetCount) {
                counterElement.textContent = targetCount + " Days";
            } else {
                counterElement.textContent = currentCount + " Days";
                requestAnimationFrame(updateCounter);
            }
        }
        updateCounter();
    }
});

// --- Wrapper for Confetti (Heart Rain) ---
function rainHearts() {
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#FFC0CB', '#FF69B4', '#FF1493'],
            shapes: ['heart']
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#FFC0CB', '#FF69B4', '#FF1493'],
            shapes: ['heart']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

// --- Animated Tab Title ---
let titleIndex = 0;
const titles = ["For Tanushri ❤️", "I Love You 💖", "Forever & Always ✨", "My Valentine 🌹"];

function animateTitle() {
    document.title = titles[titleIndex];
    titleIndex = (titleIndex + 1) % titles.length;
}

setInterval(animateTitle, 2000); // Change every 2 seconds

// --- Reason Generator ---
const reasons = [
    "Because you're the best ❤️",
    "Because you're the sweetest 🍬",
    "Because you make my day ☀️",
    "Because your existence itself makes me a better person ✨",
    "Because you always support me 🤝",
    "Because of your smile 😊",
    "Because you're sooooo prettyyy 😍",
    "Because you care 🥺",
    "Becauseeee I'm Yourssss 🔒",
    "Because you're my princesss 👑",
    "Because you're my sun 🌞"
];

function showReason() {
    const display = document.getElementById('reason-display');
    const randomIndex = Math.floor(Math.random() * reasons.length);

    // Animate out
    display.style.opacity = 0;

    setTimeout(() => {
        display.textContent = reasons[randomIndex];
        // Animate in
        display.style.opacity = 1;
        display.style.transform = "translateY(0)";
    }, 300);
}
