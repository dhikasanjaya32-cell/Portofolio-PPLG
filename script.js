document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. FITUR PENGUBAH TEMA (GELAP / TERANG)
    // ==========================================
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlEl = document.documentElement;

    const savedTheme = localStorage.getItem('astro-theme') || 'dark';
    htmlEl.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlEl.setAttribute('data-theme', newTheme);
        localStorage.setItem('astro-theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fa-solid fa-sun';
        } else {
            themeIcon.className = 'fa-solid fa-moon';
        }
    }

    // ==========================================
    // 2. FITUR PENGUBAH BAHASA (INDONESIA / INGGRIS)
    // ==========================================
    const translations = {
        id: {
            nav_profile: "Profil",
            nav_about: "Tentang Saya",
            nav_projects: "Proyek",
            nav_achievements: "Prestasi",
            nav_contact: "Kontak",
            hero_badge: "Penjelajah Kode Masa Depan",
            hero_greeting: "Halo, Saya",
            hero_role: "Siswa Rekayasa Perangkat Lunak | SMK Krian 1",
            hero_btn_work: "Lihat Proyek",
            hero_btn_contact: "Hubungi Saya",
            about_title: "Tentang Saya",
            about_desc: "\"Saya anak SMK Krian 1 Sekarang berada di kelas X RPL 4, Meskipun saya saat ini masih belum sangat paham tentang coding atau materi di jurusan saya, namun saya memiliki rasa ingin tahu yang tinggi dan terus bersemangat menjelajahi dunia teknologi layaknya astronot yang menjelajahi luar angkasa.\"",
            projects_title: "Proyek & Teknologi",
            projects_subtitle: "Fondasi teknologi utama yang sedang saya pelajari dan kembangkan.",
            proj_html_desc: "Membangun kerangka struktur website yang rapi, semantik, dan terorganisir sebagai fondasi utama halaman web modern.",
            proj_css_desc: "Merancang tampilan visual yang estetis, tata letak responsif, animasi halus, serta efek kaca futuristik (Glassmorphism).",
            proj_js_desc: "Menghidupkan website dengan logika pemrograman interaktif, manipulasi DOM, fitur ganti bahasa, dan pengubah tema.",
            achievements_title: "Prestasi & Sertifikat",
            achievements_subtitle: "Rekam jejak pencapaian dan dokumentasi sertifikat selama perjalanan belajar dan kompetisi.",
            cert1_title: "Sertifikat Pleton terfavorit LKBB BRIGASTU",
            cert1_desc: "Penghargaan kategori pleton terfavorit dalam ajang kompetisi LKBB BRIGASTU.",
            cert2_title: "Sertifikat Juara harapan 3 LKBB BRIGASTU",
            cert2_desc: "Pencapaian Juara Harapan 3 berkat kekompakan dan disiplin tim di LKBB BRIGASTU.",
            cert3_title: "Sertifikat Juara Utama 2 LKBB DEG2AN",
            cert3_desc: "Meraih posisi Juara Utama 2 dalam perlombaan baris-berbaris LKBB DEG2AN.",
            cert4_title: "Sertifikat HTML",
            cert4_desc: "Sertifikat kelulusan penguasaan struktur dasar pembuatan halaman web menggunakan HTML.",
            cert5_title: "Sertifikat CSS",
            cert5_desc: "Sertifikat kelulusan perancangan gaya, tata letak, dan desain visual web dengan CSS.",
            contact_title: "Hubungi Saya",
            contact_subtitle: "Kirim sinyal komunikasi melalui platform di bawah ini.",
            footer_text: "Dibuat dengan semangat eksplorasi luar angkasa oleh Siswa X RPL 4 SMK Krian 1"
        },
        en: {
            nav_profile: "Profile",
            nav_about: "About Me",
            nav_projects: "Projects",
            nav_achievements: "Achievements",
            nav_contact: "Contact",
            hero_badge: "Future Code Explorer",
            hero_greeting: "Hello, I'm",
            hero_role: "Software Engineering Student | SMK Krian 1",
            hero_btn_work: "View Projects",
            hero_btn_contact: "Contact Me",
            about_title: "About Me",
            about_desc: "\"I am a student at SMK Krian 1 currently in class X RPL 4. Even though I do not yet deeply understand coding or all the subjects in my major, I have high curiosity and continue to enthusiastically explore the world of technology like an astronaut exploring outer space.\"",
            projects_title: "Projects & Tech",
            projects_subtitle: "Core foundational technologies I am currently learning and developing.",
            proj_html_desc: "Building clean, semantic, and well-organized website structures as the main foundation of modern web pages.",
            proj_css_desc: "Designing aesthetic visuals, responsive layouts, smooth animations, and futuristic glass effects (Glassmorphism).",
            proj_js_desc: "Bringing websites to life with interactive programming logic, DOM manipulation, language switchers, and theme toggles.",
            achievements_title: "Achievements & Certificates",
            achievements_subtitle: "Track record of accomplishments and certificate documentation during my learning and competition journey.",
            cert1_title: "Favorite Platoon Certificate - LKBB BRIGASTU",
            cert1_desc: "Awarded as the favorite platoon in the LKBB BRIGASTU marching competition.",
            cert2_title: "3rd Runner-Up Certificate - LKBB BRIGASTU",
            cert2_desc: "Achieved 3rd Runner-Up thanks to teamwork and discipline at LKBB BRIGASTU.",
            cert3_title: "2nd Main Winner Certificate - LKBB DEG2AN",
            cert3_desc: "Won 2nd Main Winner position in the LKBB DEG2AN marching competition.",
            cert4_title: "HTML Certificate",
            cert4_desc: "Certificate of completion for mastering basic web page structure using HTML.",
            cert5_title: "CSS Certificate",
            cert5_desc: "Certificate of completion for web styling, layouting, and visual design with CSS.",
            contact_title: "Contact Me",
            contact_subtitle: "Send a communication signal through the platforms below.",
            footer_text: "Crafted with space exploration spirit by a X RPL 4 Student at SMK Krian 1"
        }
    };

    let currentLang = localStorage.getItem('astro-lang') || 'id';
    const langToggle = document.getElementById('lang-toggle');
    const langText = document.getElementById('lang-text');

    function applyLanguage(lang) {
        langText.textContent = lang.toUpperCase();
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });
    }

    applyLanguage(currentLang);

    langToggle.addEventListener('click', () => {
        currentLang = currentLang === 'id' ? 'en' : 'id';
        localStorage.setItem('astro-lang', currentLang);
        applyLanguage(currentLang);
    });

    // ==========================================
    // 3. ANIMASI BINTANG LUAR ANGKASA (CANVAS)
    // ==========================================
    const canvas = document.getElementById('starfield');
    const ctx = canvas.getContext('2d');
    let stars = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function createStars() {
        stars = [];
        const starCount = Math.floor((canvas.width * canvas.height) / 9000);
        for (let i = 0; i < starCount; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 1.6 + 0.3,
                speed: Math.random() * 0.35 + 0.05,
                alpha: Math.random()
            });
        }
    }

    function animateStars() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const isDark = htmlEl.getAttribute('data-theme') === 'dark';
        
        stars.forEach(star => {
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fillStyle = isDark 
                ? `rgba(255, 255, 255, ${star.alpha})` 
                : `rgba(2, 132, 199, ${star.alpha * 0.6})`;
            ctx.fill();

            star.y -= star.speed;
            if (star.y < 0) {
                star.y = canvas.height;
                star.x = Math.random() * canvas.width;
            }
        });

        requestAnimationFrame(animateStars);
    }

    window.addEventListener('resize', () => {
        resizeCanvas();
        createStars();
    });

    resizeCanvas();
    createStars();
    animateStars();
});