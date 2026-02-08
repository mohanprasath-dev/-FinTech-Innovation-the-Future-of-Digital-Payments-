/* ============================================================
   NOVAPAY — Main JavaScript
   Theme: FinTech Innovation & the Future of Digital Payments
   Version: 1.0.0
   ============================================================ */

(function () {
  'use strict';

  /* ---- THEME TOGGLE (runs first to prevent flash) ---- */
  var root = document.documentElement;
  var stored = localStorage.getItem('novapay-theme');
  if (stored) {
    root.setAttribute('data-theme', stored);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.setAttribute('data-theme', 'dark');
  }

  function initThemeToggle() {
    var toggles = document.querySelectorAll('.theme-toggle');
    toggles.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var current = root.getAttribute('data-theme');
        var next = current === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('novapay-theme', next);
      });
    });

    // Listen for system preference changes
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
        if (!localStorage.getItem('novapay-theme')) {
          root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
        }
      });
    }
  }
  initThemeToggle();

  /* ---- SCROLL PROGRESS BAR ---- */
  const scrollProgress = document.querySelector('.scroll-progress');
  function updateScrollProgress() {
    if (!scrollProgress) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + '%';
  }

  /* ---- NAVBAR AUTO-HIDE ---- */
  const navbar = document.querySelector('.navbar');
  let lastScrollY = 0;
  let ticking = false;

  function updateNavbar() {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 80) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }

    if (currentScrollY > lastScrollY && currentScrollY > 400) {
      navbar.classList.add('navbar--hidden');
    } else {
      navbar.classList.remove('navbar--hidden');
    }

    lastScrollY = currentScrollY;
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    updateScrollProgress();
    if (!ticking) {
      window.requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }, { passive: true });

  /* ---- MOBILE MENU TOGGLE ---- */
  const navToggle = document.querySelector('.navbar__toggle');
  const mobileMenu = document.querySelector('.navbar__mobile');

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.toggle('navbar__mobile--open');
      navToggle.classList.toggle('navbar__toggle--active');
      navToggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu on link click
    mobileMenu.querySelectorAll('.navbar__link').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('navbar__mobile--open');
        navToggle.classList.remove('navbar__toggle--active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close menu on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('navbar__mobile--open')) {
        mobileMenu.classList.remove('navbar__mobile--open');
        navToggle.classList.remove('navbar__toggle--active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        navToggle.focus();
      }
    });
  }

  /* ---- INTERSECTION OBSERVER — REVEAL ANIMATIONS ---- */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: show everything
    revealElements.forEach(function (el) {
      el.classList.add('reveal--visible');
    });
  }

  /* ---- ANIMATED COUNTERS ---- */
  const counters = document.querySelectorAll('[data-counter]');

  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-counter'));
    const suffix = el.getAttribute('data-suffix') || '';
    const prefix = el.getAttribute('data-prefix') || '';
    const decimals = (el.getAttribute('data-decimals') || '0');
    const decimalCount = parseInt(decimals, 10);
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();

    function easeOutExpo(t) {
      return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    }

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutExpo(progress);
      const current = start + (target - start) * easedProgress;
      el.textContent = prefix + current.toFixed(decimalCount) + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  if ('IntersectionObserver' in window && counters.length > 0) {
    const counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    counters.forEach(function (el) {
      counterObserver.observe(el);
    });
  }

  /* ---- BACK TO TOP BUTTON ---- */
  const backToTop = document.querySelector('.back-to-top');

  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 600) {
        backToTop.classList.add('back-to-top--visible');
      } else {
        backToTop.classList.remove('back-to-top--visible');
      }
    }, { passive: true });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---- SMOOTH SCROLL FOR ANCHOR LINKS ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ---- FORM VALIDATION ---- */
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let isValid = true;

      // Clear previous errors
      contactForm.querySelectorAll('.form__input--error').forEach(function (el) {
        el.classList.remove('form__input--error');
      });
      contactForm.querySelectorAll('.form__error').forEach(function (el) {
        el.classList.remove('form__error--visible');
      });

      // Validate required fields
      const requiredFields = contactForm.querySelectorAll('[required]');
      requiredFields.forEach(function (field) {
        if (!field.value.trim()) {
          isValid = false;
          field.classList.add('form__input--error');
          const errorEl = field.parentElement.querySelector('.form__error');
          if (errorEl) {
            errorEl.textContent = 'This field is required';
            errorEl.classList.add('form__error--visible');
          }
        }
      });

      // Validate email
      const emailField = contactForm.querySelector('[type="email"]');
      if (emailField && emailField.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailField.value.trim())) {
          isValid = false;
          emailField.classList.add('form__input--error');
          const errorEl = emailField.parentElement.querySelector('.form__error');
          if (errorEl) {
            errorEl.textContent = 'Please enter a valid email address';
            errorEl.classList.add('form__error--visible');
          }
        }
      }

      if (isValid) {
        // Show loading
        const submitBtn = contactForm.querySelector('.btn');
        submitBtn.classList.add('btn--loading');
        submitBtn.disabled = true;

        // Simulate submission
        setTimeout(function () {
          submitBtn.classList.remove('btn--loading');
          submitBtn.disabled = false;
          contactForm.reset();
          showToast('Message sent successfully! We\'ll get back to you soon.', 'success');
        }, 1500);
      } else {
        showToast('Please fix the errors above.', 'error');
      }
    });

    // Real-time validation clearing
    contactForm.querySelectorAll('.form__input, .form__textarea').forEach(function (field) {
      field.addEventListener('input', function () {
        this.classList.remove('form__input--error');
        const errorEl = this.parentElement.querySelector('.form__error');
        if (errorEl) errorEl.classList.remove('form__error--visible');
      });
    });
  }

  /* ---- TOAST NOTIFICATION (Enhanced) ---- */
  function showToast(message, type) {
    // Remove existing toasts
    document.querySelectorAll('.toast').forEach(function (t) { t.remove(); });

    var toast = document.createElement('div');
    toast.className = 'toast toast--' + (type || 'success');
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'polite');

    var icon = type === 'success' ? '✓' : '⚠';
    toast.innerHTML =
      '<span aria-hidden="true">' + icon + '</span> ' +
      '<span>' + message + '</span>' +
      '<button class="toast__dismiss" aria-label="Dismiss notification">&times;</button>' +
      '<div class="toast__progress"></div>';
    document.body.appendChild(toast);

    // Dismiss button
    var dismissBtn = toast.querySelector('.toast__dismiss');
    var autoDismissTimer;

    function dismissToast() {
      clearTimeout(autoDismissTimer);
      toast.classList.remove('toast--visible');
      setTimeout(function () { toast.remove(); }, 400);
    }

    dismissBtn.addEventListener('click', dismissToast);

    // Trigger animation
    requestAnimationFrame(function () {
      toast.classList.add('toast--visible');
    });

    // Auto-dismiss
    autoDismissTimer = setTimeout(dismissToast, 4000);
  }

  /* ---- FAQ ACCORDION ---- */
  document.querySelectorAll('.faq-item__question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = this.closest('.faq-item');
      var isOpen = item.classList.contains('faq-item--open');

      // Close all
      document.querySelectorAll('.faq-item--open').forEach(function (openItem) {
        openItem.classList.remove('faq-item--open');
        openItem.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
      });

      // Open clicked (if it wasn't open)
      if (!isOpen) {
        item.classList.add('faq-item--open');
        this.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---- ACTIVE NAV LINK HIGHLIGHT ---- */
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar__link').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('navbar__link--active');
    }
  });

  /* ---- TEXTAREA CHARACTER COUNT ---- */
  var textarea = document.querySelector('.form__textarea');
  if (textarea) {
    var maxChars = parseInt(textarea.getAttribute('maxlength'), 10) || 1000;
    var charCount = document.createElement('div');
    charCount.className = 'form__char-count';
    charCount.textContent = '0 / ' + maxChars;
    textarea.parentNode.appendChild(charCount);

    textarea.addEventListener('input', function () {
      var len = this.value.length;
      charCount.textContent = len + ' / ' + maxChars;
      charCount.classList.remove('form__char-count--warn', 'form__char-count--limit');
      if (len >= maxChars) {
        charCount.classList.add('form__char-count--limit');
      } else if (len >= maxChars * 0.85) {
        charCount.classList.add('form__char-count--warn');
      }
    });
  }

  /* ---- INITIAL CALLS ---- */
  updateScrollProgress();

})();
