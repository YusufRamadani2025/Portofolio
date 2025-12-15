document.addEventListener('DOMContentLoaded', () => {
    
    /* =========================================
    1. THEME & DARK MODE LOGIC (UPDATED)
    ========================================= */
    // Ambil SEMUA tombol theme toggle (Desktop & Mobile)
    const toggleButtons = document.querySelectorAll('.theme-toggle'); 
    const body = document.body;
    
    // Cek LocalStorage
    let isDarkMode = localStorage.getItem('theme') === 'dark';
    
    // Fungsi untuk mengubah tampilan Icon di SEMUA tombol
    function updateIcons() {
        toggleButtons.forEach(btn => {
            const icon = btn.querySelector('i');
            if (isDarkMode) {
                icon.classList.replace('fa-moon', 'fa-sun');
            } else {
                icon.classList.replace('fa-sun', 'fa-moon');
            }
        });
    }
    
    // Fungsi Utama Ganti Tema
    function applyTheme() {
        if (isDarkMode) {
            body.classList.add('dark-mode');
        } else {
            body.classList.remove('dark-mode');
        }
        updateIcons();
    }
    
    // Jalankan saat pertama kali load
    applyTheme();
    
    // Tambahkan Event Listener ke SEMUA tombol
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            isDarkMode = !isDarkMode;
            localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
            applyTheme();
        });
    });
    
    /* =========================================
    2. NAVBAR SCROLL EFFECT
    ========================================= */
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    /* =========================================
    3. PROFESSIONAL SUMMARY (ACCORDION LOGIC)
    ========================================= */
    const summaryCard = document.getElementById('summary-accordion');
    
    if (summaryCard) {
        const content = summaryCard.querySelector('.about-content-hidden');
        
        summaryCard.addEventListener('click', (e) => {
            // Mencegah konflik klik
            e.stopPropagation(); 
            const isOpen = summaryCard.classList.contains('expanded');
            
            if (isOpen) {
                // TUTUP
                summaryCard.classList.remove('expanded');
                content.style.maxHeight = null;
                content.style.opacity = '0';
                content.style.marginTop = '0';
            } else {
                // BUKA
                summaryCard.classList.add('expanded');
                content.style.maxHeight = content.scrollHeight + "px";
                content.style.opacity = '1';
                content.style.marginTop = '20px';
            }
        });
    }
    
    /* =========================================
    4. CIRCULAR SKILLS SETUP
    ========================================= */
    const circles = document.querySelectorAll('.progress-ring__circle');
    
    if(circles.length > 0) {
        const radius = circles[0].r.baseVal.value;
        const circumference = radius * 2 * Math.PI;
        
        circles.forEach(circle => {
            circle.style.strokeDasharray = `${circumference} ${circumference}`;
            circle.style.strokeDashoffset = circumference;
        });
        
        window.setProgress = function(circle, percent) {
            const offset = circumference - (percent / 100) * circumference;
            circle.style.strokeDashoffset = offset;
        }
    }
    
    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start) + "%";
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
    
    /* =========================================
    5. GLOBAL SCROLL OBSERVER (LOOP ANIMATION)
    ========================================= */
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                const skillCircles = entry.target.querySelectorAll('.skill-circle');
                if (skillCircles.length > 0) {
                    skillCircles.forEach(skill => {
                        const circle = skill.querySelector('circle.progress-ring__circle');
                        const percentText = skill.querySelector('.skill-percent');
                        const targetPercent = circle.getAttribute('data-percent');
                        
                        window.setProgress(circle, targetPercent);
                        animateValue(percentText, 0, targetPercent, 1500);
                    });
                }
                
            } else {
                entry.target.classList.remove('active');
                
                const skillCircles = entry.target.querySelectorAll('.skill-circle');
                if (skillCircles.length > 0) {
                    skillCircles.forEach(skill => {
                        const circle = skill.querySelector('circle.progress-ring__circle');
                        const percentText = skill.querySelector('.skill-percent');
                        
                        if(circle) {
                            const radius = circle.r.baseVal.value;
                            const circumference = radius * 2 * Math.PI;
                            circle.style.strokeDashoffset = circumference; 
                        }
                        if(percentText) percentText.innerHTML = "0%";
                    });
                }
            }
        });
    }, {
        threshold: 0.15
    });
    
    revealElements.forEach(el => scrollObserver.observe(el));
    
    /* =========================================
    6. PARTICLE SYSTEM
    ========================================= */
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray;
        
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        function getParticleColor() {
            return isDarkMode ? 'rgba(255, 255, 255, 0.2)' : 'rgba(33, 42, 62, 0.2)';
        }
        function getLineColor() {
            return isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(33, 42, 62, 0.05)';
        }
        
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 3 + 1;
                this.speedX = Math.random() * 1 - 0.5;
                this.speedY = Math.random() * 1 - 0.5;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
                if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
            }
            draw() {
                ctx.fillStyle = getParticleColor();
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        
        function initParticles() {
            particlesArray = [];
            let numberOfParticles = (canvas.height * canvas.width) / 9000;
            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        }
        
        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
                
                for (let j = i; j < particlesArray.length; j++) {
                    const dx = particlesArray[i].x - particlesArray[j].x;
                    const dy = particlesArray[i].y - particlesArray[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 100) {
                        ctx.beginPath();
                        ctx.strokeStyle = getLineColor();
                        ctx.lineWidth = 1;
                        ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                        ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                        ctx.stroke();
                        ctx.closePath();
                    }
                }
            }
            requestAnimationFrame(animateParticles);
        }
        
        initParticles();
        animateParticles();
        
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        });
    }
    
    /* =========================================
    7. CUSTOM CURSOR INVERTED LOGIC
    ========================================= */
    const cursor = document.getElementById('cursorInverted');
    
    // Hanya jalankan jika device memiliki mouse dan elemen ada
    if (window.matchMedia("(pointer: fine)").matches && cursor) {
        
        // 1. Gerakkan Kursor
        window.addEventListener("mousemove", function (e) {
            const posX = e.clientX;
            const posY = e.clientY;
            
            // Update posisi langsung (sangat responsif)
            cursor.style.left = `${posX}px`;
            cursor.style.top = `${posY}px`;
        });
        
        // 2. Efek Membesar saat Hover Link/Button
        // Pilih semua elemen yang bisa diklik
        const interactiveElements = document.querySelectorAll('a, button, .theme-toggle, .about-expandable, .project-card, .skill-circle');
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('hovering');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('hovering');
            });
        });
        
    } else {
        // Jika di HP, sembunyikan custom cursor
        if(cursor) cursor.style.display = 'none';
    }
    
    /* =========================================
    8. HERO 3D TILT EFFECT
    ========================================= */
    const heroWrapper = document.getElementById('heroWrapper');
    const tiltBox = heroWrapper.querySelector('.tilt-box');
    
    if (heroWrapper && tiltBox) {
        // Saat mouse bergerak di atas gambar
        heroWrapper.addEventListener('mousemove', (e) => {
            const rect = heroWrapper.getBoundingClientRect();
            // Hitung posisi mouse relatif terhadap tengah gambar
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            // Faktor kekuatan rotasi (semakin kecil pembagi, semakin miring)
            const rotateX = -y / 10; 
            const rotateY = x / 10;
            
            // Terapkan rotasi
            tiltBox.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        // Saat mouse keluar, kembalikan ke posisi tegak
        heroWrapper.addEventListener('mouseleave', () => {
            tiltBox.style.transform = `rotateX(0deg) rotateY(0deg)`;
            // Tambahkan transisi lambat saat reset agar smooth
            tiltBox.style.transition = 'transform 0.5s ease';
        });
        
        // Hapus transisi lambat saat mouse masuk lagi agar responsif
        heroWrapper.addEventListener('mouseenter', () => {
            tiltBox.style.transition = 'transform 0.1s ease-out';
        });
    }
    
    /* =========================================
    9. STACKED CARDS ANIMATION
    ========================================= */
    const stackArea = document.querySelector('.stack-area');
    const cards = document.querySelectorAll('.card-stack');
    
    if (stackArea && cards.length > 0) {
        
        window.addEventListener('scroll', () => {
            // Jarak scroll saat ini dari atas dokumen
            const scrollTop = window.scrollY;
            
            cards.forEach((card, index) => {
                // Hitung posisi kartu relatif terhadap viewport
                const cardTop = card.getBoundingClientRect().top;
                
                // Logika: Jika kartu menempel di top (sticky) dan ada kartu lain di bawahnya naik
                // Kartu ini harus mengecil sedikit
                
                // Kita cek jarak kartu berikutnya
                const nextCard = cards[index + 1];
                
                if (nextCard) {
                    const nextCardTop = nextCard.getBoundingClientRect().top;
                    
                    // Jarak antara kartu ini dan kartu berikutnya
                    // Saat nextCard naik mendekati 100px (posisi sticky), kita mulai animasi
                    const distance = nextCardTop - 100; // 100 adalah nilai top sticky di CSS
                    
                    // Jika jarak memendek (nextCard menumpuk), scale down kartu ini
                    if (distance < 500 && distance > 0) {
                        // Rumus mapping: distance 500 -> scale 1, distance 0 -> scale 0.9
                        const scale = 0.9 + (distance / 5000); 
                        // opacity juga berkurang sedikit
                        const opacity = 0.5 + (distance / 1000); 
                        
                        card.style.transform = `scale(${scale})`;
                        card.style.opacity = `${opacity}`;
                    } else if (distance <= 0) {
                        // Jika sudah tertutup total
                        card.style.transform = `scale(0.9)`;
                        card.style.opacity = `0.5`;
                    } else {
                        // Jika masih jauh
                        card.style.transform = `scale(1)`;
                        card.style.opacity = `1`;
                    }
                }
            });
        });
    }
    
    /* === LOGIKA GLOW EFFECT UNTUK PROFILE CARD === */
    const glowTargets = document.querySelectorAll('.mouse-glow-target');
    
    if (glowTargets.length > 0) {
        glowTargets.forEach(target => {
            target.addEventListener('mousemove', (e) => {
                // 1. Ambil posisi kartu
                const rect = target.getBoundingClientRect();
                
                // 2. Hitung posisi mouse relatif terhadap kartu
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                // 3. Kirim koordinat ke CSS
                target.style.setProperty('--mouse-x', `${x}px`);
                target.style.setProperty('--mouse-y', `${y}px`);
            });
        });
    }
    
    /* =========================================
    10. HACKER TEXT EFFECT (SCRAMBLE)
    ========================================= */
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    
    document.querySelectorAll(".hacker-text").forEach(element => {
        
        element.addEventListener("mouseover", event => {
            let iteration = 0;
            const originalText = event.target.dataset.value;
            
            clearInterval(event.target.interval);
            
            event.target.interval = setInterval(() => {
                event.target.innerText = originalText
                .split("")
                .map((letter, index) => {
                    if(index < iteration) {
                        return originalText[index];
                    }
                    return letters[Math.floor(Math.random() * 26)];
                })
                .join("");
                
                if(iteration >= originalText.length){ 
                    clearInterval(event.target.interval);
                }
                
                iteration += 1 / 3; // Kecepatan transisi huruf
            }, 30); // Kecepatan acak (ms)
        });
    });
    
    
    /* =========================================
    11. MAGNETIC BUTTON EFFECT
    ========================================= */
    const magneticBtns = document.querySelectorAll(".magnetic-btn");
    
    magneticBtns.forEach((btn) => {
        btn.addEventListener("mousemove", (e) => {
            const position = btn.getBoundingClientRect();
            // Hitung jarak mouse dari tengah tombol
            const x = e.clientX - position.left - position.width / 2;
            const y = e.clientY - position.top - position.height / 2;
            
            // Gerakkan tombol sedikit mengikuti mouse (angka 0.3 adalah kekuatan magnet)
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.5}px)`;
        });
        
        btn.addEventListener("mouseleave", () => {
            // Kembalikan ke posisi semula saat mouse keluar
            btn.style.transform = "translate(0px, 0px)";
        });
    });
});