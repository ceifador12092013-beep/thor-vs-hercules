// Builds all shot scenes for Thor vs Hercules (animeStudio, 1080x1920, 30fps).
// Narration is muxed later with ffmpeg; scenes render silent.
// Total: ~61 s. THOR VENCE (mitologia original, sem Marvel).
import { writeFileSync } from "node:fs";
import { arenaSVG, MJOLNIR, CLUB, GOAT, LIONSKIN, BOLT, SPHERE, DUST, FLAME, BOLT_WHITE, VS_PROP, BANNER_PROP, bigText, meter, vsCardBG, vsCardFG, thorCard, locationCard } from "./art.mjs";

const W = 1080, H = 1920, FPS = 30;
const GROUND = 1640;
const THOR = { id: "thor", character: "thor", x: 310, y: GROUND, scale: 1.35 };
const HERCULES = { id: "hercules", character: "hercules", x: 770, y: GROUND, scale: 1.2, flip: true };
const CHARS = { thor: "thor.toon.json", hercules: "hercules.toon.json" };

function scene({ id, dur, actors, props = [], layers = [], script = [], camera = null, tracks = null }) {
  const s = {
    format: "toon-scene", version: 1, width: W, height: H, fps: FPS, duration: dur,
    background: "#241640", characters: CHARS, actors, props, layers, script,
  };
  if (camera) s.camera = camera;
  if (tracks) s.tracks = tracks;
  writeFileSync(`${id}.scene.json`, JSON.stringify(s, null, 2));
  return s;
}
const arena = (cracked = false) => ({ id: "arena", art: arenaSVG(cracked) });
const txt = (id, svg) => ({ id, art: svg });
const play = (at, actor, clip, extra = {}) => ({ at, actor, action: "play", clip, ...extra });
const fx = (at, type, extra = {}) => ({ at, action: "fx", type, ...extra });
const cam = (at, extra) => ({ at, action: "camera", ...extra });
const set = (at, actor, channel, value) => ({ at, actor, action: "set", channel, value });

