document.addEventListener('DOMContentLoaded', function () {

  initHeader();
  initMobileNav();
  initRevealAnimations();
  initParticles();
  initCountUp();
  initBackToTop();
  initSmoothScroll();
  initFaqAccordion();
  initFeatureTabs();

  /* ===== Header scroll state ===== */
  function initHeader() {
    var header = document.querySelector('.header5');
    if (!header) return;

    function update() {
      if (window.scrollY > 80) {
        header.classList.remove('on-hero');
        header.classList.add('scrolled');
      } else {
        header.classList.add('on-hero');
        header.classList.remove('scrolled');
      }
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  /* ===== Mobile Nav ===== */
  function initMobileNav() {
    var toggle = document.querySelector('.mobile-toggle5');
    var mobileNav = document.querySelector('.mobile-nav5');
    if (!toggle || !mobileNav) return;

    var iconMenu = toggle.querySelector('.icon-menu');
    var iconClose = toggle.querySelector('.icon-close');

    toggle.addEventListener('click', function () {
      var isOpen = mobileNav.classList.toggle('active');
      iconMenu.style.display = isOpen ? 'none' : 'block';
      iconClose.style.display = isOpen ? 'block' : 'none';

      var header = document.querySelector('.header5');
      if (isOpen) {
        header.classList.remove('on-hero');
        header.classList.add('scrolled');
      } else if (window.scrollY <= 80) {
        header.classList.add('on-hero');
        header.classList.remove('scrolled');
      }
    });

    var links = mobileNav.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        mobileNav.classList.remove('active');
        iconMenu.style.display = 'block';
        iconClose.style.display = 'none';
      });
    }
  }

  /* ===== Scroll Reveal ===== */
  function initRevealAnimations() {
    var elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px'
    });

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ===== Hero Particles ===== */
  function initParticles() {
    var canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    var particles = [];
    var count = Math.min(60, Math.floor(canvas.width / 18));

    for (var i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.5,
        dx: (Math.random() - 0.5) * 0.3,
        dy: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.4 + 0.1
      });
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (var i = 0; i < particles.length; i++) {
        for (var j = i + 1; j < particles.length; j++) {
          var dx = particles[i].x - particles[j].x;
          var dy = particles[i].y - particles[j].y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(0,0,0,' + (0.03 * (1 - dist / 100)) + ')';
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      for (var k = 0; k < particles.length; k++) {
        var p = particles[k];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,0,0,' + (p.opacity * 0.25) + ')';
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      }

      requestAnimationFrame(draw);
    }
    draw();
  }

  /* ===== Count Up Animation ===== */
  function initCountUp() {
    var counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        observer.unobserve(el);

        var target = parseFloat(el.getAttribute('data-count').replace(/,/g, ''));
        var suffix = el.getAttribute('data-suffix') || '';
        var prefix = el.getAttribute('data-prefix') || '';
        var duration = 2000;
        var startTime = null;

        function animate(timestamp) {
          if (!startTime) startTime = timestamp;
          var progress = Math.min((timestamp - startTime) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          var current = eased * target;

          if (target % 1 !== 0) {
            el.textContent = prefix + current.toFixed(1) + suffix;
          } else {
            el.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
          }

          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        }
        requestAnimationFrame(animate);
      });
    }, { threshold: 0.5 });

    counters.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ===== Back to Top ===== */
  function initBackToTop() {
    var btn = document.querySelector('.back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', function () {
      if (window.scrollY > 600) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ===== FAQ Accordion ===== */
  function initFaqAccordion() {
    var questions = document.querySelectorAll('.faq5-question');
    if (!questions.length) return;
    questions.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.faq5-item');
        var isOpen = item.classList.contains('open');
        document.querySelectorAll('.faq5-item').forEach(function (el) {
          el.classList.remove('open');
        });
        if (!isOpen) item.classList.add('open');
      });
    });
  }

  /* ===== Feature Tabs ===== */
  function initFeatureTabs() {
    var tabs = document.querySelectorAll('.feat-tab');
    if (!tabs.length) return;
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        var target = tab.getAttribute('data-tab');
        var panels = document.querySelectorAll('.feat-panel');
        panels.forEach(function (p) {
          p.classList.remove('active');
        });
        var activePanel = document.querySelector('.feat-panel[data-panel="' + target + '"]');
        if (activePanel) activePanel.classList.add('active');
      });
    });
  }

  /* ===== Smooth Scroll ===== */
  function initSmoothScroll() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;
      var href = link.getAttribute('href');
      if (href === '#') return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        var top = target.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  }

});

/* ===== 준비중(Coming Soon) 토스트 — 미출시 링크(예: iOS App Store) ===== */
(function () {
  function showComingSoonToast(message) {
    var existing = document.querySelector('.coming-soon-toast');
    if (existing) existing.remove();
    var toast = document.createElement('div');
    toast.className = 'coming-soon-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.textContent = message;
    document.body.appendChild(toast);
    requestAnimationFrame(function () { toast.classList.add('show'); });
    setTimeout(function () {
      toast.classList.remove('show');
      setTimeout(function () { toast.remove(); }, 300);
    }, 2000);
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-coming-soon]');
    if (!el) return;
    e.preventDefault();
    showComingSoonToast(el.getAttribute('data-coming-soon') || '준비중입니다');
  });
})();

/* ===== 앱 다운로드 버튼 클릭 → GA4 커스텀 이벤트 전송 ===== */
(function () {
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-ga-event]');
    if (!el) return;
    var name = el.getAttribute('data-ga-event');
    if (!name || typeof window.gtag !== 'function') return;
    window.gtag('event', name, {
      // App Store(준비중)는 coming_soon, Google Play(스토어 이동)는 redirect
      outcome: el.hasAttribute('data-coming-soon') ? 'coming_soon' : 'redirect',
      page_path: location.pathname
    });
  });
})();
