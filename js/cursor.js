const dot = document.querySelector('.cursor-dot');

window.addEventListener('mousemove', (e) => {
  dot.style.left = `${e.clientX}px`;
  dot.style.top = `${e.clientY}px`;
});

document.querySelectorAll('a, button').forEach((el) => {
  el.addEventListener('mouseenter', () => dot.classList.add('active'));
  el.addEventListener('mouseleave', () => dot.classList.remove('active'));
});
