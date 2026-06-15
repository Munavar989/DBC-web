/* ============================================================
   SERVICE-ANIMATIONS.JS - Scroll-based Re-trigger Animations
   Each section animates differently when it comes into view
   ============================================================ */

// ==================== INTERSECTION OBSERVER CONFIG ====================

const observerConfig = {
  threshold: 0.2,
  rootMargin: '0px 0px -100px 0px'
};

// ==================== CREATE OBSERVERS FOR EACH SECTION TYPE ====================

// HERO SECTION - Always animates, no observer needed (runs on load)

// SECTION INTRO OBSERVER
const introObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    } else {
      entry.target.classList.remove('animate');
    }
  });
}, observerConfig);

document.querySelectorAll('.service-page .section-intro').forEach(el => {
  introObserver.observe(el);
});

// ==================== FEATURE CARDS OBSERVER ==================== 

const featureObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    } else {
      entry.target.classList.remove('animate');
    }
  });
}, observerConfig);

document.querySelectorAll('.service-page .feature-card').forEach(el => {
  featureObserver.observe(el);
});

// ==================== PROCESS TIMELINE OBSERVER ====================

const processObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const container = entry.target.closest('.service-process');
    if (container) {
      if (entry.isIntersecting) {
        container.querySelector('.process-timeline').classList.add('animate');
        container.querySelectorAll('.process-step').forEach(step => {
          step.classList.add('animate');
        });
      } else {
        container.querySelector('.process-timeline').classList.remove('animate');
        container.querySelectorAll('.process-step').forEach(step => {
          step.classList.remove('animate');
        });
      }
    }
  });
}, observerConfig);

document.querySelectorAll('.service-page .process-step').forEach(el => {
  processObserver.observe(el);
});

// ==================== TECH CATEGORIES OBSERVER ====================

const techObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    } else {
      entry.target.classList.remove('animate');
    }
  });
}, observerConfig);

document.querySelectorAll('.service-page .tech-category').forEach(el => {
  techObserver.observe(el);
});

// ==================== SOLUTION CARDS OBSERVER ====================

const solutionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    } else {
      entry.target.classList.remove('animate');
    }
  });
}, observerConfig);

document.querySelectorAll('.service-page .solution-card, .service-page .methodology-card').forEach(el => {
  solutionObserver.observe(el);
});

// ==================== VALUE CARDS OBSERVER ====================

const valueObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    } else {
      entry.target.classList.remove('animate');
    }
  });
}, observerConfig);

document.querySelectorAll('.service-page .value-card').forEach(el => {
  valueObserver.observe(el);
});

// ==================== SHOWCASE CARDS OBSERVER ====================

const showcaseObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    } else {
      entry.target.classList.remove('animate');
    }
  });
}, observerConfig);

document.querySelectorAll('.service-page .showcase-card').forEach(el => {
  showcaseObserver.observe(el);
});

// ==================== INDUSTRY TAGS OBSERVER ====================

const industryObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    } else {
      entry.target.classList.remove('animate');
    }
  });
}, observerConfig);

document.querySelectorAll('.service-page .industry-tag').forEach(el => {
  industryObserver.observe(el);
});

// ==================== CTA SECTION OBSERVER ====================

const ctaObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    } else {
      entry.target.classList.remove('animate');
    }
  });
}, observerConfig);

document.querySelectorAll('.service-page .cta-content').forEach(el => {
  ctaObserver.observe(el);
});

// ==================== HIGHLIGHT CONTENT OBSERVER ====================

const highlightObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    } else {
      entry.target.classList.remove('animate');
    }
  });
}, observerConfig);

document.querySelectorAll('.service-page .highlight-content, .service-page .highlight-image, .service-page .content-highlight').forEach(el => {
  highlightObserver.observe(el);
});

// ==================== SMOOTH SCROLL FOR ANCHOR LINKS ====================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    const target = document.querySelector(href);
    
    if (target && href !== '#') {
      e.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ==================== BUTTON RIPPLE EFFECT ====================

document.querySelectorAll(
  '.service-page .btn-service-primary, ' +
  '.service-page .btn-service-secondary, ' +
  '.service-page .btn-service-primary-large, ' +
  '.service-page .btn-service-outline-large'
).forEach(button => {
  button.addEventListener('click', function(e) {
    if (e.button !== 0) return;
    
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.6)';
    ripple.style.pointerEvents = 'none';
    ripple.style.animation = 'ripple-wave 0.6s ease-out';
    
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  });
});

// ==================== PARALLAX EFFECT ON HERO ====================

const heroSection = document.querySelector('.service-page .service-hero');

if (heroSection) {
  let ticking = false;
  
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrollPos = window.scrollY;
        heroSection.style.transform = `translateY(${scrollPos * 0.5}px)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// ==================== ICON SCALE ON HOVER ====================

document.querySelectorAll(
  '.service-page .feature-icon, ' +
  '.service-page .solution-icon, ' +
  '.service-page .methodology-icon, ' +
  '.service-page .value-icon, ' +
  '.service-page .showcase-icon'
).forEach(icon => {
  const parent = icon.closest(
    '.feature-card, .solution-card, .methodology-card, .value-card, .showcase-card'
  );
  
  if (parent) {
    parent.addEventListener('mouseenter', () => {
      icon.style.transform = 'scale(1.2) rotate(12deg)';
    });
    
    parent.addEventListener('mouseleave', () => {
      icon.style.transform = 'scale(1) rotate(0deg)';
    });
  }
});

// ==================== NAVBAR ACTIVE LINK ON SCROLL ====================

function updateActiveLink() {
  const sections = document.querySelectorAll(
    '.service-overview, .service-process, .service-technologies, .service-cta'
  );
  const navLinks = document.querySelectorAll('.nav-pills a');
  
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
      const id = section.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });

// ==================== KEYBOARD NAVIGATION FOR CARDS ====================

document.querySelectorAll(
  '.service-page .feature-card, ' +
  '.service-page .solution-card, ' +
  '.service-page .methodology-card'
).forEach(card => {
  card.setAttribute('tabindex', '0');
  
  card.addEventListener('focus', function() {
    this.style.outline = 'none';
    this.style.boxShadow = '0 0 0 3px rgba(31, 75, 237, 0.3)';
  });
  
  card.addEventListener('blur', function() {
    this.style.boxShadow = '';
  });
});

// ==================== DYNAMIC RIPPLE KEYFRAME ====================

const rippleKeyframe = document.createElement('style');
rippleKeyframe.textContent = `
  @keyframes ripple-wave {
    from {
      transform: scale(0);
      opacity: 1;
    }
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(rippleKeyframe);

// ==================== INITIALIZATION ====================

console.log('✨ Service animations loaded! Each section animates differently with scroll re-triggers.');
