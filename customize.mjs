// Custom detail injections on top of the cartoonCharacter() bases.
// All coordinates are the characters' local space (head centre ~ (12,-465),
// eye anchor (27,-460), mouth (23,-430), torso -398..-240, feet y=0).
import { readFileSync, writeFileSync } from "node:fs";

const INK = "#2b2238";
const GOLD = "#c9a227";
const GOLD_DARK = "#8a6d1a";
const RED = "#b3402a";
const RED_DARK = "#7e2a1a";
const LION = "#c9a227";
const LION_DARK = "#8a6d1a";

// ---- THOR ----
// Barba ruiva em mechas, do queixo até o peito, com ponta afiada.
const BEARD = `
<path d="M-18 -432 C-23 -400 -21 -368 -12 -344 C-5 -328 5 -320 15 -320 C27 -320 35 -334 37 -352 C39 -373 36 -403 33 -430 C27 -423 19 -419 11 -419 C1 -419 -11 -424 -18 -432 Z"
  fill="${RED}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M-8 -420 C-10 -395 -9 -365 -4 -340" stroke="${RED_DARK}" stroke-width="2.5" fill="none"/>
<path d="M8 -420 C7 -392 8 -362 12 -336" stroke="${RED_DARK}" stroke-width="2.5" fill="none"/>
<path d="M22 -421 C23 -396 24 -368 24 -344" stroke="${RED_DARK}" stroke-width="2.5" fill="none"/>
<path d="M-16 -430 C-20 -398 -18 -360 -10 -332" stroke="${RED_DARK}" stroke-width="2.5" fill="none"/>
<path d="M16 -422 C18 -394 20 -362 18 -336" stroke="${RED_DARK}" stroke-width="2.5" fill="none"/>
<path d="M0 -418 C0 -392 1 -360 3 -330" stroke="#d0603f" stroke-width="2" fill="none"/>
<path d="M-12 -344 L0 -312 L12 -344" fill="${RED}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<circle cx="12" cy="-460" r="7" fill="#7ec8ff" opacity="0.9"/>
<circle cx="14" cy="-462" r="2.5" fill="#ffffff"/>`;
// Cinto Megingjörð: faixa dourada grossa com fivela redonda e runa do trovão.
const BELT = `
<rect x="-33" y="-260" width="68" height="16" rx="3" fill="${GOLD}" stroke="${INK}" stroke-width="2.5"/>
<circle cx="0" cy="-252" r="11" fill="${GOLD_DARK}" stroke="${INK}" stroke-width="2.5"/>
<path d="M0 -260 L0 -244 M-5 -256 L0 -251 L5 -256" stroke="${GOLD}" stroke-width="3" fill="none" stroke-linecap="round"/>
<g stroke="${GOLD}" stroke-width="4" stroke-linecap="round" fill="none">
  <path d="M-24 -300 L-24 -330 M-24 -315 L-16 -322 M-24 -315 L-32 -322"/>
  <path d="M24 -300 L24 -330 M24 -315 L32 -322 M24 -315 L16 -322"/>
</g>`;
// Capa vermelha: painéis laterais atrás dos braços + barra dourada do manto.
const CAPE = `
<path d="M-40 -390 L-58 -180 L-30 -170 L-28 -380 Z" fill="#a32626" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M40 -390 L58 -180 L30 -170 L28 -380 Z" fill="#a32626" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M-36 -180 L36 -180" stroke="${GOLD}" stroke-width="5" fill="none"/>`;

const thor = JSON.parse(readFileSync("thor.toon.json", "utf8"));
thor.art.over = (thor.art.over || "") + BEARD + BELT + CAPE;
writeFileSync("thor.toon.json", JSON.stringify(thor, null, 2));

// ---- HÉRCULES ----
// Pele do leão de Nemeia como capuz: orelhas de leão + juba ao redor da
// cabeça, desenhadas sobre o cabelo; focinho do leão no topo da cabeça.
const LION_HOOD = `
<ellipse cx="-42" cy="-528" rx="12" ry="14" fill="${LION}" stroke="${INK}" stroke-width="3" transform="rotate(-25 -42 -528)"/>
<ellipse cx="-42" cy="-528" rx="6" ry="7" fill="${LION_DARK}" transform="rotate(-25 -42 -528)"/>
<ellipse cx="46" cy="-530" rx="12" ry="14" fill="${LION}" stroke="${INK}" stroke-width="3" transform="rotate(25 46 -530)"/>
<ellipse cx="46" cy="-530" rx="6" ry="7" fill="${LION_DARK}" transform="rotate(25 46 -530)"/>
<path d="M-52 -500 Q-60 -470 -48 -448 M52 -502 Q60 -472 48 -450" stroke="${LION_DARK}" stroke-width="4" fill="none" stroke-linecap="round"/>
<circle cx="0" cy="-548" r="10" fill="${LION}" stroke="${INK}" stroke-width="3"/>
<circle cx="-6" cy="-550" r="2.5" fill="${INK}"/><circle cx="6" cy="-550" r="2.5" fill="${INK}"/>
<path d="M-14 -536 Q0 -528 14 -536" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
// Patas do leão sobre os ombros + faixa da pele cruzando o peito + cinto.
const LION_PAWS = `
<ellipse cx="-30" cy="-392" rx="16" ry="10" fill="${LION}" stroke="${INK}" stroke-width="3"/>
<ellipse cx="32" cy="-392" rx="16" ry="10" fill="${LION}" stroke="${INK}" stroke-width="3"/>
<circle cx="-36" cy="-396" r="2.5" fill="${INK}"/><circle cx="-30" cy="-398" r="2.5" fill="${INK}"/><circle cx="-24" cy="-396" r="2.5" fill="${INK}"/>
<circle cx="26" cy="-396" r="2.5" fill="${INK}"/><circle cx="32" cy="-398" r="2.5" fill="${INK}"/><circle cx="38" cy="-396" r="2.5" fill="${INK}"/>
<path d="M-28 -388 L34 -252" stroke="${LION}" stroke-width="15" fill="none"/>
<path d="M-28 -388 L34 -252" stroke="${LION_DARK}" stroke-width="15" fill="none" opacity="0.25"/>
<rect x="-34" y="-262" width="70" height="13" rx="3" fill="${GOLD}" stroke="${INK}" stroke-width="2.5"/>`;

const hercules = JSON.parse(readFileSync("hercules.toon.json", "utf8"));
hercules.art.hairFront = (hercules.art.hairFront || "") + LION_HOOD;
const sashTarget = hercules.art.over && hercules.art.over.length > 50 ? "over" : "torso";
hercules.art[sashTarget] = (hercules.art[sashTarget] || "") + LION_PAWS;
writeFileSync("hercules.toon.json", JSON.stringify(hercules, null, 2));
console.log("customized thor + hercules (hercules lion ->", sashTarget + ")");
