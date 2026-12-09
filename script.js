/* =====================================================
   Personal Portfolio Website - APURBO SUTRADHAR
   Vanilla JavaScript (no libraries)
   ===================================================== */

// Wait until the whole page is loaded before running the code
document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. Footer: current year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- 2. Mobile navigation menu ---------- */
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  function closeMenu() {
    navMenu.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  // Open or close the menu when the hamburger button is clicked
  navToggle.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the menu after a link is clicked (useful on phones)
  navLinks.forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  /* ---------- 3. Navbar style + active link while scrolling ---------- */
  const navbar = document.getElementById("navbar");
  const sections = document.querySelectorAll("main section");

  function onScroll() {
    // Add a darker background after the page is scrolled a little
    navbar.classList.toggle("scrolled", window.scrollY > 40);

    // Find which section is currently on the screen
    let currentId = "home";
    sections.forEach(function (section) {
      if (window.scrollY >= section.offsetTop - 120) {
        currentId = section.id;
      }
    });

    // Highlight the matching navigation link
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
    });
  }

  window.addEventListener("scroll", onScroll);
  onScroll();

  /* ---------- 4. Fade-in animation when cards come into view ---------- */
  const revealItems = document.querySelectorAll(".glass-card, .section-head");
  revealItems.forEach(function (item) {
    item.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    // Very old browsers: just show everything
    revealItems.forEach(function (item) {
      item.classList.add("visible");
    });
  }

  /* ---------- 5. Small pop-up message ("Coming Soon" buttons) ---------- */
  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(text) {
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 3500);
  }

  document.querySelectorAll(".project-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      showToast(button.dataset.message);
    });
  });

  /* ---------- 6. Contact form validation ---------- */
  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const formSuccess = document.getElementById("formSuccess");

  // Show an error message under a field
  function setError(input, errorId, text) {
    document.getElementById(errorId).textContent = text;
    input.parentElement.classList.toggle("invalid", text !== "");
  }

  // Simple email pattern: text@text.text
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();          // stop the page from reloading
    formSuccess.textContent = "";

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    let valid = true;

    // Check the name
    if (name.length < 2) {
      setError(nameInput, "nameError", "Please enter your name (at least 2 letters).");
      valid = false;
    } else {
      setError(nameInput, "nameError", "");
    }

    // Check the email
    if (email === "") {
      setError(emailInput, "emailError", "Please enter your email.");
      valid = false;
    } else if (!isValidEmail(email)) {
      setError(emailInput, "emailError", "Please enter a valid email, like name@example.com.");
      valid = false;
    } else {
      setError(emailInput, "emailError", "");
    }

    // Check the message
    if (message.length < 10) {
      setError(messageInput, "messageError", "Message must be at least 10 characters.");
      valid = false;
    } else {
      setError(messageInput, "messageError", "");
    }

    // If everything is correct, show the confirmation (no real email is sent)
    if (valid) {
      formSuccess.textContent =
        "Thank you, " + name + "! Your message was checked successfully. " +
        "(Demo only: no real email was sent.)";
      form.reset();
    }
  });
});
