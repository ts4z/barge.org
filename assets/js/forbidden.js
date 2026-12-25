// Emoji that refuse you, for the 403 page.
import { bounce } from "./bouncing-emoji.js";

// Every person gesturing no: three genders, with six skin tones each.
const tones = ["", "🏻", "🏼", "🏽", "🏾", "🏿"];
const genders = ["", "\u200D♀\uFE0F", "\u200D♂\uFE0F"];
const gesturingNo = genders.flatMap((g) => tones.map((t) => "🙅" + t + g));

// One visit in ten, somebody is less polite about it.
bounce([["🚫"], gesturingNo, ["❌"], ["🤦"], ["💩"]], {
  rare: "🖕",
  rareChance: 0.5,
});