// ---- Beat cards ----
// shot00a (5.0s): VS card ANIMADO, copiado dos frames de referência
// (ref-frames/anubis-cartao-vs-01.jpg e ciclope-cartao-vs-01.jpg, medidos em
// ref-frames/LAYOUT-CARTAO-VS.md). THOR em cima, em VERDE (protetor);
// HÉRCULES embaixo, em VERMELHO (caçador). Diagonal rasgada subindo da
// esquerda para a direita (~25°), sunburst nas duas metades, nome dourado
// enorme em cima (THOR, topo esquerdo) e embaixo (HÉRCULES, base direita),
// VS prateado gigante no centro cruzando a diagonal, faixa amarela com a
// dica "NÃO OLHE!", chamas 🔥 nas laterais e ⚡ branco ao lado do VS.
// Sem rótulos de atacante/defensor: pílula de cima "BATALHA", pílula de
// baixo "THOR VS HÉRCULES" — é BATALHA.
// Animação em 4 batidas: 0.0-0.7 Thor desliza da esquerda; 0.7-1.4 Hércules
// desliza da direita; 1.4-2.0 VS entra com slam (escala 0.2→1.15→1.0,
// tremor + explosão); 2.0-2.5 faixa desliza + chamas acendem; 2.5-5.0
// VS pulsa e a câmera dá zoom, os dois em pose de poder.
scene({
  id: "shot00a", dur: 5.0,
  actors: [
    { id: "thor", character: "thor", x: 80, y: 1040, scale: 1.6 },
    { id: "hercules", character: "hercules", x: 980, y: 1980, scale: 1.4, flip: true },
  ],
  props: [
    { id: "vs", art: VS_PROP, x: 540, y: 900, scale: 0.2, z: 11 },
    { id: "banner", art: BANNER_PROP, x: 1200, y: 1185, scale: 1.0, z: 12 },
    { id: "flameL", art: FLAME, x: 130, y: 700, scale: 1.0, z: 13 },
    { id: "flameR", art: FLAME, x: 950, y: 700, scale: 1.0, z: 13 },
    { id: "boltW", art: BOLT_WHITE, x: 880, y: 620, scale: 0.9, z: 13 },
  ],
  layers: [
    { id: "card-bg", art: vsCardBG(), z: -10 },
    { id: "card-fg", art: vsCardFG(), z: 10 },
  ],
  tracks: {
    "props.vs.scale": [[0, 0.2], [1.4, 0.2], [1.7, 1.15], [2.0, 1.0], [3.0, 1.0], [3.5, 1.08], [4.0, 1.0], [4.5, 1.08], [5.0, 1.0]],
    "props.vs.opacity": [[0, 0], [1.4, 0], [1.5, 1], [5.0, 1]],
    "props.banner.x": [[0, 1200], [2.0, 1200], [2.5, 540], [5.0, 540]],
    "props.banner.opacity": [[0, 0], [2.0, 0], [2.1, 1], [5.0, 1]],
    "props.flameL.opacity": [[0, 0], [2.0, 0], [2.2, 1], [5.0, 1]],
    "props.flameR.opacity": [[0, 0], [2.0, 0], [2.2, 1], [5.0, 1]],
    "props.boltW.opacity": [[0, 0], [1.4, 0], [1.6, 1], [5.0, 1]],
  },
  script: [
    { at: 0, actor: "thor", action: "walkTo", x: 330, y: 1040, duration: 0.7, clip: "walk" },
    { at: 0.7, actor: "hercules", action: "walkTo", x: 700, y: 1980, duration: 0.7, clip: "walk" },
    play(0, "thor", "stance"), play(0, "hercules", "stance"),
    fx(1.4, "lightning", { x: 540, y: 900, duration: 0.6, scale: 1.6 }),
    fx(1.5, "burst", { x: 540, y: 900, duration: 0.6, scale: 1.8 }),
    { at: 1.4, action: "shake", duration: 0.4, amount: 14 },
    fx(2.0, "fire", { x: 130, y: 700, duration: 3.0, scale: 0.6 }),
    fx(2.0, "fire", { x: 950, y: 700, duration: 3.0, scale: 0.6 }),
    play(2.6, "thor", "power"), play(2.6, "hercules", "power"),
    cam(0, { zoom: 1.0, duration: 1.4 }),
    cam(1.4, { zoom: 1.12, duration: 0.5 }),
    cam(2.0, { zoom: 1.0, duration: 0.8 }),
    cam(2.8, { zoom: 1.06, duration: 2.2 }),
  ],
});
// shot00c: cartão individual de Thor (o vencedor), antes do cartão VS.
scene({
  id: "shot00c", dur: 2.5,
  actors: [{ id: "thor", character: "thor", x: 260, y: 700, scale: 0.95 }],
  layers: [txt("card", thorCard())],
  script: [play(0, "thor", "stance")],
});
scene({ id: "shot00b", dur: 2.5, actors: [], layers: [arena(), txt("card", locationCard())] });

// ---- S01 entrada — bode de Thor, chamas nas laterais, medidor TROVÃO 20% ----
scene({
  id: "shot01", dur: 4, actors: [THOR, HERCULES],
  props: [
    { id: "flameL", art: FLAME, x: 130, y: 700, scale: 1.0, z: 5 },
    { id: "flameR", art: FLAME, x: 950, y: 700, scale: 1.0, z: 5 },
    { id: "boltW", art: BOLT_WHITE, x: 880, y: 620, scale: 0.9, z: 5 },
    { id: "goat", art: GOAT, x: 880, y: 480, scale: 0.8, z: 5 },
  ],
  layers: [arena(), txt("names", bigText(["THOR", "VS", "HÉRCULES"], { y: 620, size: 110, gap: 150 })), txt("meter", meter(20))],
  script: [
    play(0, "thor", "stance"), play(0, "hercules", "stance"),
    fx(0, "fire", { x: 130, y: 700, duration: 4, scale: 0.6 }),
    fx(0, "fire", { x: 950, y: 700, duration: 4, scale: 0.6 }),
    play(2.5, "thor", "power"), play(2.5, "hercules", "power"),
    cam(0, { zoom: 1.0, duration: 4 }), cam(2.5, { zoom: 1.05, duration: 1.5 }),
  ],
});

