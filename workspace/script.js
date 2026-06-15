document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const cursor = document.querySelector(".cursor");
  const themeBtn = document.getElementById("theme-toggle");
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const logo = document.getElementById("main-logo");
  const scrollBtn = document.getElementById("scroll-up");

  // Cursor follower
  document.addEventListener("mousemove", (e) => {
    cursor.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`;
  });

  // Function to update logo image based on theme
  function updateLogo() {
    const theme = body.getAttribute("data-theme") || "light";
    if (theme === "dark") {
      logo.src = logo.dataset.logoDark;
    } else {
      logo.src = logo.dataset.logoLight;
    }
  }

  // Load saved theme or default to light
  const savedTheme = localStorage.getItem("theme") || "light";
  body.setAttribute("data-theme", savedTheme);
  updateLogo();

  // Theme toggle
  themeBtn?.addEventListener("click", () => {
    const currentTheme = body.getAttribute("data-theme") || "light";
    const nextTheme = currentTheme === "light" ? "dark" : "light";
    body.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
    updateLogo();
  });

  

  // Mobile menu toggle
  menuBtn?.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  // Close mobile menu on anchor click
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("active"));
  });

  // Dropdown toggle for mobile
  document.querySelectorAll(".drop-trigger").forEach((trigger) => {
    trigger.addEventListener("click", function (e) {
      if (window.innerWidth <= 992) {
        e.preventDefault();
        this.parentElement.classList.toggle("active");
      }
    });
  });

  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, observerOptions);

  document.querySelectorAll(".service-item").forEach((el) => {
    observer.observe(el);
  });

  // Animate section-header and service items
  const headerObserverOptions = {
    threshold: 0.05,
    rootMargin: "0px 0px -100px 0px",
  };
  const headerObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "fadeInDown 0.8s ease-out forwards";
        headerObserver.unobserve(entry.target);
      }
    });
  }, headerObserverOptions);

  const header = document.querySelector(".section-header");
  if (header) headerObserver.observe(header);

  const itemObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          const item = entry.target;
          const icon = item.querySelector(".service-icon");
          const badge = item.querySelector(".service-badge");
          const title = item.querySelector(".service-content h3");
          const description = item.querySelector(".service-content p");
          const link = item.querySelector(".service-link");

          const delay = index * 0.1;

          if (icon) {
            icon.style.opacity = "0";
            icon.style.animation = `fadeInDown 0.6s ease-out ${delay}s forwards`;
          }
          if (badge) {
            badge.style.opacity = "0";
            badge.style.animation = `fadeInDown 0.6s ease-out ${delay + 0.2}s forwards`;
          }
          if (title) {
            title.style.opacity = "0";
            title.style.animation = `fadeInUp 0.6s ease-out ${delay + 0.4}s forwards`;
          }
          if (description) {
            description.style.opacity = "0";
            description.style.animation = `fadeInUp 0.6s ease-out ${delay + 0.6}s forwards`;
          }
          if (link) {
            link.style.opacity = "0";
            link.style.animation = `fadeInUp 0.6s ease-out ${delay + 0.8}s forwards`;
          }

          itemObserver.unobserve(item);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );

  document.querySelectorAll(".service-item").forEach((item) => {
    itemObserver.observe(item);
  });

  // Scroll up button logic
  function updateScrollButton() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    const scrolled = docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0;

    // circular progress bar on button
    const deg = (scrolled / 100) * 360;
    if (scrollBtn) {
      scrollBtn.style.background = `conic-gradient(var(--primary) 0deg ${deg}deg, rgba(0,0,0,0.12) ${deg}deg 360deg)`;

      if (scrolled > 5) {
        scrollBtn.classList.add("show");
      } else {
        scrollBtn.classList.remove("show");
      }
    }
  }

  window.addEventListener("scroll", updateScrollButton);
  window.addEventListener("load", updateScrollButton);

  if (scrollBtn) {
    scrollBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});

// Additional CSS animations added dynamically
const style = document.createElement("style");
style.textContent = `
  @keyframes fadeInDown {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(style);


// ——— PRELOADER — PERFECT TIMING (1.8–2.2 sec visible, never stuck) ———
document.addEventListener("DOMContentLoaded", function () {
  const preloader = document.getElementById("preloader");
  const logo = document.getElementById("preloader-logo");

  // Dark mode logo swap
  if (document.body.getAttribute("data-theme") === "dark") {
    logo.src = "Media/assetwhite.png";
  }

  const minDisplayTime = 1000; // Minimum time preloader is visible (in ms)
  const startTime = Date.now();

  // Function to hide preloader
  function hidePreloader() {
    if (!preloader) return;
    preloader.classList.add("preloader-hidden");
    setTimeout(() => {
      preloader.style.display = "none";
    }, 900); // matches CSS fade duration
  }

  // Wait for window.load (images, fonts, GSAP, etc.)
  window.addEventListener("load", function () {
    const elapsed = Date.now() - startTime;
    const delay = Math.max(0, minDisplayTime - elapsed);

    setTimeout(hidePreloader, delay);
  });

  // Safety fallback: never show longer than 4 seconds
  setTimeout(hidePreloader, 4000);
});

// CONTACT FORM — EXACTLY LIKE YOUR CURRENT LIVE WEBSITE
document.addEventListener('DOMContentLoaded', function () {
  emailjs.init("EXVDcCkBElp40aR_E");

  const form = document.getElementById('contact-form');
  if (!form) return;

  form.setAttribute('novalidate', true);

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Reset errors
    document.querySelectorAll(".error-msg").forEach(el => el.textContent = "");
    document.querySelectorAll(".form-group").forEach(g => g.classList.remove("error"));

    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const phone   = form.phone.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();
    const honeypot = form.honeypot?.value || "";

    if (honeypot) return; // bot

    // Validation
    let valid = true;
    if (!name || !/^[a-zA-Z\s]{2,}$/.test(name)) { showError(form.name, "Valid name required"); valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError(form.email, "Valid email required"); valid = false; }
    if (!/^[6-9]\d{9}$/.test(phone)) { showError(form.phone, "Valid 10-digit Indian mobile"); valid = false; }
    if (subject.length < 3) { showError(form.subject, "Subject too short"); valid = false; }
    if (message.length < 10) { showError(form.message, "Message too short"); valid = false; }

    if (!valid) {
      Swal.fire({
        icon: 'warning',
        title: 'Please fix errors',
        background: '#ffffff',
        color: '#004aad',
        timer: 2000,
        showConfirmButton: false
      });
      return;
    }

    // SHOW SWEETALERT LOADING (exactly like live site)
    Swal.fire({
      title: 'Sending Message...',
      html: '<div class="custom-spinner"></div>',
      allowOutsideClick: false,
      showConfirmButton: false,
      background: '#ffffff',
      color: '#004aad',
      didOpen: () => {

      }
    });

    try {
      await emailjs.send("service_lliqosb", "template_kbqluem", {
        from_name: name,
        email: email,
        phone: phone,
        subject: subject,
        message: message
      });

      // SUCCESS — EXACT SAME AS LIVE SITE
      Swal.fire({
        icon: 'success',
        title: 'Message Sent Successfully!',
        text: 'Thank you for contacting us. We’ll get back to you soon.',
        background: '#ffffff',
        color: '#004aad',
        timer: 3000,
        showConfirmButton: false
      });

      form.reset();

    } catch (error) {
      console.error('EmailJS error:', error);
      Swal.fire({
        icon: 'error',
        title: 'Failed to Send',
        text: 'Please try again or email us directly.',
        background: '#ffffff',
        color: '#004aad',
        timer: 3000,
        showConfirmButton: false
      });
    }
  });

  function showError(field, msg) {
    const group = field.closest('.form-group');
    group.classList.add('error');
    group.querySelector('.error-msg').textContent = msg;
  }
});