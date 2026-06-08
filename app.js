// ===== INITIALIZATION =====
        document.addEventListener('DOMContentLoaded', () => {
            initThemeToggle();
            initParticles();
            initWaveform();
            initCountdown();
            initScrollReveal();
            initCursorOrb();
            initScrollProgress();
            initHeaderScroll();
            initSparkleEffect();
            initBackgroundCanvas();
            initTiltCards();
            renderPiGrid();
        });

        // ===== THEME TOGGLE CONTROLLER =====
        function initThemeToggle() {
            const toggleBtn = document.getElementById('themeToggle');
            if (!toggleBtn) return;

            toggleBtn.addEventListener('click', () => {
                const isLight = document.documentElement.classList.toggle('light-theme');
                localStorage.setItem('theme', isLight ? 'light' : 'dark');
            });
        }

        // ===== PARTICLE SYSTEM =====
        function initParticles() {
            const body = document.body;
            const particleCount = 30;
            const colors = ['var(--primary-cyan)', 'var(--primary-blue)', 'var(--accent-purple)', 'var(--accent-magenta)'];

            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.classList.add('floating-particle');
                const size = Math.random() * 4 + 2;
                const duration = Math.random() * 15 + 10;
                const delay = Math.random() * 10;
                const left = Math.random() * 100;
                const maxOpacity = Math.random() * 0.4 + 0.2;

                particle.style.cssText = `
                    --size: ${size}px;
                    --color: ${colors[Math.floor(Math.random() * colors.length)]};
                    --duration: ${duration}s;
                    --delay: ${delay}s;
                    --max-opacity: ${maxOpacity};
                    left: ${left}%;
                `;
                body.appendChild(particle);
            }
        }

        // ===== INTERACTIVE WAVEFORM =====
        function initWaveform() {
            const container = document.getElementById('csWaveform');
            const barCount = 40;
            let isPlaying = true;

            for (let i = 0; i < barCount; i++) {
                const bar = document.createElement('div');
                bar.classList.add('cs-wave-bar');
                const centerDistance = Math.abs(i - barCount / 2) / (barCount / 2);
                const maxH = 50 - centerDistance * 35;
                const minH = 5 + Math.random() * 5;
                const speed = 0.8 + Math.random() * 0.8;

                bar.style.cssText = `
                    --wave-min: ${minH}px;
                    --wave-max: ${maxH}px;
                    --wave-speed: ${speed}s;
                    animation-delay: ${i * 0.05}s;
                `;
                container.insertBefore(bar, container.querySelector('.wave-label'));
            }

            // Click to toggle animation
            container.addEventListener('click', () => {
                isPlaying = !isPlaying;
                const bars = container.querySelectorAll('.cs-wave-bar');
                bars.forEach(bar => {
                    bar.style.animationPlayState = isPlaying ? 'running' : 'paused';
                });
                container.querySelector('.wave-label').textContent = isPlaying ? 'CLICK TO PAUSE' : 'CLICK TO PLAY';
            });

            // Hover interaction: intensify
            container.addEventListener('mousemove', (e) => {
                const rect = container.getBoundingClientRect();
                const mouseX = e.clientX - rect.left;
                const bars = container.querySelectorAll('.cs-wave-bar');

                bars.forEach((bar, index) => {
                    const barX = (index / bars.length) * rect.width;
                    const dist = Math.abs(mouseX - barX);
                    const intensity = Math.max(0, 1 - dist / 100);
                    const extraH = intensity * 20;
                    bar.style.filter = `brightness(${1 + intensity * 0.5})`;
                    bar.style.transform = `scaleY(${1 + intensity * 0.3})`;
                });
            });

            container.addEventListener('mouseleave', () => {
                const bars = container.querySelectorAll('.cs-wave-bar');
                bars.forEach(bar => {
                    bar.style.filter = '';
                    bar.style.transform = '';
                });
            });
        }

        // ===== COUNTDOWN TIMER =====
        function initCountdown() {
            // Event date: June 10, 2026 (Thai year 2569)
            const eventDate = new Date('2026-06-10T09:00:00+07:00');

            function update() {
                const now = new Date();
                const diff = eventDate - now;

                if (diff <= 0) {
                    document.getElementById('csDays').textContent = '00';
                    document.getElementById('csHours').textContent = '00';
                    document.getElementById('csMinutes').textContent = '00';
                    document.getElementById('csSeconds').textContent = '00';
                    return;
                }

                const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((diff % (1000 * 60)) / 1000);

                animateNumber('csDays', days);
                animateNumber('csHours', hours);
                animateNumber('csMinutes', minutes);
                animateNumber('csSeconds', seconds);
            }

            function animateNumber(id, newVal) {
                const el = document.getElementById(id);
                const formatted = String(newVal).padStart(2, '0');
                if (el.textContent !== formatted) {
                    el.style.transform = 'translateY(-5px)';
                    el.style.opacity = '0.5';
                    setTimeout(() => {
                        el.textContent = formatted;
                        el.style.transform = 'translateY(0)';
                        el.style.opacity = '1';
                    }, 150);
                }
            }

            update();
            setInterval(update, 1000);
        }

        // ===== SCROLL REVEAL =====
        function initScrollReveal() {
            const elements = document.querySelectorAll('.cs-scroll-reveal, .cs-feature-card');

            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry, index) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.classList.add('visible');
                        }, index * 150);
                    }
                });
            }, { threshold: 0.15 });

            elements.forEach(el => observer.observe(el));
        }

        // ===== CURSOR ORB =====
        function initCursorOrb() {
            const orb = document.getElementById('cursorOrb');
            let mouseX = window.innerWidth / 2;
            let mouseY = window.innerHeight / 2;
            let orbX = mouseX;
            let orbY = mouseY;

            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
            });

            function animate() {
                orbX += (mouseX - orbX) * 0.08;
                orbY += (mouseY - orbY) * 0.08;
                orb.style.left = orbX + 'px';
                orb.style.top = orbY + 'px';
                requestAnimationFrame(animate);
            }
            animate();
        }

        // ===== SCROLL PROGRESS =====
        function initScrollProgress() {
            const progressBar = document.getElementById('scrollProgress');

            window.addEventListener('scroll', () => {
                const scrollTop = window.scrollY;
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                const progress = (scrollTop / docHeight) * 100;
                progressBar.style.width = progress + '%';
            });
        }

        // ===== HEADER SCROLL =====
        function initHeaderScroll() {
            const header = document.getElementById('csHeader');

            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });
        }

        // ===== SPARKLE CLICK EFFECT =====
        function initSparkleEffect() {
            document.addEventListener('click', (e) => {
                createSparkles(e.clientX, e.clientY);
            });

            function createSparkles(x, y) {
                const colors = ['#00e5ff', '#2979ff', '#7c4dff', '#e040fb', '#ffffff'];
                for (let i = 0; i < 6; i++) {
                    const sparkle = document.createElement('div');
                    sparkle.classList.add('sparkle');
                    const size = Math.random() * 8 + 4;
                    const angle = (Math.PI * 2 / 6) * i;
                    const distance = Math.random() * 40 + 20;
                    const offsetX = Math.cos(angle) * distance;
                    const offsetY = Math.sin(angle) * distance;

                    sparkle.style.cssText = `
                        left: ${x + offsetX}px;
                        top: ${y + offsetY}px;
                        width: ${size}px;
                        height: ${size}px;
                        background: ${colors[Math.floor(Math.random() * colors.length)]};
                        border-radius: 50%;
                    `;
                    document.body.appendChild(sparkle);
                    setTimeout(() => sparkle.remove(), 600);
                }
            }
        }

        // ===== PI PROFILES EXPLORER =====
        const piProfiles = [
            {
                name: "Analyzer",
                category: "analytical",
                badgeText: "Analytical Profile",
                icon: "assets/pi-profiles/analyzer.png",
                desc: "เข้มงวด, มาตรฐานสูง, มีระเบียบและมีบุคลิกที่ค่อนข้างสงบเงียบ รวบรวมข้อมูลข้อเท็จจริงก่อนทำการตัดสินใจ",
                needs: ["ต้องการเข้าใจภาพรวม", "ต้องการการคิดวิเคราะห์", "ต้องการทำงานอย่างรวดเร็ว", "ต้องการทำงานโดยไม่มีข้อผิดพลาด"],
                behaviors: ["แน่วแน่", "เข้มงวด", "ครุ่นคิด", "ละเอียดถี่ถ้วน"]
            },
            {
                name: "Controller",
                category: "analytical",
                badgeText: "Analytical Profile",
                icon: "assets/pi-profiles/controller.png",
                desc: "มีระเบียบ, ทำงานด้วยความรวดเร็ว, มีความรับผิดชอบและต้องการข้อเท็จจริง เชี่ยวชาญในงานของตนเอง",
                needs: ["ต้องการแก้ปัญหาด้วยตนเอง", "ต้องการคิดวิเคราะห์", "ต้องการทำงานอย่างรวดเร็ว", "ต้องการเข้าใจในกฎเกณฑ์และกฎระเบียบ"],
                behaviors: ["ควบคุมสิ่งต่างๆ ด้วยตนเอง", "เน้นข้อเท็จจริง", "ใจเร็ว", "แม่นยำ"]
            },
            {
                name: "Specialist",
                category: "analytical",
                badgeText: "Analytical Profile",
                icon: "assets/pi-profiles/specialist.png",
                desc: "ระมัดระวังและยึดถืออำนาจหน้าที่เป็นสำคัญ, เน้นเรื่องรายละเอียด และพร้อมให้ความร่วมมือ",
                needs: ["ต้องการได้รับการสนับสนุน", "ต้องการโอกาสในการทำงานกับข้อเท็จจริง", "ต้องการทำงานอย่างรวดเร็วกว่ามาตรฐาน", "ต้องการเข้าใจในกฎเกณฑ์และกฎระเบียบ"],
                behaviors: ["ปฏิบัติตามกฎและนโยบาย", "เน้นข้อเท็จจริง", "รวดเร็ว", "แม่นยำ"]
            },
            {
                name: "Strategist",
                category: "analytical",
                badgeText: "Analytical Profile",
                icon: "assets/pi-profiles/strategist.png",
                desc: "มองภาพใหญ่ ให้ความสำคัญกับผลลัพธ์, จริงจัง และชอบติดตามและควบคุมงานต่างๆ อย่างใกล้ชิด",
                needs: ["ต้องการเข้าใจภาพรวม", "ต้องการการคิดวิเคราะห์", "ต้องการความหลากหลายและความยืดหยุ่น", "ต้องการเวลาในการพัฒนาศักยภาพ"],
                behaviors: ["อิสระ", "ไตร่ตรอง", "เข้มงวด", "มีระเบียบ"]
            },
            {
                name: "Venturer",
                category: "analytical",
                badgeText: "Analytical Profile",
                icon: "assets/pi-profiles/venturer.png",
                desc: "จะมีแรงผลักดันในตนเอง มุ่งเน้นที่เป้าหมาย, คิดนอกกรอบ ให้ความสำคัญกับเป้าหมายและเป็นนักคิดริเริ่ม",
                needs: ["ต้องการอิสระ", "ต้องการโอกาสในการคิดไตร่ตรอง", "ต้องการความหลากหลาย", "ต้องการอิสระจากแบบแผนหรือกฎระเบียบ"],
                behaviors: ["สั่งการ", "คิดวิเคราะห์", "มีแรงผลักดันในตนเอง", "คิดนอกกรอบ"]
            },
            {
                name: "Altruist",
                category: "social",
                badgeText: "Social Profile",
                icon: "assets/pi-profiles/altruist.png",
                desc: "เข้ากับผู้อื่นได้ดีและชอบให้ความร่วมมือ, เที่ยงตรง, สามัคคีและมักจะเป็นคนแรกที่เสนอตัวเมื่อผู้อื่นต้องการ",
                needs: ["ต้องการความสามัคคี", "ต้องการปฏิสัมพันธ์และร่วมมือกับผู้อื่น", "ต้องการการจัดการงานที่มีความหลากหลาย", "ต้องการทราบความคาดหวังที่ชัดเจน"],
                behaviors: ["ให้ความร่วมมือ", "ชอบเข้าสังคม", "รวดเร็ว", "ทำงานเป็นระบบ"]
            },
            {
                name: "Captain",
                category: "social",
                badgeText: "Social Profile",
                icon: "assets/pi-profiles/captain.png",
                desc: "เป็นนักแก้ปัญหา ชอบการเปลี่ยนแปลงและความคิดสร้างสรรค์ใหม่ๆ ในขณะที่ต้องการควบคุมภาพรวม",
                needs: ["ต้องการอิสระ", "ต้องการสร้างสัมพันธ์กับผู้อื่น", "ต้องการความหลากหลายและเปลี่ยนแปลง", "ต้องการความยืดหยุ่น"],
                behaviors: ["ท้าทาย, ชอบแข่งขัน", "กระตือรือร้น", "คิดนอกกรอบ"]
            },
            {
                name: "Collaborator",
                category: "social",
                badgeText: "Social Profile",
                icon: "assets/pi-profiles/collaborator.png",
                desc: "เป็นมิตร, เข้าอกเข้าใจ, มีความกระตือรือร้น, เป็นเพื่อนร่วมทีมที่อดทน มักทำให้ผู้อื่นพึงพอใจและสบายใจ",
                needs: ["ต้องการความเป็นมิตร", "ต้องการทำงานร่วมกับผู้อื่น", "ต้องการทีมที่คอยสนับสนุน", "ต้องการอิสระในการแสดงความคิดเห็น"],
                behaviors: ["ให้ความร่วมมือ", "เห็นอกเห็นใจ", "อดทน", "สบายๆ"]
            },
            {
                name: "Maverick",
                category: "social",
                badgeText: "Social Profile",
                icon: "assets/pi-profiles/maverick.png",
                desc: "มีความคิดสร้างสรรค์, คิดนอกกรอบ, โน้มน้าวใจ, กล้าคิด กล้าทำและไม่ย่อท้อต่อความล้มเหลว",
                needs: ["ต้องการความท้าทาย", "ต้องการโอกาสในการโน้มน้าว ชักจูงผู้อื่น", "ต้องการความหลากหลาย", "ต้องการเป็นอิสระจากการถูกควบคุมหรือกฎเกณฑ์"],
                behaviors: ["กล้าเสี่ยง", "กระตือรือร้น", "มีแรงผลักดันในตนเอง", "อดทนต่อความไม่แน่นอน"]
            },
            {
                name: "Persuader",
                category: "social",
                badgeText: "Social Profile",
                icon: "assets/pi-profiles/persuader.png",
                desc: "รับความเสี่ยงได้, เปิดเผย, สร้างความแตกต่าง, สร้างแรงจูงใจให้กับทีมและต้องการเป็นที่ยอมรับในสังคม",
                needs: ["ต้องการอิสระ", "ต้องการโอกาสในการปฏิสัมพันธ์กับผู้คน", "ต้องการความหลากหลายและเปลี่ยนแปลง", "ต้องการอิสระจากกรอบการทำงานที่เข้มงวด"],
                behaviors: ["มีความมั่นใจในตนเอง", "พูดจาโน้มน้าว", "รวดเร็ว", "เป็นกันเอง"]
            },
            {
                name: "Promoter",
                category: "social",
                badgeText: "Social Profile",
                icon: "assets/pi-profiles/promoter.png",
                desc: "สบายๆ, เปิดเผย, ยืดหยุ่น, โน้มน้าวใจและมีชั้นเชิง, ชอบพูดคุยและสร้างความรู้จักและให้การสนับสนุน",
                needs: ["ต้องการความปรองดอง", "ต้องการการยอมรับในสังคม", "ต้องการทีมที่คอยสนับสนุน", "ต้องการอิสระจากกรอบการทำงาน"],
                behaviors: ["ให้ความร่วมมือ", "ชอบเข้าสังคม", "อดทน", "ยืดหยุ่น"]
            },
            {
                name: "Adapter",
                category: "stabilizing",
                badgeText: "Stabilizing Profile",
                icon: "assets/pi-profiles/adapter.png",
                desc: "เป็นเสมือนคนกลางที่คอยเชื่อมสิ่งต่างๆ, สบายๆ และสามารถปรับตัวเข้ากับสถานการณ์ต่างๆ ได้เร็ว",
                needs: ["มีแรงผลักดันทั้งสี่ค่าอยู่ในระดับที่ใกล้เคียงกัน จึงไม่มีแรงผลักดันที่ชัดเจนที่จะกระตุ้นความต้องการหรือพฤติกรรมของพวกเขา อาจเป็นคนที่อ่านได้ยาก เพราะไม่มีแรงผลักดันที่ทำให้เกิดพฤติกรรมที่ชัดเจน ซึ่งความยืดหยุ่นถือเป็นจุดเด่นของคนกลุ่มนี้"],
                behaviors: ["พฤติกรรมมีความยืดหยุ่นมาก"]
            },
            {
                name: "Artisan",
                category: "stabilizing",
                badgeText: "Stabilizing Profile",
                icon: "assets/pi-profiles/artisan.png",
                desc: "ช่วยเหลือผู้อื่นและชอบวิเคราะห์ ในขณะเดียวกันก็ผลิตงานที่มีความถูกต้องและแม่นยำสูง",
                needs: ["ต้องการเข้าใจสิ่งต่างๆ", "ต้องการเวลาในการคิดวิเคราะห์", "ต้องการสภาพแวดล้อมการทำงานที่มั่นคง", "ต้องการความรู้ที่เกี่ยวข้องกับตำแหน่งงาน"],
                behaviors: ["รับฟังผู้อื่น", "คิดวิเคราะห์", "รอบคอบ, สุขุม", "แม่นยำ"]
            },
            {
                name: "Guardian",
                category: "stabilizing",
                badgeText: "Stabilizing Profile",
                icon: "assets/pi-profiles/guardian.png",
                desc: "ให้ความช่วยเหลือผู้อื่น, ชอบงานที่ต้องลงรายละเอียดและใช้ทักษะ, รอบคอบ, มั่นคงและเชื่อถือได้",
                needs: ["ต้องการความแน่ใจ", "ต้องการเวลาในการสร้างความเชื่อใจผู้อื่น", "ต้องการลำดับความสำคัญที่ชัดเจน", "ต้องการทำงานอย่างไม่ผิดพลาด"],
                behaviors: ["ช่วยเหลือเกื้อกูล", "มีส่วนร่วมกับการทำงาน", "มั่นคง", "แข็งขัน"]
            },
            {
                name: "Operator",
                category: "stabilizing",
                badgeText: "Stabilizing Profile",
                icon: "assets/pi-profiles/operator.png",
                desc: "มีความอดทน, ยุติธรรม, เป็นเพื่อนร่วมทีมที่พร้อมให้ความร่วมมือและสามารถรับมือกับสถานการณ์ต่างๆ ได้",
                needs: ["ต้องการความแน่ใจ", "ต้องการทำงานกับข้อเท็จจริง", "ต้องการลำดับความสำคัญที่ชัดเจน", "ต้องการเข้าใจในกฎระเบียบและแบบแผน"],
                behaviors: ["ให้ความร่วมมือ", "จริงจัง", "มั่นคง", "ละเอียดถี่ถ้วน"]
            },
            {
                name: "Individualist",
                category: "persistent",
                badgeText: "Persistent Profile",
                icon: "assets/pi-profiles/individualist.png",
                desc: "มีความมีความเป็นตัวของตัวเองสูงและมั่นใจในคิดของตน และมุ่งเน้นในเรื่องของผลลัพธ์เป็นหลัก",
                needs: ["ต้องการอิสระ", "ต้องการทำงานโดยใช้ข้อเท็จจริง", "ต้องการลำดับความสำคัญที่ชัดเจน", "ต้องการความยืดหยุ่น"],
                behaviors: ["มั่นใจในตนเอง", "คิดวิเคราะห์", "ตามแบบแผน", "ไม่ตามกฎระเบียบ"]
            },
            {
                name: "Scholar",
                category: "persistent",
                badgeText: "Persistent Profile",
                icon: "assets/pi-profiles/scholar.png",
                desc: "มีความแม่นยำ, สื่อสารน้อย, มีจินตนาการและความต้องการทางด้านเทคนิคที่สูง ชอบที่จะทำงานด้วยตนเอง",
                needs: ["ต้องการอิสระ", "ต้องการเวลาพินิจ พิเคราะห์", "ต้องการสภาพแวดล้อมการทำงานที่มั่นคง", "ต้องการทำงานอย่างไม่ผิดพลาด"],
                behaviors: ["ควบคุมสิ่งต่างๆ ด้วยตนเอง", "มีพื้นที่ส่วนตัว", "รอบคอบ", "ครุ่นคิด"]
            }
        ];

        let activeFilter = 'all';
        let searchQuery = '';
        let filteredProfiles = [...piProfiles];
        let currentModalIndex = -1;

        // Render Grid
        function renderPiGrid() {
            const grid = document.getElementById('piExplorerGrid');
            if (!grid) return;
            grid.innerHTML = '';

            filteredProfiles = piProfiles.filter(p => {
                const matchesFilter = activeFilter === 'all' || p.category === activeFilter;
                const matchesSearch = searchQuery === '' || 
                    p.name.toLowerCase().includes(searchQuery) || 
                    p.desc.toLowerCase().includes(searchQuery) ||
                    p.badgeText.toLowerCase().includes(searchQuery);
                return matchesFilter && matchesSearch;
            });

            if (filteredProfiles.length === 0) {
                grid.innerHTML = `
                    <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted); font-family: var(--font-thai);">
                        <i class="fa-solid fa-face-frown" style="font-size: 2.5rem; margin-bottom: 15px; color: var(--primary-cyan);"></i>
                        <p>ไม่พบโปรไฟล์ที่คุณกำลังค้นหา</p>
                    </div>
                `;
                return;
            }

            filteredProfiles.forEach((p, index) => {
                const globalIndex = piProfiles.indexOf(p);
                const card = document.createElement('div');
                card.className = `pi-explorer-card ${p.category}`;
                card.setAttribute('onclick', `openPiModal(${globalIndex})`);
                card.innerHTML = `
                    <div>
                        <div class="pi-card-top">
                            <div class="pi-card-icon-wrap">
                                <img src="${p.icon}" alt="${p.name}">
                            </div>
                            <div class="pi-card-meta">
                                <h3 class="pi-card-name">${p.name}</h3>
                                <span class="pi-card-badge ${p.category}">${p.badgeText}</span>
                            </div>
                        </div>
                        <p class="pi-card-text">${p.desc}</p>
                    </div>
                    <button class="pi-card-btn">ดูรายละเอียดโปรไฟล์ <i class="fa-solid fa-arrow-right"></i></button>
                `;
                grid.appendChild(card);
            });
        }

        // Filter Function
        function filterPi(category) {
            activeFilter = category;
            
            // Toggle active button
            const buttons = document.querySelectorAll('.pi-filter-btn');
            buttons.forEach(btn => {
                const isMatch = btn.getAttribute('onclick').includes(`'${category}'`);
                if (isMatch) btn.classList.add('active');
                else btn.classList.remove('active');
            });

            renderPiGrid();
        }

        // Search Function
        function searchPi() {
            const input = document.getElementById('piSearchInput');
            if (input) {
                searchQuery = input.value.trim().toLowerCase();
            }
            renderPiGrid();
        }

        // Open Modal
        function openPiModal(index) {
            currentModalIndex = index;
            const p = piProfiles[index];
            if (!p) return;

            const modal = document.getElementById('piDetailModal');
            const header = document.getElementById('piModalHeader');
            const iconContainer = document.getElementById('piModalIconContainer');
            const nameEl = document.getElementById('piModalName');
            const badgeEl = document.getElementById('piModalBadge');
            const descEl = document.getElementById('piModalDesc');
            const needsList = document.getElementById('piModalNeedsList');
            const behaviorsList = document.getElementById('piModalBehaviorsList');
            const pageEl = document.getElementById('piModalPage');

            // Header Class
            header.className = `pi-modal-header ${p.category}`;
            iconContainer.className = `pi-modal-icon-container ${p.category}`;
            iconContainer.innerHTML = `<img src="${p.icon}" alt="${p.name}">`;

            // Text content
            nameEl.textContent = p.name;
            badgeEl.className = `pi-modal-badge ${p.category}`;
            badgeEl.textContent = p.badgeText;
            descEl.textContent = p.desc;

            // Needs List
            needsList.innerHTML = '';
            p.needs.forEach(n => {
                const li = document.createElement('li');
                li.innerHTML = `<i class="fa-solid fa-clipboard-check"></i> <span>${n}</span>`;
                needsList.appendChild(li);
            });

            // Behaviors List
            behaviorsList.innerHTML = '';
            p.behaviors.forEach(b => {
                const li = document.createElement('li');
                li.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${b}</span>`;
                behaviorsList.appendChild(li);
            });

            // Page Indicator
            pageEl.textContent = `${index + 1} / ${piProfiles.length}`;

            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        // Close Modal
        function closePiModal() {
            const modal = document.getElementById('piDetailModal');
            if (modal) {
                modal.classList.remove('active');
            }
            document.body.style.overflow = '';
        }

        // Navigate inside Modal
        function navigateModal(direction) {
            let nextIndex = currentModalIndex + direction;
            if (nextIndex < 0) nextIndex = piProfiles.length - 1;
            if (nextIndex >= piProfiles.length) nextIndex = 0;

            openPiModal(nextIndex);
        }

        // Add key listener for modal closure and navigation
        document.addEventListener('keydown', (e) => {
            const modal = document.getElementById('piDetailModal');
            if (modal && modal.classList.contains('active')) {
                if (e.key === 'Escape') closePiModal();
                else if (e.key === 'ArrowRight') navigateModal(1);
                else if (e.key === 'ArrowLeft') navigateModal(-1);
            }
        });

        // ===== BACKGROUND CANVAS (Stars) =====
        function initBackgroundCanvas() {
            const canvas = document.getElementById('bgCanvas');
            const ctx = canvas.getContext('2d');
            let stars = [];
            let mouseX = 0;
            let mouseY = 0;

            function resize() {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
            }

            function createStars() {
                stars = [];
                const count = Math.floor((canvas.width * canvas.height) / 8000);
                for (let i = 0; i < count; i++) {
                    stars.push({
                        x: Math.random() * canvas.width,
                        y: Math.random() * canvas.height,
                        radius: Math.random() * 1.5 + 0.3,
                        alpha: Math.random() * 0.5 + 0.1,
                        speed: Math.random() * 0.5 + 0.1,
                        phase: Math.random() * Math.PI * 2,
                    });
                }
            }

            function drawStars() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                
                const isLight = document.documentElement.classList.contains('light-theme');
                const r = isLight ? 0 : 0;
                const g = isLight ? 122 : 229;
                const b = isLight ? 135 : 255;

                stars.forEach(star => {
                    star.phase += star.speed * 0.01;
                    const alpha = star.alpha * (0.5 + 0.5 * Math.sin(star.phase));

                    // Mouse proximity glow
                    const dx = star.x - mouseX;
                    const dy = star.y - mouseY;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    const proximity = Math.max(0, 1 - dist / 200);

                    ctx.beginPath();
                    ctx.arc(star.x, star.y, star.radius + proximity * 2, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha + proximity * 0.5})`;
                    ctx.fill();

                    if (proximity > 0.3) {
                        ctx.beginPath();
                        ctx.arc(star.x, star.y, star.radius + proximity * 6, 0, Math.PI * 2);
                        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${proximity * 0.1})`;
                        ctx.fill();
                    }
                });

                // Draw connecting lines between nearby stars
                for (let i = 0; i < stars.length; i++) {
                    for (let j = i + 1; j < stars.length; j++) {
                        const dx = stars[i].x - stars[j].x;
                        const dy = stars[i].y - stars[j].y;
                        const dist = Math.sqrt(dx * dx + dy * dy);

                        if (dist < 100) {
                            const alpha = (1 - dist / 100) * 0.08;
                            ctx.beginPath();
                            ctx.moveTo(stars[i].x, stars[i].y);
                            ctx.lineTo(stars[j].x, stars[j].y);
                            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
                            ctx.lineWidth = 0.5;
                            ctx.stroke();
                        }
                    }
                }

                requestAnimationFrame(drawStars);
            }

            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
            });

            window.addEventListener('resize', () => {
                resize();
                createStars();
            });

            resize();
            createStars();
            drawStars();
        }

        // ===== 3D TILT CARDS =====
        function initTiltCards() {
            const cards = document.querySelectorAll('.cs-feature-card, .cs-time-block');

            cards.forEach(card => {
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    const rotateX = (y - centerY) / centerY * -5;
                    const rotateY = (x - centerX) / centerX * 5;

                    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
                });

                card.addEventListener('mouseleave', () => {
                    card.style.transform = '';
                });
            });
        }