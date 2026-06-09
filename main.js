/* ============================================================
   BLACKMAGIC LOGISTICS — main.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Mobile Nav Toggle ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      const isOpen = nav.classList.contains('open');
      navToggle.setAttribute('aria-expanded', isOpen);
      // Animate hamburger lines
      const spans = navToggle.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });

    // Close nav on outside click
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && !navToggle.contains(e.target)) {
        nav.classList.remove('open');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });
  }

  /* ---------- Nav Dropdown (mobile toggle) ---------- */
  document.querySelectorAll('.nav__has-dropdown').forEach(item => {
    const toggle = item.querySelector('.nav__dropdown-toggle');
    if (!toggle) return;
    toggle.addEventListener('click', (e) => {
      // On desktop hover handles it; on mobile we toggle the .open class
      if (window.innerWidth <= 768) {
        e.preventDefault();
        item.classList.toggle('open');
      }
    });
  });

  /* ---------- Generic Tab System ---------- */
  function initTabs(tabSelector, contentSelector, activeClass = 'active') {
    const tabs = document.querySelectorAll(tabSelector);
    const contents = document.querySelectorAll(contentSelector);

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove(activeClass));
        contents.forEach(c => c.classList.remove(activeClass));
        tab.classList.add(activeClass);
        if (contents[i]) contents[i].classList.add(activeClass);
      });
    });
  }

  // Services page tabs
  initTabs('.services-nav__item', '.service-detail');

  // Divisions page tabs
  initTabs('.division-tab', '.division-content');

  // Branches page tabs
  initTabs('.branch-tab', '.branch-content');

  // About sub-nav
  initTabs('.about-sub-nav__item', '.about-section-panel');

  // Policies sidebar
  initTabs('.policies-nav__item', '.policy-panel');

  // Media tabs
  initTabs('.media-tab', '.media-panel');

  /* ---------- Accordion (Policies) ---------- */
  document.querySelectorAll('.policy-item__header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.closest('.policy-item');
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.policy-item').forEach(i => i.classList.remove('open'));
      // Toggle current
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---------- Testimonial Slider ---------- */
  const testimonials = document.querySelectorAll('.testimonial');
  const dots = document.querySelectorAll('.testimonial-dot');

  if (testimonials.length > 0) {
    let current = 0;

    function showTestimonial(index) {
      testimonials.forEach(t => t.classList.remove('active'));
      dots.forEach(d => d.classList.remove('active'));
      testimonials[index].classList.add('active');
      if (dots[index]) dots[index].classList.add('active');
      current = index;
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => showTestimonial(i));
    });

    // Auto-rotate
    setInterval(() => {
      showTestimonial((current + 1) % testimonials.length);
    }, 5000);
  }

  /* ---------- Animated Counters ---------- */
  function animateCounter(el, target, duration = 1500) {
    const start = 0;
    const step = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      const suffix = el.dataset.suffix || '';
      el.textContent = Math.floor(current) + suffix;
    }, 16);
  }

  const counterEls = document.querySelectorAll('.stat-block__num[data-count]');
  if (counterEls.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.counted) {
          entry.target.dataset.counted = true;
          const target = parseInt(entry.target.dataset.count);
          animateCounter(entry.target, target);
        }
      });
    }, { threshold: 0.5 });

    counterEls.forEach(el => observer.observe(el));
  }

  /* ---------- Scroll Fade-In Animations ---------- */
  const fadeEls = document.querySelectorAll('.fade-in');
  if (fadeEls.length > 0) {
    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    fadeEls.forEach(el => fadeObserver.observe(el));
  }

  /* ---------- Hero Parallax ---------- */
  const heroBg = document.querySelector('.page-hero__bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      heroBg.style.transform = `scale(1.05) translateY(${scrolled * 0.3}px)`;
    }, { passive: true });
  }

  /* ---------- Contact Form ---------- */
  const contactForm = document.querySelector('.contact-form form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.textContent = 'Message Sent ✓';
      btn.disabled = true;
      btn.style.background = '#28a745';
      setTimeout(() => {
        btn.textContent = 'Send Message';
        btn.disabled = false;
        btn.style.background = '';
        contactForm.reset();
      }, 4000);
    });
  }

  /* ---------- Search (placeholder) ---------- */
  const searchInput = document.querySelector('.nav-search');
  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        alert('Search coming soon!');
      }
    });
  }

});