// ---- S02 Thor arremessa o Mjolnir ----
scene({
  id: "shot02", dur: 4, actors: [THOR, HERCULES],
  props: [{ id: "mjolnir", art: MJOLNIR, x: 420, y: 1386, scale: 1.4, z: 5 }],
  layers: [arena(), txt("crash", bigText(["CRASH!"], { y: 1000, size: 170 })), txt("meter", meter(20))],
  tracks: {
    "props.mjolnir.x": [[1.2, 420], [1.9, 700]],
    "props.mjolnir.y": [[1.2, 1386], [1.9, 1300]],
    "props.mjolnir.rotation": [[1.2, 0], [1.9, 360]],
    "props.mjolnir.opacity": [[0, 0], [1.1, 0], [1.2, 1], [1.9, 1], [2.1, 0]],
  },
  script: [
    play(0, "thor", "power"), play(0, "hercules", "idle"),
    fx(1.2, "lightning", { actor: "thor", anchor: "hand", duration: 0.7, scale: 1.6 }),
    play(1.7, "hercules", "scared"),
    fx(1.9, "impact", { x: 700, y: 1300, duration: 0.6, scale: 1.4 }),
    fx(1.9, "burst", { x: 700, y: 1300, duration: 0.6, scale: 1.5 }),
    cam(1.0, { x: 700, y: 1250, zoom: 1.15, duration: 0.6 }),
    cam(2.3, { x: 540, y: 960, zoom: 1.0, duration: 0.8 }),
  ],
});

// ---- S03 Hércules atingido, cai de joelho ----
scene({
  id: "shot03", dur: 4, actors: [THOR, HERCULES],
  props: [{ id: "dust", art: DUST, x: 770, y: 1600, scale: 1.2, z: 4 }],
  layers: [arena(), txt("txt", bigText(["CADA MARTELO", "= + TROVÃO"], { y: 560, size: 100, gap: 125 })), txt("meter", meter(20))],
  tracks: { "props.dust.opacity": [[0, 0], [0.9, 0], [1.0, 1], [3.0, 0.6], [3.8, 0]] },
  script: [
    { at: 0.2, actor: "hercules", action: "fall", side: "back", duration: 1.0 },
    play(0.2, "hercules", "down", { duration: 2.6 }),
    fx(1.0, "dust", { x: 770, y: 1600, duration: 1.2, scale: 1.5 }),
    play(1.2, "thor", "cheer"),
    play(2.8, "hercules", "rise", { duration: 1.2 }),
  ],
});

// ---- S04 o truque de Hércules: clava girando + arco ----
scene({
  id: "shot04", dur: 6,
  actors: [THOR, HERCULES],
  props: [{ id: "club", art: CLUB, x: 700, y: 1396, scale: 1.0, rotation: -50, z: 5 }],
  layers: [arena(), txt("txt", bigText(["O TRUQUE", "DE HÉRCULES"], { y: 560, size: 100, gap: 125 })), txt("meter", meter(50))],
  tracks: {
    "props.club.x": [[0, 700], [2.6, 700], [3.3, 380]],
    "props.club.y": [[0, 1396], [2.6, 1396], [3.3, 1250]],
    "props.club.rotation": [[0, -50], [2.6, -50], [3.3, -75]],
  },
  script: [
    play(0, "hercules", "point"), play(0, "thor", "idle"),
    play(1.0, "thor", "scared"),
    play(2.6, "hercules", "power"),
    fx(3.3, "impact", { x: 380, y: 1250, duration: 0.7, scale: 1.6 }),
    play(3.3, "thor", "knocked"),
    play(4.4, "thor", "idle"),
    { at: 4.6, actor: "hercules", action: "walkTo", x: 620, y: GROUND, duration: 1.2, clip: "walk" },
  ],
});

// ---- S05 esfera gigante de tempestade de Thor ----
scene({
  id: "shot05", dur: 4.5, actors: [THOR, HERCULES],
  props: [{ id: "sphere", art: SPHERE, x: 420, y: 1180, scale: 0.2, z: 5 }],
  layers: [arena(), txt("txt", bigText(["O TRUQUE DE THOR", "ELE VIRA CINZA"], { y: 560, size: 90, gap: 112 })), txt("meter", meter(50))],
  tracks: {
    "props.sphere.scale": [[0, 0.2], [2.5, 1.1], [4.0, 1.3]],
    "props.sphere.y": [[0, 1250], [2.5, 1180], [4.0, 1160]],
  },
  script: [
    play(0, "thor", "power"), play(0, "hercules", "idle"),
    { at: 0, action: "particles", preset: "sparks", x: 420, y: 1180, duration: 4.0, rate: 40, color: "#ffd23f" },
    fx(2.5, "lightning", { x: 420, y: 1180, duration: 0.8, scale: 1.5 }),
    fx(3.5, "lightning", { x: 420, y: 1180, duration: 0.6, scale: 1.2 }),
    fx(4.0, "burst", { x: 420, y: 1160, duration: 0.6, scale: 1.2 }),
    play(3.5, "hercules", "scared"),
  ],
});

