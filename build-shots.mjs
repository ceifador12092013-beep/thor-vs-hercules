// Builds all shot scenes for Thor vs Hercules (animeStudio, 1080x1920, 30fps).
// Narration is muxed later with ffmpeg; scenes render silent.
// Total: ~61 s. THOR VENCE (mitologia original, sem Marvel).
import { writeFileSync } from "node:fs";
import { arenaSVG, MJOLNIR, CLUB, GOAT, LIONSKIN, BOLT, SPHERE, DUST, FLAME, FLAME_BLUE, SHOCK_ORANGE, CRACK_ORANGE, DUST_ORANGE, BOLT_WHITE, VS_PROP, BANNER_PROP, bigText, meter, vsCardBG, vsCardFG, thorCard, locationCard } from "./art.mjs";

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
// FIGHT FOOTWORK RULE (Daniel, 2026-12-12): nobody turns their back in a
// fight. `walkTo` auto-flips the actor toward its movement, so a retreat /
// return made with walkTo shows the character's BACK — banned in shots
// 01-12. All fight movement (retreat, dodge, guard return, short advance,
// dash, knockback) is placement tracks "actors.<id>.x/.y": the body slides
// while still FACING the opponent, like real fight footwork, combined with
// stance/power/punch/knocked/jump clips. `face` pins the facing at shot
// start (Thor right, Hercules left); `ghost` = afterimage on dash/dodge.
// walkTo remains ONLY on the VS card (00a), where both walk INTO frame.
// Ability sync rule: wind-up clip -> release clip + prop/fx leave in the
// SAME instant -> impact fx + opponent reaction clip + knockback track all
// land on the existing SFX impact second (mux-shot.sh timings unchanged).
const face = (at, actor, direction) => ({ at, actor, action: "face", direction });
const ghost = (at, actor, extra = {}) => ({ at, actor, action: "afterimage", duration: 0.4, count: 4, ...extra });
const FACE_OFF = [face(0, "thor", "right"), face(0, "hercules", "left")];
// ARMAS NA MÃO (correção Daniel 2026-12-12): nada de arma flutuando. Cada
// arma é um prop PRESO à mão com a ação `grab` + `fit` do animeStudio: o
// ponto do cabo (Mjolnir [0,28], clava [0,150]) fica sobre a âncora da mão,
// a mão é desenhada POR CIMA do cabo (dedos enrolando), e a arma acompanha
// braço/golpe/pose em todo frame. Ângulo fixo no referencial do personagem
// (-50 = cabeça/ponta erguida inclinada para o oponente, espelhado sozinho
// quando Hércules encara a esquerda). Âncora padrão "handB": na guarda
// (stance) as duas mãos se encontram no cabo — leitura de segurada com as
// duas mãos. Golpes de soco/arremesso usam "hand" (braço do punch).
// O clip "power" NÃO é mais usado: nele as mãos vão para trás do corpo e a
// arma some atrás do tronco; carga = stance + aura na cor do personagem.
// Arremesso: `release` no instante em que a arma sai da mão, voo por
// tracks, e `grab` de novo quando ela volta/pousa na mão (Mjolnir volta
// voando; clava ricocheteia e Hércules pega de volta). Queda: `release`
// com keep=true (arma fica no chão onde a mão soltou) e novo `grab` ao
// levantar — nunca teleporta.
const grab = (at, actor, prop, anchor = "handB", angle = -50) => ({
  at, actor, action: "grab", prop, anchor,
  fit: [
    { point: prop === "mjolnir" ? [0, 28] : [0, 150], anchor },
    { point: prop === "mjolnir" ? [0, -40] : [0, -160], angle, fixed: true },
  ],
});
const release = (at, actor, prop, extra = {}) => ({ at, actor, action: "release", prop, ...extra });
const holdThor = (at = 0, anchor = "handB", angle = -50) => grab(at, "thor", "mjolnir", anchor, angle);
const holdHerc = (at = 0, anchor = "handB", angle = -50) => grab(at, "hercules", "club", anchor, angle);
const mjolnirProp = (scale = 1.15) => ({ id: "mjolnir", art: MJOLNIR, x: 0, y: 0, scale, z: 6 });
const clubProp = (scale = 0.95) => ({ id: "club", art: CLUB, x: 0, y: 0, scale, z: 6 });
// EFEITOS NA COR DO PERSONAGEM: Thor azul/branco elétrico, Hércules
// laranja/bronze — cada habilidade com forma/movimento próprios.
const fxT = (at, type, extra = {}) => fx(at, type, { color: "#59b7ff", fill: "#dff3ff", ...extra });
const fxH = (at, type, extra = {}) => fx(at, type, { color: "#ff8a2a", fill: "#ffb35c", ...extra });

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
    { id: "flameL", art: FLAME_BLUE, x: 130, y: 700, scale: 1.0, z: 13 },
    { id: "flameR", art: FLAME, x: 950, y: 700, scale: 1.0, z: 13 },
    { id: "boltW", art: BOLT_WHITE, x: 880, y: 620, scale: 0.9, z: 13 },
    mjolnirProp(1.35), clubProp(1.1),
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
    holdThor(0), holdHerc(0),
    { at: 0, actor: "thor", action: "walkTo", x: 330, y: 1040, duration: 0.7, clip: "walk" },
    { at: 0.7, actor: "hercules", action: "walkTo", x: 700, y: 1980, duration: 0.7, clip: "walk" },
    play(0, "thor", "stance"), play(0, "hercules", "stance"),
    fxT(1.4, "lightning", { x: 540, y: 900, duration: 0.6, scale: 1.6 }),
    fxT(1.5, "burst", { x: 540, y: 900, duration: 0.6, scale: 1.8 }),
    fxH(1.5, "burst", { x: 540, y: 900, duration: 0.6, scale: 1.3 }),
    { at: 1.4, action: "shake", duration: 0.4, amount: 14 },
    fx(2.0, "fire", { x: 130, y: 700, duration: 3.0, scale: 0.6 }),
    fx(2.0, "fire", { x: 950, y: 700, duration: 3.0, scale: 0.6 }),
    play(2.6, "thor", "stance"), play(2.6, "hercules", "stance"),
    fxT(2.6, "aura", { actor: "thor", duration: 2.2, scale: 1.4 }),
    fxH(2.6, "aura", { actor: "hercules", duration: 2.2, scale: 1.4 }),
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
  props: [mjolnirProp(0.85)],
  layers: [txt("card", thorCard())],
  script: [holdThor(0), play(0, "thor", "stance"),
    fxT(0.3, "lightning", { actor: "thor", anchor: "handB", duration: 1.6, scale: 1.1 })],
});
scene({ id: "shot00b", dur: 2.5, actors: [], layers: [arena(), txt("card", locationCard())] });

