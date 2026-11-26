// Rename the Planet — u-motasimfuad-rename-the-planet-094b0369
// One funny new name for a planet in our solar system, plus the why,
// in a single line. The joke is idea-driven, not a pun on the planet's
// name: Jupiter's gravity really does fling asteroids and comets away
// from the inner solar system, so it has spent the age of the solar
// system working the door of Earth's club.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Jupiter is now The Bouncer, because for 4.6 billion years it has thrown every asteroid out of Earth's club before it could start trouble.";

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