// ---- S06 Hércules bloqueia com a pele do leão e avança ----
scene({
  id: "shot06", dur: 4, actors: [THOR, HERCULES],
  props: [{ id: "lionskin", art: LIONSKIN, x: 650, y: 1350, scale: 1.0, z: 5 }],
  layers: [arena(), txt("txt", bigText(["VOCÊ SOBREVIVEU"], { y: 560, size: 100 })), txt("meter", meter(50))],
  script: [
    play(0, "hercules", "stance"), play(0, "thor", "power"),
    fx(0.8, "lightning", { x: 650, y: 1350, duration: 0.7, scale: 1.4 }),
    fx(0.8, "impact", { x: 650, y: 1350, duration: 0.5, scale: 1.2 }),
    fx(0.8, "stars", { x: 650, y: 1350, duration: 0.7, scale: 1.3 }),
    fx(0.8, "burst", { x: 650, y: 1350, duration: 0.5, scale: 1.0 }),
    { at: 1.2, actor: "hercules", action: "walkTo", x: 560, y: GROUND, duration: 2.0, clip: "walk" },
    { at: 1.2, actor: "thor", action: "walkTo", x: 220, y: GROUND, duration: 2.0, clip: "walk" },
    play(3.2, "hercules", "power"),
  ],
});

// ---- S07 joelhada com trovão de Thor ----
scene({
  id: "shot07", dur: 4, actors: [{ ...THOR, x: 480 }, { ...HERCULES, x: 700 }],
  layers: [arena(), txt("txt", bigText(["CRASH!"], { y: 560, size: 150 })), txt("meter", meter(80))],
  script: [
    play(0, "thor", "idle"), play(0, "hercules", "idle"),
    { at: 0.8, actor: "thor", action: "walkTo", x: 600, y: GROUND, duration: 0.7, clip: "run" },
    play(1.5, "thor", "punch"),
    fx(1.6, "lightning", { x: 660, y: 1400, duration: 0.6, scale: 1.5 }),
    fx(1.6, "impact", { x: 660, y: 1400, duration: 0.6, scale: 1.4 }),
    fx(1.6, "burst", { x: 660, y: 1400, duration: 0.6, scale: 1.5 }),
    fx(1.6, "stars", { x: 660, y: 1400, duration: 0.6, scale: 1.3 }),
    fx(2.0, "lightning", { x: 660, y: 1400, duration: 0.5, scale: 1.2 }),
    play(1.7, "hercules", "knocked"),
    { at: 1.6, action: "shake", duration: 0.4, amount: 14 },
    play(2.8, "hercules", "idle"),
    { at: 3.0, actor: "thor", action: "walkTo", x: 480, y: GROUND, duration: 0.8, clip: "walk" },
  ],
});

// ---- S08 os dois de pé, cara a cara ----
scene({
  id: "shot08", dur: 4, actors: [THOR, HERCULES],
  layers: [arena(), txt("txt", bigText(["CARDÁPIO: VOCÊ"], { y: 560, size: 110 })), txt("meter", meter(80))],
  script: [
    play(0, "thor", "power"), play(0, "hercules", "power"),
    fx(1.0, "lightning", { actor: "thor", anchor: "hand", duration: 0.8, scale: 1.3 }),
    fx(1.2, "lightning", { actor: "hercules", anchor: "hand", duration: 0.8, scale: 1.3 }),
    set(0, "hercules", "controls.emotion", "determined"),
    set(0, "thor", "controls.emotion", "determined"),
    cam(0, { x: 540, y: 1100, zoom: 0.92, duration: 4 }),
  ],
});