// ---- S01 entrada — bode de Thor, chamas nas laterais, medidor TROVÃO 20% ----
scene({
  id: "shot01", dur: 4, actors: [THOR, HERCULES],
  props: [
    { id: "flameL", art: FLAME_BLUE, x: 130, y: 700, scale: 1.0, z: 5 },
    { id: "flameR", art: FLAME, x: 950, y: 700, scale: 1.0, z: 5 },
    { id: "boltW", art: BOLT_WHITE, x: 880, y: 620, scale: 0.9, z: 5 },
    { id: "goat", art: GOAT, x: 880, y: 480, scale: 0.8, z: 5 },
    mjolnirProp(), clubProp(),
  ],
  layers: [arena(), txt("names", bigText(["THOR", "VS", "HÉRCULES"], { y: 620, size: 110, gap: 150 })), txt("meter", meter(20))],
  // Guard footwork: both close distance facing each other, never turning.
  tracks: {
    "actors.thor.x": [[0, 310], [1.2, 310], [1.55, 345, "easeOut"], [4, 345]],
    "actors.hercules.x": [[0, 770], [1.2, 770], [1.55, 735, "easeOut"], [4, 735]],
  },
  script: [
    ...FACE_OFF, holdThor(0), holdHerc(0),
    play(0, "thor", "stance"), play(0, "hercules", "stance"),
    { at: 0.4, action: "particles", preset: "sparks", x: 880, y: 480, duration: 3.2, rate: 26, color: "#59b7ff" },
    fx(0, "fire", { x: 130, y: 700, duration: 4, scale: 0.6 }),
    fx(0, "fire", { x: 950, y: 700, duration: 4, scale: 0.6 }),
    play(2.5, "thor", "stance"), play(2.5, "hercules", "stance"),
    fxT(2.5, "aura", { actor: "thor", duration: 1.4, scale: 1.3 }),
    fxH(2.5, "aura", { actor: "hercules", duration: 1.4, scale: 1.3 }),
    cam(0, { zoom: 1.0, duration: 4 }), cam(2.5, { zoom: 1.05, duration: 1.5 }),
  ],
});

// ---- S02 Thor arremessa o Mjolnir ----
scene({
  id: "shot02", dur: 4, actors: [THOR, HERCULES],
  props: [mjolnirProp(1.25), clubProp()],
  layers: [arena(), txt("crash", bigText(["CRASH!"], { y: 1000, size: 170 })), txt("meter", meter(20))],
  // MJOLNIR THROW, own animation: Thor winds up spinning/charging (power,
  // 0-1.2, coiling back facing Hercules), throws (punch) at 1.2 = the exact
  // instant the hammer leaves his hand + zap SFX; hammer flies spinning
  // (720°) on an arc; impact fx + Hercules knocked + knockback all at 1.9
  // (= impact SFX). Hercules guards facing Thor the whole time.
  tracks: {
    // Voo livre só entre release (1.2) e o retorno à mão (grab 2.7): sai da
    // mão do punch, acerta em 1.9, ricocheteia e VOLTA girando para a mão
    // do Thor (Mjolnir sempre volta), com rastro de faíscas azuis.
    "props.mjolnir.x": [[0, 430], [1.2, 430], [1.9, 700, "easeIn"], [2.15, 735, "easeOut"], [2.7, 431, "easeInOut"]],
    "props.mjolnir.y": [[0, 1320], [1.2, 1320], [1.55, 1220, "easeOut"], [1.9, 1300, "easeIn"], [2.15, 1210, "easeOut"], [2.45, 1120, "easeOut"], [2.7, 1171, "easeIn"]],
    "props.mjolnir.rotation": [[0, 0], [1.2, 0], [1.9, 720, "easeIn"], [2.7, 1440, "easeInOut"]],
    "actors.thor.x": [[0, 310], [0.9, 282, "easeOut"], [1.2, 330, "easeIn"], [4, 330]],
    "actors.hercules.x": [[0, 770], [1.9, 770], [2.25, 820, "easeOut"], [4, 820]],
    "actors.hercules.y": [[0, GROUND], [1.9, GROUND], [2.05, GROUND - 28, "easeOut"], [2.3, GROUND, "easeIn"]],
  },
  script: [
    ...FACE_OFF, holdThor(0, "hand"), holdHerc(0),
    play(0, "thor", "stance"), play(0, "hercules", "stance"),
    fxT(0.2, "aura", { actor: "thor", duration: 1.0, scale: 1.3 }),
    play(1.2, "thor", "punch"),
    release(1.2, "thor", "mjolnir"),
    fxT(1.2, "lightning", { actor: "thor", anchor: "hand", duration: 0.7, scale: 1.6 }),
    { at: 1.25, action: "particles", preset: "sparks", x: 560, y: 1260, duration: 1.3, rate: 46, color: "#59b7ff" },
    play(1.55, "hercules", "scared"),
    fxT(1.9, "impact", { x: 700, y: 1300, duration: 0.6, scale: 1.4 }),
    fxT(1.9, "burst", { x: 700, y: 1300, duration: 0.6, scale: 1.5 }),
    fxT(1.9, "lightning", { x: 700, y: 1300, duration: 0.55, scale: 1.3 }),
    holdThor(2.7),
    play(1.9, "hercules", "knocked"),
    play(2.2, "thor", "stance"), play(2.8, "hercules", "stance"),
    cam(1.0, { x: 700, y: 1250, zoom: 1.15, duration: 0.6 }),
    cam(2.3, { x: 540, y: 960, zoom: 1.0, duration: 0.8 }),
  ],
});

