// ===== FAQ Accordion =====
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                }
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                item.classList.remove('active');
                answer.style.maxHeight = null;
            }
        });
    });

    // ===== Smooth Scroll for Anchor Links =====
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

    // ===== Fade In Animation on Scroll =====
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add fade-in class to elements
    const animatedElements = document.querySelectorAll(
        '.feature-card, .ingredient-item, .timeline-item, .faq-item'
    );

    animatedElements.forEach((el, index) => {
        el.classList.add('fade-in');
        el.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(el);
    });

    // ===== Navbar Background on Scroll =====
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.background = 'rgba(250, 247, 242, 0.98)';
            navbar.style.backdropFilter = 'blur(20px)';
        } else {
            navbar.style.background = 'linear-gradient(to bottom, rgba(250, 247, 242, 0.95), rgba(250, 247, 242, 0.8))';
            navbar.style.backdropFilter = 'blur(10px)';
        }

        lastScroll = currentScroll;
    });

    // ===== Parallax Effect for Hero =====
    const heroImage = document.querySelector('.hero-image img');
    const imageGlow = document.querySelector('.image-glow');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        if (heroImage && scrolled < 800) {
            heroImage.style.transform = `translateY(${scrolled * 0.1}px)`;
            if (imageGlow) {
                imageGlow.style.transform = `translateY(${scrolled * 0.05}px)`;
            }
        }
    });

    // ===== Mouse Move Effect for Visual Circle =====
    const visualCircle = document.querySelector('.visual-circle');
    
    if (visualCircle) {
        document.addEventListener('mousemove', (e) => {
            const rect = visualCircle.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const deltaX = (e.clientX - centerX) / 50;
            const deltaY = (e.clientY - centerY) / 50;
            
            visualCircle.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
        });
    }

    // ===== Counter Animation for Visual Center =====
    const visualCenter = document.querySelector('.visual-center span');
    
    if (visualCenter) {
        let hasAnimated = false;
        
        const animateCounter = () => {
            if (hasAnimated) return;
            
            const rect = visualCenter.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                hasAnimated = true;
                let count = 0;
                const target = 100;
                const duration = 2000;
                const increment = target / (duration / 16);
                
                const updateCounter = () => {
                    count += increment;
                    if (count < target) {
                        visualCenter.textContent = Math.floor(count) + '%';
                        requestAnimationFrame(updateCounter);
                    } else {
                        visualCenter.textContent = '100%';
                    }
                };
                
                updateCounter();
            }
        };
        
        window.addEventListener('scroll', animateCounter);
        animateCounter();
    }
});

// ===== Preloader (Optional) =====
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
