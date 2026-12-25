// A night at the casino, for the 404 page.
//
// Stick to emoji from Unicode 6 (2010) or earlier, which nearly every device
// can draw.  Playing cards other than the joker are not emoji, and many devices
// don't have them.
import { bounce, drawEmoji } from "./bouncing-emoji.js";

// Black suits need a glow to be seen on the dark theme.
const blackSuit = (emoji) => (ctx, radius, dark) => {
  if (dark) {
    ctx.shadowColor = "#fff";
    ctx.shadowBlur = 6 * (window.devicePixelRatio || 1);
  }
  drawEmoji(ctx, emoji, radius);
};

// U+FE0F asks for the color emoji and not the plain text versions.
const colorPlz = (emoji) => emoji + "\uFE0F";

const cocktails = ["🍺", "🥃", "🍸", "🍹"];

bounce([
  [blackSuit(colorPlz("♠"))],
  [colorPlz("♥")],
  [colorPlz("♦")],
  [blackSuit(colorPlz("♣"))],
  ["🃏"],
  ["🐟"],
  ["🍀"],
], {
  rare: cocktails[Math.floor(Math.random()*cocktails.length)],
  rareChance: 0.7,
});