// ---- S03 Hércules atingido, cai de joelho ----
scene({
  id: "shot03", dur: 4, actors: [THOR, HERCULES],
  props: [{ id: "dust", art: DUST_ORANGE, x: 770, y: 1600, scale: 1.2, z: 4 }, mjolnirProp(), clubProp()],
  layers: [arena(), txt("txt", bigText(["CADA MARTELO", "= + TROVÃO"], { y: 560, size: 100, gap: 125 })), txt("meter", meter(20))],
  tracks: {
    "props.dust.opacity": [[0, 0], [0.9, 0], [1.0, 1], [3.0, 0.6], [3.8, 0]],
    // Knocked backward facing Thor, rises facing Thor, steps into guard.
    "actors.hercules.x": [[0, 770], [0.2, 770], [1.0, 812, "easeOut"], [3.7, 812], [4.0, 778, "easeOut"]],
    "actors.thor.x": [[0, 310], [1.0, 310], [1.35, 348, "easeOut"], [4, 348]],
  },
  script: [
    ...FACE_OFF, holdThor(0), holdHerc(0),
    play(0, "thor", "stance"),
    release(0.2, "hercules", "club", { keep: true }),
    { at: 0.2, actor: "hercules", action: "fall", side: "back", duration: 1.0 },
    play(0.2, "hercules", "down", { duration: 2.5 }),
    fxH(1.0, "dust", { x: 770, y: 1600, duration: 1.2, scale: 1.5 }),
    { at: 1.0, action: "particles", preset: "debris", x: 770, y: 1560, duration: 1.0, burst: 26, color: "#c97b2d" },
    play(1.4, "thor", "cheer"),
    fxT(1.4, "lightning", { actor: "thor", anchor: "handB", duration: 0.8, scale: 1.2 }),
    { at: 2.7, actor: "hercules", action: "getUp", duration: 1.0, clip: "rise" },
    holdHerc(3.7),
    play(2.6, "thor", "stance"),
    play(3.7, "hercules", "stance"),
  ],
});

// ---- S04 o truque de Hércules: clava girando + arco ----
scene({
  id: "shot04", dur: 6,
  actors: [THOR, HERCULES],
  props: [clubProp(1.0), mjolnirProp(),
    { id: "shock", art: SHOCK_ORANGE, x: 380, y: 1420, scale: 0.3, z: 5 },
    { id: "crack", art: CRACK_ORANGE, x: 300, y: 1620, scale: 1.0, z: 4 }],
  layers: [arena(), txt("txt", bigText(["O TRUQUE", "DE HÉRCULES"], { y: 560, size: 100, gap: 125 })), txt("meter", meter(50))],
  // SPINNING CLUB + ARC, own animation: Hercules points/taunts, then spins
  // the club overhead (power 1.4-2.6, prop orbits + rotates 720°), releases
  // with a punch at 2.6 (= club SFX, club leaves his hand that instant),
  // club arcs spinning into Thor; Thor braces in guard facing him and is
  // knocked back facing him at 3.3 (= impact SFX), recovers into guard and
  // steps back in facing Hercules. Hercules then advances in guard hops
  // (placement tracks, facing Thor) — no walkTo, no back turned.
  tracks: {
    // Clava NA MÃO girando (re-grab com ângulos em sequência 1.4-2.6), voo
    // livre só 2.6-4.65: acerta Thor em 3.3, ricocheteia de volta e pousa
    // aos pés de Hércules, que pega no salto de avanço (grab 4.65).
    "props.club.x": [[0, 700], [2.6, 700], [3.3, 380, "easeIn"], [3.7, 470, "easeOut"], [4.3, 705, "easeInOut"]],
    "props.club.y": [[0, 1320], [2.6, 1320], [2.95, 1180, "easeOut"], [3.3, 1250, "easeIn"], [3.7, 1130, "easeOut"], [4.05, 1330, "easeIn"], [4.3, 1470, "easeIn"]],
    "props.club.rotation": [[0, 0], [2.6, 0], [3.3, -720, "easeIn"], [4.3, -1080, "easeOut"]],
    "props.shock.scale": [[0, 0.3], [3.3, 0.3], [3.75, 1.5, "easeOut"], [4.4, 1.7, "easeOut"]],
    "props.shock.opacity": [[0, 0], [3.3, 0], [3.35, 1], [4.2, 0.7], [4.6, 0]],
    "props.crack.opacity": [[0, 0], [3.3, 0], [3.4, 1], [6, 1]],
    "actors.thor.x": [[0, 310], [3.3, 310], [3.65, 252, "easeOut"], [4.4, 252], [4.75, 300, "easeOut"], [6, 300]],
    "actors.thor.y": [[0, GROUND], [3.3, GROUND], [3.45, GROUND - 30, "easeOut"], [3.7, GROUND, "easeIn"], [4.4, GROUND], [4.58, GROUND - 18, "easeOut"], [4.75, GROUND, "easeIn"]],
    "actors.hercules.x": [[0, 770], [4.3, 770], [4.65, 705, "easeOut"], [4.85, 705], [5.2, 640, "easeOut"], [6, 640]],
    "actors.hercules.y": [[0, GROUND], [4.3, GROUND], [4.48, GROUND - 20, "easeOut"], [4.65, GROUND, "easeIn"], [4.85, GROUND], [5.02, GROUND - 20, "easeOut"], [5.2, GROUND, "easeIn"]],
  },
  script: [
    ...FACE_OFF, holdThor(0), holdHerc(0),
    play(0, "hercules", "point"), play(0, "thor", "stance"),
    play(1.0, "thor", "scared"),
    play(1.4, "hercules", "stance"),
    fxH(1.4, "aura", { actor: "hercules", duration: 1.2, scale: 1.3 }),
    // Giro da clava na mão: ângulo do cabo gira em sequência rápida.
    release(1.55, "hercules", "club"), holdHerc(1.55, "hand", -140),
    release(1.85, "hercules", "club"), holdHerc(1.85, "hand", 130),
    release(2.15, "hercules", "club"), holdHerc(2.15, "hand", 40),
    release(2.45, "hercules", "club"), holdHerc(2.45, "hand", -50),
    { at: 1.5, action: "particles", preset: "sparks", x: 700, y: 1180, duration: 1.1, rate: 40, color: "#ff8a2a" },
    play(2.2, "thor", "stance"),
    play(2.6, "hercules", "punch"),
    release(2.6, "hercules", "club"),
    fxH(3.3, "impact", { x: 380, y: 1250, duration: 0.7, scale: 1.6 }),
    fxH(3.3, "burst", { x: 380, y: 1250, duration: 0.6, scale: 1.4 }),
    fxH(3.3, "shockwave", { x: 380, y: 1420, duration: 0.8, scale: 1.6 }),
    { at: 3.3, action: "particles", preset: "debris", x: 330, y: 1560, duration: 1.1, burst: 34, color: "#c97b2d" },
    play(3.3, "thor", "knocked"),
    play(3.5, "hercules", "stance"),
    play(4.3, "thor", "stance"),
    holdHerc(4.65),
    play(5.3, "hercules", "stance"),
    fxH(5.3, "aura", { actor: "hercules", duration: 0.7, scale: 1.2 }),
  ],
});

