// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Loading Screen
    const loadingOverlay = document.querySelector('.loading-overlay');
    if (loadingOverlay) {
        setTimeout(() => {
            loadingOverlay.classList.add('hidden');
        }, 800);
    }

    // Register GSAP ScrollTrigger
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        initGSAPAnimations();
    }

    // Initialize Three.js particles
    if (typeof THREE !== 'undefined' && document.getElementById('particles-canvas')) {
        initParticles();
    }

    // Mobile Menu Toggle
    initMobileMenu();
    
    // Scroll Animations (fallback)
    initScrollAnimations();
    
    // Gallery Lightbox
    initLightbox();
    
    // Header scroll effect
    initHeaderScroll();
    
    // Back to top button
    initBackToTop();
    
    // Scroll progress bar
    initScrollProgress();
    
    // Stats counter
    initStatsCounter();
    
    // FAQ Accordion
    initFAQAccordion();
    
    // Gallery Filter
    initGalleryFilter();
    
    // Form animations
    initFormAnimations();
});

// ============================================
// GSAP Animations
// ============================================
function initGSAPAnimations() {
    // Hero animations - SIMPLIFIED AND STABLE
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        
        heroTl
            .to('.hero h1', {
                opacity: 1,
                y: 0,
                duration: 1,
                delay: 0.3
            })
            .to('.hero p', {
                opacity: 1,
                y: 0,
                duration: 0.8
            }, '-=0.5')
            .to('.hero .btn', {
                opacity: 1,
                scale: 1,
                duration: 0.6
            }, '-=0.3');
    }

    // Staggered card animations with enhanced effects
    gsap.utils.toArray('.feature-card, .team-card, .pricing-card, .value-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 50,
            scale: 0.95,
            duration: 0.8,
            delay: i % 3 * 0.1,
            ease: 'power2.out'
        });
    });
    
    // Parallax effect on images
    gsap.utils.toArray('.about-img, .service-card img').forEach(img => {
        gsap.to(img, {
            scrollTrigger: {
                trigger: img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            },
            y: -30,
            ease: 'none'
        });
    });
    
    // Smooth section subtitle reveals
    gsap.utils.toArray('.section-subtitle').forEach(subtitle => {
        gsap.from(subtitle, {
            scrollTrigger: {
                trigger: subtitle,
                start: 'top 90%'
            },
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: 'power2.out'
        });
    });
    
    // Button pulse animation on scroll
    gsap.utils.toArray('.btn').forEach(btn => {
        gsap.from(btn, {
            scrollTrigger: {
                trigger: btn,
                start: 'top 95%'
            },
            scale: 0.9,
            opacity: 0,
            duration: 0.5,
            ease: 'back.out(1.7)'
        });
    });

    // Gallery items with stagger
    gsap.utils.toArray('.gallery-item').forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            scale: 0.9,
            duration: 0.6,
            delay: i % 3 * 0.1,
            ease: 'back.out(1.2)'
        });
    });

    // Testimonial cards slide-in animation
    gsap.utils.toArray('.testimonial-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 90%'
            },
            opacity: 0,
            x: i % 2 === 0 ? -40 : 40,
            duration: 0.8,
            ease: 'power2.out'
        });
    });
    
    // Section headings animation
    const headings = document.querySelectorAll('h2');
    if (headings.length > 0) {
        gsap.utils.toArray('h2').forEach(heading => {
            gsap.from(heading, {
                scrollTrigger: {
                    trigger: heading,
                    start: 'top 90%'
                },
                opacity: 0,
                y: 30,
                duration: 0.6,
                ease: 'power2.out'
            });
        });
    }

    // Timeline items
    gsap.utils.toArray('.timeline-item').forEach((item, i) => {
        const isEven = i % 2 === 0;
        gsap.from(item.querySelector('.timeline-content'), {
            scrollTrigger: {
                trigger: item,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            x: isEven ? -50 : 50,
            duration: 0.8,
            ease: 'power3.out'
        });
    });

    // Parallax effect for page hero
    const pageHero = document.querySelector('.page-hero');
    if (pageHero) {
        gsap.to(pageHero, {
            scrollTrigger: {
                trigger: pageHero,
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            },
            backgroundPositionY: '30%'
        });
    }

    // Testimonial cards
    gsap.utils.toArray('.testimonial-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 40,
            rotation: i % 2 === 0 ? -3 : 3,
            duration: 0.8,
            ease: 'power3.out'
        });
    });

    // Stats section
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        gsap.from('.stat-item', {
            scrollTrigger: {
                trigger: statsSection,
                start: 'top 80%'
            },
            opacity: 0,
            y: 30,
            stagger: 0.15,
            duration: 0.6,
            ease: 'power3.out'
        });
    }

    // About section
    const aboutContainer = document.querySelector('.about-container');
    if (aboutContainer) {
        gsap.from('.about-text', {
            scrollTrigger: {
                trigger: aboutContainer,
                start: 'top 80%'
            },
            opacity: 0,
            x: -50,
            duration: 0.8,
            ease: 'power3.out'
        });

        gsap.from('.about-img', {
            scrollTrigger: {
                trigger: aboutContainer,
                start: 'top 80%'
            },
            opacity: 0,
            x: 50,
            duration: 0.8,
            ease: 'power3.out'
        });
    }

    // Contact section
    const contactContainer = document.querySelector('.contact-container');
    if (contactContainer) {
        gsap.from('.contact-info', {
            scrollTrigger: {
                trigger: contactContainer,
                start: 'top 80%'
            },
            opacity: 0,
            x: -50,
            duration: 0.8,
            ease: 'power3.out'
        });

        gsap.from('.contact-form', {
            scrollTrigger: {
                trigger: contactContainer,
                start: 'top 80%'
            },
            opacity: 0,
            x: 50,
            duration: 0.8,
            ease: 'power3.out'
        });
    }

    // Magnetic button effect
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            gsap.to(btn, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.5)'
            });
        });
    });
}

