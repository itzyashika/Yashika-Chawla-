document.addEventListener('DOMContentLoaded', () => {
    // Spore particle effect
    const particlesContainer = document.getElementById('particles');
    const particleCount = 100;

    for (let i = 0; i < particleCount; i++) {
        createParticle();
    }

    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Randomize particle properties
        const size = Math.random() * 4 + 1; // 1px to 5px
        const posX = Math.random() * 100; // 0% to 100%
        const delay = Math.random() * 10; // 0s to 10s delay
        const duration = Math.random() * 10 + 5; // 5s to 15s duration

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}vw`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;

        particlesContainer.appendChild(particle);

        // Recreate particle when animation ends to keep it looping infinitely
        particle.addEventListener('animationend', () => {
            particle.remove();
            createParticle();
        });
    }

    // Button interaction
    const enterBtn = document.getElementById('enterBtn');
    enterBtn.addEventListener('click', () => {
        // Flicker effect on the whole page before entering
        document.body.style.animation = 'neon-flicker 0.5s 3';
        enterBtn.textContent = 'ENTERING...';
        
        // Simulate a transition after a delay
        setTimeout(() => {
            document.body.style.backgroundColor = 'black';
            document.body.innerHTML = '<div style="height:100vh;display:flex;justify-content:center;align-items:center;color:white;font-family:\'Libre Baskerville\',serif;font-size:2rem;text-shadow:0 0 10px red;text-transform:uppercase;">Welcome to the Upside Down.</div>';
        }, 1500);
    });

    // Random flickering for the title
    const wordMiddle = document.querySelector('.word-middle');
    setInterval(() => {
        if(Math.random() > 0.8) {
            wordMiddle.classList.add('flicker');
            setTimeout(() => {
                wordMiddle.classList.remove('flicker');
            }, 500);
        }
    }, 2000);
});
