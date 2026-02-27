// Initialize AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
    easing: 'ease-in-out'
});

// Typed.js initialization
let typed;
function initTyped() {
    if (typed) {
        typed.destroy();
    }
    
    const strings = currentLang === 'ar' 
        ? ['مطورة .NET كاملة', 'مطورة Full Stack .NET', 'مهندسة خدمات مصغرة', 'خبيرة تطبيقات سحابية']
        : ['Full Stack .NET Developer', 'Clean Code Advocate', 'Microservices Architect', 'Cloud Native Specialist'];
    
    typed = new Typed('.typed-text', {
        strings: strings,
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true
    });
}

// Binary Background Animation
function createBinaryBackground() {
    const binaryContainer = document.getElementById('binaryBackground');
    if (!binaryContainer) return;
    
    binaryContainer.innerHTML = '';
    const columns = Math.floor(window.innerWidth / 30);
    
    for(let i = 0; i < columns; i++) {
        const column = document.createElement('div');
        column.className = 'binary-column';
        
        // Generate random binary string
        let binaryString = '';
        for(let j = 0; j < 20; j++) {
            binaryString += Math.random() > 0.5 ? '1' : '0';
        }
        column.textContent = binaryString;
        
        // Random positioning
        column.style.left = (i * 30) + 'px';
        column.style.animationDuration = (Math.random() * 10 + 5) + 's';
        column.style.animationDelay = (Math.random() * 5) + 's';
        column.style.opacity = Math.random() * 0.5 + 0.3;
        
        binaryContainer.appendChild(column);
    }
}

// Progress bar animation
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            }
        });
    }, { threshold: 0.5 });

    progressBars.forEach(bar => observer.observe(bar));
}

// Smooth scroll
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Navbar scroll effect
function handleNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        if(window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
}

// Floating icons animation
function initFloatingIcons() {
    const icons = document.querySelectorAll('.floating-icon');
    icons.forEach((icon, index) => {
        icon.style.animationDelay = `${index * 0.5}s`;
    });
}

// Page transition animation
function pageTransition() {
    document.body.classList.add('page-transition');
    setTimeout(() => {
        document.body.classList.remove('page-transition');
    }, 500);
}

// Initialize all animations
function initAnimations() {
    createBinaryBackground();
    initFloatingIcons();
    animateProgressBars();
    if (document.querySelector('.typed-text')) {
        initTyped();
    }
}

// Event listeners
window.addEventListener('resize', () => {
    createBinaryBackground();
});

window.addEventListener('scroll', handleNavbarScroll);

// Export for use in other files
window.initAnimations = initAnimations;
window.animateProgressBars = animateProgressBars;
window.smoothScroll = smoothScroll;