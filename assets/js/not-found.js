import { bounce, drawEmoji, colorPlz } from "./bouncing-emoji.js";

// Black suits need a glow to be seen on the dark theme.
const blackSuit = (emoji) => (ctx, radius, dark) => {
  if (dark) {
    ctx.shadowColor = "#fff";
    ctx.shadowBlur = 6 * (window.devicePixelRatio || 1);
  }
  drawEmoji(ctx, emoji, radius);
};

bounce([
  [blackSuit(colorPlz("♠"))],
  [colorPlz("♥")],
  [colorPlz("♦")],
  [blackSuit(colorPlz("♣"))],
  ["🃏"],
  ["🐟"],
  ["🍀"],
  ["🍸","🍸","🍸",
   "🍹","🍹",
   "🍺",
   "🥃","🥃","🥃","🥃", ]]);
