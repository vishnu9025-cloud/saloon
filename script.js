/**
 * CHEAP & BEST Men's Salon - Core Interactivity
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. STICKY HEADER
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
            header.style.padding = '0.5rem 0';
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
        } else {
            header.style.backgroundColor = 'rgba(10, 10, 10, 0.85)';
            header.style.padding = '0';
            header.style.boxShadow = 'none';
        }
    });

    // 2. SCROLL REVEAL ANIMATION
    // Simple intersection observer to add "active" class to elements
    const revealElements = document.querySelectorAll('.service-card, .review-card, .about-text, .about-image, .section-header');
    
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        // Initial state
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        
        revealObserver.observe(el);
    });

    // Inject the revealed CSS class styles dynamically or rely on style.css
    // Using JS for simplicity in this small script
    const style = document.createElement('style');
    style.innerHTML = `
        .revealed {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // 3. SMOOTH SCROLL FOR NAVIGATION LINKS
    const navLinks = document.querySelectorAll('.nav-link, .btn');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 4. MOBILE MENU (Simple Toggle)
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
            if (navMenu.style.display === 'flex') {
                navMenu.style.position = 'absolute';
                navMenu.style.top = '80px';
                navMenu.style.left = '0';
                navMenu.style.width = '100%';
                navMenu.style.backgroundColor = 'var(--bg-color)';
                navMenu.style.flexDirection = 'column';
                navMenu.style.padding = '2rem';
                navMenu.style.gap = '1.5rem';
                navMenu.style.borderBottom = '1px solid var(--primary-color)';
            }
        });
    }

    // 5. WHATSAPP LOGO VISIBILITY (Show only in contact)
    const whatsappBtn = document.querySelector('.whatsapp-float');
    const contactSection = document.getElementById('contact');
    
    if (whatsappBtn && contactSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    whatsappBtn.classList.add('visible');
                } else {
                    whatsappBtn.classList.remove('visible');
                }
            });
        }, { threshold: 0.1 });
        
        observer.observe(contactSection);
    }
});
