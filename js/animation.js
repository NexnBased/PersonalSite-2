const nav = document.querySelector("nav");
const sections = document.querySelectorAll("section[data-nav-color]");

const updateNavColor = () => {
  let activeSection = null;

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();

    if (
      rect.top <= window.innerHeight * 0.5 &&
      rect.bottom > window.innerHeight * 0.5
    ) {
      activeSection = section;
    }
  });

  if (activeSection) {
    const color = activeSection.dataset.navColor;

    nav.style.setProperty("--nav-color", color);
    document.documentElement.style.setProperty("--scrollbar-color", color);
  }
};

window.addEventListener("scroll", updateNavColor, { passive: true });
window.addEventListener("resize", updateNavColor);

updateNavColor();