// ============================================
// Three.js Particle System
// ============================================
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

   // Create particles - OPTIMIZED
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 400; // Further reduced for better performance
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 12;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    // Create circular sprite texture for particles
    const particleCanvas = document.createElement('canvas');
    particleCanvas.width = 32;
    particleCanvas.height = 32;
    const ctx = particleCanvas.getContext('2d');
    
    // Draw circle
    const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    gradient.addColorStop(0, 'rgba(212, 175, 55, 1)');
    gradient.addColorStop(0.5, 'rgba(212, 175, 55, 0.5)');
    gradient.addColorStop(1, 'rgba(212, 175, 55, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 32, 32);
    ctx.beginPath();
    ctx.arc(16, 16, 16, 0, Math.PI * 2);
    ctx.fill();
    
    const texture = new THREE.CanvasTexture(particleCanvas);

    // Gold particle material with circular sprite - ENHANCED
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.03,
        color: 0xd4af37,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending,
        map: texture,
        depthWrite: false,
        sizeAttenuation: true
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    
    // Add color variation particles
    const colorGeometry = new THREE.BufferGeometry();
    const colorCount = 100;
    const colorPosArray = new Float32Array(colorCount * 3);
    
    for (let i = 0; i < colorCount * 3; i++) {
        colorPosArray[i] = (Math.random() - 0.5) * 15;
    }
    
    colorGeometry.setAttribute('position', new THREE.BufferAttribute(colorPosArray, 3));
    
    const colorMaterial = new THREE.PointsMaterial({
        size: 0.04,
        color: 0xf7ef8a,
        transparent: true,
        opacity: 0.4,
        blending: THREE.AdditiveBlending,
        map: texture
    });
    
    const colorMesh = new THREE.Points(colorGeometry, colorMaterial);
    scene.add(colorMesh);

    // Add fewer glowing particles for better performance
    const glowGeometry = new THREE.BufferGeometry();
    const glowCount = 15; // Reduced for performance
    const glowPosArray = new Float32Array(glowCount * 3);

    for (let i = 0; i < glowCount * 3; i++) {
        glowPosArray[i] = (Math.random() - 0.5) * 10;
    }

    glowGeometry.setAttribute('position', new THREE.BufferAttribute(glowPosArray, 3));
    
    // Create glow sprite texture
    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = 64;
    glowCanvas.height = 64;
    const glowCtx = glowCanvas.getContext('2d');
    const glowGradient = glowCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
    glowGradient.addColorStop(0, 'rgba(247, 239, 138, 1)');
    glowGradient.addColorStop(0.3, 'rgba(247, 239, 138, 0.6)');
    glowGradient.addColorStop(1, 'rgba(247, 239, 138, 0)');
    glowCtx.fillStyle = glowGradient;
    glowCtx.beginPath();
    glowCtx.arc(32, 32, 32, 0, Math.PI * 2);
    glowCtx.fill();
    
    const glowTexture = new THREE.CanvasTexture(glowCanvas);

    const glowMaterial = new THREE.PointsMaterial({
        size: 0.12,
        color: 0xf7ef8a,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        map: glowTexture,
        depthWrite: false
    });

    const glowMesh = new THREE.Points(glowGeometry, glowMaterial);
    scene.add(glowMesh);

    camera.position.z = 3;

    // Mouse movement effect
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    // Animation loop - OPTIMIZED with enhanced effects
    let lastTime = 0;
    const targetFPS = 60;
    const frameInterval = 1000 / targetFPS;
    let time = 0;
    
    function animate(currentTime) {
        requestAnimationFrame(animate);
        
        // Throttle to target FPS
        const deltaTime = currentTime - lastTime;
        if (deltaTime < frameInterval) return;
        lastTime = currentTime - (deltaTime % frameInterval);
        
        time += 0.001;

        // Gentle breathing motion for main particles
        particlesMesh.rotation.y += 0.0003;
        particlesMesh.rotation.x = Math.sin(time) * 0.05;
        
        // Color particles move differently
        if (colorMesh) {
            colorMesh.rotation.y -= 0.0004;
            colorMesh.rotation.z = Math.cos(time * 0.5) * 0.03;
        }
        
        // Glow particles float
        glowMesh.rotation.y -= 0.0005;
        glowMesh.position.y = Math.sin(time * 0.5) * 0.2;

        // Simplified mouse interaction
        camera.position.x += (mouseX * 0.2 - camera.position.x) * 0.02;
        camera.position.y += (mouseY * 0.2 - camera.position.y) * 0.02;

        renderer.render(scene, camera);
    }

    animate();

    // Handle resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// ============================================
// Mobile Menu
// ============================================
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const isActive = navLinks.classList.contains('active');
            menuToggle.innerHTML = isActive ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
            document.body.style.overflow = isActive ? 'hidden' : '';
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                document.body.style.overflow = '';
            });
        });
    }
}

