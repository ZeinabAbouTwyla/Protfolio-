// Translations Object
const translations = {
    ar: {
        logo: 'زينب أبوطويلة خليفة',
        nav: {
            home: 'الرئيسية',
            about: 'عنّي',
            skills: 'المهارات',
            projects: 'المشاريع',
            experience: 'الخبرات',
            contact: 'اتصل بي'
        },
        home: {
            name: 'زينب أبوطويلة خليفة',
            bio: 'مطورة .NET كاملة الخبرات مع أكثر من 8 سنوات في بناء تطبيقات المؤسسات القابلة للتطوير. شغوفة بالكود النظيف وهندسة الخدمات المصغرة والحلول السحابية.',
            viewProjects: 'عرض المشاريع',
            contactMe: 'اتصل بي',
            cv: 'السيرة الذاتية'
        },
        about: {
            title: 'عنّي',
            summary: 'ملخص مهني',
            summaryText: 'مطورة .NET أولى مع سجل حافل في تقديم حلول مؤسسية عالية الأداء. خبيرة في C# و ASP.NET Core وإطارات العمل الحديثة. تركيز قوي على أنماط البرمجة وجودة الكود والتعاون الجماعي.',
            goals: 'الأهداف المهنية',
            goalsText: 'أطمح لقيادة المبادرات التقنية وتصميم حلول قابلة للتطوير تدعم أهداف الأعمال. شغوفة بتوجيه المطورين المبتدئين والمساهمة في مشاريع .NET مفتوحة المصدر.',
            philosophy: 'فلسفتي التقنية',
            philosophyText: '"الكود النظيف ليس فقط لجعله يعمل، بل لجعله مفهوماً وقابلاً للصيانة والتطوير. أؤمن بكتابة كود يحكي قصة."',
            education: 'التعليم والخبرات',
            exp1: {
                title: 'مطورة .NET أولى',
                company: 'حلول تك كورب | ٢٠٢١ - حتى الآن',
                desc: 'قيادة تطوير بنية الخدمات المصغرة، وتطبيق أنماط CQRS والأنظمة المبنية على الأحداث.'
            },
            exp2: {
                title: 'مطورة Full Stack .NET',
                company: 'إنوفيشن تك | ٢٠١٨ - ٢٠٢١',
                desc: 'تطوير وصيانة تطبيقات مؤسسية متعددة باستخدام .NET Core و Angular.'
            },
            edu: {
                title: 'ماجستير علوم الحاسب',
                school: 'جامعة القاهرة | ٢٠١٦ - ٢٠١٨',
                desc: 'تخصص في الأنظمة الموزعة والحوسبة السحابية.'
            }
        },
        skills: {
            title: 'المهارات التقنية',
            frontend: 'الواجهات الأمامية',
            backend: 'الخلفية',
            databases: 'قواعد البيانات',
            tools: 'الأدوات والتقنيات'
        },
        projects: {
            title: 'المشاريع المميزة',
            all: 'الكل',
            web: 'تطبيقات ويب',
            api: 'APIs',
            microservices: 'خدمات مصغرة',
            project1: {
                title: 'منصة تجارة إلكترونية',
                desc: 'حل تجارة إلكترونية متكامل مع بوابة دفع ولوحة تحكم.'
            },
            project2: {
                title: 'هندسة الخدمات المصغرة',
                desc: 'خدمات مصغرة على مستوى المؤسسات باستخدام CQRS وتخزين الأحداث.'
            },
            project3: {
                title: 'بوابة API',
                desc: 'بوابة API عالية الأداء مع OAuth2 وتحديد معدل الاستخدام.'
            }
        },
        experience: {
            title: 'الخبرات المهنية',
            freelance: 'العمل الحر والتدريب',
            exp1: {
                title: 'مطورة .NET أولى',
                company: 'تك كورب سوليوشنز | ٢٠٢١ - حتى الآن',
                bullet1: '✓ قيادة تطوير الخدمات المصغرة التي تتعامل مع مليون طلب يومياً',
                bullet2: '✓ تطبيق أنماط CQRS والوسيط للهندسة النظيفة',
                bullet3: '✓ توجيه المطورين المبتدئين وإجراء مراجعات الكود',
                bullet4: '✓ تقليل زمن استجابة API بنسبة ٤٠٪ من خلال التحسين'
            },
            exp2: {
                title: 'مطورة Full Stack .NET',
                company: 'إنوفيشن تك | ٢٠١٨ - ٢٠٢١',
                bullet1: '✓ تطوير ٥ تطبيقات مؤسسية باستخدام .NET Core و Angular',
                bullet2: '✓ دمج خدمات Azure بما في ذلك Functions و Storage',
                bullet3: '✓ تطبيق خطوط CI/CD باستخدام Azure DevOps'
            },
            exp3: {
                title: 'مطورة .NET مبتدئة',
                company: 'ديجيتال سوليوشنز | ٢٠١٦ - ٢٠١٨',
                bullet1: '✓ المساعدة في تطوير أنظمة CRM باستخدام ASP.NET MVC',
                bullet2: '✓ إنشاء RESTful APIs للتطبيقات المحمولة',
                bullet3: '✓ المشاركة في عمليات التطوير الرشيقة'
            },
            freelance1: {
                title: 'مستشار .NET حر',
                period: '٢٠٢٠ - حتى الآن',
                desc: 'تقديم استشارات معمارية وخدمات تطوير للشركات الناشئة والأعمال الصغيرة.'
            },
            freelance2: {
                title: 'مرشد تدريب .NET',
                period: '٢٠١٩ - ٢٠٢٠',
                desc: 'توجيه أكثر من ٢٠ متدرباً في تطوير .NET في أكاديمية تك'
            }
        },
        contact: {
            title: 'لنتواصل',
            description: 'دائماً مهتمة بسماع فرص جديدة ومشاريع مثيرة.',
            email: 'البريد الإلكتروني',
            phone: 'الهاتف',
            location: 'الموقع',
            locationText: 'القاهرة، مصر',
            sendMessage: 'أرسل رسالة',
            name: 'الاسم',
            emailPlaceholder: 'البريد الإلكتروني',
            subject: 'الموضوع',
            message: 'رسالتك',
            send: 'إرسال الرسالة'
        },
        footer: '© ٢٠٢٤ زينب أبوطويلة خليفة. جميع الحقوق محفوظة.',
        notifications: {
            cvDownload: 'سيبدأ تحميل السيرة الذاتية',
            messageSent: 'تم إرسال الرسالة بنجاح!',
            error: 'حدث خطأ. الرجاء المحاولة مرة أخرى.'
        }
    },
    en: {
        logo: 'Zeinab AbouTwylah Khalifa',
        nav: {
            home: 'Home',
            about: 'About',
            skills: 'Skills',
            projects: 'Projects',
            experience: 'Experience',
            contact: 'Contact'
        },
        home: {
            name: 'Zeinab AbouTwylah Khalifa',
            bio: 'Senior Full Stack .NET Developer with 8+ years of experience building scalable enterprise applications. Passionate about clean code, microservices architecture, and cloud-native solutions.',
            viewProjects: 'View Projects',
            contactMe: 'Contact Me',
            cv: 'Download CV'
        },
        about: {
            title: 'About Me',
            summary: 'Professional Summary',
            summaryText: 'Senior Full Stack .NET Developer with a proven track record of delivering high-performance enterprise solutions. Expert in C#, ASP.NET Core, and modern frontend frameworks. Strong focus on architectural patterns, code quality, and team collaboration.',
            goals: 'Career Goals',
            goalsText: 'Aiming to lead technical initiatives and architect scalable solutions that drive business value. Passionate about mentoring junior developers and contributing to open-source .NET projects.',
            philosophy: 'Technical Philosophy',
            philosophyText: '"Clean code is not just about making it work; it\'s about making it understandable, maintainable, and scalable. I believe in writing code that tells a story."',
            education: 'Education & Experience',
            exp1: {
                title: 'Senior .NET Developer',
                company: 'TechCorp Solutions | 2021 - Present',
                desc: 'Leading microservices architecture development, implementing CQRS patterns and event-driven systems.'
            },
            exp2: {
                title: 'Full Stack .NET Developer',
                company: 'InnovateTech | 2018 - 2021',
                desc: 'Developed and maintained multiple enterprise applications using .NET Core and Angular.'
            },
            edu: {
                title: 'M.Sc. in Computer Science',
                school: 'Cairo University | 2016 - 2018',
                desc: 'Specialized in Distributed Systems and Cloud Computing.'
            }
        },
        skills: {
            title: 'Technical Skills',
            frontend: 'Frontend',
            backend: 'Backend',
            databases: 'Databases',
            tools: 'Tools & Technologies'
        },
        projects: {
            title: 'Featured Projects',
            all: 'All',
            web: 'Web Apps',
            api: 'APIs',
            microservices: 'Microservices',
            project1: {
                title: 'E-Commerce Platform',
                desc: 'Full-featured e-commerce solution with payment integration and admin dashboard.'
            },
            project2: {
                title: 'Microservices Architecture',
                desc: 'Enterprise-grade microservices with CQRS and Event Sourcing patterns.'
            },
            project3: {
                title: 'API Gateway',
                desc: 'High-performance API gateway with OAuth2 and rate limiting.'
            }
        },
        experience: {
            title: 'Professional Experience',
            freelance: 'Freelance & Internships',
            exp1: {
                title: 'Senior .NET Developer',
                company: 'TechCorp Solutions | 2021 - Present',
                bullet1: '✓ Leading development of microservices handling 1M+ daily requests',
                bullet2: '✓ Implementing CQRS and Mediator patterns for clean architecture',
                bullet3: '✓ Mentoring junior developers and conducting code reviews',
                bullet4: '✓ Reduced API response time by 40% through optimization'
            },
            exp2: {
                title: 'Full Stack .NET Developer',
                company: 'InnovateTech | 2018 - 2021',
                bullet1: '✓ Developed 5+ enterprise applications using .NET Core and Angular',
                bullet2: '✓ Integrated Azure services including Functions and Storage',
                bullet3: '✓ Implemented CI/CD pipelines using Azure DevOps'
            },
            exp3: {
                title: 'Junior .NET Developer',
                company: 'Digital Solutions | 2016 - 2018',
                bullet1: '✓ Assisted in developing CRM systems using ASP.NET MVC',
                bullet2: '✓ Created RESTful APIs for mobile applications',
                bullet3: '✓ Participated in agile development processes'
            },
            freelance1: {
                title: 'Freelance .NET Consultant',
                period: '2020 - Present',
                desc: 'Providing architectural guidance and development services for startups and small businesses.'
            },
            freelance2: {
                title: '.NET Internship Mentor',
                period: '2019 - 2020',
                desc: 'Mentored 20+ interns in .NET development at Tech Academy'
            }
        },
        contact: {
            title: "Let's Connect",
            description: "I'm always interested in hearing about new opportunities and exciting projects.",
            email: 'Email',
            phone: 'Phone',
            location: 'Location',
            locationText: 'Cairo, Egypt',
            sendMessage: 'Send a Message',
            name: 'Your Name',
            emailPlaceholder: 'Your Email',
            subject: 'Subject',
            message: 'Your Message',
            send: 'Send Message'
        },
        footer: '© 2024 Zeinab AbouTwylah Khalifa. All rights reserved.',
        notifications: {
            cvDownload: 'CV download will start',
            messageSent: 'Message sent successfully!',
            error: 'An error occurred. Please try again.'
        }
    }
};

// Current language
let currentLang = document.documentElement.lang || 'ar';

// Function to update page content
function updateContent(lang) {
    const t = translations[lang];
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const keys = element.getAttribute('data-i18n').split('.');
        let value = t;
        keys.forEach(key => {
            value = value[key];
        });
        if (value) {
            element.textContent = value;
        }
    });

    // Update HTML lang and dir attributes
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.lang = lang;
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    // Update font family
    document.body.style.fontFamily = lang === 'ar' ? 'Cairo, sans-serif' : 'Poppins, sans-serif';
    
    // Update language toggle button text
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.textContent = lang === 'ar' ? 'English' : 'عربي';
    }
    
    // Store language preference
    localStorage.setItem('preferred-language', lang);
    currentLang = lang;
}

// Initialize translations
document.addEventListener('DOMContentLoaded', () => {
    // Check for saved language preference
    const savedLang = localStorage.getItem('preferred-language');
    if (savedLang && (savedLang === 'ar' || savedLang === 'en')) {
        updateContent(savedLang);
    }
});