/* ==========================
   ROY ENGGONG PORTFOLIO
   JAVASCRIPT
========================== */

// MENU TOGGLE
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

  });

  // TUTUP MENU SETELAH LINK DIKLIK
  const menuItems = navLinks.querySelectorAll("a");

  menuItems.forEach(function (link) {

    link.addEventListener("click", function () {

      navLinks.classList.remove("active");

      menuToggle.textContent = "☰";

      menuToggle.setAttribute("aria-expanded", "false");

    });

  });

}

// TAHUN OTOMATIS DI FOOTER
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
     }