// ============================================
// Scroll Animations (Fallback for non-GSAP)
// ============================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// ============================================
// Gallery Lightbox
// ============================================
function initLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.querySelector('img').src;
            const overlay = item.querySelector('.gallery-overlay');
            const title = overlay ? overlay.querySelector('span')?.textContent : '';
            
            // Create lightbox
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <button class="lightbox-close"><i class="fas fa-times"></i></button>
                    <img src="${imgSrc}" alt="${title}">
                    ${title ? `<p class="lightbox-title">${title}</p>` : ''}
                </div>
            `;
            
            // Lightbox styles
            Object.assign(lightbox.style, {
                position: 'fixed',
                inset: '0',
                background: 'rgba(0, 0, 0, 0.95)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: '2000',
                opacity: '0',
                transition: 'opacity 0.3s ease'
            });

            const content = lightbox.querySelector('.lightbox-content');
            Object.assign(content.style, {
                position: 'relative',
                maxWidth: '90%',
                maxHeight: '90vh',
                textAlign: 'center'
            });

            const img = lightbox.querySelector('img');
            Object.assign(img.style, {
                maxWidth: '100%',
                maxHeight: '80vh',
                borderRadius: '10px',
                boxShadow: '0 0 50px rgba(212, 175, 55, 0.3)'
            });

            const closeBtn = lightbox.querySelector('.lightbox-close');
            Object.assign(closeBtn.style, {
                position: 'absolute',
                top: '-40px',
                right: '0',
                background: 'none',
                border: 'none',
                color: '#d4af37',
                fontSize: '2rem',
                cursor: 'pointer'
            });

            const titleEl = lightbox.querySelector('.lightbox-title');
            if (titleEl) {
                Object.assign(titleEl.style, {
                    color: '#d4af37',
                    fontSize: '1.5rem',
                    marginTop: '1rem',
                    fontFamily: '"Playfair Display", serif'
                });
            }
            
            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';
            
            // Animate in
            requestAnimationFrame(() => {
                lightbox.style.opacity = '1';
            });

            // GSAP animation for image
            if (typeof gsap !== 'undefined') {
                gsap.from(img, {
                    scale: 0.8,
                    opacity: 0,
                    duration: 0.4,
                    ease: 'back.out(1.5)'
                });
            }
            
            // Close handlers
            const closeLightbox = () => {
                lightbox.style.opacity = '0';
                setTimeout(() => {
                    lightbox.remove();
                    document.body.style.overflow = '';
                }, 300);
            };

            closeBtn.addEventListener('click', closeLightbox);
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) closeLightbox();
            });
            document.addEventListener('keydown', function escHandler(e) {
                if (e.key === 'Escape') {
                    closeLightbox();
                    document.removeEventListener('keydown', escHandler);
                }
            });
        });
    });
}

// ============================================
// Header Scroll Effect
// ============================================
function initHeaderScroll() {
    const header = document.querySelector('header');
    if (!header) return;

    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

// ============================================
// Back to Top Button
// ============================================
function initBackToTop() {
    // Create button if it doesn't exist
    let backToTop = document.querySelector('.back-to-top');
    if (!backToTop) {
        backToTop = document.createElement('button');
        backToTop.className = 'back-to-top';
        backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
        backToTop.setAttribute('aria-label', 'Back to top');
        document.body.appendChild(backToTop);
    }

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// Scroll Progress Bar
// ============================================
function initScrollProgress() {
    // Create progress bar if it doesn't exist
    let progressBar = document.querySelector('.scroll-progress');
    if (!progressBar) {
        progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        document.body.appendChild(progressBar);
    }

    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = (scrollTop / scrollHeight) * 100;
        progressBar.style.width = progress + '%';
    });
}

// ============================================
// Stats Counter Animation
// ============================================
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length === 0) return;

    const animateCounter = (element) => {
        const target = parseInt(element.getAttribute('data-target')) || 0;
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current) + (element.getAttribute('data-suffix') || '');
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + (element.getAttribute('data-suffix') || '');
            }
        };

        updateCounter();
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => observer.observe(stat));
}

// ============================================
// FAQ Accordion
// ============================================
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (!question) return;

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other items
            faqItems.forEach(other => {
                if (other !== item) {
                    other.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');

            // GSAP animation
            if (typeof gsap !== 'undefined') {
                const answer = item.querySelector('.faq-answer');
                if (answer) {
                    if (!isActive) {
                        gsap.to(answer, {
                            maxHeight: answer.scrollHeight,
                            duration: 0.4,
                            ease: 'power2.out'
                        });
                    } else {
                        gsap.to(answer, {
                            maxHeight: 0,
                            duration: 0.3,
                            ease: 'power2.in'
                        });
                    }
                }
            }
        });
    });
}

// ============================================
// Gallery Filter
// ============================================
function initGalleryFilter() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (filterTabs.length === 0) return;

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const filter = tab.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    if (typeof gsap !== 'undefined') {
                        gsap.to(item, {
                            scale: 1,
                            opacity: 1,
                            duration: 0.4,
                            ease: 'power2.out'
                        });
                    }
                    item.style.display = '';
                } else {
                    if (typeof gsap !== 'undefined') {
                        gsap.to(item, {
                            scale: 0.8,
                            opacity: 0,
                            duration: 0.3,
                            ease: 'power2.in',
                            onComplete: () => {
                                item.style.display = 'none';
                            }
                        });
                    } else {
                        item.style.display = 'none';
                    }
                }
            });
        });
    });
}

// ============================================
// Form Animations
// ============================================
function initFormAnimations() {
    const formInputs = document.querySelectorAll('input, textarea, select');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            if (typeof gsap !== 'undefined') {
                gsap.to(this, {
                    scale: 1.02,
                    duration: 0.2,
                    ease: 'power2.out'
                });
            }
        });

        input.addEventListener('blur', function() {
            if (typeof gsap !== 'undefined') {
                gsap.to(this, {
                    scale: 1,
                    duration: 0.2,
                    ease: 'power2.out'
                });
            }
        });
    });

    // Form submission animation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('button[type="submit"], .btn');
            if (submitBtn) {
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitBtn.disabled = true;

                // Simulate form submission
                setTimeout(() => {
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> Sent!';
                    submitBtn.style.background = '#4CAF50';
                    
                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.style.background = '';
                        submitBtn.disabled = false;
                        form.reset();
                    }, 2000);
                }, 1500);
            }
        });
    });
}

// ============================================
// Smooth Scroll for Anchor Links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
