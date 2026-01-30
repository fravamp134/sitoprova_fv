document.addEventListener('DOMContentLoaded', () => {
    
    /* --- Loading Screen Logic --- */
    const loadingScreen = document.getElementById('loading-screen');
    const mainContent = document.getElementById('main-content');
    const progressBar = document.getElementById('progress-bar');
    const progressContainer = document.getElementById('progress-container');
    const progressPercentage = document.getElementById('progress-percentage');
    const loadingText = document.getElementById('loading-text');
    
    let progress = 0;
    let loadingInterval;
    
    const loadingMessages = [
        "Inizializzazione protocolli...",
        "Analisi rete neurale...",
        "Caricamento memoria collettiva...",
        "Sincronizzazione dati biometrici...",
        "Accesso al database globale...",
        "Decrittazione in corso...",
        "Quasi pronto..."
    ];

    function updateLoadingText(prog) {
        // Change text based on progress chunks
        const index = Math.min(Math.floor((prog / 100) * loadingMessages.length), loadingMessages.length - 1);
        loadingText.textContent = loadingMessages[index];
    }

    // Simulate loading
    function updateProgress() {
        if (progress < 100) {
            // Random increment between 0.2 and 1.5 for smoother/slower feel
            progress += Math.random() * 1.3 + 0.2;
            if (progress > 100) progress = 100;
            
            progressBar.style.width = `${progress}%`;
            progressPercentage.textContent = `${Math.round(progress)}%`;
            updateLoadingText(progress);

        } else {
            clearInterval(loadingInterval);
            finishLoading();
        }
    }

    loadingInterval = setInterval(updateProgress, 50);

    // Interactive: Click to speed up
    progressContainer.addEventListener('click', () => {
        progress += 15;
        if (progress > 100) progress = 100;
        
        progressBar.style.width = `${progress}%`;
        progressPercentage.textContent = `${Math.round(progress)}%`;
        updateLoadingText(progress);
        
        // Smooth pulse effect on click
        progressBar.style.boxShadow = "0 0 30px #fff";
        setTimeout(() => {
            progressBar.style.boxShadow = "0 0 20px var(--accent-color)";
        }, 200);
    });

    let driftInterval;
    const loaderPlayground = document.getElementById('loader-playground');
    if (loaderPlayground) {
        const particles = [];
        const count = 24;
        const fieldW = loaderPlayground.clientWidth;
        const fieldH = loaderPlayground.clientHeight;
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            p.style.left = Math.random() * (fieldW - 12) + 'px';
            p.style.top = Math.random() * (fieldH - 12) + 'px';
            p.dataset.vx = ((Math.random() * 2) - 1) * 0.8;
            p.dataset.vy = ((Math.random() * 2) - 1) * 0.8;
            particles.push(p);
            loaderPlayground.appendChild(p);
        }
        driftInterval = setInterval(() => {
            particles.forEach(p => {
                let x = parseFloat(p.style.left);
                let y = parseFloat(p.style.top);
                let vx = parseFloat(p.dataset.vx);
                let vy = parseFloat(p.dataset.vy);
                x += vx;
                y += vy;
                if (x <= 0 || x >= fieldW - 10) {
                    p.dataset.vx = (-vx).toString();
                }
                if (y <= 0 || y >= fieldH - 10) {
                    p.dataset.vy = (-vy).toString();
                }
                p.style.left = Math.max(0, Math.min(fieldW - 10, x)) + 'px';
                p.style.top = Math.max(0, Math.min(fieldH - 10, y)) + 'px';
            });
        }, 50);
        loaderPlayground.addEventListener('mousemove', e => {
            const rect = loaderPlayground.getBoundingClientRect();
            const cx = e.clientX - rect.left;
            const cy = e.clientY - rect.top;
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                const px = parseFloat(p.style.left) + 5;
                const py = parseFloat(p.style.top) + 5;
                const dx = cx - px;
                const dy = cy - py;
                const d = Math.hypot(dx, dy);
                if (d < 18) {
                    p.remove();
                    particles.splice(i, 1);
                    progress += 3;
                    if (progress > 100) progress = 100;
                    progressBar.style.width = `${progress}%`;
                    progressPercentage.textContent = `${Math.round(progress)}%`;
                    updateLoadingText(progress);
                } else if (d < 80) {
                    const ax = dx / d * 0.6;
                    const ay = dy / d * 0.6;
                    p.style.left = (parseFloat(p.style.left) + ax) + 'px';
                    p.style.top = (parseFloat(p.style.top) + ay) + 'px';
                }
            }
        });
    }

    function finishLoading() {
        if (!loadingText) return;
        if (driftInterval) clearInterval(driftInterval);
        
        loadingText.textContent = "Accesso Autorizzato.";
        loadingText.style.color = "#10b981"; // Green success color
        
        setTimeout(() => {
            if (loadingScreen) loadingScreen.style.opacity = '0';
            setTimeout(() => {
                if (loadingScreen) loadingScreen.style.display = 'none';
                if (mainContent) mainContent.style.display = 'block';
                document.body.style.overflowY = 'auto'; 
                
                // Start typing effect after loading
                typeWriterEffect();
                
                // Show Cookie Banner
                setTimeout(checkCookies, 1000);
            }, 800);
        }, 800);
    }

    /* --- Typewriter Effect Logic --- */
    function typeWriterEffect() {
        const subtitle = document.getElementById('hero-subtitle');
        if (!subtitle) return;
        
        const text = "Scegli un personaggio tra quelli proposti e noi lo indovineremo tramite una serie di domande.";
        subtitle.textContent = "";
        let i = 0;
        
        function type() {
            if (i < text.length) {
                subtitle.textContent += text.charAt(i);
                i++;
                setTimeout(type, 50);
            }
        }
        
        type();
    }


    /* --- Dropdown Menu Logic --- */
    const menuTrigger = document.getElementById('menu-trigger');
    const dropdownMenu = document.getElementById('dropdown-menu');

    menuTrigger.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent event bubbling
        dropdownMenu.classList.toggle('active');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!dropdownMenu.contains(e.target) && !menuTrigger.contains(e.target)) {
            dropdownMenu.classList.remove('active');
        }
    });


    /* --- Auth Modal Logic --- */
    const authBtn = document.getElementById('auth-btn');
    const authModal = document.getElementById('auth-modal');
    const closeModal = document.querySelector('.close-modal');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const authForms = document.querySelectorAll('.auth-form');

    authBtn.addEventListener('click', () => {
        authModal.style.display = 'flex';
    });

    closeModal.addEventListener('click', () => {
        authModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === authModal) {
            authModal.style.display = 'none';
        }
    });

    // Switch Login/Register Tabs
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const tabId = btn.getAttribute('data-tab');

            // Hide all forms
            authForms.forEach(form => form.classList.remove('active'));
            // Show target form
            if (tabId === 'login') {
                document.getElementById('login-form').classList.add('active');
            } else {
                document.getElementById('register-form').classList.add('active');
            }
        });
    });

    // Form Submission (Prevent default for demo)
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Funzionalità di backend non implementata in questa demo.');
            authModal.style.display = 'none';
        });
    });

    let loginGameStarted = false;
    let loginGameRaf = null;
    let loginTarget = null;
    let loginScore = 0;
    let vx = 0, vy = 0;
    function initLoginGame() {
        if (loginGameStarted) return;
        const container = document.getElementById('login-playground');
        const scoreEl = document.getElementById('login-score');
        if (!container || !scoreEl) return;
        loginGameStarted = true;
        container.innerHTML = '';
        loginTarget = document.createElement('div');
        loginTarget.className = 'mini-target';
        container.appendChild(loginTarget);
        const rect = () => container.getBoundingClientRect();
        const place = () => {
            const r = rect();
            const x = Math.random() * (r.width - 26);
            const y = Math.random() * (r.height - 26);
            loginTarget.style.left = x + 'px';
            loginTarget.style.top = y + 'px';
        };
        place();
        vx = (Math.random() * 2 - 1) * 1.2;
        vy = (Math.random() * 2 - 1) * 1.2;
        function loop() {
            const r = rect();
            let x = parseFloat(loginTarget.style.left);
            let y = parseFloat(loginTarget.style.top);
            x += vx;
            y += vy;
            if (x <= 0 || x >= r.width - 26) vx = -vx;
            if (y <= 0 || y >= r.height - 26) vy = -vy;
            loginTarget.style.left = Math.max(0, Math.min(r.width - 26, x)) + 'px';
            loginTarget.style.top = Math.max(0, Math.min(r.height - 26, y)) + 'px';
            loginGameRaf = requestAnimationFrame(loop);
        }
        loop();
        container.addEventListener('mousemove', e => {
            const r = rect();
            const cx = e.clientX - r.left;
            const cy = e.clientY - r.top;
            const tx = parseFloat(loginTarget.style.left) + 13;
            const ty = parseFloat(loginTarget.style.top) + 13;
            const dx = tx - cx;
            const dy = ty - cy;
            const d = Math.hypot(dx, dy);
            if (d < 40) {
                vx += (dx / d) * 0.2;
                vy += (dy / d) * 0.2;
                vx = Math.max(-1.8, Math.min(1.8, vx));
                vy = Math.max(-1.8, Math.min(1.8, vy));
            }
        });
        loginTarget.addEventListener('click', e => {
            loginScore += 1;
            scoreEl.textContent = 'Bonus ' + loginScore;
            for (let i = 0; i < 6; i++) {
                const s = document.createElement('div');
                s.className = 'spark';
                s.style.left = e.offsetX + 'px';
                s.style.top = e.offsetY + 'px';
                container.appendChild(s);
                setTimeout(() => s.remove(), 600);
            }
            place();
        });
    }
    authBtn.addEventListener('click', () => {
        setTimeout(initLoginGame, 50);
    });
    closeModal.addEventListener('click', () => {
        if (loginGameRaf) cancelAnimationFrame(loginGameRaf);
        loginGameStarted = false;
    });
    window.addEventListener('click', (e) => {
        if (e.target === authModal) {
            if (loginGameRaf) cancelAnimationFrame(loginGameRaf);
            loginGameStarted = false;
        }
    });

    /* --- Settings Modal Logic --- */
    const settingsBtn = document.getElementById('settings-btn');
    const settingsModal = document.getElementById('settings-modal');
    const closeSettings = document.getElementById('close-settings');

    if (settingsBtn) {
        settingsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            settingsModal.style.display = 'flex';
            dropdownMenu.classList.remove('active');
        });

        closeSettings.addEventListener('click', () => {
            settingsModal.style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            if (e.target === settingsModal) {
                settingsModal.style.display = 'none';
            }
        });
    }

    /* --- Settings Controls --- */
    const brightnessRange = document.getElementById('brightness-range');
    const brightnessVal = document.getElementById('brightness-val');
    const fontsizeRange = document.getElementById('fontsize-range');
    const fontsizeVal = document.getElementById('fontsize-val');
    const themeToggle = document.getElementById('theme-toggle');
    const resetSettingsBtn = document.getElementById('reset-settings');

    if (brightnessRange) {
        brightnessRange.addEventListener('input', (e) => {
            const val = e.target.value;
            brightnessVal.textContent = `${val}%`;
            document.documentElement.style.filter = `brightness(${val}%)`;
        });

        fontsizeRange.addEventListener('input', (e) => {
            const val = e.target.value;
            document.documentElement.style.fontSize = `${val}px`;
            if (val < 16) fontsizeVal.textContent = "Piccolo";
            else if (val == 16) fontsizeVal.textContent = "Normale";
            else if (val > 16 && val < 20) fontsizeVal.textContent = "Grande";
            else fontsizeVal.textContent = "Molto Grande";
        });

        themeToggle.addEventListener('change', (e) => {
            if (!e.target.checked) {
                document.body.classList.add('light-theme');
            } else {
                document.body.classList.remove('light-theme');
            }
        });

        resetSettingsBtn.addEventListener('click', () => {
            brightnessRange.value = 100;
            brightnessVal.textContent = "100%";
            document.documentElement.style.filter = "brightness(100%)";

            fontsizeRange.value = 16;
            fontsizeVal.textContent = "Normale";
            document.documentElement.style.fontSize = "16px";

            themeToggle.checked = true;
            document.body.classList.remove('light-theme');
        });
    }

    /* --- Cookie Banner Logic --- */
    const cookieBanner = document.getElementById('cookie-banner');
    const cookieAccept = document.getElementById('cookie-accept');
    const cookieReject = document.getElementById('cookie-reject');
    const cookieMenuBtn = document.getElementById('cookie-menu-btn');

    function checkCookies() {
        showCookieBanner();
    }

    function showCookieBanner() {
        if (cookieBanner) {
            cookieBanner.classList.add('show');
        }
    }

    function hideCookieBanner() {
        if (cookieBanner) {
            cookieBanner.classList.remove('show');
        }
    }

    if (cookieAccept) {
        cookieAccept.addEventListener('click', () => {
            hideCookieBanner();
        });
    }

    if (cookieReject) {
        cookieReject.addEventListener('click', () => {
            hideCookieBanner();
        });
    }

    if (cookieMenuBtn) {
        cookieMenuBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showCookieBanner();
            if (dropdownMenu) dropdownMenu.classList.remove('active');
        });
    }

    const brandLogo = document.getElementById('brand-logo');
    if (brandLogo) {
        const showIfLoaded = () => {
            if (brandLogo.naturalWidth > 0) {
                brandLogo.style.display = 'inline-block';
            } else {
                brandLogo.style.display = 'none';
            }
        };
        if (brandLogo.complete) showIfLoaded();
        brandLogo.addEventListener('load', showIfLoaded);
        brandLogo.addEventListener('error', () => {
            brandLogo.style.display = 'none';
        });
    }

    const revealSelectors = [
        '.hero-content',
        '.section-title',
        '.feature-card',
        '.footer-content',
        '.social-links a',
        '.learn-panel',
        '.learn-figures .figure',
        '.learn-highlights .chip',
        '.steam-badges .steam-badge'
    ];
    const revealElems = Array.from(document.querySelectorAll(revealSelectors.join(',')));
    revealElems.forEach(el => el.classList.add('reveal'));
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('reveal-visible');
        });
    }, { threshold: 0.15 });
    revealElems.forEach(el => io.observe(el));

    document.querySelectorAll('.btn-primary, .btn-secondary, .btn-large, .btn-submit').forEach(btn => {
        btn.addEventListener('pointerdown', e => {
            const rect = btn.getBoundingClientRect();
            const d = Math.max(rect.width, rect.height);
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.width = ripple.style.height = d + 'px';
            ripple.style.left = e.clientX - rect.left - d / 2 + 'px';
            ripple.style.top = e.clientY - rect.top - d / 2 + 'px';
            btn.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    document.querySelectorAll('.feature-card').forEach(card => {
        let rAF;
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rx = ((y / rect.height) - 0.5) * -6;
            const ry = ((x / rect.width) - 0.5) * 6;
            if (!rAF) {
                rAF = requestAnimationFrame(() => {
                    card.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
                    rAF = null;
                });
            }
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    const c1 = document.querySelector('.hero-decoration .circle-1');
    const c2 = document.querySelector('.hero-decoration .circle-2');
    if (c1 && c2) {
        let tx = 0, ty = 0, x = 0, y = 0;
        const loop = () => {
            x += (tx - x) * 0.08;
            y += (ty - y) * 0.08;
            c1.style.transform = `translate(${x * 0.4}px, ${y * 0.4}px)`;
            c2.style.transform = `translate(${x * -0.3}px, ${y * -0.3}px)`;
            requestAnimationFrame(loop);
        };
        loop();
        document.addEventListener('mousemove', e => {
            tx = (e.clientX / window.innerWidth - 0.5) * 30;
            ty = (e.clientY / window.innerHeight - 0.5) * 30;
        });
    }

    const cursorAura = document.getElementById('cursor-aura');
    if (cursorAura) {
        let targetX = 0, targetY = 0, x = 0, y = 0;
        let rafId = null;
        const isCoarse = window.matchMedia('(pointer: coarse)').matches;
        if (isCoarse) {
            cursorAura.style.display = 'none';
        } else {
            const loop = () => {
                x += (targetX - x) * 0.18;
                y += (targetY - y) * 0.18;
                cursorAura.style.left = x + 'px';
                cursorAura.style.top = y + 'px';
                rafId = requestAnimationFrame(loop);
            };
            loop();
            document.addEventListener('mousemove', e => {
                targetX = e.clientX;
                targetY = e.clientY;
            });
        }
    }

    const startBtnHome = document.querySelector('#home .pulse-btn');
    const learnBtnHome = document.querySelector('#home .btn-secondary');
    const startBtnGame = document.querySelector('#game .btn-primary');
    const navGameLink = document.querySelector('a.nav-link[href="#game"]');
    const gameSection = document.getElementById('game');
    const learnSection = document.getElementById('learn');
    const detectiveSilhouette = document.querySelector('.detective-silhouette');
    function goToGame() {
        if (!gameSection) return;
        gameSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (detectiveSilhouette) {
            detectiveSilhouette.classList.add('glow');
            setTimeout(() => {
                detectiveSilhouette.classList.remove('glow');
            }, 1600);
        }
    }
    function goToLearn() {
        if (!learnSection) return;
        learnSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (startBtnHome) startBtnHome.addEventListener('click', goToGame);
    if (learnBtnHome) learnBtnHome.addEventListener('click', goToLearn);
    if (startBtnGame) startBtnGame.addEventListener('click', goToGame);
    if (navGameLink) {
        navGameLink.addEventListener('click', (e) => {
            e.preventDefault();
            goToGame();
        });
    }

    const rulesModal = document.getElementById('rules-modal');
    const closeRules = document.getElementById('close-rules');
    const rulesCancel = document.getElementById('rules-cancel');
    const rulesStart = document.getElementById('rules-start');
    const gamePlayBtn = document.querySelector('#game .btn-primary');
    const playCardBtn = document.querySelector('.play-btn');
    function openRules() {
        if (!rulesModal) return;
        rulesModal.style.display = 'flex';
    }
    function closeRulesModal() {
        if (!rulesModal) return;
        rulesModal.style.display = 'none';
    }
    if (gamePlayBtn) gamePlayBtn.addEventListener('click', openRules);
    if (playCardBtn) playCardBtn.addEventListener('click', openRules);
    if (closeRules) closeRules.addEventListener('click', closeRulesModal);
    if (rulesCancel) rulesCancel.addEventListener('click', closeRulesModal);
    const gameLoader = document.getElementById('game-loader');
    const gameMeter = document.getElementById('game-meter');
    const closeGameBtn = document.getElementById('close-game');
    function startGameLoading() {
        if (!gameLoader || !gameMeter) return;
        gameLoader.style.display = 'flex';
        gameLoader.classList.add('active');
        let p = 0;
        let flashTimer = null;
        const tick = () => {
            if (p < 100) {
                p += Math.random() * 9 + 3;
                if (p > 100) p = 100;
                gameMeter.style.width = p + '%';
                setTimeout(tick, 120);
            } else {
                gameLoader.classList.add('done');
                if (flashTimer) clearInterval(flashTimer);
            }
        };
        tick();
        flashTimer = setInterval(() => {
            gameLoader.classList.add('flash');
            setTimeout(() => gameLoader.classList.remove('flash'), 180);
        }, 900);
        gameLoader.dataset.flashTimer = '1';
    }
    if (closeGameBtn) {
        closeGameBtn.addEventListener('click', () => {
            if (!gameLoader) return;
            gameLoader.style.display = 'none';
            gameLoader.classList.remove('done');
            gameLoader.classList.remove('active');
            gameMeter.style.width = '0%';
        });
    }
    if (rulesStart) rulesStart.addEventListener('click', () => {
        closeRulesModal();
        startGameLoading();
    });
    window.addEventListener('click', (e) => {
        if (e.target === rulesModal) closeRulesModal();
    });

    const catalogModal = document.getElementById('catalog-modal');
    const closeCatalog = document.getElementById('close-catalog');
    const characterModal = document.getElementById('character-modal');
    const closeCharacter = document.getElementById('close-character');
    const charNameEl = document.getElementById('char-name');
    const charDescEl = document.getElementById('char-desc');
    const catalogBtn = document.querySelector('.catalog-btn');
    const listEl = catalogModal ? catalogModal.querySelector('#characters-list') : null;
    const segBtns = catalogModal ? catalogModal.querySelectorAll('.seg-btn') : [];
    const searchInput = catalogModal ? catalogModal.querySelector('#catalog-search') : null;
    let currentGender = 'uomini';
    const CHARACTERS = {
        uomini: [
            { name: 'Albert Einstein', desc: 'Uomo, tedesco, europeo (1879–1955). Fisico. Formulò la Teoria della Relatività, rivoluzionando il concetto di spazio e tempo.' },
            { name: 'Galileo Galilei', desc: 'Uomo, italiano, europeo (1564–1642). Astronomo. Considerato il padre del metodo scientifico moderno.' },
            { name: 'Isaac Newton', desc: 'Uomo, inglese, europeo (1642–1727). Fisico. Scoprì la legge di gravitazione universale.' },
            { name: 'Leonardo da Vinci', desc: 'Uomo, italiano, europeo (1452–1519). Ingegnere e artista. Genio poliedrico, autore di invenzioni rivoluzionarie.' },
            { name: 'Enrico Fermi', desc: 'Uomo, italiano, europeo (1901–1954). Fisico. Realizzò il primo reattore nucleare.' },
            { name: 'Charles Darwin', desc: 'Uomo, inglese, europeo (1809–1882). Biologo. Ideò la teoria dell’evoluzione per selezione naturale.' },
            { name: 'Nicola Copernico', desc: 'Uomo, polacco, europeo (1473–1543). Astronomo. Propose la teoria eliocentrica.' },
            { name: 'Thomas Edison', desc: 'Uomo, americano, americano (1847–1931). Ingegnere. Inventò lampadina e fonografo.' },
            { name: 'Stephen Hawking', desc: 'Uomo, inglese, europeo (1942–2018). Fisico. Studiò i buchi neri e la cosmologia.' },
            { name: 'Steve Jobs', desc: 'Uomo, americano, americano (1955–2011). Informatico. Guidò la rivoluzione del personal computer.' },
            { name: 'Gregor Mendel', desc: 'Uomo, austriaco, europeo (1822–1884). Biologo. Scoprì le leggi fondamentali della genetica.' },
            { name: 'Alan Turing', desc: 'Uomo, inglese, europeo (1912–1954). Informatico. Considerato il padre dell’informatica moderna.' },
            { name: 'Louis Pasteur', desc: 'Uomo, francese, europeo (1822–1895). Biologo. Sviluppò vaccini e pastorizzazione.' },
            { name: 'James Clerk Maxwell', desc: 'Uomo, scozzese, europeo (1831–1879). Fisico. Unificò le leggi dell’elettromagnetismo.' },
            { name: 'Nikola Tesla', desc: 'Uomo, serbo, europeo (1856–1943). Ingegnere. Sviluppò la corrente alternata.' },
            { name: 'Johannes Kepler', desc: 'Uomo, tedesco, europeo (1571–1630). Astronomo. Formulò le leggi del moto planetario.' },
            { name: 'Max Planck', desc: 'Uomo, tedesco, europeo (1858–1947). Fisico. Fondatore della fisica quantistica.' },
            { name: 'Antoine Lavoisier', desc: 'Uomo, francese, europeo (1743–1794). Chimico. Padre della chimica moderna.' },
            { name: 'Ernest Rutherford', desc: 'Uomo, neozelandese, oceanico (1871–1937). Fisico. Scoprì la struttura nucleare dell’atomo.' },
            { name: 'Linus Pauling', desc: 'Uomo, americano, americano (1901–1994). Chimico. Studiò i legami chimici (vinse 2 Nobel).' },
            { name: 'Alessandro Volta', desc: 'Uomo, italiano, europeo (1745–1827). Fisico. Inventò la pila elettrica.' },
            { name: 'Dmitrij Mendeleev', desc: 'Uomo, russo, europeo (1834–1907). Chimico. Creò la tavola periodica.' },
            { name: 'Guglielmo Marconi', desc: 'Uomo, italiano, europeo (1874–1937). Ingegnere. Inventò la radio.' },
            { name: 'Alexander Fleming', desc: 'Uomo, scozzese, europeo (1881–1955). Medico. Scoprì la penicillina.' },
            { name: 'Bill Gates', desc: 'Uomo, americano, americano (1955–vivente). Informatico. Fondatore di Microsoft.' }
        ],
        donne: [
            { name: 'Marie Curie', desc: 'Donna, polacca, europea (1867–1934). Chimica. Studiò la radioattività (2 Premi Nobel).' },
            { name: 'Rita Levi-Montalcini', desc: 'Donna, italiana, europea (1909–2012). Medico. Scoprì il fattore di crescita NGF.' },
            { name: 'Rosalind Franklin', desc: 'Donna, inglese, europea (1920–1958). Biologa. Contribuì alla scoperta della struttura del DNA.' },
            { name: 'Samantha Cristoforetti', desc: 'Donna, italiana, europea (1977–vivente). Ingegnere. Astronauta dell’ISS.' },
            { name: 'Margherita Hack', desc: 'Donna, italiana, europea (1922–2013). Astronoma. Importante divulgatrice scientifica.' },
            { name: 'Rachel Carson', desc: 'Donna, americana, americana (1907–1964). Biologa. Fondatrice dell’ambientalismo moderno.' },
            { name: 'Grace Hopper', desc: 'Donna, americana, americana (1906–1992). Informatica. Sviluppò i linguaggi di programmazione.' },
            { name: 'Elena Cattaneo', desc: 'Donna, italiana, europea (1963–vivente). Biologa. Ricerca sulle cellule staminali.' },
            { name: 'Joan Clarke', desc: 'Donna, inglese, europea (1917–1996). Informatica. Decifrò il codice Enigma.' },
            { name: 'Barbara McClintock', desc: 'Donna, americana, americana (1902–1992). Biologa. Scoprì i trasposoni.' },
            { name: 'Ada Lovelace', desc: 'Donna, inglese, europea (1815–1852). Informatica. Prima programmatrice della storia.' },
            { name: 'Hedy Lamarr', desc: 'Donna, austriaca, europea (1914–2000). Ingegnere. Pose le basi del Wi‑Fi.' },
            { name: 'Lise Meitner', desc: 'Donna, austriaca, europea (1878–1968). Fisica. Scoprì la fissione nucleare.' },
            { name: 'Katherine Johnson', desc: 'Donna, americana, americana (1918–2020). Matematica. Calcoli per le missioni NASA.' },
            { name: 'Jocelyn Bell Burnell', desc: 'Donna, irlandese, europea (1943–vivente). Astronoma. Scoprì le pulsar.' },
            { name: 'Tu Youyou', desc: 'Donna, cinese, asiatica (1930–vivente). Medico. Scoprì un farmaco antimalarico.' },
            { name: 'Mary Anning', desc: 'Donna, inglese, europea (1799–1847). Scienze della Terra. Importanti scoperte paleontologiche.' },
            { name: 'Chien-Shiung Wu', desc: 'Donna, cinese, asiatica (1912–1997). Fisica. Importanti esperimenti di fisica nucleare.' },
            { name: 'Sophie Germain', desc: 'Donna, francese, europea (1776–1831). Matematica. Studi sulla teoria dei numeri.' },
            { name: 'Vera Rubin', desc: 'Donna, americana, americana (1928–2016). Astronoma. Prove dell’esistenza della materia oscura.' },
            { name: 'Inge Lehmann', desc: 'Donna, danese, europea (1888–1993). Scienze della Terra. Scoprì il nucleo interno terrestre.' },
            { name: 'Jennifer Doudna', desc: 'Donna, americana, americana (1964–vivente). Biologa. Co‑scopritrice del CRISPR.' },
            { name: 'Emmy Noether', desc: 'Donna, tedesca, europea (1882–1935). Matematica. Teoremi fondamentali per fisica e algebra.' },
            { name: 'Gerty Cori', desc: 'Donna, ceca, europea (1896–1957). Biologa. Studiò il metabolismo dei carboidrati.' },
            { name: 'Jane Goodall', desc: 'Donna, inglese, europea (1934–vivente). Biologa. Studi sui comportamenti degli scimpanzé.' }
        ]
    };
    function renderCharacters(gender, query = '') {
        if (!listEl) return;
        listEl.innerHTML = '';
        const group = CHARACTERS[gender] || [];
        const q = (query || '').toLowerCase();
        group.forEach(c => {
            if (q && !c.name.toLowerCase().includes(q)) return;
            const item = document.createElement('div');
            item.className = `char-item ${gender === 'uomini' ? 'male' : 'female'}`;
            const genderClass = gender === 'uomini' ? 'male' : 'female';
            item.innerHTML = `
                <div class="char-icon ${genderClass}">
                    <i class="fa-solid ${gender === 'uomini' ? 'fa-person' : 'fa-person-dress'}"></i>
                </div>
                <div class="char-info">
                    <div class="char-title">${c.name}</div>
                    <div class="char-meta"><span class="chip">${gender === 'uomini' ? 'Uomo' : 'Donna'}</span></div>
                </div>
            `;
            item.dataset.name = c.name;
            item.dataset.desc = c.desc;
            listEl.appendChild(item);
        });
    }
    function setActiveSeg(target) {
        segBtns.forEach(b => b.classList.remove('active'));
        target.classList.add('active');
    }
    segBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const g = btn.getAttribute('data-gender');
            currentGender = g;
            setActiveSeg(btn);
            renderCharacters(g, searchInput ? searchInput.value : '');
        });
    });
    if (listEl) {
        listEl.addEventListener('click', (e) => {
            const item = e.target.closest('.char-item');
            if (!item || !characterModal || !charNameEl || !charDescEl) return;
            charNameEl.textContent = item.dataset.name || '';
            charDescEl.textContent = item.dataset.desc || '';
            characterModal.style.display = 'flex';
        });
    }
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            renderCharacters(currentGender, searchInput.value);
        });
    }
    if (catalogBtn) {
        catalogBtn.addEventListener('click', () => {
            if (!catalogModal) return;
            catalogModal.style.display = 'flex';
            renderCharacters(currentGender, searchInput ? searchInput.value : '');
        });
    }
    if (closeCatalog) {
        closeCatalog.addEventListener('click', () => {
            catalogModal.style.display = 'none';
        });
    }
    window.addEventListener('click', (e) => {
        if (e.target === catalogModal) {
            catalogModal.style.display = 'none';
        }
    });
    if (closeCharacter) {
        closeCharacter.addEventListener('click', () => {
            characterModal.style.display = 'none';
        });
    }
    window.addEventListener('click', (e) => {
        if (e.target === characterModal) {
            characterModal.style.display = 'none';
        }
    });
    renderCharacters('uomini');

    const galleryModal = document.getElementById('gallery-modal');
    const closeGallery = document.getElementById('close-gallery');
    const galleryBtn = document.querySelector('.gallery-btn');
    const galleryList = galleryModal ? galleryModal.querySelector('#gallery-list') : null;
    const lbOverlay = document.getElementById('lightbox-overlay');
    const lbImage = document.getElementById('lightbox-image');
    const lbPrev = document.getElementById('lb-prev');
    const lbNext = document.getElementById('lb-next');
    const GALLERY = Array(8).fill('img2.png');
    let galleryIndex = 0;
    function renderGallery() {
        if (!galleryList) return;
        galleryList.innerHTML = '';
        GALLERY.forEach((src, idx) => {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            const img = document.createElement('img');
            img.src = src;
            img.alt = 'Galleria';
            item.appendChild(img);
            item.dataset.index = idx.toString();
            item.addEventListener('click', () => {
                galleryIndex = idx;
                showGalleryImage(galleryIndex);
            });
            galleryList.appendChild(item);
        });
    }
    function showGalleryImage(i) {
        if (!lbOverlay || !lbImage) return;
        const len = GALLERY.length;
        if (len === 0) return;
        if (i < 0) i = len - 1;
        if (i >= len) i = 0;
        galleryIndex = i;
        lbImage.src = GALLERY[galleryIndex];
        lbOverlay.style.display = 'flex';
    }
    if (galleryBtn) {
        galleryBtn.addEventListener('click', () => {
            if (!galleryModal) return;
            galleryModal.style.display = 'flex';
            renderGallery();
            showGalleryImage(0);
        });
    }
    if (lbPrev) lbPrev.addEventListener('click', () => showGalleryImage(galleryIndex - 1));
    if (lbNext) lbNext.addEventListener('click', () => showGalleryImage(galleryIndex + 1));
    window.addEventListener('keydown', (e) => {
        if (!lbOverlay || lbOverlay.style.display !== 'flex') return;
        if (e.key === 'ArrowLeft') showGalleryImage(galleryIndex - 1);
        if (e.key === 'ArrowRight') showGalleryImage(galleryIndex + 1);
        if (e.key === 'Escape') lbOverlay.style.display = 'none';
    });
    if (lbOverlay) {
        lbOverlay.addEventListener('click', (e) => {
            if (e.target === lbOverlay) lbOverlay.style.display = 'none';
        });
    }
    if (closeGallery) {
        closeGallery.addEventListener('click', () => {
            galleryModal.style.display = 'none';
        });
    }
    window.addEventListener('click', (e) => {
        if (e.target === galleryModal) {
            galleryModal.style.display = 'none';
        }
    });
});
