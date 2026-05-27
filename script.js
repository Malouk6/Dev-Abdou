document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 0. Translation / Language Switch System
    // ==========================================
    const translations = {
        ar: {
            'tab-title': 'عبد الصمد | مبرمج ومصمم ويب',
            'logo': 'عبد<span>الصمد</span>',
            'nav-home': 'الرئيسية',
            'nav-about': 'من أنا',
            'nav-skills': 'مهاراتي',
            'nav-journey': 'مسيرتي',
            'nav-projects': 'مشاريعي',
            'nav-contact': 'تواصل معي',
            'hero-badge': 'مطور برمجيات وستريمر',
            'hero-title': 'أهلاً بك، أنا <span class="highlight">عبد الصمد</span>',
            'hero-subtitle': 'المعروف بـ ',
            'hero-desc': 'أحد أفضل المبرمجين على الديسكورد، بدأت رحلتي في عالم البرمجة عام 2023 ومنذ ذلك الحين وأنا أطور من نفسي في كافة المجالات البرمجية والتصميمية لتقديم حلول إبداعية مبتكرة.',
            'hero-btn-projects': 'استكشف أعمالي <svg class="icon-svg" width="16" height="16" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" fill="none"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>',
            'hero-btn-contact': 'لنتواصل',
            'about-title': 'من <span>أنا</span>',
            'about-subtitle': 'نبذة سريعة عني وعن شغفي',
            'about-card1-title': 'عبد الصمد (عبدو)',
            'about-card1-desc': 'عمري 19 سنة، جزائري. طموح وشغوف بتعلم كل ما هو جديد، وأسعى لبناء إمبراطورية برمجية تقدم حلولاً فريدة.',
            'about-card2-title': 'مبرمج ديسكورد',
            'about-card2-desc': 'أعتبر من أفضل المبرمجين على منصة ديسكورد، متخصص في برمجة البوتات وإدارة السيرفرات باحترافية وأمان.',
            'about-card3-title': 'مصمم مبدع',
            'about-card3-desc': 'أهتم بتصميم الواجهات والمشاريع الإبداعية، مع التركيز القوي على توفير تجربة مستخدم جذابة ومريحة للعين.',
            'about-card4-title': 'ستريمر وصانع محتوى',
            'about-card4-desc': 'منذ عام 2024 بدأت رحلتي في صناعة المحتوى والبث المباشر لأشارك شغفي مع مجتمعي عبر مختلف المنصات.',
            'skills-title': 'مهاراتي <span>وخبراتي</span>',
            'skills-subtitle': 'الأدوات واللغات التي أعتمد عليها',
            'skills-cat1': '<svg class="icon-svg" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg> لغات وتقنيات',
            'skills-cat2': '<svg class="icon-svg" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg> أدوات وتخصصات',
            'skill-tag-server': 'إدارة السيرفرات',
            'journey-title': 'رحلتي <span>وإنجازاتي</span>',
            'journey-subtitle': 'تطور مستمر سنة بعد سنة',
            'journey-item1-title': '2023 - الانطلاقة',
            'journey-item1-desc': 'دخول عالم البرمجة واكتشاف الشغف بكتابة الأكواد، بداية رحلة التعلم والتطور المستمر في شتى المجالات.',
            'journey-item2-title': '2024 - صناعة المحتوى',
            'journey-item2-desc': 'دخول عالم البثوث المباشرة (ستريمر)، والتوسع والانتشار باسم "عبدو" عبر منصات إنستا، ديسكورد، فيسبوك ويوتيوب.',
            'journey-item3-title': '2025 - القيادة والإدارة',
            'journey-item3-desc': 'أصبحت مسؤولاً عن ديسكورد "صنايعي" ومسؤولاً عن "جناح ستديو"، محققاً مكانة مرموقة كأحد أفضل المبرمجين في الساحة.',
            'projects-title': 'أبرز <span>مشاريعي</span>',
            'projects-subtitle': 'أعمالي في البرمجة والتصميم',
            'proj1-title': 'بوت سيستم',
            'proj-cat-discord': 'برمجة ديسكورد',
            'proj1-desc': 'نظام متكامل لإدارة سيرفرات الديسكورد، يحتوي على العديد من الميزات لتسهيل إدارة وحماية المجتمع.',
            'proj2-title': 'بوت تكت',
            'proj2-desc': 'بوت متطور لإدارة التذاكر والدعم الفني داخل السيرفرات بكفاءة وسرعة عالية وبأدوات متقدمة.',
            'proj3-title': 'بوت الأدمن',
            'proj3-desc': 'بوت مخصص للحماية القوية وإدارة الصلاحيات والرقابة على السيرفرات بشكل دقيق وتلقائي.',
            'proj4-title': 'جنة ستديو',
            'proj-cat-design': 'تصميم',
            'proj4-desc': 'المشاركة في تصميم وتأسيس "جنة ستديو"، لتقديم أفضل الخدمات الإبداعية والتصاميم المميزة.',
            'proj5-title': 'توب فايت',
            'proj5-desc': 'مشروع متميز قمت بتصميمه، يبرز مهاراتي في إنتاج أعمال بصرية رائعة وتجارب مستخدم مميزة.',
            'proj6-title': 'صنايعي',
            'proj-cat-admin': 'إدارة',
            'proj6-desc': 'العمل كمسؤول ومبرمج لسيرفر "صنايعي" للارتقاء بمستوى السيرفر والمجتمع بشكل كامل.',
            'contact-title': 'لنبقى على <span>تواصل</span>',
            'contact-subtitle': 'سواء كان لديك مشروع برمجي، استفسار حول التصميم، أو ترغب في متابعة بثوثي، يسعدني تواصلك معي.',
            'social-ig': 'انستغرام',
            'social-dc': 'ديسكورد',
            'social-fb': 'فيسبوك',
            'social-yt': 'يوتيوب',
            'footer-text': 'جميع الحقوق محفوظة &copy; 2026 <strong>عبد الصمد (عبدو)</strong> مبرمج صنايعي.'
        },
        en: {
            'tab-title': 'AbdalSamad | Professional Dev & Designer',
            'logo': 'Abdal<span>Samad</span>',
            'nav-home': 'Home',
            'nav-about': 'About Me',
            'nav-skills': 'Skills',
            'nav-journey': 'Journey',
            'nav-projects': 'Projects',
            'nav-contact': 'Contact Me',
            'hero-badge': 'Software Developer & Streamer',
            'hero-title': 'Welcome, I am <span class="highlight">AbdalSamad</span>',
            'hero-subtitle': 'Known as ',
            'hero-desc': 'One of the best developers on Discord. I started my programming journey in 2023, and I have been constantly developing myself across both programming and design fields to deliver unique, innovative solutions.',
            'hero-btn-projects': 'Explore Projects <svg class="icon-svg" width="16" height="16" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" fill="none"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>',
            'hero-btn-contact': 'Let\'s Connect',
            'about-title': 'About <span>Me</span>',
            'about-subtitle': 'A quick brief about me and my passion',
            'about-card1-title': 'AbdalSamad (Abdou)',
            'about-card1-desc': '19 years old, Algerian. Ambitious and highly passionate about learning everything new, aiming to build a tech empire that provides unique solutions.',
            'about-card2-title': 'Discord Developer',
            'about-card2-desc': 'Considered one of the absolute best programmers on Discord, specializing in developing bots and managing servers professionally and securely.',
            'about-card3-title': 'Creative Designer',
            'about-card3-desc': 'Focused on visual crafting and creative designs, with a solid priority on delivering outstanding, eye-friendly user experiences.',
            'about-card4-title': 'Streamer & Creator',
            'about-card4-desc': 'Since 2024, I launched my content creation and live streaming journey, sharing my tech and gaming passion directly with my community.',
            'skills-title': 'Skills & <span>Expertise</span>',
            'skills-subtitle': 'Tools and languages I specialize in',
            'skills-cat1': '<svg class="icon-svg" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg> Tech & Languages',
            'skills-cat2': '<svg class="icon-svg" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg> Tools & Fields',
            'skill-tag-server': 'Server Management',
            'journey-title': 'My <span>Journey</span>',
            'journey-subtitle': 'Continuous growth year after year',
            'journey-item1-title': '2023 - The Kickoff',
            'journey-item1-desc': 'Entered the world of programming, discovering a deep passion for coding and starting a limitless self-learning journey.',
            'journey-item2-title': '2024 - Content Creation',
            'journey-item2-desc': 'Stepped into live streaming and content creation, building a great community under the name "Abdou" across Instagram, Discord, Facebook, and YouTube.',
            'journey-item3-title': '2025 - Leadership & Expansion',
            'journey-item3-desc': 'Became completely responsible for Sanay3i Discord and manager of Jannah Studio, securing a prominent position as a top dev in the scene.',
            'projects-title': 'Featured <span>Projects</span>',
            'projects-subtitle': 'My works in coding and design',
            'proj1-title': 'System Bot',
            'proj-cat-discord': 'Discord Coding',
            'proj1-desc': 'An advanced and all-in-one Discord server moderation system, offering ultimate automation to secure and manage communities.',
            'proj2-title': 'Ticket Bot',
            'proj2-desc': 'A highly optimized support ticket bot for servers, enabling professional client service management with super fast replies.',
            'proj3-title': 'Admin Bot',
            'proj3-desc': 'A specialized security bot developed for precise server controls, anti-raid mechanisms, and automatic permission management.',
            'proj4-title': 'Jannah Studio',
            'proj-cat-design': 'Graphic Design',
            'proj4-desc': 'Co-designed and co-founded "Jannah Studio", dedicated to delivering premium creative graphics and visual art.',
            'proj5-title': 'Top Fight',
            'proj5-desc': 'A remarkable project that I designed, showcasing outstanding competitive layouts and rich user experiences.',
            'proj6-title': 'Sanay3i Server',
            'proj-cat-admin': 'Management',
            'proj6-desc': 'Taking full technical and management responsibility of Sanay3i server, transforming the community systems completely.',
            'contact-title': 'Let\'s Stay in <span>Touch</span>',
            'contact-subtitle': 'Whether you have a software idea, a design project, or want to sponsor my streams, I\'d love to hear from you.',
            'social-ig': 'Instagram',
            'social-dc': 'Discord',
            'social-fb': 'Facebook',
            'social-yt': 'YouTube',
            'footer-text': 'All rights reserved &copy; 2026 <strong>AbdalSamad (Abdou)</strong> Sanay3i Developer.'
        }
    };

    const langToggle = document.getElementById('lang-toggle');
    const langText = document.getElementById('lang-text');
    const pageTitle = document.getElementById('page-title');
    const body = document.documentElement;

    let currentLang = localStorage.getItem('lang') || 'ar';

    function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('lang', lang);

        // Update direction and lang attributes
        if (lang === 'en') {
            body.setAttribute('dir', 'ltr');
            body.setAttribute('lang', 'en');
            langText.textContent = 'AR';
            pageTitle.textContent = translations.en['tab-title'];
        } else {
            body.setAttribute('dir', 'rtl');
            body.setAttribute('lang', 'ar');
            langText.textContent = 'EN';
            pageTitle.textContent = translations.ar['tab-title'];
        }

        // Apply translations
        document.querySelectorAll('[data-key]').forEach(el => {
            const key = el.getAttribute('data-key');
            if (translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });

        // Restart Typing Effect with correct language words
        startTypingEffect(lang);
    }

    langToggle.addEventListener('click', () => {
        const nextLang = currentLang === 'ar' ? 'en' : 'ar';
        setLanguage(nextLang);
        
        // Quick visual click effect
        langToggle.style.transform = 'scale(0.8)';
        setTimeout(() => langToggle.style.transform = 'scale(1)', 150);
    });


    // ==========================================
    // 1. Dark Mode System
    // ==========================================
    const themeBtn = document.getElementById('theme-toggle');
    const sunSVG = `<svg id="theme-icon-svg" class="icon-svg" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
    const moonSVG = `<svg id="theme-icon-svg" class="icon-svg" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.setAttribute('data-theme', 'dark');
        themeBtn.innerHTML = sunSVG;
    }

    themeBtn.addEventListener('click', () => {
        if (body.getAttribute('data-theme') === 'dark') {
            body.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeBtn.innerHTML = moonSVG;
        } else {
            body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeBtn.innerHTML = sunSVG;
        }
    });

    // ==========================================
    // 2. Mobile Menu Toggle
    // ==========================================
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const menuSVG = `<svg id="menu-icon-svg" class="icon-svg" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
    const closeSVG = `<svg id="menu-icon-svg" class="icon-svg" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

    if(mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            if(navLinks.classList.contains('active')) {
                mobileBtn.innerHTML = closeSVG;
            } else {
                mobileBtn.innerHTML = menuSVG;
            }
        });
    }

    // ==========================================
    // 3. Tab Navigation & Entrance Animations
    // ==========================================
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    function showSection(targetId) {
        sections.forEach(sec => {
            sec.classList.remove('active-section');
        });

        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            targetElement.classList.add('active-section');
            
            // Staggered reveal animations
            const reveals = targetElement.querySelectorAll('.reveal');
            reveals.forEach(el => el.classList.remove('active'));
            
            setTimeout(() => {
                reveals.forEach(el => {
                    el.classList.add('active');
                });
            }, 50);
            
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        navItems.forEach(item => {
            item.classList.remove('active-link');
            if(item.getAttribute('href') === targetId) {
                item.classList.add('active-link');
            }
        });
    }

    navItems.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            showSection(targetId);
            
            if(navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                mobileBtn.innerHTML = menuSVG;
            }
        });
    });

    document.querySelectorAll('a.btn-primary, a.btn-secondary').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if(href && href.startsWith('#')) {
                e.preventDefault();
                showSection(href);
            }
        });
    });

    // ==========================================
    // 4. Typing Effect System (Multi-lingual)
    // ==========================================
    let typingTimeout = null;

    function startTypingEffect(lang) {
        // Clear any active typing loops
        if (typingTimeout) {
            clearTimeout(typingTimeout);
        }

        const typingText = document.querySelector('.typing-text');
        if (!typingText) return;

        const wordsConfig = {
            ar: ['الجنسية الجزائري', 'عبدو', 'مبرمج الديسكورد', 'صانع محتوى'],
            en: ['Algerian Developer', 'Abdou', 'Discord Coder', 'Streamer']
        };

        const words = wordsConfig[lang] || wordsConfig.ar;
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingDelay = 100;
        
        function type() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                typingText.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typingDelay = 40;
            } else {
                typingText.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typingDelay = 120;
            }
            
            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                typingDelay = 2500;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typingDelay = 500;
            }
            
            typingTimeout = setTimeout(type, typingDelay);
        }
        
        type();
    }

    // Initialize Everything
    setLanguage(currentLang);
    showSection('#hero');
    
    // Header components reveal
    setTimeout(() => {
        document.querySelectorAll('header .reveal').forEach(el => el.classList.add('active'));
    }, 100);
});
