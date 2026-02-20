// BURGER MENU
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  nav.classList.toggle("active");
});

// AUTO SLIDER
const slides = document.getElementById("slides");
let index = 0;

setInterval(() => {
  index++;
  if (index > 2) index = 0;
  slides.style.transform = `translateX(-${index * 100}%`);
}, 3000);