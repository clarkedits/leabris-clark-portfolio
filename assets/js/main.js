/**
* Template Name: iPortfolio
* Template URL: https://bootstrapmade.com/iportfolio-bootstrap-portfolio-websites-template/
* Updated: Jun 29 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Header toggle
   */
  const headerToggleBtn = document.querySelector('.header-toggle');

  function headerToggle() {
    document.querySelector('#header').classList.toggle('header-show');
    headerToggleBtn.classList.toggle('bi-list');
    headerToggleBtn.classList.toggle('bi-x');
  }
  headerToggleBtn.addEventListener('click', headerToggle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.header-show')) {
        headerToggle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    let preloaderRemoved = false;
    let preloaderFallback;

    const removePreloader = () => {
      if (preloaderRemoved) return;

      preloaderRemoved = true;
      clearTimeout(preloaderFallback);
      preloader.remove();
    };

    preloaderFallback = window.setTimeout(removePreloader, 8000);

    if (document.readyState === 'complete') {
      removePreloader();
    } else {
      window.addEventListener('load', removePreloader, { once: true });
    }
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    item.querySelectorAll('.progress .progress-bar').forEach(el => {
      el.style.width = el.getAttribute('aria-valuenow') + '%';
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders. The hero coverflow, project showreel and testimonials
   * autoplay and share the same accessible pause/play control.
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isHero = swiperElement.classList.contains("hero-swiper");
      if (isHero && reduceMotion) config.speed = 0;

      const swiper = new Swiper(swiperElement, config);

      const wrap = swiperElement.closest(".hero-showcase, .portfolio-showreel, .testimonials-wrap");
      const toggle = wrap?.querySelector("[data-swiper-toggle]");
      if (toggle && swiper.autoplay) {
        const slideshowName = swiperElement.classList.contains("testimonials-swiper") ? "testimonial slideshow" : isHero ? "project carousel" : "project slideshow";
        let paused = reduceMotion;
        const renderToggle = () => {
          toggle.setAttribute("aria-label", (paused ? "Play " : "Pause ") + slideshowName);
          toggle.querySelector("i").className = paused ? "bi bi-play-fill" : "bi bi-pause-fill";
        };
        const setPaused = (value) => {
          paused = value;
          paused ? swiper.autoplay.stop() : swiper.autoplay.start();
          renderToggle();
        };
        if (paused) swiper.autoplay.stop();
        renderToggle();

        toggle.addEventListener("click", () => setPaused(!paused));
        swiperElement.addEventListener("focusin", () => swiper.autoplay.stop());
        swiperElement.addEventListener("focusout", (event) => {
          if (!paused && !swiperElement.contains(event.relatedTarget)) swiper.autoplay.start();
        });

        if (isHero) {
          const pauseOnInteraction = () => setPaused(true);
          swiperElement.addEventListener("pointerdown", pauseOnInteraction);
          swiperElement.addEventListener("keydown", (event) => {
            if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) pauseOnInteraction();
          });
          wrap.addEventListener("click", (event) => {
            if (!paused && event.target.closest(".hero-swiper-prev, .hero-swiper-next, .hero-swiper-pagination")) pauseOnInteraction();
          });
        }
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

  /**
   * Skills: read data-percent from HTML, update label and bar width.
   * Edit percentage in index.html: <div class="skill-item" data-percent="85">
   */
  function initSkillBars() {
    document.querySelectorAll('.skill-item[data-percent]').forEach(function(item) {
      var value = parseFloat(item.getAttribute('data-percent'));
      if (isNaN(value)) value = 0;
      value = Math.max(0, Math.min(100, value));
      var label = item.querySelector('.skill-percent');
      var fill = item.querySelector('.skill-fill');
      if (label) label.textContent = value + '%';
      if (fill) fill.style.width = value + '%';
    });
  }
  initSkillBars();

})();