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
    const menuBackdrop = document.getElementById('menu-backdrop');

    const openMenu = () => {
        if (!dropdownMenu) return;
        dropdownMenu.classList.add('active');
        if (menuBackdrop) menuBackdrop.classList.add('active');
        if (menuTrigger) menuTrigger.setAttribute('aria-expanded', 'true');
    };
    const closeMenu = () => {
        if (!dropdownMenu) return;
        dropdownMenu.classList.remove('active');
        if (menuBackdrop) menuBackdrop.classList.remove('active');
        if (menuTrigger) menuTrigger.setAttribute('aria-expanded', 'false');
    };
    const toggleMenu = () => {
        if (!dropdownMenu) return;
        if (dropdownMenu.classList.contains('active')) closeMenu();
        else openMenu();
    };

    if (menuTrigger) {
        menuTrigger.setAttribute('role', 'button');
        menuTrigger.setAttribute('tabindex', '0');
        menuTrigger.setAttribute('aria-expanded', 'false');
        menuTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMenu();
        });
        menuTrigger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleMenu();
            }
        });
    }

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!dropdownMenu || !menuTrigger) return;
        if (!dropdownMenu.contains(e.target) && !menuTrigger.contains(e.target)) closeMenu();
    });
    if (menuBackdrop) {
        menuBackdrop.addEventListener('click', () => closeMenu());
    }
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });
    if (dropdownMenu) {
        dropdownMenu.querySelectorAll('a[href^="#"]').forEach(a => {
            a.addEventListener('click', (e) => {
                const href = a.getAttribute('href');
                if (!href) return;
                e.preventDefault();
                const id = href.slice(1);
                const target = document.getElementById(id);
                closeMenu();
                if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });
    }


    /* --- Settings Modal Logic --- */
    const settingsBtn = document.getElementById('settings-btn');
    const settingsModal = document.getElementById('settings-modal');
    const closeSettings = document.getElementById('close-settings');

    if (settingsBtn) {
        settingsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            settingsModal.style.display = 'flex';
            closeMenu();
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
            closeMenu();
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
        '.section-note',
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

    const headerEl = document.querySelector('header');
    const backToTop = document.getElementById('back-to-top');
    if (headerEl || backToTop) {
        let ticking = false;
        const update = () => {
            const y = window.scrollY || 0;
            if (headerEl) headerEl.classList.toggle('scrolled', y > 10);
            if (backToTop) backToTop.classList.toggle('show', y > 650);
        };
        update();
        window.addEventListener('scroll', () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                update();
                ticking = false;
            });
        }, { passive: true });
    }

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    const navLinks = Array.from(document.querySelectorAll('.top-nav a.nav-link[href^="#"]'));
    const navTargets = navLinks
        .map(link => {
            const id = link.getAttribute('href')?.slice(1);
            if (!id) return null;
            const section = document.getElementById(id);
            if (!section) return null;
            return { link, section, id };
        })
        .filter(Boolean);

    if (navTargets.length) {
        const setActive = (id) => {
            navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
        };

        const navIo = new IntersectionObserver((entries) => {
            const visible = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
            const top = visible[0];
            if (!top) return;
            setActive(top.target.id);
        }, { threshold: [0.25, 0.45, 0.6], rootMargin: '-35% 0px -55% 0px' });

        navTargets.forEach(({ section }) => navIo.observe(section));
    }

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
    function startGameLoading(onDone) {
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
                setTimeout(() => {
                    gameLoader.style.display = 'none';
                    gameLoader.classList.remove('done');
                    gameLoader.classList.remove('active');
                    gameMeter.style.width = '0%';
                    if (typeof onDone === 'function') onDone();
                }, 450);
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
        startGameLoading(() => openGuessModal());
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
    const charImgEl = document.getElementById('char-image');
    const charFallbackEl = document.getElementById('char-fallback');
    const charSubEl = document.getElementById('char-sub');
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
            { name: 'Niccolò Copernico', desc: 'Uomo, polacco, europeo (1473–1543). Astronomo. Propose la teoria eliocentrica.' },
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
            { name: 'Dmitri Mendeleev', desc: 'Uomo, russo, europeo (1834–1907). Chimico. Creò la tavola periodica.' },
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

    const guessModal = document.getElementById('guess-modal');
    const closeGuess = document.getElementById('close-guess');
    const gameQuestionEl = document.getElementById('game-question');
    const gameTauntEl = document.getElementById('game-taunt');
    const gameHintEl = document.getElementById('game-hint');
    const gameStepEl = document.getElementById('game-step');
    const gamePathEl = document.getElementById('game-path');
    const confidenceLabelEl = document.getElementById('confidence-label');
    const confidenceChipEl = document.getElementById('confidence-chip');
    const confidenceBarEl = document.getElementById('confidence-bar');
    const answerYes = document.getElementById('answer-yes');
    const answerNo = document.getElementById('answer-no');
    const gameBack = document.getElementById('game-back');
    const gameRestart = document.getElementById('game-restart');
    const gameAnswers = document.getElementById('game-answers');
    const gameResult = document.getElementById('game-result');
    const resultName = document.getElementById('result-name');
    const resultDesc = document.getElementById('result-desc');
    const resultImg = document.getElementById('result-image');
    const resultFallback = document.getElementById('result-fallback');
    const gameContentEl = guessModal ? guessModal.querySelector('.game-content') : null;
    const moodChipEl = document.getElementById('mood-chip');
    const moodIconEl = document.getElementById('mood-icon');

    const wikiThumbCache = new Map();
    const wikiTitleOverrides = {
        'Niccolò Copernico': 'Nicolaus Copernicus'
    };

    const initialForName = (name) => {
        const parts = (name || '').trim().split(/\s+/).filter(Boolean);
        const initials = parts.slice(0, 2).map(p => p[0]?.toUpperCase()).join('');
        return initials || 'TO';
    };

    const wikiTitleForName = (name) => wikiTitleOverrides[name] || name;

    const getWikiThumbnail = async (name) => {
        const title = wikiTitleForName(name);
        if (wikiThumbCache.has(title)) return wikiThumbCache.get(title);
        try {
            const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
            const res = await fetch(url, { method: 'GET' });
            if (!res.ok) {
                wikiThumbCache.set(title, null);
                return null;
            }
            const data = await res.json();
            const src = data?.thumbnail?.source || null;
            wikiThumbCache.set(title, src);
            return src;
        } catch {
            wikiThumbCache.set(title, null);
            return null;
        }
    };

    let thumbObserver = null;
    const observeThumb = (img) => {
        if (!img) return;
        if (!thumbObserver) {
            thumbObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target;
                    thumbObserver.unobserve(el);
                    const name = el.dataset.name;
                    if (!name) return;
                    getWikiThumbnail(name).then(src => {
                        if (!src) return;
                        el.src = src;
                        el.classList.add('is-loaded');
                        const wrap = el.parentElement;
                        const fallback = wrap ? wrap.querySelector('.thumb-fallback, .gallery-fallback') : null;
                        if (fallback) fallback.style.display = 'none';
                    });
                });
            }, { rootMargin: '200px 0px' });
        }
        thumbObserver.observe(img);
    };

    const findCharacter = (name) => {
        const all = [...(CHARACTERS.uomini || []), ...(CHARACTERS.donne || [])];
        return all.find(c => c.name === name) || { name, desc: '' };
    };

    const personalScoreEl = document.getElementById('personal-score');
    const gamesPlayedEl = document.getElementById('games-played');
    const bestScoreEl = document.getElementById('best-score');
    const SCORE_KEY = 'thinkofone_personal_score_v1';
    const loadScore = () => {
        try {
            const raw = localStorage.getItem(SCORE_KEY);
            const data = raw ? JSON.parse(raw) : null;
            return {
                total: Number(data?.total) || 0,
                best: Number(data?.best) || 0,
                games: Number(data?.games) || 0
            };
        } catch {
            return { total: 0, best: 0, games: 0 };
        }
    };
    const saveScore = (s) => {
        try {
            localStorage.setItem(SCORE_KEY, JSON.stringify(s));
        } catch {}
    };
    let scoreState = loadScore();
    const updateScoreUI = () => {
        if (personalScoreEl) personalScoreEl.textContent = String(scoreState.total);
        if (gamesPlayedEl) gamesPlayedEl.textContent = String(scoreState.games);
        if (bestScoreEl) bestScoreEl.textContent = String(scoreState.best);
    };
    updateScoreUI();

    const GAME = {
        start: { q: 'Il personaggio è un uomo?', yes: 'm_century', no: 'w_century' },

        m_century: { q: 'È vissuto nel XX o nel XXI secolo?', yes: 'm_it', no: 'm_hist_it' },
        m_it: { q: 'È noto soprattutto per l’informatica?', yes: 'm_cs_usa', no: 'm_noncs_it' },
        m_cs_usa: { q: 'È americano?', yes: 'm_cs_focus', no: 'm_turing' },
        m_cs_focus: { q: 'È noto soprattutto per software più che per design/hardware?', yes: 'm_cs_ms', no: 'm_cs_apple' },
        m_cs_ms: { q: 'Il suo nome è legato a Microsoft/Windows?', yes: 'm_gates', no: 'm_gates' },
        m_cs_apple: { q: 'Il suo nome è legato ad Apple (iPhone/Mac)?', yes: 'm_jobs', no: 'm_jobs' },
        m_gates: { result: 'Bill Gates' },
        m_jobs: { result: 'Steve Jobs' },
        m_turing: { result: 'Alan Turing' },

        m_noncs_it: { q: 'È italiano?', yes: 'm_it_focus', no: 'm_phys' },
        m_it_focus: { q: 'È famoso per onde, telecomunicazioni o radio?', yes: 'm_it_radio', no: 'm_it_nuclear' },
        m_it_radio: { q: 'Inventò la radio?', yes: 'm_marconi', no: 'm_marconi' },
        m_it_nuclear: { q: 'Ha lavorato sul nucleare o sui reattori?', yes: 'm_fermi', no: 'm_fermi' },
        m_marconi: { result: 'Guglielmo Marconi' },
        m_fermi: { result: 'Enrico Fermi' },

        m_phys: { q: 'Era un fisico?', yes: 'm_eu', no: 'm_eng' },
        m_eu: { q: 'È europeo?', yes: 'm_relativity', no: 'm_rutherford' },
        m_relativity: { q: 'È famoso per la Teoria della Relatività?', yes: 'm_einstein', no: 'm_bh' },
        m_bh: { q: 'Studiò i buchi neri?', yes: 'm_hawking', no: 'm_quantum' },
        m_hawking: { result: 'Stephen Hawking' },
        m_quantum: { q: 'È considerato il fondatore della fisica quantistica?', yes: 'm_planck', no: 'm_einstein' },
        m_planck: { result: 'Max Planck' },
        m_einstein: { result: 'Albert Einstein' },
        m_rutherford: { result: 'Ernest Rutherford' },

        m_eng: { q: 'Era un ingegnere?', yes: 'm_ac', no: 'm_med' },
        m_ac: { q: 'È noto per la corrente alternata?', yes: 'm_tesla', no: 'm_bulb' },
        m_bulb: { q: 'Inventò la lampadina?', yes: 'm_edison', no: 'm_tesla' },
        m_edison: { result: 'Thomas Edison' },
        m_tesla: { result: 'Nikola Tesla' },
        m_med: { q: 'Lavorava in medicina?', yes: 'm_fleming', no: 'm_rus' },
        m_fleming: { result: 'Alexander Fleming' },
        m_rus: { q: 'È russo?', yes: 'm_mendeleev', no: 'm_pauling' },
        m_mendeleev: { result: 'Dmitri Mendeleev' },
        m_pauling: { result: 'Linus Pauling' },

        m_hist_it: { q: 'È italiano?', yes: 'm_hist_artist', no: 'm_hist_bio' },
        m_hist_artist: { q: 'Era un artista?', yes: 'm_leonardo', no: 'm_method' },
        m_leonardo: { result: 'Leonardo da Vinci' },
        m_method: { q: 'È considerato il padre del metodo scientifico?', yes: 'm_galileo', no: 'm_volta' },
        m_galileo: { result: 'Galileo Galilei' },
        m_volta: { result: 'Alessandro Volta' },
        m_hist_bio: { q: 'Era un biologo o un chimico?', yes: 'm_fr', no: 'm_hist_phys' },
        m_fr: { q: 'È francese?', yes: 'm_vaccines', no: 'm_genetics' },
        m_vaccines: { q: 'Sviluppò vaccini?', yes: 'm_pasteur', no: 'm_lavoisier' },
        m_pasteur: { result: 'Louis Pasteur' },
        m_lavoisier: { result: 'Antoine Lavoisier' },
        m_genetics: { q: 'Si occupò di genetica?', yes: 'm_mendel', no: 'm_darwin' },
        m_mendel: { result: 'Gregor Mendel' },
        m_darwin: { result: 'Charles Darwin' },
        m_hist_phys: { q: 'Era un fisico?', yes: 'm_gravity', no: 'm_heliocentric' },
        m_gravity: { q: 'Scoprì la gravitazione?', yes: 'm_newton', no: 'm_maxwell' },
        m_newton: { result: 'Isaac Newton' },
        m_maxwell: { result: 'James Clerk Maxwell' },
        m_heliocentric: { q: 'Propose il modello eliocentrico?', yes: 'm_copernicus', no: 'm_kepler' },
        m_copernicus: { result: 'Niccolò Copernico' },
        m_kepler: { result: 'Johannes Kepler' },

        w_century: { q: 'È vissuta nel XX o nel XXI secolo?', yes: 'w_alive', no: 'w_old_math' },
        w_alive: { q: 'È ancora in vita?', yes: 'w_alive_it', no: 'w_dead_it' },
        w_alive_it: { q: 'È italiana?', yes: 'w_astro', no: 'w_bio' },
        w_astro: { q: 'È un’astronauta?', yes: 'w_cristoforetti', no: 'w_stem' },
        w_stem: { q: 'Studia le cellule staminali?', yes: 'w_cattaneo', no: 'w_cristoforetti' },
        w_cattaneo: { result: 'Elena Cattaneo' },
        w_cristoforetti: { result: 'Samantha Cristoforetti' },
        w_bio: { q: 'È specializzata in biologia?', yes: 'w_chimps', no: 'w_nobel15' },
        w_chimps: { q: 'Lavora con gli scimpanzé?', yes: 'w_goodall', no: 'w_doudna' },
        w_goodall: { result: 'Jane Goodall' },
        w_doudna: { result: 'Jennifer Doudna' },
        w_nobel15: { q: 'Ha vinto un Nobel nel 2015?', yes: 'w_youyou', no: 'w_burnell' },
        w_youyou: { result: 'Tu Youyou' },
        w_burnell: { result: 'Jocelyn Bell Burnell' },

        w_dead_it: { q: 'È italiana?', yes: 'w_dead_astro', no: 'w_comp' },
        w_dead_astro: { q: 'È un’astronoma?', yes: 'w_hack', no: 'w_ngf' },
        w_ngf: { q: 'Scoprì il fattore NGF?', yes: 'w_montalcini', no: 'w_hack' },
        w_montalcini: { result: 'Rita Levi-Montalcini' },
        w_hack: { result: 'Margherita Hack' },
        w_comp: { q: 'Lavorava con computer o con il Wi‑Fi?', yes: 'w_movie', no: 'w_space' },
        w_movie: { q: 'È considerata una star del cinema?', yes: 'w_lamarr', no: 'w_enigma' },
        w_lamarr: { result: 'Hedy Lamarr' },
        w_enigma: { q: 'Si occupò di decifrare il codice Enigma?', yes: 'w_clarke', no: 'w_lang' },
        w_clarke: { result: 'Joan Clarke' },
        w_lang: { q: 'Ha contribuito a linguaggi di programmazione o compilatori?', yes: 'w_hopper', no: 'w_hopper' },
        w_hopper: { result: 'Grace Hopper' },
        w_space: { q: 'Si occupava di spazio, fisica o materia oscura?', yes: 'w_nasa', no: 'w_earth' },
        w_nasa: { q: 'Ha lavorato per la NASA?', yes: 'w_hidden', no: 'w_dark' },
        w_hidden: { q: 'È stata una delle “figure nascoste” della NASA?', yes: 'w_johnson', no: 'w_dark' },
        w_johnson: { result: 'Katherine Johnson' },
        w_dark: { q: 'Ha fornito prove sulla materia oscura?', yes: 'w_rubin', no: 'w_fission' },
        w_rubin: { result: 'Vera Rubin' },
        w_fission: { q: 'Ha lavorato sulla fissione nucleare?', yes: 'w_meitner', no: 'w_wu' },
        w_meitner: { result: 'Lise Meitner' },
        w_wu: { result: 'Chien-Shiung Wu' },
        w_earth: { q: 'Si occupava della Terra o dell’ambiente?', yes: 'w_earth_core', no: 'w_biochem' },
        w_earth_core: { q: 'Scoprì il nucleo interno della Terra?', yes: 'w_lehmann', no: 'w_env' },
        w_env: { q: 'Fondò l’ambientalismo moderno?', yes: 'w_carson', no: 'w_carson' },
        w_carson: { result: 'Rachel Carson' },
        w_lehmann: { result: 'Inge Lehmann' },
        w_biochem: { q: 'Lavorava nel campo biologico o chimico?', yes: 'w_dna', no: 'w_noether' },
        w_dna: { q: 'Ha contribuito alla scoperta della struttura del DNA?', yes: 'w_franklin', no: 'w_radio' },
        w_franklin: { result: 'Rosalind Franklin' },
        w_radio: { q: 'Si è occupata di radioattività?', yes: 'w_curie', no: 'w_carbs' },
        w_curie: { result: 'Marie Curie' },
        w_carbs: { q: 'Si è concentrata sul metabolismo dei carboidrati?', yes: 'w_cori', no: 'w_genes' },
        w_cori: { result: 'Gerty Cori' },
        w_genes: { q: 'Ha scoperto i “geni saltatori” (trasposoni)?', yes: 'w_mcclintock', no: 'w_noether' },
        w_mcclintock: { result: 'Barbara McClintock' },
        w_noether: { result: 'Emmy Noether' },

        w_old_math: { q: 'Era una matematica?', yes: 'w_prog_pioneer', no: 'w_paleo' },
        w_prog_pioneer: { q: 'È considerata la prima programmatrice della storia?', yes: 'w_lovelace', no: 'w_lovelace' },
        w_lovelace: { result: 'Ada Lovelace' },
        w_paleo: { q: 'Era una paleontologa?', yes: 'w_anning', no: 'w_germain' },
        w_anning: { result: 'Mary Anning' },
        w_germain: { result: 'Sophie Germain' }
    };

    let gameNodeId = 'start';
    let gameHistory = [];
    let scoreAwardedThisRun = false;
    let gameStartTs = 0;
    let lastAnswer = null;
    let answerStreak = 0;

    const MOODS = {
        idle: { icon: 'fa-face-meh', color: 'rgba(255,255,255,0.92)' },
        thinking: { icon: 'fa-brain', color: 'rgba(96,165,250,0.95)' },
        yes: { icon: 'fa-face-smile', color: 'rgba(34,197,94,0.95)' },
        no: { icon: 'fa-face-frown', color: 'rgba(239,68,68,0.95)' },
        close: { icon: 'fa-face-grin-wink', color: 'rgba(236,72,153,0.95)' },
        win: { icon: 'fa-trophy', color: 'rgba(34,197,94,0.95)' }
    };

    const setMood = (mood) => {
        const m = MOODS[mood] || MOODS.idle;
        if (moodIconEl) moodIconEl.className = `fa-solid ${m.icon}`;
        if (moodChipEl) {
            moodChipEl.style.color = m.color;
            moodChipEl.classList.remove('pop');
            void moodChipEl.offsetWidth;
            moodChipEl.classList.add('pop');
        }
    };

    const TAUNTS = {
        start: [
            'Ok, fammi vedere se riesci a reggere 10 domande senza confonderti.',
            'Respira. E rispondi con sincerità… o ci metto 2 secondi a smascherarti.',
            'Facile. Se non mi menti, indovino al volo.',
            'Non barare. Io ci metto l’AI, tu mettici l’onestà.'
        ],
        thinking: [
            'Sto incrociando i dati… non muoverti.',
            'Hmm… interessante. Dimmi la verità adesso.',
            'Ok, ok… sto già restringendo il campo.',
            'Attenzione: modalità “sgama-bugie” attiva.'
        ],
        yes: [
            'Sì, certo… vediamo se mantieni la linea.',
            'Ok. Ti sei appena incastrato da solo, lo sai?',
            'Perfetto. Il cerchio si stringe.',
            'Interessante. Prosegui, coraggioso.'
        ],
        no: [
            'No? Sicuro sicuro?',
            'Ok. Una porta si chiude, un sospetto si apre.',
            'Perfetto. Stai rendendo le cose troppo facili.',
            'Va bene. Ma non cambiare idea tra due secondi.'
        ],
        streakYes: [
            'Stai spammando “Sì”. Non è un quiz a caso.',
            'Tre “Sì” di fila? O sei sicuro… o stai improvvisando.',
            'Ok, campione del “Sì”. Vediamo dove ti porta.'
        ],
        streakNo: [
            'Tre “No” di fila… stai facendo il misterioso.',
            'Ok, campione del “No”. Adesso vediamo se regge.',
            'Così tanti “No”? Mi stai testando?'
        ],
        back: [
            'Ahhh, ripensamento. Ok, ti concedo il rewind.',
            'Indietro? Va bene. Ma stavolta niente esitazioni.',
            'Ci sta. Però adesso rispondi serio.'
        ],
        restart: [
            'Reset totale. Proviamo a non fare confusione, ok?',
            'Ricomincia pure. Io ho pazienza… quasi.',
            'Nuova partita. Questa volta ti indovino prima.'
        ],
        result: [
            'Ok, ho capito: sei finito in trappola.',
            'Ci siamo. Dimmi che non stai per negare.',
            'Fine del mistero. Preparati.',
            'Mi basta questo. Ho già in mente il nome.'
        ]
    };

    const setResultVisible = (visible) => {
        if (gameAnswers) gameAnswers.style.display = visible ? 'none' : 'grid';
        if (gameResult) gameResult.style.display = visible ? 'block' : 'none';
    };

    const replayAnim = (el, cls) => {
        if (!el) return;
        el.classList.remove(cls);
        void el.offsetWidth;
        el.classList.add(cls);
    };

    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    const setTaunt = (text) => {
        if (!gameTauntEl) return;
        gameTauntEl.textContent = text;
        replayAnim(gameTauntEl, 'anim-in');
    };

    const confidenceChipFor = (pct, isResult, isThinking) => {
        if (isThinking) return 'SCAN';
        if (isResult) return 'MATCH';
        if (pct >= 78) return 'LOCK';
        if (pct >= 50) return 'FOCUS';
        return 'SYNC';
    };

    const updateConfidence = (isResult, isThinking) => {
        let pct = Math.min(96, 22 + gameHistory.length * 6);
        if (answerStreak >= 3) pct = Math.min(96, pct + 6);
        if (isResult) pct = 99;
        if (confidenceBarEl) confidenceBarEl.style.width = `${pct}%`;
        if (confidenceLabelEl) confidenceLabelEl.textContent = `Affidabilità ${pct}%`;
        if (confidenceChipEl) confidenceChipEl.textContent = confidenceChipFor(pct, isResult, isThinking);
        if (isResult) setMood('win');
        else if (isThinking) setMood('thinking');
        else if (pct >= 78) setMood('close');
        else if (lastAnswer === true) setMood('yes');
        else if (lastAnswer === false) setMood('no');
        else setMood('idle');
    };

    const setThinking = (isThinking) => {
        if (!gameContentEl) return;
        gameContentEl.classList.toggle('is-thinking', isThinking);
        updateConfidence(false, isThinking);
    };

    const updateResultCard = async (name) => {
        const c = findCharacter(name);
        if (resultName) {
            resultName.textContent = c.name || name;
            resultName.dataset.name = c.name || name;
        }
        if (resultDesc) resultDesc.textContent = c.desc || '';

        if (resultFallback) resultFallback.textContent = initialForName(c.name || name);
        if (resultImg) {
            resultImg.style.display = 'none';
            resultImg.removeAttribute('src');
            const thumb = await getWikiThumbnail(c.name || name);
            if (thumb) {
                resultImg.src = thumb;
                resultImg.style.display = 'block';
            }
        }
    };

    const renderGame = async () => {
        const node = GAME[gameNodeId];
        const path = gameHistory.map(h => (h.answer ? 'Sì' : 'No'));
        if (gameStepEl) gameStepEl.textContent = `Domanda ${Math.max(1, gameHistory.length + 1)}`;
        if (gamePathEl) gamePathEl.textContent = path.length ? path.join(' → ') : 'Inizio';
        updateConfidence(false, false);

        if (!node) {
            if (gameQuestionEl) gameQuestionEl.textContent = 'Domanda non trovata.';
            replayAnim(gameQuestionEl, 'anim-in');
            setResultVisible(true);
            if (resultName) resultName.textContent = 'Errore';
            if (resultDesc) resultDesc.textContent = 'Struttura del gioco incompleta.';
            if (resultFallback) resultFallback.textContent = '??';
            if (resultImg) resultImg.style.display = 'none';
            const card = gameResult ? gameResult.querySelector('.result-card') : null;
            replayAnim(card, 'anim-in');
            setTaunt('Ok… qui manca un pezzo. Ma non molliamo.');
            setMood('thinking');
            return;
        }

        if (node.result) {
            if (gameQuestionEl) gameQuestionEl.textContent = 'Ho indovinato?';
            replayAnim(gameQuestionEl, 'anim-in');
            setResultVisible(true);
            const seconds = gameStartTs ? Math.max(1, Math.round((Date.now() - gameStartTs) / 1000)) : null;
            const t = pick(TAUNTS.result);
            setTaunt(seconds ? `${t} (${seconds}s)` : t);
            await updateResultCard(node.result);
            const card = gameResult ? gameResult.querySelector('.result-card') : null;
            replayAnim(card, 'anim-in');
            updateConfidence(true, false);

            if (!scoreAwardedThisRun) {
                const points = Math.max(20, 120 - gameHistory.length * 8);
                scoreState.total += points;
                scoreState.games += 1;
                if (points > scoreState.best) scoreState.best = points;
                saveScore(scoreState);
                updateScoreUI();
                scoreAwardedThisRun = true;
            }
        } else {
            if (gameQuestionEl) gameQuestionEl.textContent = node.q;
            replayAnim(gameQuestionEl, 'anim-in');
            setResultVisible(false);
            replayAnim(gameAnswers, 'anim-in');
            if (gameHistory.length === 0) {
                setTaunt(pick(TAUNTS.start));
            } else if (answerStreak >= 3) {
                setTaunt(lastAnswer ? pick(TAUNTS.streakYes) : pick(TAUNTS.streakNo));
            } else {
                setTaunt(lastAnswer ? pick(TAUNTS.yes) : pick(TAUNTS.no));
            }
        }
    };

    function openGuessModal() {
        if (!guessModal) return;
        guessModal.style.display = 'flex';
        gameNodeId = 'start';
        gameHistory = [];
        scoreAwardedThisRun = false;
        gameStartTs = Date.now();
        lastAnswer = null;
        answerStreak = 0;
        updateConfidence(false, false);
        if (gameHintEl) gameHintEl.style.display = 'block';
        setMood('idle');
        renderGame();
    }

    const closeGuessModal = () => {
        if (!guessModal) return;
        guessModal.style.display = 'none';
    };

    if (closeGuess) closeGuess.addEventListener('click', closeGuessModal);
    window.addEventListener('click', (e) => {
        if (e.target === guessModal) closeGuessModal();
    });
    window.addEventListener('keydown', (e) => {
        if (!guessModal || guessModal.style.display !== 'flex') return;
        if (e.key === 'Escape') closeGuessModal();
    });

    const answer = (isYes) => {
        const node = GAME[gameNodeId];
        if (!node || node.result) return;
        const btn = isYes ? answerYes : answerNo;
        if (btn) {
            btn.classList.remove('hit');
            void btn.offsetWidth;
            btn.classList.add('hit');
        }
        if (lastAnswer === isYes) answerStreak += 1;
        else answerStreak = 1;
        lastAnswer = isYes;
        if (answerStreak >= 3) setMood('close');
        else setMood(isYes ? 'yes' : 'no');
        setTaunt(pick(TAUNTS.thinking));
        setTimeout(() => setThinking(true), 140);
        gameHistory.push({ nodeId: gameNodeId, answer: isYes });
        gameNodeId = isYes ? node.yes : node.no;
        setTimeout(() => {
            setThinking(false);
            renderGame();
        }, 320);
    };

    if (answerYes) answerYes.addEventListener('click', () => answer(true));
    if (answerNo) answerNo.addEventListener('click', () => answer(false));
    if (gameBack) {
        gameBack.addEventListener('click', () => {
            const last = gameHistory.pop();
            if (!last) {
                gameNodeId = 'start';
            } else {
                gameNodeId = last.nodeId;
            }
            lastAnswer = last ? last.answer : null;
            answerStreak = 0;
            setTaunt(pick(TAUNTS.back));
            setMood('idle');
            renderGame();
        });
    }
    if (gameRestart) {
        gameRestart.addEventListener('click', () => {
            gameNodeId = 'start';
            gameHistory = [];
            scoreAwardedThisRun = false;
            gameStartTs = Date.now();
            lastAnswer = null;
            answerStreak = 0;
            setTaunt(pick(TAUNTS.restart));
            setMood('idle');
            renderGame();
        });
    }

    window.addEventListener('keydown', (e) => {
        if (!guessModal || guessModal.style.display !== 'flex') return;
        if (e.key === 'y' || e.key === 'Y') {
            e.preventDefault();
            answer(true);
        }
        if (e.key === 'n' || e.key === 'N') {
            e.preventDefault();
            answer(false);
        }
        if (e.key === 'Backspace') {
            e.preventDefault();
            if (gameBack) gameBack.click();
        }
        if (e.key === 'r' || e.key === 'R') {
            e.preventDefault();
            if (gameRestart) gameRestart.click();
        }
    });
    function renderCharacters(gender, query = '') {
        if (!listEl) return;
        listEl.innerHTML = '';
        const group = CHARACTERS[gender] || [];
        const q = (query || '').toLowerCase();
        group.forEach(c => {
            const hay = `${c.name} ${c.desc || ''}`.toLowerCase();
            if (q && !hay.includes(q)) return;
            const item = document.createElement('div');
            item.className = `char-item ${gender === 'uomini' ? 'male' : 'female'}`;
            const genderClass = gender === 'uomini' ? 'male' : 'female';
            item.innerHTML = `
                <div class="char-thumb">
                    <div class="thumb-fallback">${initialForName(c.name)}</div>
                    <img class="thumb-img" data-name="${c.name}" alt="${c.name}">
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
        listEl.querySelectorAll('img.thumb-img').forEach(observeThumb);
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

    function openCharacterModalByName(name, genderLabel) {
        if (!characterModal || !charNameEl || !charDescEl) return;
        const c = findCharacter(name);
        charNameEl.textContent = c.name || name;
        charDescEl.textContent = c.desc || '';
        if (charSubEl) charSubEl.textContent = genderLabel || '';
        if (charFallbackEl) {
            charFallbackEl.style.display = 'grid';
            charFallbackEl.textContent = initialForName(c.name || name);
        }
        if (charImgEl) {
            charImgEl.style.display = 'none';
            charImgEl.removeAttribute('src');
            getWikiThumbnail(c.name || name).then(src => {
                if (!charImgEl) return;
                if (!src) return;
                charImgEl.src = src;
                charImgEl.style.display = 'block';
                if (charFallbackEl) charFallbackEl.style.display = 'none';
            });
        }
        characterModal.style.display = 'flex';
    }

    if (resultName) {
        resultName.addEventListener('click', () => {
            const name = resultName.dataset.name || resultName.textContent || '';
            if (!name) return;
            openCharacterModalByName(name, '');
        });
    }

    if (listEl) {
        listEl.addEventListener('click', (e) => {
            const item = e.target.closest('.char-item');
            if (!item) return;
            const name = item.dataset.name || '';
            const gender = item.classList.contains('female') ? 'Donna' : 'Uomo';
            openCharacterModalByName(name, gender);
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
    const lbCaption = document.getElementById('lb-caption');
    const GALLERY = [...(CHARACTERS.uomini || []), ...(CHARACTERS.donne || [])].map(c => c.name);
    let galleryIndex = 0;
    function renderGallery() {
        if (!galleryList) return;
        galleryList.innerHTML = '';
        GALLERY.forEach((name, idx) => {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            const img = document.createElement('img');
            img.alt = name;
            img.className = 'gallery-img';
            img.dataset.name = name;
            const fallback = document.createElement('div');
            fallback.className = 'gallery-fallback';
            fallback.textContent = initialForName(name);
            const label = document.createElement('div');
            label.className = 'gallery-label';
            label.textContent = name;
            item.appendChild(img);
            item.appendChild(fallback);
            item.appendChild(label);
            item.dataset.index = idx.toString();
            item.addEventListener('click', () => {
                galleryIndex = idx;
                showGalleryImage(galleryIndex);
            });
            galleryList.appendChild(item);
            observeThumb(img);
        });
    }
    async function showGalleryImage(i) {
        if (!lbOverlay || !lbImage) return;
        const len = GALLERY.length;
        if (len === 0) return;
        if (i < 0) i = len - 1;
        if (i >= len) i = 0;
        galleryIndex = i;
        const name = GALLERY[galleryIndex];
        const src = await getWikiThumbnail(name);
        lbImage.src = src || '';
        lbImage.alt = name;
        if (lbCaption) lbCaption.textContent = name;
        lbOverlay.style.display = 'flex';
    }
    if (galleryBtn) {
        galleryBtn.addEventListener('click', () => {
            if (!galleryModal) return;
            galleryModal.style.display = 'flex';
            renderGallery();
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
            if (lbOverlay) lbOverlay.style.display = 'none';
        });
    }
    window.addEventListener('click', (e) => {
        if (e.target === galleryModal) {
            galleryModal.style.display = 'none';
            if (lbOverlay) lbOverlay.style.display = 'none';
        }
    });
});