// ---- S05 esfera gigante de tempestade de Thor ----
scene({
  id: "shot05", dur: 4.5, actors: [THOR, HERCULES],
  props: [
    { id: "sphere", art: SPHERE, x: 420, y: 1050, scale: 0.2, z: 5 },
    mjolnirProp(1.2), clubProp(),
  ],
  layers: [arena(), txt("txt", bigText(["O TRUQUE DE THOR", "ELE VIRA CINZA"], { y: 560, size: 90, gap: 112 })), txt("meter", meter(50))],
  // STORM SPHERE, own animation: Thor raises the Mjolnir overhead (power +
  // hammer track y 1386->1140, body levitates slightly) while the sphere
  // grows above the hammer in sync, full size at 2.5 (= zap SFX) when bolts
  // strike around it, again at 3.5 (= zap SFX). Hercules retreats IN GUARD
  // FACING Thor (backsteps via x track), scared at the 3.5 strike.
  tracks: {
    // Esfera de tempestade AZUL (nuvens + raios ramificados) cresce sobre a
    // cabeça do Mjolnir erguido NA MÃO (grab hand, ângulo -90 = para cima).
    "props.sphere.scale": [[0, 0.2], [0.8, 0.35, "easeOut"], [2.5, 1.1, "easeOut"], [3.5, 1.25, "easeOut"], [4.0, 1.3, "easeOut"]],
    "props.sphere.y": [[0, 980], [0.8, 940, "easeOut"], [2.5, 860, "easeOut"], [4.0, 840, "easeOut"]],
    "actors.thor.y": [[0, GROUND], [2.5, GROUND - 42, "easeOut"], [3.5, GROUND - 42], [4.2, GROUND, "easeIn"]],
    "actors.hercules.x": [[0, 770], [0.8, 770], [1.15, 832, "easeOut"], [2.5, 832], [2.85, 878, "easeOut"], [4.5, 878]],
    "actors.hercules.y": [[0, GROUND], [0.8, GROUND], [0.98, GROUND - 18, "easeOut"], [1.15, GROUND, "easeIn"], [2.5, GROUND], [2.68, GROUND - 18, "easeOut"], [2.85, GROUND, "easeIn"]],
  },
  script: [
    ...FACE_OFF, holdThor(0, "hand", -90), holdHerc(0),
    play(0, "thor", "stance"), play(0, "hercules", "stance"),
    fxT(0, "aura", { actor: "thor", duration: 4.0, scale: 1.5 }),
    { at: 0, action: "particles", preset: "sparks", x: 420, y: 900, duration: 4.0, rate: 44, color: "#59b7ff" },
    fxT(2.5, "lightning", { x: 420, y: 860, duration: 0.8, scale: 0.95 }),
    fxT(2.5, "lightning", { x: 240, y: 1250, duration: 0.6, scale: 1.1 }),
    fxT(2.5, "lightning", { x: 620, y: 1250, duration: 0.6, scale: 1.1 }),
    fxT(3.5, "lightning", { x: 420, y: 860, duration: 0.6, scale: 0.85 }),
    fxT(3.5, "lightning", { x: 700, y: 1300, duration: 0.5, scale: 1.0 }),
    fxT(4.0, "burst", { x: 420, y: 840, duration: 0.6, scale: 1.2 }),
    play(3.5, "hercules", "scared"),
    play(4.0, "hercules", "stance"),
  ],
});

