
/* =========================
   1. MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {

  navMenu.classList.toggle("active");

  const isOpen = navMenu.classList.contains("active");

  menuToggle.textContent = isOpen ? "✕" : "☰";

  menuToggle.setAttribute(
    "aria-expanded",
    isOpen
  );

});

/* Close menu after clicking navigation */

const navLinks = navMenu.querySelectorAll("a");

navLinks.forEach(function(link) {

  link.addEventListener("click", function() {

    navMenu.classList.remove("active");

    menuToggle.textContent = "☰";

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );

  });

});

/* =========================
   2. TYPING ANIMATION
========================= */

const typingElement = document.getElementById("typing");

const words = [
  "Technology",
  "Web Development",
  "Computer Networking",
  "Digital Creativity",
  "3D Animation"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

  const currentWord = words[wordIndex];

  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingElement.textContent =
    currentWord.substring(0, charIndex);

  let speed = deleting ? 45 : 90;

  if (!deleting && charIndex === currentWord.length) {

    deleting = true;
    speed = 1400;

  } else if (deleting && charIndex === 0) {

    deleting = false;

    wordIndex++;

    if (wordIndex >= words.length) {
      wordIndex = 0;
    }

    speed = 400;

  }

  setTimeout(typeEffect, speed);

}

typeEffect();

/* =========================
   3. SCROLL REVEAL
========================= */

const revealElements =
  document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(
    function(entries, observer) {

      entries.forEach(function(entry) {

        if (entry.isIntersecting) {

          entry.target.classList.add("show");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach(function(element) {

    observer.observe(element);

  });

} else {

  revealElements.forEach(function(element) {

    element.classList.add("show");

  });

}
