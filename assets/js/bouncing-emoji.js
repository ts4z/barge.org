// Emoji that drift, spin, and bounce off each other behind an error page.
//
// This is a module, imported by the scripts for each page, such as
// forbidden.js.  Hugo's js.Build bundles it into them.

// Emoji collide as circles, this much of their drawn size.  Most don't fill
// the corners, so at full size they would bounce before they seem to touch.
const HIT = 0.9;

// Draw an emoji at the origin, about as wide as a circle of the given radius.
export function drawEmoji(ctx, emoji, radius) {
  ctx.font = `${1.6 * radius}px sans-serif`; // emoji are wider than 1em
  ctx.fillText(emoji, 0, 0);
}

// kinds is a list of lists of sprites.  Kinds are dealt out in turn, and then
// a sprite is picked at random from that kind, so a kind with many variations
// doesn't crowd out the others.  A sprite is an emoji, or a function that takes
// (ctx, radius, dark) and draws something at the origin.
//
// On rareChance of visits (0 to 1), one sprite is replaced by rare.
export function bounce(kinds, { rare, rareChance = 0 } = {}) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1";
  document.body.append(canvas);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const random = (min, max) => min + Math.random() * (max - min);
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  let width, height, frame, last;
  const bodies = [];

  const resize = () => {
    const scale = window.devicePixelRatio || 1;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.textAlign = "center"; // resizing the canvas resets these
    ctx.textBaseline = "middle";
  };

  const populate = () => {
    const count = Math.max(10, Math.min(40, Math.round((width * height) / 25000)));
    for (let i = 0; i < count; i++) {
      const kind = kinds[i % kinds.length];
      const mass = random(10, 40);
      const radius = 5 * Math.sqrt(mass); // so weight is proportional to area
      const direction = random(0, 2 * Math.PI);
      const speed = random(40, 140); // pixels per second
      const body = {
        sprite: pick(kind),
        mass,
        radius,
        vx: speed * Math.cos(direction),
        vy: speed * Math.sin(direction),
        angle: random(0, 2 * Math.PI),
        spin: random(-2, 2), // radians per second
      };
      // Look for an empty spot, but don't insist on a crowded screen.
      for (let tries = 0; tries < 50; tries++) {
        body.x = random(radius, width - radius);
        body.y = random(radius, height - radius);
        if (!bodies.some((b) => touching(b, body))) break;
      }
      bodies.push(body);
    }
    if (Math.random() < rareChance) pick(bodies).sprite = rare;
  };

  const touching = (a, b) =>
    Math.hypot(b.x - a.x, b.y - a.y) < HIT * (a.radius + b.radius);

  // Bounce two solid discs with perfectly elastic, perfectly grippy edges.
  // That lets them trade spin as well as speed, while conserving momentum,
  // angular momentum, and energy.
  const collide = (a, b) => {
    const distance = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const nx = (b.x - a.x) / distance; // from a toward b
    const ny = (b.y - a.y) / distance;
    const vx = b.vx - a.vx;
    const vy = b.vy - a.vy;
    const approach = vx * nx + vy * ny;
    if (approach >= 0) return; // already separating

    const ra = HIT * a.radius;
    const rb = HIT * b.radius;
    // How fast the edges slide past each other, along the tangent (-ny, nx).
    const slide = vy * nx - vx * ny - (a.spin * ra + b.spin * rb);

    // Impulses that reverse each of those.  The 3 is 1 + r²/(I/m), where a
    // solid disc's moment of inertia I is mr²/2.
    const inverseMass = 1 / a.mass + 1 / b.mass;
    const push = (-2 * approach) / inverseMass;
    const grip = (-2 * slide) / (3 * inverseMass);
    const ix = push * nx - grip * ny;
    const iy = push * ny + grip * nx;

    a.vx -= ix / a.mass;
    a.vy -= iy / a.mass;
    b.vx += ix / b.mass;
    b.vy += iy / b.mass;
    a.spin -= (2 * grip) / (a.mass * ra);
    b.spin -= (2 * grip) / (b.mass * rb);
  };

  // The edge of the window, in direction (nx, ny), is just something too heavy
  // to budge.  It grips too, so spin changes the angle of the bounce, and the
  // angle changes the spin.
  const hitWall = (b, nx, ny) =>
    collide(b, {
      x: b.x + nx, y: b.y + ny, vx: 0, vy: 0, spin: 0, radius: 0, mass: Infinity,
    });

  const move = (seconds) => {
    for (const b of bodies) {
      b.x += b.vx * seconds;
      b.y += b.vy * seconds;
      b.angle += b.spin * seconds;
      if (b.x < b.radius) hitWall(b, -1, 0);
      if (b.x > width - b.radius) hitWall(b, 1, 0);
      if (b.y < b.radius) hitWall(b, 0, -1);
      if (b.y > height - b.radius) hitWall(b, 0, 1);
      // The window may have shrunk.
      b.x = Math.max(b.radius, Math.min(width - b.radius, b.x));
      b.y = Math.max(b.radius, Math.min(height - b.radius, b.y));
    }
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        if (touching(bodies[i], bodies[j])) collide(bodies[i], bodies[j]);
      }
    }
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    const dark = document.documentElement.dataset.theme === "dark";
    for (const b of bodies) {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.angle);
      if (typeof b.sprite === "function") {
        b.sprite(ctx, b.radius, dark);
      } else {
        drawEmoji(ctx, b.sprite, b.radius);
      }
      ctx.restore();
    }
  };

  const tick = (now) => {
    // Clamped so that nothing jumps after a pause.
    move(Math.min((now - (last ?? now)) / 1000, 0.05));
    last = now;
    draw();
    frame = requestAnimationFrame(tick);
  };

  const start = () => {
    cancelAnimationFrame(frame);
    last = undefined;
    if (reducedMotion.matches) {
      draw(); // they can still refuse you while standing still
    } else {
      frame = requestAnimationFrame(tick);
    }
  };

  resize();
  populate();
  window.addEventListener("resize", () => {
    resize();
    move(0);
    draw();
  });
  reducedMotion.addEventListener("change", start);
  start();
}

export function colorPlz(emoji) {
  return emoji + "\uFE0F";
}

export function dei(emojis) {
  const tones = ["", "🏻", "🏼", "🏽", "🏾", "🏿"];
  const genders = ["", "\u200D♀\uFE0F", "\u200D♂\uFE0F"];
  return emojis.flatMap(emoji => genders.flatMap((g) => tones.map((t) => emoji + t + g)));
}
