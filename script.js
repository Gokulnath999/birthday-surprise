document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const scanner = document.getElementById('start-scan');
    const progress = document.getElementById('progress');
    const scannerOverlay = document.getElementById('scanner-overlay');
    const mainContent = document.getElementById('main-content');
    const logsContainer = document.getElementById('scanner-logs');
    
    // --- Custom Cursor ---
    const cursor = document.createElement('div');
    cursor.id = 'custom-cursor';
    document.body.appendChild(cursor);

    const cursorGlow = document.createElement('div');
    cursorGlow.id = 'cursor-glow';
    document.body.appendChild(cursorGlow);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    });

    document.addEventListener('mousedown', () => {
        cursor.style.transform = 'scale(0.8)';
    });

    document.addEventListener('mouseup', () => {
        cursor.style.transform = 'scale(1)';
    });

    // --- Scanner Logic ---
    let scanInterval;
    let scanProgress = 0;
    let holdActive = false;
    let logIndex = 0;

    const logs = [
        "Initializing Biometric Protocol v2.0...",
        "Scanning thumbprint pattern...",
        "Matching with authorized database...",
        "Verification in progress...",
        "Bypassing neural encryption...",
        "Access granted. Welcome, Priyanka."
    ];

    const logTriggerPoints = [10, 30, 50, 70, 85, 95];

    const addLog = (text) => {
        const entry = document.createElement('div');
        entry.className = 'log-entry';
        entry.textContent = `> ${text}`;
        logsContainer.appendChild(entry);
        logsContainer.scrollTop = logsContainer.scrollHeight;
    };

    const startHold = () => {
        if (holdActive || scanner.classList.contains('unlocked')) return;
        holdActive = true;
        scanner.classList.add('scanning');
        addLog("Biometric link established...");
        
        scanInterval = setInterval(() => {
            if (!holdActive) return;
            
            scanProgress += 1;
            progress.style.width = `${scanProgress}%`;
            
            if (logIndex < logTriggerPoints.length && scanProgress >= logTriggerPoints[logIndex]) {
                addLog(logs[logIndex]);
                logIndex++;
            }

            if (scanProgress >= 100) {
                stopHold();
                scanner.classList.add('unlocked');
                completeScan();
            }
        }, 50); // 5 seconds
    };

    const stopHold = () => {
        holdActive = false;
        if (scanProgress < 100) {
            scanner.classList.remove('scanning');
            clearInterval(scanInterval);
            addLog("Authentication interrupted.");
        } else {
            clearInterval(scanInterval);
        }
    };

    scanner.addEventListener('mousedown', startHold);
    scanner.addEventListener('mouseup', stopHold);
    scanner.addEventListener('mouseleave', stopHold);
    
    scanner.addEventListener('touchstart', (e) => {
        e.preventDefault();
        startHold();
    });
    scanner.addEventListener('touchend', stopHold);

    const completeScan = () => {
        scannerOverlay.style.opacity = '0';
        scannerOverlay.style.transform = 'scale(1.1)';
        
        setTimeout(() => {
            scannerOverlay.classList.add('hidden');
            mainContent.classList.remove('hidden');
            setTimeout(() => {
                mainContent.classList.add('active');
                initMainAnimations();
            }, 100);
        }, 1500);
    };

    // --- Particle System ---
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];

    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.opacity = Math.random() * 0.5 + 0.1;
            this.color = Math.random() > 0.5 ? '#8a2be2' : '#ffcf40';
            this.twinkle = Math.random() * 0.05;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.opacity += this.twinkle;

            if (this.opacity > 0.8 || this.opacity < 0.1) {
                this.twinkle *= -1;
            }

            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.opacity;
            ctx.fill();
            
            // Add a glow
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color;
            ctx.globalAlpha = 1;
            ctx.shadowBlur = 0;
        }
    }

    const initParticles = () => {
        particles = [];
        const count = window.innerWidth < 768 ? 30 : 60;
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    };

    const animateParticles = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    };

    initParticles();
    animateParticles();

    // --- Reveal Logic ---
    const initMainAnimations = () => {
        const dateSection = document.querySelector('.birthday-date');
        setTimeout(() => dateSection.classList.add('active'), 500);

        const greetings = {
            en: document.querySelector('.lang-en'),
            ta: document.querySelector('.lang-ta'),
            te: document.querySelector('.lang-te')
        };
        
        let langIndex = 0;
        const langs = ['en', 'ta', 'te'];

        const cycleLanguages = () => {
            const nextIndex = (langIndex + 1) % langs.length;
            const currentEl = greetings[langs[langIndex]];
            const nextEl = greetings[langs[nextIndex]];

            currentEl.style.opacity = '0';
            currentEl.style.transform = 'translateY(-20px)';
            
            setTimeout(() => {
                currentEl.classList.add('hidden');
                nextEl.classList.remove('hidden');
                nextEl.style.opacity = '0';
                nextEl.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    nextEl.style.opacity = '1';
                    nextEl.style.transform = 'translateY(0)';
                    nextEl.classList.add('active');
                }, 50);
            }, 800);

            langIndex = nextIndex;
        };

        const heroSubtitle = document.querySelector('.subtitle');
        const heroTitle = document.querySelector('.hero h1');
        
        setTimeout(() => {
            heroTitle.classList.add('active');
            setInterval(cycleLanguages, 6000);
        }, 1200);
        
        setTimeout(() => heroSubtitle.classList.add('active'), 2000);

        const observerOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -100px 0px"
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
    };
});


