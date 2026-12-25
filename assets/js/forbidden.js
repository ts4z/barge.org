// Emoji that refuse you, for the 403 page.
import { bounce, dei } from "./bouncing-emoji.js";

// One visit in ten, somebody is less polite about it.
bounce([["🚫"], dei(["🙅"]), ["❌", "💩"], dei(["🤦"])], {
  rare: "🖕",
  rareChance: 0.5,
});