// ---- S06 Hércules bloqueia com a pele do leão e avança ----
scene({
  id: "shot06", dur: 4, actors: [THOR, HERCULES],
  props: [{ id: "lionskin", art: LIONSKIN, x: 650, y: 1350, scale: 1.0, z: 5 }, mjolnirProp(), clubProp()],
  layers: [arena(), txt("txt", bigText(["VOCÊ SOBREVIVEU"], { y: 560, size: 100 })), txt("meter", meter(50))],
  // LION SKIN BLOCK, own animation: Hercules raises the skin as a shield
  // BEFORE the hit (prop rises/scales up 0-0.65, braced in stance), Thor
  // releases (punch) at 0.8 and the lightning hits the skin that same
  // instant (= lionskin+impact SFX); Hercules recoils FACING Thor with the
  // impact, then advances in guard hops with the skin held in front; Thor
  // retreats FACING Hercules in backstep hops, guard up. No walkTo.
  tracks: {
    "props.lionskin.x": [[0, 725], [0.65, 650, "easeOut"], [0.8, 650], [1.05, 692, "easeOut"], [1.3, 692], [1.65, 602, "easeOut"], [1.85, 602], [2.2, 512, "easeOut"], [2.4, 512], [2.75, 442, "easeOut"], [4, 442]],
    "props.lionskin.y": [[0, 1480], [0.65, 1350, "easeOut"], [4, 1350]],
    "props.lionskin.scale": [[0, 0.7], [0.65, 1.05, "easeOut"], [0.8, 1.05], [0.95, 1.15, "easeOut"], [1.2, 1.05, "easeIn"], [4, 1.05]],
    "props.lionskin.opacity": [[0, 0], [0.15, 1], [4, 1]],
    "actors.hercules.x": [[0, 770], [0.8, 770], [1.05, 812, "easeOut"], [1.3, 812], [1.65, 722, "easeOut"], [1.85, 722], [2.2, 632, "easeOut"], [2.4, 632], [2.75, 562, "easeOut"], [4, 562]],
    "actors.hercules.y": [[0, GROUND], [1.3, GROUND], [1.48, GROUND - 20, "easeOut"], [1.65, GROUND, "easeIn"], [1.85, GROUND], [2.02, GROUND - 20, "easeOut"], [2.2, GROUND, "easeIn"], [2.4, GROUND], [2.58, GROUND - 20, "easeOut"], [2.75, GROUND, "easeIn"]],
    "actors.thor.x": [[0, 310], [1.25, 310], [1.55, 262, "easeOut"], [1.9, 262], [2.2, 220, "easeOut"], [4, 220]],
    "actors.thor.y": [[0, GROUND], [1.25, GROUND], [1.4, GROUND - 18, "easeOut"], [1.55, GROUND, "easeIn"], [1.9, GROUND], [2.05, GROUND - 18, "easeOut"], [2.2, GROUND, "easeIn"]],
  },
  script: [
    ...FACE_OFF, holdThor(0, "hand"), holdHerc(0),
    play(0, "hercules", "stance"), play(0, "thor", "stance"),
    play(0.8, "thor", "punch"),
    // Raio AZUL sai do Mjolnir na mão e bate na pele do leão: o bloqueio
    // responde com brilho DOURADO (raios dourados da arte + sparkle ouro).
    fxT(0.8, "beam", { actor: "thor", anchor: "hand", x: 650, y: 1350, duration: 0.7, scale: 1.4 }),
    fxT(0.8, "lightning", { x: 650, y: 1350, duration: 0.7, scale: 1.4 }),
    fxH(0.8, "impact", { x: 650, y: 1350, duration: 0.5, scale: 1.2 }),
    fx(0.8, "sparkle", { x: 650, y: 1350, duration: 0.9, scale: 1.5, color: "#ffb35c", fill: "#ffd98a" }),
    fxH(0.8, "burst", { x: 650, y: 1350, duration: 0.5, scale: 1.0 }),
    play(1.25, "thor", "stance"),
    play(3.2, "hercules", "stance"),
    fxH(3.2, "aura", { actor: "hercules", duration: 0.8, scale: 1.2 }),
  ],
});

