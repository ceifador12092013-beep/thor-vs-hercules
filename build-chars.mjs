import { writeFileSync } from "node:fs";
import { cartoonCharacter } from "@anime-studio/kit";

// THOR — deus nórdico do trovão: ruivo, barba ruiva, corpo grande e
// musculoso, túnica vermelha, calça de couro. O cinto Megingjörð, a capa
// vermelha e o Mjolnir (prop em art.mjs) entram em customize.mjs / build-shots.mjs.
const thor = cartoonCharacter({
  name: "Thor", build: "big", limbs: "thick", skin: "#e8b98a",
  hair: "buzz", hairColor: "#b3402a",
  jaw: "square", nose: "wide",
  moustache: true, goatee: true,
  top: "tank", topColor: "#7a1f1f",
  bottom: "longSkirt", bottomColor: "#3a2a1a",
  shoes: "dress", shoeColor: "#4a2f14",
});

// HÉRCULES (Heracles) — herói grego, semideus filho de Zeus: musculoso,
// pele bronzeada, cabelo escuro e encaracolado, barba curta. A pele do
// leão de Nemeia (capuz + ombros) e a clava (prop em art.mjs) entram em
// customize.mjs / build-shots.mjs.
const hercules = cartoonCharacter({
  name: "Hercules", build: "big", limbs: "thick", skin: "#d9a06a",
  hair: "perm", hairColor: "#2a1c10",
  jaw: "square", nose: "wide",
  moustache: true, goatee: true,
  top: "tank", topColor: "#c9a227",
  bottom: "longSkirt", bottomColor: "#8a6d3a",
  shoes: "sandals", shoeColor: "#c9a227",
});

writeFileSync("thor.toon.json", JSON.stringify(thor, null, 2));
writeFileSync("hercules.toon.json", JSON.stringify(hercules, null, 2));
console.log("thor clips:", Object.keys(thor.clips).length, "hercules clips:", Object.keys(hercules.clips).length);
