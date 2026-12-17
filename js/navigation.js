"use strict";

const menu = document.querySelector("#menu");
const menuButton = document.querySelector("#burger");
const sections = Array.from(menu.querySelectorAll("a"), (link) => ({
  link,
  target: document.querySelector(link.hash),
}));

function setMenuOpen(open) {
  menu.classList.toggle("show", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", () => {
  setMenuOpen(!menu.classList.contains("show"));
});

document.addEventListener("click", (event) => {
  if (!menuButton.contains(event.target)) setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("show")) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

// Highlight the last section that has reached the upper third of the screen.
function highlightSection() {
  const threshold = window.innerHeight * 0.36;
  const current = sections.filter(({ target }) =>
    target.getBoundingClientRect().top < threshold
  ).pop();

  sections.forEach((section) => {
    section.link.classList.toggle("active", section === current);
  });
}

window.addEventListener("scroll", highlightSection, { passive: true });
window.addEventListener("resize", highlightSection);
highlightSection();
