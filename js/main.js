document.addEventListener('DOMContentLoaded', function () {
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      this.classList.toggle('active');
      nav.classList.toggle('open');
    });

    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
        nav.classList.remove('open');
        menuToggle.classList.remove('active');
      }
    });
  }

  let currentSlide = 0;
  const slides = document.querySelectorAll('.hero-slide');
  const dotsContainer = document.getElementById('sliderDots');

  if (slides.length > 0 && dotsContainer) {
    slides.forEach(function (_, i) {
      var dot = document.createElement('button');
      if (i === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', 'Slide ' + (i + 1));
      dot.addEventListener('click', function () { goToSlide(i); });
      dotsContainer.appendChild(dot);
    });

    function goToSlide(index) {
      slides.forEach(function (s) { s.classList.remove('active'); });
      dotsContainer.querySelectorAll('button').forEach(function (d) { d.classList.remove('active'); });
      currentSlide = index;
      slides[currentSlide].classList.add('active');
      dotsContainer.querySelectorAll('button')[currentSlide].classList.add('active');
    }

    const prevBtn = document.getElementById('sliderPrev');
    const nextBtn = document.getElementById('sliderNext');

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goToSlide((currentSlide - 1 + slides.length) % slides.length);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goToSlide((currentSlide + 1) % slides.length);
      });
    }

    setInterval(function () {
      goToSlide((currentSlide + 1) % slides.length);
    }, 5000);
  }

  let testCurrent = 0;
  const track = document.getElementById('testimonialTrack');
  const dots = document.getElementById('testDots');
  const prevBtn = document.getElementById('testPrev');
  const nextBtn = document.getElementById('testNext');

  if (track && dots) {
    var cards = track.querySelectorAll('.testimonial-card');
    var total = cards.length;

    cards.forEach(function (_, i) {
      var dot = document.createElement('button');
      if (i === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', 'Testimonial ' + (i + 1));
      dot.addEventListener('click', function () { goToTest(i); });
      dots.appendChild(dot);
    });

    function goToTest(index) {
      testCurrent = index;
      track.style.transform = 'translateX(-' + (testCurrent * 100) + '%)';
      dots.querySelectorAll('button').forEach(function (d) { d.classList.remove('active'); });
      dots.querySelectorAll('button')[testCurrent].classList.add('active');
    }

    if (prevBtn) prevBtn.addEventListener('click', function () {
      goToTest((testCurrent - 1 + total) % total);
    });

    if (nextBtn) nextBtn.addEventListener('click', function () {
      goToTest((testCurrent + 1) % total);
    });
  }

  var header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  var statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length > 0) {
    var animated = false;

    function animateStats() {
      if (animated) return;
      var triggerPoint = window.scrollY + window.innerHeight - 100;

      statNumbers.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        var offset = rect.top + window.scrollY;

        if (window.scrollY + window.innerHeight > offset + 100) {
          animated = true;
          var target = parseInt(el.getAttribute('data-target'));
          var current = 0;
          var increment = Math.ceil(target / 60);
          var suffix = el.closest('.stat-item').querySelector('.stat-label').textContent.trim() === '% Satisfaction' ? '%' : '';
          var hasPlus = el.closest('.stat-item').querySelector('.stat-label').textContent.trim() === 'Happy Pets';

          var timer = setInterval(function () {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.textContent = current.toLocaleString() + (suffix || '') + (hasPlus && current === target ? '+' : '');
          }, 25);
        }
      });
    }

    window.addEventListener('scroll', animateStats);
    animateStats();
  }
});
