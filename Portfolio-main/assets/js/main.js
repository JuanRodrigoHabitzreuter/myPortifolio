(function () {
  "use strict";})


  document.addEventListener("DOMContentLoaded", () => {
    const themeSwitch = document.getElementById("themeSwitch");

    // Carrega o tema guardado
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        themeSwitch.checked = true;
    }

    // Alterna o tema
    themeSwitch.addEventListener("change", function () {
        if (this.checked) {
            document.body.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.body.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }); 
});

  /**
 * Hide controls on scroll down, show on scroll up
 */

document.addEventListener("DOMContentLoaded", () => {

    const controls = document.querySelector(".controls-wrapper");

    if (!controls) return;

    let lastScroll = 0;

    window.addEventListener("scroll", () => {

        let currentScroll = window.scrollY;

        // No Hero sempre mostra
        if (currentScroll < 100) {
            controls.classList.remove("hide-controls");
            lastScroll = currentScroll;
            return;
        }


        // Descendo
        if (currentScroll > lastScroll) {
            controls.classList.add("hide-controls");
        }

        // Subindo
        else {
            controls.classList.remove("hide-controls");
        }


        lastScroll = currentScroll;

    });
    });

document.addEventListener("DOMContentLoaded", () => {

    const languageSwitch = document.getElementById("languageSwitch");

    if (!languageSwitch) return;

    // Recupera idioma salvo
    const savedLanguage = localStorage.getItem("language") || "en";

    // Define posição do botão
    if (savedLanguage === "pt") {
        languageSwitch.checked = true;
    }

    // Troca idioma
    languageSwitch.addEventListener("change", function () {

        if (this.checked) {
            localStorage.setItem("language", "pt");
            applyTranslations("pt");
        } else {
            localStorage.setItem("language", "en");
            applyTranslations("en");
        }

    });

    // Aplica idioma inicial
    applyTranslations(savedLanguage);

});
  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim();
    if (all) {
      return [...document.querySelectorAll(el)];
    } else {
      return document.querySelector(el);
    }
  };
  

  /**
   * Easy event listener function
   */
  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all);
    if (selectEl) {
      if (all) {
        selectEl.forEach((e) => e.addEventListener(type, listener));
      } else {
        selectEl.addEventListener(type, listener);
      }
    }
  };

  /**
   * Easy on scroll event listener
   */
  const onscroll = (el, listener) => {
    el.addEventListener("scroll", listener);
  };

  /**
 * Navbar links active state on scroll
 */
let navbarlinks = select("#navbar .scrollto", true);

const navbarlinksActive = () => {

  let position = window.scrollY + window.innerHeight / 2;

  navbarlinks.forEach((navbarlink) => {

    if (!navbarlink.hash) return;

    let section = select(navbarlink.hash);

    if (!section) return;


    if (
      position >= section.offsetTop &&
      position <= section.offsetTop + section.offsetHeight
    ) {

      navbarlink.classList.add("active");

    } else {

      navbarlink.classList.remove("active");

    }

  });

};

