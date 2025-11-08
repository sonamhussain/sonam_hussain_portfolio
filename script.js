// Typing Animation
const words = ["Frontend Developer", "Web Developer", "ML Enthusiast", "Tech Student"];
let i = 0, j = 0, isDeleting = false;
const typing = document.getElementById("typing");

function typeEffect() {
  const word = words[i];
  if (!isDeleting && j <= word.length) {
    typing.textContent = word.substring(0, j++);
  } else if (isDeleting && j >= 0) {
    typing.textContent = word.substring(0, j--);
  }

  if (j === word.length + 1) { isDeleting = true; setTimeout(typeEffect, 1000); return; }
  if (isDeleting && j === 0) { isDeleting = false; i = (i + 1) % words.length; }

  setTimeout(typeEffect, isDeleting ? 60 : 120);
}
typeEffect();

// Mobile Menu
const toggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");
toggle.addEventListener("click", () => navbar.classList.toggle("active"));

// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Animate skill circles
function animateCircles() {
  document.querySelectorAll(".circle").forEach(circle => {
    const percent = circle.dataset.percent;
    const svgCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    svgCircle.classList.add("progress-ring");
    svgCircle.setAttribute("cx", "70");
    svgCircle.setAttribute("cy", "70");
    svgCircle.setAttribute("r", "65");
    svgCircle.style.setProperty("--percent", percent);
    circle.querySelector("svg").appendChild(svgCircle);
  });
}
animateCircles();
