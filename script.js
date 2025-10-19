// ===== THEME TOGGLE =====
const themeToggle = document.getElementById("theme-toggle");
const html = document.documentElement;

// Check for saved theme preference or use system preference
if (
  localStorage.getItem("theme") === "dark" ||
  (!localStorage.getItem("theme") &&
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
  html.classList.add("dark");
} else {
  html.classList.remove("dark");
}

// Toggle theme on button click
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    html.classList.toggle("dark");
    localStorage.setItem(
      "theme",
      html.classList.contains("dark") ? "dark" : "light"
    );
  });
}

// ===== MOBILE MENU TOGGLE =====
const mobileMenuButton = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");

if (mobileMenuButton && mobileMenu) {
  mobileMenuButton.addEventListener("click", () => {
    const isOpen = !mobileMenu.classList.contains("hidden");
    mobileMenu.classList.toggle("hidden");
    mobileMenuButton.setAttribute("aria-expanded", String(!isOpen));
  });
}

// ===== SKILLS FILTER =====
const skillFilters = document.querySelectorAll(".skill-filter");
const skillCards = document.querySelectorAll(".skill-card");

skillFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    // Update active filter button
    skillFilters.forEach((f) =>
      f.classList.remove("bg-primary-600", "text-white")
    );
    skillFilters.forEach((f) =>
      f.classList.add("hover:bg-gray-100", "dark:hover:bg-dark-700")
    );
    filter.classList.add("bg-primary-600", "text-white");
    filter.classList.remove("hover:bg-gray-100", "dark:hover:bg-dark-700");

    // Filter skills
    const category = filter.dataset.category;
    skillCards.forEach((card) => {
      if (!card) return;
      if (category === "all" || card.dataset.category === category) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// ===== CONTACT FORM SUBMISSION =====
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get("name") || "";
    const email = formData.get("email") || "";
    const subject = formData.get("subject") || "";
    const message = formData.get("message") || "";

    // If you don't have a backend, open the user's mail client as a fallback
    const mailto = `mailto:anwarhossain@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

    // Try to open mail client
    window.location.href = mailto;

    // Reset the form after a short delay
    setTimeout(() => contactForm.reset(), 500);
  });
}

// ===== BACK TO TOP BUTTON =====
const backToTopButton = document.getElementById("back-to-top");

if (backToTopButton) {
  const onScroll = () => {
    if (window.pageYOffset > 300) {
      backToTopButton.classList.remove("opacity-0", "invisible");
      backToTopButton.classList.add("opacity-100", "visible");
    } else {
      backToTopButton.classList.remove("opacity-100", "visible");
      backToTopButton.classList.add("opacity-0", "invisible");
    }
  };

  // debounce scroll handler
  let scrollTimeout = null;
  window.addEventListener("scroll", () => {
    if (scrollTimeout) clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(onScroll, 50);
  });

  backToTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ===== SCROLL ANIMATION =====
const sections = document.querySelectorAll(".section");

if (sections && sections.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("section-visible");
        }
      });
    },
    {
      threshold: 0.1,
    }
  );

  sections.forEach((section) => {
    observer.observe(section);
  });
}

// ===== ACTIVE NAVIGATION LINK =====
const navLinks = document.querySelectorAll(".nav-link");

// throttle scroll-based active nav update
let navTimeout = null;
window.addEventListener("scroll", () => {
  if (navTimeout) return;
  navTimeout = setTimeout(() => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;

      if (pageYOffset >= sectionTop - 300) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active-nav");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active-nav");
      }
    });

    navTimeout = null;
  }, 100);
});

// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });

      // Close mobile menu if open
      if (!mobileMenu.classList.contains("hidden")) {
        mobileMenu.classList.add("hidden");
      }
    }
  });
});

// ===== TYPEWRITER EFFECT =====
const roles = [
  "Web Developer",
  "UI Enthusiast",
  "Problem Solver",
  "Tech Lover",
];
let roleIndex = 0;
const typewriterElement = document.querySelector(".typewriter");

function updateRole() {
  if (!typewriterElement) return;
  roleIndex = (roleIndex + 1) % roles.length;
  const newRole = roles[roleIndex];

  // Reset animation
  typewriterElement.style.animation = "none";
  typewriterElement.offsetHeight; // Trigger reflow
  typewriterElement.style.animation = null;

  // Update text after a delay to allow the animation to reset
  setTimeout(() => {
    typewriterElement.textContent = newRole;
  }, 50);
}

// Change role every 4 seconds (after animation completes)
setInterval(updateRole, 4000);
