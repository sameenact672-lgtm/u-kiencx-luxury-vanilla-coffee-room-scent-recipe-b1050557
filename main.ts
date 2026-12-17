import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Toasted Vanilla-Coffee Room Scent: Coarsely crack 60g whole coffee beans. Mix with seeds and chopped pod of 1 vanilla pod, 2 tsp cocoa nibs, 1 tsp dark brown sugar, 1/2 tsp ground cinnamon, 2 crushed cardamom pods, 1 tsp dried orange zest and a pinch of fine salt. Spread on parchment and warm at 80°C/175°F for 12 minutes, stirring halfway; cool 10 minutes. Tip into a shallow bowl near a doorway, shake gently once daily to wake the oils, and refresh after 2 weeks. Room scent only—keep off skin and food, away from flame. It smells like espresso crema folded into vanilla custard, with dry cacao, warm spice and a bright orange lift: rich, calm, never sugary.";

// Self-check against the gate: 1-800 characters, vanilla + coffee,
// exact quantities, room-only with no skin use or flammable solvent.
const lower = entry.toLowerCase();
const ok =
  entry.length >= 1 && entry.length <= 800 &&
  lower.includes("vanilla") && lower.includes("coffee") &&
  entry.includes("60g") && entry.includes("80°C/175°F") &&
  entry.includes("Room scent only") && entry.includes("off skin") &&
  !["vodka", "alcohol", "ethanol"].some((w) => lower.includes(w));
if (!ok) { console.error("entry failed self-check"); process.exit(1); }

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
