/* ===================================================
   INTERNITY — JavaScript
   Parallax, Scroll Animations, Carousel, Tabs, Stats
   =================================================== */

(function () {
  'use strict';

  // ==================== PARALLAX ENGINE ====================

  const parallaxElements = [];

  function initParallax() {
    const configs = [
      { el: document.querySelector('.hero-parallax-bg'), speed: 0.3, direction: 'y' },
      { el: document.querySelector('.platform-parallax-bg'), speed: 0.2, direction: 'y' },
      { el: document.querySelector('.parallax-banner-bg'), speed: 0.4, direction: 'y' },
      { el: document.querySelector('.cta-parallax-bg'), speed: 0.25, direction: 'y' },
    ];

    configs.forEach(config => {
      if (config.el) {
        parallaxElements.push(config);
      }
    });
  }

  function updateParallax() {
    const scrollY = window.pageYOffset;
    const windowHeight = window.innerHeight;

    parallaxElements.forEach(({ el, speed }) => {
      const rect = el.parentElement.getBoundingClientRect();
      const parentTop = rect.top + scrollY;
      const parentHeight = rect.height;

      // Only animate when section is in or near viewport
      if (scrollY + windowHeight > parentTop - 200 && scrollY < parentTop + parentHeight + 200) {
        const relativeScroll = scrollY - parentTop;
        const offset = relativeScroll * speed;
        el.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
    });
  }

  // ==================== SCROLL ANIMATIONS ====================

  function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const delay = parseInt(entry.target.dataset.delay) || 0;
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    animatedElements.forEach(el => observer.observe(el));
  }

  // ==================== NAVBAR ====================

  function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    let lastScrollY = 0;

    function onScroll() {
      const scrollY = window.pageYOffset;

      if (scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      lastScrollY = scrollY;
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    // Mobile toggle
    if (navToggle && navLinks) {
      navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const spans = navToggle.querySelectorAll('span');
        const isOpen = navLinks.classList.contains('active');

        if (isOpen) {
          spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
          spans[1].style.opacity = '0';
          spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
          spans[0].style.transform = 'none';
          spans[1].style.opacity = '1';
          spans[2].style.transform = 'none';
        }
      });
    }
  }

  // ==================== HERO PARTICLES ====================

  function initParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;

    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 8 + 's';
      particle.style.animationDuration = (6 + Math.random() * 6) + 's';

      const size = 1 + Math.random() * 3;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';

      const colors = [
        'rgba(99, 102, 241, 0.4)',
        'rgba(168, 85, 247, 0.3)',
        'rgba(6, 182, 212, 0.3)',
        'rgba(236, 72, 153, 0.2)',
      ];
      particle.style.background = colors[Math.floor(Math.random() * colors.length)];

      container.appendChild(particle);
    }
  }

  // ==================== TESTIMONIAL CAROUSEL ====================

  function initCarousel() {
    const track = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const dotsContainer = document.getElementById('carouselDots');

    if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

    const cards = track.querySelectorAll('.testimonial-card');
    const dots = dotsContainer.querySelectorAll('.dot');
    let current = 0;
    const total = cards.length;
    let autoplayTimer;

    function goTo(index) {
      current = ((index % total) + total) % total;
      track.style.transform = `translateX(-${current * 100}%)`;

      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === current);
      });
    }

    prevBtn.addEventListener('click', () => {
      goTo(current - 1);
      resetAutoplay();
    });

    nextBtn.addEventListener('click', () => {
      goTo(current + 1);
      resetAutoplay();
    });

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        goTo(parseInt(dot.dataset.index));
        resetAutoplay();
      });
    });

    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) goTo(current + 1);
        else goTo(current - 1);
        resetAutoplay();
      }
    }, { passive: true });

    // Autoplay
    function startAutoplay() {
      autoplayTimer = setInterval(() => goTo(current + 1), 5000);
    }

    function resetAutoplay() {
      clearInterval(autoplayTimer);
      startAutoplay();
    }

    startAutoplay();
  }

  // ==================== FEATURE TABS ====================

  function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    if (!tabButtons.length || !tabPanels.length) return;

    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;

        tabButtons.forEach(b => b.classList.remove('active'));
        tabPanels.forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        const targetPanel = document.querySelector(`[data-panel="${target}"]`);
        if (targetPanel) targetPanel.classList.add('active');
      });
    });
  }

  // ==================== STATS COUNTER ANIMATION ====================

  function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    statNumbers.forEach(el => observer.observe(el));
  }

  function animateCounter(el) {
    const target = parseInt(el.dataset.count);
    const duration = 2000;
    const start = performance.now();
    const suffix = el.textContent.includes('%') ? '%' : '';

    function update(timestamp) {
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);

      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  // ==================== SMOOTH SCROLL ====================

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });

          // Close mobile nav if open
          const navLinks = document.getElementById('navLinks');
          if (navLinks) navLinks.classList.remove('active');
        }
      });
    });
  }

  // ==================== SHIELD CHECK ANIMATION ON SCROLL ====================

  function initShieldAnimation() {
    const shieldCheck = document.querySelector('.shield-check');
    if (!shieldCheck) return;

    // Reset animation - it will play when scrolled into view
    shieldCheck.style.strokeDashoffset = '100';
    shieldCheck.style.animation = 'none';

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            shieldCheck.style.animation = 'drawCheck 1.5s ease forwards 0.3s';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(shieldCheck.closest('.security-visual'));
  }

  // ==================== MASTER SCROLL HANDLER ====================

  let ticking = false;

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateParallax();
        ticking = false;
      });
      ticking = true;
    }
  }

  // ==================== INIT ====================

  function init() {
    initParallax();
    initScrollAnimations();
    initNavbar();
    initParticles();
    initCarousel();
    initTabs();
    initStatsCounter();
    initSmoothScroll();
    initShieldAnimation();

    window.addEventListener('scroll', onScroll, { passive: true });

    // Initial parallax update
    updateParallax();
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