// ---- S07 joelhada com trovão de Thor ----
scene({
  id: "shot07", dur: 4, actors: [{ ...THOR, x: 480 }, { ...HERCULES, x: 700 }],
  props: [mjolnirProp(), clubProp(),
    { id: "crack", art: CRACK_ORANGE, x: 760, y: 1620, scale: 0.9, z: 4 }],
  layers: [arena(), txt("txt", bigText(["CRASH!"], { y: 560, size: 150 })), txt("meter", meter(80))],
  // THUNDER KNEE, own animation: both in guard facing each other; Thor
  // dashes IN facing Hercules (x track 480->600 + afterimage, 1.15-1.45),
  // launches the knee (jump + punch layer, y track airborne) and contact
  // lands at 1.6: fx + shake + Hercules knocked + knockback all that same
  // instant (= impact+zap SFX; second zap fx at 2.0 as before). Thor lands
  // in guard CLOSE, then backsteps FACING Hercules — never walks back.
  tracks: {
    "actors.thor.x": [[0, 480], [1.15, 480], [1.45, 600, "easeIn"], [2.6, 600], [2.95, 522, "easeOut"], [3.2, 522], [3.5, 480, "easeOut"], [4, 480]],
    "actors.thor.y": [[0, GROUND], [1.3, GROUND], [1.6, GROUND - 150, "easeOut"], [1.95, GROUND, "easeIn"], [2.6, GROUND], [2.78, GROUND - 18, "easeOut"], [2.95, GROUND, "easeIn"], [3.2, GROUND], [3.35, GROUND - 18, "easeOut"], [3.5, GROUND, "easeIn"]],
    "actors.hercules.x": [[0, 700], [1.6, 700], [1.95, 792, "easeOut"], [2.8, 792], [3.15, 742, "easeOut"], [4, 742]],
    "actors.hercules.y": [[0, GROUND], [1.6, GROUND], [1.78, GROUND - 36, "easeOut"], [2.0, GROUND, "easeIn"], [2.8, GROUND], [2.98, GROUND - 18, "easeOut"], [3.15, GROUND, "easeIn"]],
    "props.crack.opacity": [[0, 0], [1.95, 0], [2.05, 1], [4, 1]],
  },
  script: [
    ...FACE_OFF, holdThor(0, "hand"), holdHerc(0),
    play(0, "thor", "stance"), play(0, "hercules", "stance"),
    play(0.8, "thor", "stance"),
    fxT(0.8, "aura", { actor: "thor", duration: 0.7, scale: 1.2 }),
    ghost(1.15, "thor", { duration: 0.45, color: "#59b7ff" }),
    play(1.3, "thor", "jump"),
    play(1.45, "thor", "punch", { layer: 1 }),
    // Descarga AZUL da joelhada: raios ramificados + faíscas azuis; a
    // aterrissagem de Hércules racha o chão em laranja/bronze.
    fxT(1.6, "lightning", { x: 660, y: 1400, duration: 0.6, scale: 1.5 }),
    fxT(1.6, "impact", { x: 660, y: 1400, duration: 0.6, scale: 1.4 }),
    fxT(1.6, "burst", { x: 660, y: 1400, duration: 0.6, scale: 1.5 }),
    { at: 1.6, action: "particles", preset: "sparks", x: 660, y: 1400, duration: 0.7, burst: 30, color: "#59b7ff" },
    fxT(2.0, "lightning", { x: 660, y: 1400, duration: 0.5, scale: 1.2 }),
    fxH(2.0, "dust", { x: 760, y: 1580, duration: 0.9, scale: 1.2 }),
    play(1.6, "hercules", "knocked"),
    { at: 1.6, action: "shake", duration: 0.4, amount: 14 },
    play(2.2, "thor", "stance"),
    play(2.6, "hercules", "stance"),
  ],
});

// ---- S08 os dois de pé, cara a cara ----
scene({
  id: "shot08", dur: 4, actors: [THOR, HERCULES],
  props: [mjolnirProp(), clubProp(),
    { id: "shock", art: SHOCK_ORANGE, x: 718, y: 1610, scale: 0.4, z: 4 },
    { id: "crack", art: CRACK_ORANGE, x: 718, y: 1630, scale: 1.0, z: 4 }],
  layers: [arena(), txt("txt", bigText(["CARDÁPIO: VOCÊ"], { y: 560, size: 110 })), txt("meter", meter(80))],
  // Face-off: both power up and close in with guard hops, facing each other;
  // hand lightning syncs with each power pose (zap SFX 1.0 / 1.2).
  tracks: {
    "actors.thor.x": [[0, 310], [0.9, 310], [1.25, 362, "easeOut"], [4, 362]],
    "actors.thor.y": [[0, GROUND], [0.9, GROUND], [1.08, GROUND - 18, "easeOut"], [1.25, GROUND, "easeIn"]],
    "actors.hercules.x": [[0, 770], [1.1, 770], [1.45, 718, "easeOut"], [4, 718]],
    "actors.hercules.y": [[0, GROUND], [1.1, GROUND], [1.28, GROUND - 18, "easeOut"], [1.45, GROUND, "easeIn"]],
    "props.shock.scale": [[0, 0.4], [1.45, 0.4], [2.0, 1.4, "easeOut"], [3.0, 1.6, "easeOut"]],
    "props.shock.opacity": [[0, 0], [1.45, 0], [1.5, 1], [2.8, 0.6], [3.4, 0]],
    "props.crack.opacity": [[0, 0], [1.45, 0], [1.55, 1], [4, 1]],
  },
  script: [
    ...FACE_OFF, holdThor(0), holdHerc(0),
    play(0, "thor", "stance"), play(0, "hercules", "stance"),
    fxT(0.2, "aura", { actor: "thor", duration: 3.4, scale: 1.3 }),
    fxH(0.2, "aura", { actor: "hercules", duration: 3.4, scale: 1.3 }),
    // Thor: raio AZUL na mão do martelo. Hércules: NADA de raio — força
    // bruta laranja, onda de choque e rachadura no chão ao pousar.
    fxT(1.0, "lightning", { actor: "thor", anchor: "handB", duration: 0.8, scale: 1.3 }),
    fxH(1.45, "shockwave", { x: 718, y: 1610, duration: 0.9, scale: 1.5 }),
    fxH(1.45, "dust", { x: 718, y: 1580, duration: 1.0, scale: 1.3 }),
    { at: 1.45, action: "particles", preset: "debris", x: 718, y: 1580, duration: 1.0, burst: 28, color: "#c97b2d" },
    set(0, "hercules", "controls.emotion", "determined"),
    set(0, "thor", "controls.emotion", "determined"),
    cam(0, { x: 540, y: 1100, zoom: 0.92, duration: 4 }),
  ],
});

