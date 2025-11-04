// Main JavaScript - Enhanced Interactions
(function() {
    'use strict';

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
        // Initialize GSAP animations if available
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            initGSAPAnimations();
        }
        
        // Initialize intersection observers for scroll animations
        initScrollAnimations();
        
        // Initialize smooth scrolling for anchor links
        initSmoothScroll();
    }

    function initGSAPAnimations() {
        gsap.registerPlugin(ScrollTrigger);

        // Hero title animation with gradient
        gsap.from('.hero-title', {
            duration: 1.2,
            y: 80,
            opacity: 0,
            ease: 'power4.out',
            delay: 0.2
        });

        // Hero subtitle animation
        gsap.to('.hero-subtitle', {
            duration: 1,
            y: 0,
            opacity: 1,
            ease: 'power3.out',
            delay: 0.6
        });

        // Hero image animation with parallax
        gsap.from('.hero-image-container', {
            duration: 1.4,
            y: 100,
            opacity: 0,
            scale: 0.9,
            ease: 'power4.out',
            delay: 0.8
        });

        // Parallax effect on hero image
        gsap.to('.hero-image', {
            scrollTrigger: {
                trigger: '.hero-section',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            },
            y: 50,
            ease: 'none'
        });

        // Services title animation
        gsap.from('.services-title', {
            scrollTrigger: {
                trigger: '.services-intro',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            duration: 1,
            y: 60,
            opacity: 0,
            ease: 'power3.out'
        });

        // Service cards staggered animation
        gsap.from('.service-card', {
            scrollTrigger: {
                trigger: '.services-cards',
                start: 'top 75%',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            y: 80,
            opacity: 0,
            stagger: 0.15,
            ease: 'power3.out'
        });

        // Footer animation
        gsap.from('.footer-heading', {
            scrollTrigger: {
                trigger: '.footer-contact',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            duration: 1,
            y: 60,
            opacity: 0,
            ease: 'power3.out'
        });
    }

    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observe elements with animation classes
        const animatedElements = document.querySelectorAll(
            '.fade-in-up, .fade-in-left, .fade-in-right, .fade-in-scale, .slide-in-up'
        );
        
        animatedElements.forEach(el => observer.observe(el));

        // Staggered children observer
        const staggerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        const staggerContainers = document.querySelectorAll('.stagger-children');
        staggerContainers.forEach(el => staggerObserver.observe(el));
    }

    function initSmoothScroll() {
        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#' || href === '') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Add parallax effect to hero section on mouse move
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            
            const xPercent = (clientX / innerWidth - 0.5) * 2;
            const yPercent = (clientY / innerHeight - 0.5) * 2;
            
            const heroImage = document.querySelector('.hero-image');
            if (heroImage) {
                heroImage.style.transform = `
                    scale(1.0) 
                    translate(${xPercent * 10}px, ${yPercent * 10}px)
                `;
            }
        });
    }

    // Performance optimization - debounce scroll handlers
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        document.body.classList.add('scrolling');
        
        scrollTimeout = setTimeout(() => {
            document.body.classList.remove('scrolling');
        }, 150);
    }, { passive: true });

})();