// ---- S09 choque Mjolnir × clava, explosão, arena racha ----
scene({
  id: "shot09", dur: 4, actors: [{ ...THOR, x: 420 }, { ...HERCULES, x: 660 }],
  props: [
    { id: "mjolnir", art: MJOLNIR, x: 480, y: 1300, scale: 1.0, rotation: -70, z: 5 },
    { id: "club", art: CLUB, x: 600, y: 1300, scale: 1.6, rotation: 60, z: 5 },
  ],
  layers: [arena(true), txt("txt", bigText(["PERDIDO PRA SEMPRE"], { y: 560, size: 90 })), txt("meter", meter(100))],
  tracks: {
    "props.mjolnir.x": [[0, 480], [1.8, 540]],
    "props.club.x": [[0, 600], [1.8, 540]],
    "props.mjolnir.opacity": [[0, 1], [1.9, 1], [2.0, 0]],
    "props.club.opacity": [[0, 1], [1.9, 1], [2.0, 0]],
  },
  script: [
    play(0, "thor", "power"), play(0, "hercules", "power"),
    fx(2.0, "explosion", { x: 540, y: 1300, duration: 1.2, scale: 3.0 }),
    fx(2.0, "shockwave", { x: 540, y: 1300, duration: 1.0, scale: 2.5 }),
    fx(2.2, "burst", { x: 540, y: 1300, duration: 0.8, scale: 2.0 }),
    { at: 2.0, action: "shake", duration: 0.6, amount: 22 },
    { at: 2.0, action: "particles", preset: "debris", x: 540, y: 1300, duration: 1.5, burst: 40, color: "#8a7a5a" },
    play(3.2, "thor", "knocked"), play(3.2, "hercules", "knocked"),
  ],
});

// ---- S10 poeira baixa ----
scene({
  id: "shot10", dur: 4, actors: [THOR, HERCULES],
  props: [{ id: "dust", art: DUST, x: 540, y: 1500, scale: 2.2, z: 4 }],
  layers: [arena(true), txt("txt", bigText(["OS DOIS", "DE PÉ!"], { y: 560, size: 110, gap: 130 })), txt("meter", meter(100))],
  tracks: { "props.dust.opacity": [[0, 1], [2.5, 0.7], [3.8, 0.15]] },
  script: [
    play(0, "thor", "idle"), play(0, "hercules", "idle"),
    set(0, "thor", "controls.emotion", "dizzy"),
    set(0, "hercules", "controls.emotion", "dizzy"),
    fx(0.2, "smoke", { x: 540, y: 1500, duration: 2.5, scale: 2.5 }),
    set(3.0, "thor", "controls.emotion", "determined"),
    set(3.0, "hercules", "controls.emotion", "determined"),
    play(3.0, "thor", "stance"), play(3.0, "hercules", "stance"),
  ],
});

// ---- S11 golpe final de Thor ----
scene({
  id: "shot11", dur: 4, actors: [THOR, HERCULES],
  layers: [arena(true), txt("txt", bigText(["NÃO SOBREVIVEU"], { y: 560, size: 110 })), txt("meter", meter(100))],
  script: [
    play(0, "thor", "power"), play(0, "hercules", "idle"),
    set(0, "thor", "controls.emotion", "angry"),
    fx(1.2, "beam", { actor: "thor", anchor: "hand", x: 700, y: 1300, duration: 0.9, scale: 1.6 }),
    fx(1.2, "lightning", { x: 700, y: 1300, duration: 0.8, scale: 1.8 }),
    play(1.4, "hercules", "knocked"),
    { at: 1.6, actor: "hercules", action: "fall", side: "back", duration: 1.0 },
    play(1.6, "hercules", "down", { duration: 2.2 }),
    { at: 1.3, action: "shake", duration: 0.4, amount: 16 },
    play(3.0, "thor", "pointUp"),
  ],
});

// ---- S12 Thor vence + CTA ----
scene({
  id: "shot12", dur: 4.5, actors: [THOR, HERCULES],
  props: [{ id: "mjolnir", art: MJOLNIR, x: 620, y: 1000, scale: 1.6, rotation: -30, z: 5 }],
  layers: [
    arena(true),
    txt("win", bigText(["THOR VENCE!"], { y: 420, size: 120 })),
    txt("cta", bigText(["COMENTA A DUPLA!"], { y: 640, size: 58, gap: 76, fill: "#ffffff" })),
    txt("meter", meter(100)),
  ],
  script: [
    play(0, "thor", "cheer"),
    play(1.5, "thor", "pointUp"),
    { at: 0.2, actor: "hercules", action: "fall", side: "back", duration: 1.0 },
    play(1.2, "hercules", "down", { duration: 3.3 }),
    fx(0.5, "stars", { actor: "thor", anchor: "head", duration: 1.5, scale: 1.2 }),
  ],
});

console.log("wrote 14 scenes");