// ---- S09 choque Mjolnir × clava, explosão, arena racha ----
scene({
  id: "shot09", dur: 4, actors: [{ ...THOR, x: 420 }, { ...HERCULES, x: 660 }],
  props: [mjolnirProp(1.1), clubProp(1.05)],
  layers: [arena(true), txt("txt", bigText(["PERDIDO PRA SEMPRE"], { y: 560, size: 90 })), txt("meter", meter(100))],
  // WEAPON CLASH, own animation: both wind up coiling back (power, facing
  // each other), dash in converging (x tracks + afterimages, punch swings)
  // and the weapons MEET at center x=540 at 2.0 — the same instant as the
  // explosion/shockwave/shake (= explosion+impact SFX) and both knocked
  // reactions + knockback tracks (blown back FACING each other, landing in
  // guard). Previously weapons met at 1.8 and reactions only at 3.2.
  tracks: {
    // Armas NA MÃO até o contato (release em 2.0, no centro x=540); a
    // explosão joga as duas de volta e cada um pega a sua (grab 3.1).
    "props.mjolnir.x": [[0, 540], [2.0, 540], [2.6, 430, "easeOut"], [3.1, 430]],
    "props.mjolnir.y": [[0, 1300], [2.0, 1300], [2.35, 1140, "easeOut"], [3.1, 1171, "easeIn"]],
    "props.mjolnir.rotation": [[0, 0], [2.0, 0], [3.1, -360, "easeOut"]],
    "props.club.x": [[0, 540], [2.0, 540], [2.6, 662, "easeOut"], [3.1, 662]],
    "props.club.y": [[0, 1300], [2.0, 1300], [2.35, 1150, "easeOut"], [3.1, 1223, "easeIn"]],
    "props.club.rotation": [[0, 0], [2.0, 0], [3.1, 360, "easeOut"]],
    "actors.thor.x": [[0, 420], [1.2, 398, "easeOut"], [1.95, 472, "easeIn"], [2.0, 472], [2.45, 332, "easeOut"], [4, 332]],
    "actors.thor.y": [[0, GROUND], [2.0, GROUND], [2.2, GROUND - 44, "easeOut"], [2.5, GROUND, "easeIn"]],
    "actors.hercules.x": [[0, 660], [1.2, 682, "easeOut"], [1.95, 608, "easeIn"], [2.0, 608], [2.45, 748, "easeOut"], [4, 748]],
    "actors.hercules.y": [[0, GROUND], [2.0, GROUND], [2.2, GROUND - 44, "easeOut"], [2.5, GROUND, "easeIn"]],
  },
  script: [
    ...FACE_OFF, holdThor(0, "hand"), holdHerc(0, "hand"),
    play(0, "thor", "stance"), play(0, "hercules", "stance"),
    fxT(0.2, "aura", { actor: "thor", duration: 1.6, scale: 1.3 }),
    fxH(0.2, "aura", { actor: "hercules", duration: 1.6, scale: 1.3 }),
    ghost(1.2, "thor", { duration: 0.7, color: "#59b7ff" }),
    ghost(1.2, "hercules", { duration: 0.7, color: "#ff8a2a" }),
    play(1.55, "thor", "punch"), play(1.55, "hercules", "punch"),
    // Golpe: cabo gira para horizontal apontando ao oponente.
    release(1.55, "thor", "mjolnir"), holdThor(1.55, "hand", 0),
    release(1.55, "hercules", "club"), holdHerc(1.55, "hand", 0),
    release(2.0, "thor", "mjolnir"), release(2.0, "hercules", "club"),
    // Explosão nas DUAS cores: núcleo laranja, raios azuis, onda bronze.
    fxH(2.0, "explosion", { x: 540, y: 1300, duration: 1.2, scale: 3.0 }),
    fxT(2.0, "lightning", { x: 540, y: 1300, duration: 0.9, scale: 2.0 }),
    fxT(2.0, "burst", { x: 540, y: 1300, duration: 0.9, scale: 2.0 }),
    fxH(2.0, "shockwave", { x: 540, y: 1300, duration: 1.0, scale: 2.5 }),
    fxH(2.2, "burst", { x: 540, y: 1300, duration: 0.8, scale: 2.0 }),
    holdThor(3.1), holdHerc(3.1),
    { at: 2.0, action: "shake", duration: 0.6, amount: 22 },
    { at: 2.0, action: "particles", preset: "debris", x: 540, y: 1300, duration: 1.5, burst: 40, color: "#8a7a5a" },
    play(2.0, "thor", "knocked"), play(2.0, "hercules", "knocked"),
    play(3.1, "thor", "stance"), play(3.1, "hercules", "stance"),
  ],
});

// ---- S10 poeira baixa ----
scene({
  id: "shot10", dur: 4, actors: [THOR, HERCULES],
  props: [{ id: "dust", art: DUST_ORANGE, x: 540, y: 1500, scale: 2.2, z: 4 }, mjolnirProp(), clubProp()],
  layers: [arena(true), txt("txt", bigText(["OS DOIS", "DE PÉ!"], { y: 560, size: 110, gap: 130 })), txt("meter", meter(100))],
  tracks: {
    "props.dust.opacity": [[0, 1], [2.5, 0.7], [3.8, 0.15]],
    // Both still on their feet facing each other through the dust; as it
    // clears they step back INTO guard toward each other (facing).
    "actors.thor.x": [[0, 310], [3.0, 310], [3.35, 352, "easeOut"], [4, 352]],
    "actors.hercules.x": [[0, 770], [3.0, 770], [3.35, 728, "easeOut"], [4, 728]],
  },
  script: [
    ...FACE_OFF, holdThor(0), holdHerc(0),
    play(0, "thor", "knocked"), play(0, "hercules", "knocked"),
    play(1.2, "thor", "stance"), play(1.2, "hercules", "stance"),
    set(0, "thor", "controls.emotion", "dizzy"),
    set(0, "hercules", "controls.emotion", "dizzy"),
    fxH(0.2, "smoke", { x: 540, y: 1500, duration: 2.5, scale: 2.5 }),
    set(3.0, "thor", "controls.emotion", "determined"),
    set(3.0, "hercules", "controls.emotion", "determined"),
    play(3.0, "thor", "stance"), play(3.0, "hercules", "stance"),
    fxT(3.0, "aura", { actor: "thor", duration: 1.0, scale: 1.2 }),
    fxH(3.0, "aura", { actor: "hercules", duration: 1.0, scale: 1.2 }),
  ],
});

