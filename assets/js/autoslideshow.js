// Runs every slideshow on the page.  See layouts/_shortcodes/autoslideshow.html
// for the HTML, and extend_head.html for what loads this.

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

for (const box of document.querySelectorAll(".slideshow-container")) {
  const slides = box.querySelectorAll(".slideshow-slide");
  if (!slides.length) continue;

  const interval = Number(box.dataset.interval) || 5000;
  const delay = Number(box.dataset.delay) || Math.random() * 1000;
  let current = 0; // the one that the CSS shows to start with
  let lastUpdate;

  const step = (by) => {
    lastUpdate = Date.now();
    slides[current].style.display = "none";
    current = (current + by + slides.length) % slides.length;
    slides[current].style.display = "block";
  };

  for (const button of box.querySelectorAll(".ss-ctrl")) {
    button.addEventListener("click", () => step(Number(button.dataset.step)));
    button.hidden = false;
  }

  step(Math.floor(Math.random() * slides.length));
  setTimeout(() => {
    setInterval(() => {
      // Skip a turn if somebody just pressed a button.
      if (!reducedMotion.matches && Date.now() - lastUpdate > 0.9 * interval) step(1);
    }, interval);
  }, delay);
}
