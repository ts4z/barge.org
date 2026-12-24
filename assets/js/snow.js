// Falling snow, drawn on a canvas over the page.  It never intercepts clicks.
// layouts/_partials/extend_head.html decides which pages get it, and when.
(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1000";

  // U+FE0E asks for plain text; otherwise some devices draw a color emoji,
  // which would ignore our fill color.
  const glyphs = ["\u2744\uFE0E", "\u2745\uFE0E", "\u2746\uFE0E"]; // ❄ ❅ ❆

  let width, height, frame, last;
  let flakes = [];

  const newFlake = () => {
    const size = 10 + Math.random() * 14; // font size, in CSS pixels
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      size,
      glyph: glyphs[Math.floor(Math.random() * glyphs.length)],
      spin: Math.random() - 0.5, // radians per second
      angle: Math.random() * 2 * Math.PI,
      speed: 5 + size * 2, // pixels per second; bigger looks closer
      sway: 8 + Math.random() * 16,
      phase: Math.random() * 2 * Math.PI,
      opacity: 0.4 + Math.random() * 0.5,
    };
  };

  const resize = () => {
    const scale = window.devicePixelRatio || 1;
    const oldWidth = width, oldHeight = height;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.textAlign = "center"; // resizing the canvas resets these
    ctx.textBaseline = "middle";

    for (const f of flakes) {
      f.x *= width / oldWidth;
      f.y *= height / oldHeight;
    }
    const count = Math.min(100, Math.round((width * height) / 12000));
    flakes.length = Math.min(flakes.length, count);
    while (flakes.length < count) flakes.push(newFlake());
  };

  const draw = (now) => {
    // Clamped so that flakes don't jump after a pause.
    const seconds = Math.min((now - (last ?? now)) / 1000, 0.1);
    last = now;
    ctx.clearRect(0, 0, width, height);
    // White snow would be invisible on the light theme.
    ctx.fillStyle =
      document.documentElement.dataset.theme === "dark" ? "#fff" : "#8fb4d9";
    for (const f of flakes) {
      f.y += f.speed * seconds;
      f.phase += seconds;
      f.angle += f.spin * seconds;
      if (f.y > height + f.size) {
        f.y = -f.size;
        f.x = Math.random() * width;
      }
      ctx.globalAlpha = f.opacity;
      ctx.font = `${f.size}px sans-serif`;
      ctx.save();
      ctx.translate(f.x + Math.sin(f.phase) * f.sway, f.y);
      ctx.rotate(f.angle);
      ctx.fillText(f.glyph, 0, 0);
      ctx.restore();
    }
    frame = requestAnimationFrame(draw);
  };

  const start = () => {
    cancelAnimationFrame(frame);
    if (reducedMotion.matches) {
      canvas.remove();
      return;
    }
    document.body.append(canvas);
    last = undefined;
    frame = requestAnimationFrame(draw);
  };

  // Don't print the snow.
  const style = document.createElement("style");
  style.textContent = "@media print { canvas[data-snow] { display: none } }";
  canvas.dataset.snow = "";
  document.head.append(style);

  resize();
  window.addEventListener("resize", resize);
  reducedMotion.addEventListener("change", start);
  start();
})();