// ---- S11 golpe final de Thor ----
scene({
  id: "shot11", dur: 4, actors: [THOR, HERCULES],
  props: [mjolnirProp(), clubProp(),
    { id: "crack", art: CRACK_ORANGE, x: 830, y: 1620, scale: 1.0, z: 4 }],
  layers: [arena(true), txt("txt", bigText(["NÃO SOBREVIVEU"], { y: 560, size: 110 })), txt("meter", meter(100))],
  // FINAL BLOW, own animation: Thor powers up, steps in facing Hercules
  // (guard hop + afterimage), releases the beam with a punch at 1.2
  // (= zap SFX, beam/lightning leave his hand that instant); Hercules
  // guards facing him, is knocked at 1.4 (= impact SFX) with knockback
  // track, falls at 1.6 (= thunder SFX). Thor holds guard, then pointUp
  // victory pose facing right. THOR WINS.
  tracks: {
    "actors.thor.x": [[0, 310], [0.7, 310], [1.05, 392, "easeOut"], [4, 392]],
    "actors.thor.y": [[0, GROUND], [0.7, GROUND], [0.88, GROUND - 20, "easeOut"], [1.05, GROUND, "easeIn"]],
    "actors.hercules.x": [[0, 770], [1.4, 770], [1.75, 842, "easeOut"], [4, 842]],
    "actors.hercules.y": [[0, GROUND], [1.4, GROUND], [1.58, GROUND - 34, "easeOut"], [1.8, GROUND, "easeIn"]],
    "props.crack.opacity": [[0, 0], [1.8, 0], [1.9, 1], [4, 1]],
  },
  script: [
    ...FACE_OFF, holdThor(0, "hand", -90), holdHerc(0),
    play(0, "thor", "stance"), play(0, "hercules", "stance"),
    set(0, "thor", "controls.emotion", "angry"),
    fxT(0.1, "aura", { actor: "thor", duration: 1.1, scale: 1.5 }),
    ghost(0.7, "thor", { duration: 0.4, color: "#59b7ff" }),
    play(1.2, "thor", "punch"),
    // Feixe AZUL sai da cabeça do Mjolnir erguido na mão.
    fxT(1.2, "beam", { actor: "thor", anchor: "hand", x: 700, y: 1300, duration: 0.9, scale: 1.6 }),
    fxT(1.2, "lightning", { x: 700, y: 1300, duration: 0.8, scale: 1.1 }),
    { at: 1.2, action: "particles", preset: "sparks", x: 620, y: 1280, duration: 0.9, rate: 50, color: "#59b7ff" },
    play(1.4, "hercules", "knocked"),
    release(1.6, "hercules", "club", { keep: true }),
    { at: 1.6, actor: "hercules", action: "fall", side: "back", duration: 1.0 },
    fxH(1.9, "dust", { x: 830, y: 1580, duration: 1.0, scale: 1.3 }),
    play(1.6, "hercules", "down", { duration: 2.2 }),
    { at: 1.3, action: "shake", duration: 0.4, amount: 16 },
    play(2.3, "thor", "stance"),
    play(3.0, "thor", "pointUp"),
  ],
});

// ---- S12 Thor vence + CTA ----
scene({
  id: "shot12", dur: 4.5, actors: [THOR, HERCULES],
  props: [mjolnirProp(1.3),
    // Clava caída no chão ao lado de Hércules (soltou ao cair no S11).
    { id: "club", art: CLUB, x: 900, y: 1570, scale: 0.95, rotation: 82, z: 4 }],
  layers: [
    arena(true),
    txt("win", bigText(["THOR VENCE!"], { y: 420, size: 120 })),
    txt("cta", bigText(["COMENTA A PRÓXIMA BATALHA!"], { y: 640, size: 46, gap: 76, fill: "#ffffff", sw: 8 })),
    txt("meter", meter(100)),
  ],
  // Winner celebrates FACING right (cheer -> pointUp, Mjolnir raised in
  // sync with pointUp at 1.5); Hercules stays down facing Thor. No turn.
  tracks: {
    "actors.thor.x": [[0, 310], [0.4, 372, "easeOut"], [4.5, 372]],
  },
  script: [
    ...FACE_OFF, holdThor(0, "hand", -90),
    play(0, "thor", "cheer"),
    play(1.5, "thor", "pointUp"),
    { at: 0.2, actor: "hercules", action: "fall", side: "back", duration: 1.0 },
    play(1.2, "hercules", "down", { duration: 3.3 }),
    fxT(0.5, "stars", { actor: "thor", anchor: "head", duration: 1.5, scale: 1.2 }),
    fxT(1.6, "lightning", { actor: "thor", anchor: "hand", duration: 1.2, scale: 0.8 }),
    { at: 1.6, action: "particles", preset: "sparks", x: 430, y: 950, duration: 2.4, rate: 34, color: "#59b7ff" },
  ],
});

console.log("wrote 14 scenes");
