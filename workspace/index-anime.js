// Hero Section Animation Effects

document.addEventListener('DOMContentLoaded', () => {
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');

    // Parallax effect on scroll
    window.addEventListener('scroll', () => {
        if (window.innerWidth > 768) {
            const scrolled = window.scrollY;
            const parallaxElement = document.querySelector('.hero-gradient');
            if (parallaxElement) {
                parallaxElement.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        }
    });

    // Mouse tracking effect on hero content
    hero.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = hero.getBoundingClientRect();
        
        const x = (clientX - left) / width - 0.5;
        const y = (clientY - top) / height - 0.5;
        
        if (heroContent) {
            heroContent.style.transform = `perspective(1000px) rotateX(${y * 5}deg) rotateY(${x * 5}deg) scale(1.02)`;
        }
    });

    // Reset on mouse leave
    hero.addEventListener('mouseleave', () => {
        if (heroContent) {
            heroContent.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        }
    });

    // Smooth transition for mouse move effect
    if (heroContent) {
        heroContent.style.transition = 'transform 0.1s ease-out';
    }

    // Add subtle floating animation to entire hero content
    const originalStyle = heroContent?.style.transform || '';
    let isMouseOver = false;

    hero.addEventListener('mouseenter', () => {
        isMouseOver = true;
    });

    hero.addEventListener('mouseleave', () => {
        isMouseOver = false;
        if (heroContent) {
            heroContent.style.transform = originalStyle;
        }
    });

    // Stagger animation for elements on page load
    const animateElements = () => {
        const title = hero.querySelector('.hero-title');
        const subtitle = hero.querySelector('.hero-subtitle');
        const buttons = hero.querySelectorAll('.btn');

        setTimeout(() => {
            if (title) title.style.animationPlayState = 'running';
            setTimeout(() => {
                if (subtitle) subtitle.style.animationPlayState = 'running';
            }, 200);
        }, 100);
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', animateElements);
    } else {
        animateElements();
    }

    // Add interactive glow effect to buttons
    const buttons = document.querySelectorAll('.btn-glow');
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const { left, top, width, height } = btn.getBoundingClientRect();
            const x = ((e.clientX - left) / width) * 100;
            const y = ((e.clientY - top) / height) * 100;
            
            btn.style.backgroundPosition = `${x}% ${y}%`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.backgroundPosition = '50% 50%';
        });
    });
});


/* ============================================
   CONTACT SECTION - INTERSECTION OBSERVER & INTERACTIONS
   ============================================ */

(function() {
  'use strict';

  // ============================================
  // INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
  // ============================================

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px', // Trigger when element is 50px from bottom
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Add animation class
        entry.target.classList.add('scroll-animate');
        
        // Unobserve to prevent re-triggering
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Initialize scroll animations
  function initScrollAnimations() {
    const headerEl = document.querySelector('.section-header');
    const contactItems = document.querySelectorAll('.contact-item');
    const contactForm = document.querySelector('.contact-form');
    const contactWrapper = document.querySelector('.contact-wrapper');

    if (headerEl) observer.observe(headerEl);
    if (contactWrapper) observer.observe(contactWrapper);
    
    contactItems.forEach((item) => {
      observer.observe(item);
    });

    if (contactForm) observer.observe(contactForm);
  }

  // ============================================
  // FORM INTERACTIONS
  // ============================================

  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    // Enhanced form submission with success feedback
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
    });
  }

  // ============================================
  // SMOOTH SCROLLING FOR ANCHOR LINKS
  // ============================================

  document.querySelectorAll('a[href^="#contact"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById('contact');
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ============================================
  // OPTIMIZE ANIMATION PERFORMANCE
  // ============================================

  // Detect if user prefers reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    document.documentElement.style.setProperty('--transition-duration', '0.01s');
    document.documentElement.style.setProperty('--animation-duration', '0.01s');
  }

  // ============================================
  // INITIALIZE ALL INTERACTIONS
  // ============================================

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollAnimations);
  } else {
    initScrollAnimations();
  }

  // ============================================
  // OPTIONAL: PARALLAX EFFECT ON CONTACT ICONS
  // ============================================

  const contactItems = document.querySelectorAll('.contact-item i');

  if (contactItems.length > 0 && !prefersReducedMotion) {
    document.addEventListener('mousemove', (e) => {
      const mouseX = e.clientX / window.innerWidth;
      const mouseY = e.clientY / window.innerHeight;

      contactItems.forEach((icon) => {
        const rect = icon.getBoundingClientRect();
        const iconCenterX = rect.left + rect.width / 2;
        const iconCenterY = rect.top + rect.height / 2;

        const angle = Math.atan2(e.clientY - iconCenterY, e.clientX - iconCenterX);
        const distance = 2;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        icon.style.transform = `translate(${x}px, ${y}px)`;
      });
    });

    // Reset on mouse leave
    document.addEventListener('mouseleave', () => {
      contactItems.forEach((icon) => {
        icon.style.transform = 'translate(0, 0)';
      });
    });
  }

})();


