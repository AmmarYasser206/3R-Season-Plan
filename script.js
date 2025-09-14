// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Particles interactive
particlesJS("particles-js", {
  "particles": {
    "number": { "value": 150, "density": { "enable": true, "value_area": 700 } },
    "color": { "value": "#ff6600" },
    "shape": { "type": "circle" },
    "opacity": { "value": 0.7, "random": true },
    "size": { "value": 4, "random": true },
    "line_linked": { "enable": true, "distance": 160, "color": "#ff6600", "opacity": 0.4, "width": 1.2 },
    "move": { "enable": true, "speed": 6, "direction": "none", "out_mode": "bounce" }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": {
      "onhover": { "enable": true, "mode": "grab" },
      "onclick": { "enable": true, "mode": "repulse" },
      "resize": true
    },
    "modes": {
      "grab": { "distance": 220, "line_linked": { "opacity": 0.6 } },
      "repulse": { "distance": 180, "duration": 0.5 }
    }
  },
  "retina_detect": true
});

// Scroll reveal effect
function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const elementVisible = 100;
    if(elementTop < windowHeight - elementVisible) {
      el.classList.add("active");
    } else {
      el.classList.remove("active");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);

// Remove intro screen
window.addEventListener("load", () => {
  setTimeout(() => {
    document.querySelector(".intro").style.display = "none";
  }, 2600);
});

// Navbar burger toggle
const burger = document.querySelector(".burger");
const navUl = document.querySelector(".navbar ul");
burger.addEventListener("click", () => navUl.classList.toggle("show"));
document.querySelectorAll(".navbar ul li a").forEach(link => link.addEventListener("click", () => navUl.classList.remove("show")));

// Dark mode toggle
const darkModeToggle = document.getElementById("dark-mode-toggle");
if(darkModeToggle){
  darkModeToggle.addEventListener("click", () => document.body.classList.toggle("dark-mode"));
}