window.addEventListener("load", navbarlinksActive);
window.addEventListener("scroll", navbarlinksActive);

  /**
   * Scrolls to an element with header offset
   */
  const scrollto = (el) => {
    let elementPos = select(el).offsetTop;
    window.scrollTo({
      top: elementPos,
      behavior: "smooth",
    });
  };

  /**
   * Back to top button
   */
  let backtotop = select(".back-to-top");
  if (backtotop) {
    const toggleBacktotop = () => {
      if (window.scrollY > 100) {
        backtotop.classList.add("active");
      } else {
        backtotop.classList.remove("active");
      }
    };
    window.addEventListener("load", toggleBacktotop);
    onscroll(document, toggleBacktotop);
  }

  /**
   * Mobile nav toggle
   */
  on("click", ".mobile-nav-toggle", function (e) {
    select("body").classList.toggle("mobile-nav-active");
    this.classList.toggle("bi-list");
    this.classList.toggle("bi-x");
  });

  /**
   * Scrool with ofset on links with a class name .scrollto
   */
  on(
    "click",
    ".scrollto",
    function (e) {
      if (select(this.hash)) {
        e.preventDefault();

        let body = select("body");
        if (body.classList.contains("mobile-nav-active")) {
          body.classList.remove("mobile-nav-active");
          let navbarToggle = select(".mobile-nav-toggle");
          navbarToggle.classList.toggle("bi-list");
          navbarToggle.classList.toggle("bi-x");
        }
        scrollto(this.hash);
      }
    },
    true,
  );

  /**
   * Scroll with ofset on page load with hash links in the url
   */
  window.addEventListener("load", () => {
    if (window.location.hash) {
      if (select(window.location.hash)) {
        scrollto(window.location.hash);
      }
    }
  });

  /**
   * Preloader
   */
  let preloader = select("#preloader");
  if (preloader) {
    window.addEventListener("load", () => {
      preloader.remove();
    });
  }

  /**
   * Hero type effect
   */
  const initTyped = () => {
    const typedElement = document.querySelector(".typed");
    if (typedElement) {
      //1. Retrieve the language you saved in localStorage.
      const currentLang = localStorage.getItem("language") || "en";
      // 2. Define the phrase arrays here
      const frases = {
        en: [
          "🖱️Developer",
          "🌐Freelancer",
          "🚀Passionate about Technology",
          "🧠Lifelong Learner",
        ],
        pt: [
          "🖱️Desenvolvedor",
          "🌐Autônomo",
          "🚀Apaixonado por Tecnologia",
          "🧠Desenvolvimento Contínuo",
        ],
      };
      // 3. Select the phrase based on the detected language.
      const stringsArray = frases[currentLang] || frases["en"];
      // 4. Clear any previous instances to avoid errors during reload.
      if (window.typedInstance) {
        window.typedInstance.destroy();
      }
      // 5. Inicia o efeito
      window.typedInstance = new Typed(".typed", {
        strings: stringsArray,
        loop: true,
        typeSpeed: 100,
        backSpeed: 50,
        backDelay: 2000,
      });
    }
  };
  // Dispara o efeito quando tudo carregar
  window.addEventListener("load", initTyped);

  /**
   * Skills animation
   */
  let skilsContent = select(".skills-content");
  if (skilsContent) {
    new Waypoint({
      element: skilsContent,
      offset: "80%",
      handler: function (direction) {
        let progress = select(".progress .progress-bar", true);
        progress.forEach((el) => {
          el.style.width = el.getAttribute("aria-valuenow") + "%";
        });
      },
    });
  }

  /**
   * Porfolio isotope and filter
   */
  window.addEventListener("load", () => {
    let portfolioContainer = select(".portfolio-container");
    if (portfolioContainer) {
      let portfolioIsotope = new Isotope(portfolioContainer, {
        itemSelector: ".portfolio-item",
        layoutMode: "fitRows",
      });

      let portfolioFilters = select("#portfolio-flters li", true);

      on(
        "click",
        "#portfolio-flters li",
        function (e) {
          e.preventDefault();
          portfolioFilters.forEach(function (el) {
            el.classList.remove("filter-active");
          });
          this.classList.add("filter-active");

          portfolioIsotope.arrange({
            filter: this.getAttribute("data-filter"),
          });
          portfolioIsotope.on("arrangeComplete", function () {
            AOS.refresh();
          });
        },
        true,
      );
    }
  });

  /**
   * Initiate portfolio lightbox
   */
  const portfolioLightbox = GLightbox({
    selector: ".portfolio-lightbox",
  });

  /**
   * Initiate portfolio details lightbox
   */
  const portfolioDetailsLightbox = GLightbox({
    selector: ".portfolio-details-lightbox",
    width: "90%",
    height: "90vh",
  });

  /**
   * Portfolio details slider
   */
  new Swiper(".portfolio-details-slider", {
    speed: 400,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      type: "bullets",
      clickable: true,
    },
  });

  /**
   * Testimonials slider
   */
  new Swiper(".testimonials-slider", {
    speed: 600,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    slidesPerView: "auto",
    pagination: {
      el: ".swiper-pagination",
      type: "bullets",
      clickable: true,
    },
  });

  /**calculate age */

  document.addEventListener("DOMContentLoaded", () => {
    const listItems = document.querySelectorAll("li");

    let birthdateText = null;
    const ageSpan = document.getElementById("age");

    // Percorre todos os <li> para achar o que tem o strong com texto 'Birthday:'
    listItems.forEach((li) => {
      const strong = li.querySelector("strong");
      if (strong && strong.textContent.trim() === "Birthday:") {
        const span = li.querySelector("span");
        if (span) {
          birthdateText = span.textContent.trim();
        }
      }
    });

    if (birthdateText && ageSpan) {
      const birthDate = new Date(birthdateText);
      if (!isNaN(birthDate)) {
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();

        const hasHadBirthdayThisYear =
          today.getMonth() > birthDate.getMonth() ||
          (today.getMonth() === birthDate.getMonth() &&
            today.getDate() >= birthDate.getDate());

        if (!hasHadBirthdayThisYear) {
          age -= 1;
        }

        ageSpan.textContent = age;
      }
    }
  });

  /**
   * Animation on scroll
   */
  window.addEventListener("load", () => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      mirror: false,
    });
  });
  function applyTranslations(lang) {
    const elements = document.querySelectorAll("[data-i18n]");
    const selectedLang = translations[lang] ? lang : "en";

    elements.forEach((el) => {
      const key = el.getAttribute("data-i18n");

      if (translations[selectedLang][key]) {
        el.innerHTML = translations[selectedLang][key];
      }
    });

    document.documentElement.lang = selectedLang;
  };

