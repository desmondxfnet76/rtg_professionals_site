// === Highlight active navigation link based on current page ===
const currentPage = window.location.pathname
  .split("/")
  .pop()
  .split("?")[0]
  .split("#")[0];
document.querySelectorAll("nav a").forEach((link) => {
  const linkHref = link.getAttribute("href").split("?")[0].split("#")[0];
  if (linkHref === currentPage) {
    link.classList.add("active");
  }
});

// === Smooth scroll for anchor links ===
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// === Contact form validation with accessibility ===
const contactForm = document.querySelector("form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    const fields = contactForm.querySelectorAll(
      "input[required], textarea[required]"
    );
    let valid = true;

    fields.forEach((field) => {
      const errorId = `${field.id}-error`;
      let error = document.getElementById(errorId);
      const trimmedValue = field.value.trim();

      if (!trimmedValue) {
        field.style.border = "2px solid red";
        field.setAttribute("aria-describedby", errorId);

        if (!error) {
          error = document.createElement("span");
          error.id = errorId;
          error.className = "error-message";
          error.textContent = `Please enter your ${field.name}.`;
          field.parentNode.insertBefore(error, field.nextSibling);
        }

        valid = false;
      } else {
        field.style.border = "1px solid #ccc";
        field.removeAttribute("aria-describedby");
        if (error) error.remove();
      }
    });

    if (!valid) {
      e.preventDefault();
    }
  });
}

// === Animate hero button and logo on load ===
const heroButton = document.querySelector("#hero button");
const heroLogo = document.querySelector(".hero-logo");
const heroHeading = document.querySelector("#hero h2");

if (heroButton) {
  heroButton.style.opacity = "0";
  setTimeout(() => {
    heroButton.style.transition = "opacity 1s ease-in-out, transform 0.3s ease";
    heroButton.style.opacity = "1";
    heroButton.style.transform = "translateY(0)";
  }, 500);
}

if (heroLogo) {
  heroLogo.style.opacity = "0";
  setTimeout(() => {
    heroLogo.style.transition = "opacity 1s ease-in-out, transform 0.3s ease";
    heroLogo.style.opacity = "1";
    heroLogo.style.transform = "scale(1)";
  }, 300);
}

if (heroHeading) {
  heroHeading.style.opacity = "0";
  setTimeout(() => {
    heroHeading.style.transition =
      "opacity 1s ease-in-out, transform 0.3s ease";
    heroHeading.style.opacity = "1";
    heroHeading.style.transform = "translateY(0)";
  }, 400);
}

// === Mobile menu toggle with smooth animation and outside click ===
const menuToggle = document.getElementById("mobile-menu");
const navMenu = document.getElementById("main-nav");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.classList.contains("active")) {
      navMenu.classList.remove("active");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024) {
      navMenu.classList.remove("active");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    }
  });

  document.addEventListener("click", (e) => {
    if (
      navMenu.classList.contains("active") &&
      !navMenu.contains(e.target) &&
      !menuToggle.contains(e.target)
    ) {
      navMenu.classList.remove("active");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    }
  });
}

// === Focus styling for accessibility ===
document.querySelectorAll("input, textarea, button").forEach((el) => {
  el.addEventListener("focus", () => {
    if (el.matches(":focus-visible")) {
      el.classList.add("focused-outline");
    }
  });
  el.addEventListener("blur", () => {
    el.classList.remove("focused-outline");
  });
});

// === Phone input enhancements ===
const phoneInput = document.querySelector('input[type="tel"]');
if (phoneInput) {
  phoneInput.setAttribute("pattern", "[0-9]{10}");
  phoneInput.setAttribute("placeholder", "e.g. 7133662435");
  phoneInput.setAttribute("inputmode", "numeric");
}

// === Explore Opportunities Button Navigation ===
const exploreBtn = document.getElementById("explore-btn");
if (exploreBtn) {
  exploreBtn.addEventListener("click", () => {
    window.location.href = "jobseekers.html";
  });
}

// === Toggle Google Map Visibility ===
const toggleMapBtn = document.querySelector(".toggle-map");
const mapFrame = document.getElementById("map-frame");

if (toggleMapBtn && mapFrame) {
  toggleMapBtn.addEventListener("click", () => {
    const isVisible = !mapFrame.hasAttribute("hidden");

    if (isVisible) {
      mapFrame.style.opacity = "0";
      setTimeout(() => {
        mapFrame.setAttribute("hidden", "");
      }, 300);
      toggleMapBtn.setAttribute("aria-expanded", "false");
      toggleMapBtn.textContent = "📍 View Map";
    } else {
      mapFrame.removeAttribute("hidden");
      mapFrame.style.opacity = "0";
      setTimeout(() => {
        mapFrame.style.transition = "opacity 0.4s ease-in-out";
        mapFrame.style.opacity = "1";
      }, 50);
      toggleMapBtn.setAttribute("aria-expanded", "true");
      toggleMapBtn.textContent = "📍 Hide Map";
    }
  });
}
