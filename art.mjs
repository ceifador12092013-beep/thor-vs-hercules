// Detailed SVG art for the Thor vs Hercules arena, props and text overlays.
// Canvas: 1080x1920 (vertical 9:16). Flat 2D style, thick black outlines.
export const INK = "#241f2e";
export const GOLD = "#c9a227";
export const YELLOW = "#ffd23f";
export const ORANGE = "#ff9d00";
// Cor de cada personagem (correção Daniel 2026-12-12): Thor = azul/branco
// elétrico; Hércules = laranja/bronze. Nenhum efeito genérico amarelo.
export const THOR_BLUE = "#59b7ff";
export const THOR_DEEP = "#1e6fd9";
export const THOR_ICE = "#dff3ff";
export const HERC_ORANGE = "#ff8a2a";
export const HERC_BRONZE = "#c97b2d";
export const HERC_EMBER = "#ffb35c";

const rune = (x, y, s, color, rot = 0) =>
  `<g stroke="${color}" stroke-width="${3 * s}" stroke-linecap="round" fill="none" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
     <path d="M0 -16 L0 16 M0 -8 L8 -16 M0 -8 L-8 -16"/>
   </g>`;

// Arena: céu de tempestade entre Asgard (montanhas + Bifrost) e o Olimpo
// (colunas gregas). Chão de pedra rachável (cracked = true no choque final).
export function arenaSVG(cracked = false) {
  const crack = cracked ? `
  <polyline points="540,1240 505,1380 555,1520 510,1680 545,1800 520,1920" fill="none" stroke="#221f28" stroke-width="14" stroke-linejoin="round"/>
  <polyline points="540,1240 505,1380 555,1520 510,1680 545,1800 520,1920" fill="none" stroke="#7d6a4a" stroke-width="3" stroke-linejoin="round" opacity="0.7"/>
  <polyline points="505,1380 430,1420 380,1500" fill="none" stroke="#221f28" stroke-width="8"/>
  <polyline points="555,1520 640,1560 700,1640" fill="none" stroke="#221f28" stroke-width="8"/>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0d1a2e"/><stop offset="0.45" stop-color="#274b73"/>
    <stop offset="0.75" stop-color="#4a6b8a"/><stop offset="1" stop-color="#2c3e55"/>
  </linearGradient>
  <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#6a6774"/><stop offset="1" stop-color="#4a4753"/>
  </linearGradient>
  <linearGradient id="bifrost" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#ff5a5a"/><stop offset="0.2" stop-color="#ff9d00"/>
    <stop offset="0.4" stop-color="#ffd23f"/><stop offset="0.6" stop-color="#45b877"/>
    <stop offset="0.8" stop-color="#4a90d9"/><stop offset="1" stop-color="#9b59d0"/>
  </linearGradient>
  <radialGradient id="vig" cx="0.5" cy="0.45" r="0.85">
    <stop offset="0.55" stop-color="#0a0614" stop-opacity="0"/>
    <stop offset="1" stop-color="#0a0614" stop-opacity="0.55"/>
  </radialGradient>
</defs>
<rect width="1080" height="1260" fill="url(#sky)"/>
<path d="M-40 700 Q540 240 1120 700" fill="none" stroke="url(#bifrost)" stroke-width="26" opacity="0.75"/>
<path d="M-40 730 Q540 270 1120 730" fill="none" stroke="url(#bifrost)" stroke-width="12" opacity="0.45"/>
<circle cx="830" cy="210" r="72" fill="#f5ead0" opacity="0.9"/>
<circle cx="805" cy="190" r="14" fill="#d9c9a3" opacity="0.8"/>
<circle cx="850" cy="235" r="10" fill="#d9c9a3" opacity="0.8"/>
<g fill="#1d2f45">
  <ellipse cx="180" cy="180" rx="220" ry="55"/><ellipse cx="330" cy="150" rx="180" ry="48"/>
  <ellipse cx="700" cy="330" rx="260" ry="60"/><ellipse cx="880" cy="300" rx="190" ry="50"/>
  <ellipse cx="120" cy="420" rx="200" ry="50"/><ellipse cx="950" cy="520" rx="210" ry="55"/>
</g>
<g fill="#2c4a66">
  <ellipse cx="220" cy="205" rx="180" ry="38"/><ellipse cx="730" cy="355" rx="210" ry="40"/>
  <ellipse cx="950" cy="545" rx="170" ry="38"/>
</g>
<polyline points="180,60 150,140 175,130 140,230 165,225 190,300" fill="none" stroke="#9fdcff" stroke-width="6" stroke-linejoin="round" opacity="0.9"/>
<polyline points="180,60 150,140 175,130 140,230 165,225 190,300" fill="none" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>
<polyline points="900,120 880,190 905,180 875,270" fill="none" stroke="#9fdcff" stroke-width="5" stroke-linejoin="round" opacity="0.7"/>
<g>
  <polygon points="60,1250 150,980 240,1250" fill="#101a2a"/>
  <polygon points="120,1250 200,1020 280,1250" fill="#152238"/>
  <polygon points="0,1250 60,1080 130,1250" fill="#101a2a"/>
</g>
<g stroke="#3a3a44" stroke-width="3" fill="#cfc8bd">
  <path d="M60 1250 L62 1010 Q62 970 95 968 L128 970 Q158 972 158 1010 L160 1250 Z"/>
  <path d="M210 1250 L212 960 Q212 920 245 918 L278 920 Q308 922 308 960 L310 1250 Z"/>
  <path d="M330 1250 L332 1040 Q332 1005 360 1003 L388 1005 Q414 1007 414 1040 L416 1250 Z"/>
</g>
<g stroke="#454550" stroke-width="2" fill="none">
  <path d="M95 1000 L95 1200 M128 1000 L128 1200"/>
  <path d="M245 950 L245 1200 M278 950 L278 1200"/>
  <path d="M360 1035 L360 1200 M388 1035 L388 1200"/>
</g>
${rune(110, 1080, 1.1, "#2e2e38")}${rune(262, 1060, 1.2, "#8a6d1a")}${rune(262, 1150, 1, "#2e2e38")}${rune(375, 1120, 1.1, "#8a6d1a")}
<g>
  <rect x="880" y="820" width="120" height="430" fill="#cfc8bd" stroke="${INK}" stroke-width="4"/>
  <g stroke="#a89f90" stroke-width="3"><path d="M905 830 L905 1240 M930 830 L930 1240 M955 830 L955 1240 M980 830 L980 1240"/></g>
  <rect x="860" y="780" width="160" height="42" fill="#ddd5c6" stroke="${INK}" stroke-width="4"/>
  <circle cx="880" cy="800" r="14" fill="#ddd5c6" stroke="${INK}" stroke-width="3"/>
  <circle cx="1000" cy="800" r="14" fill="#ddd5c6" stroke="${INK}" stroke-width="3"/>
  <rect x="855" y="1240" width="170" height="26" fill="#bfb6a6" stroke="${INK}" stroke-width="4"/>
  <rect x="848" y="1266" width="184" height="24" fill="#a89f90" stroke="${INK}" stroke-width="4"/>
  <path d="M700 1250 L704 1080 L760 1060 L764 1250 Z" fill="#cfc8bd" stroke="${INK}" stroke-width="4"/>
  <path d="M690 1250 L770 1250 L780 1290 L680 1290 Z" fill="#bfb6a6" stroke="${INK}" stroke-width="4"/>
  <polygon points="700,1080 760,1060 745,1030 715,1035" fill="#ddd5c6" stroke="${INK}" stroke-width="3"/>
  <polygon points="620,1290 700,1290 690,1330 610,1330" fill="#bfb6a6" stroke="${INK}" stroke-width="3"/>
  <polygon points="820,1330 900,1330 890,1365 810,1365" fill="#a89f90" stroke="${INK}" stroke-width="3"/>
</g>
<rect y="1250" width="1080" height="670" fill="url(#ground)"/>
<g stroke="#43414b" stroke-width="4">
  <path d="M0 1420 L1080 1400 M0 1590 L1080 1610 M0 1760 L1080 1740"/>
  <path d="M270 1250 L260 1920 M540 1250 L550 1920 M810 1250 L800 1920"/>
</g>
<g fill="#5c5a66"><polygon points="0,1250 270,1250 260,1420 0,1420"/><polygon points="540,1250 810,1250 800,1420 550,1420"/></g>
<g fill="#63616d"><polygon points="270,1420 540,1420 550,1590 260,1590"/><polygon points="810,1590 1080,1610 1080,1740 800,1740"/></g>
<ellipse cx="540" cy="1560" rx="390" ry="95" fill="none" stroke="${GOLD}" stroke-width="6" opacity="0.55"/>
<ellipse cx="540" cy="1560" rx="330" ry="75" fill="none" stroke="${GOLD}" stroke-width="3" opacity="0.35"/>
<g stroke="#2c2a31" stroke-width="5" fill="none" stroke-linejoin="round">
  <polyline points="120,1500 200,1560 180,1640 260,1700"/>
  <polyline points="900,1480 850,1560 880,1660 820,1720"/>
  <polyline points="420,1800 480,1840 460,1900"/>
</g>
${crack}
<g fill="#7a7683"><polygon points="640,1370 680,1360 690,1385 650,1392"/><polygon points="180,1330 215,1325 220,1345 185,1350"/><polygon points="880,1800 920,1790 930,1812 890,1818"/></g>
<rect width="1080" height="1920" fill="url(#vig)"/>
</svg>`;
}

// ---- Props (drawn in their own local space, origin = grip/centre) ----
// Mjolnir: cabeça cinza com runa, cabo curto marrom, sempre volta à mão.
export const MJOLNIR = `<g>
<rect x="-52" y="-78" width="104" height="72" rx="10" fill="#8f96a3" stroke="${INK}" stroke-width="4"/>
<rect x="-52" y="-78" width="104" height="72" rx="10" fill="none" stroke="#5c6270" stroke-width="3"/>
<path d="M0 -62 L0 -22 M-8 -52 L0 -44 L8 -52" stroke="#9fdcff" stroke-width="5" fill="none" stroke-linecap="round"/>
<rect x="-10" y="-6" width="20" height="66" rx="6" fill="#6b4a2a" stroke="${INK}" stroke-width="4"/>
<rect x="-14" y="52" width="28" height="14" rx="5" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>
<g stroke="#59b7ff" stroke-width="4" stroke-linecap="round" fill="none">
  <polyline points="-70,-40 -88,-58 -100,-44"/>
  <polyline points="70,-40 88,-58 100,-44"/>
</g>
</g>`;

// Clava de Hércules: tronco grosso de oliveira com nós e ponta pesada.
export const CLUB = `<g>
<path d="M-16 -190 C-26 -120 -20 -40 -12 120 L-6 190 L14 190 L10 120 C18 -40 24 -120 16 -190 C8 -200 -8 -200 -16 -190 Z" fill="#6b4a2a" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<ellipse cx="0" cy="-185" rx="17" ry="12" fill="#8a6d3a" stroke="${INK}" stroke-width="3"/>
<circle cx="-14" cy="-120" r="7" fill="#54371d" stroke="${INK}" stroke-width="2"/>
<circle cx="12" cy="-60" r="8" fill="#54371d" stroke="${INK}" stroke-width="2"/>
<circle cx="-10" cy="20" r="6" fill="#54371d" stroke="${INK}" stroke-width="2"/>
<circle cx="10" cy="90" r="7" fill="#54371d" stroke="${INK}" stroke-width="2"/>
<path d="M-14 -150 L-4 -100 M12 -100 L2 -40" stroke="#54371d" stroke-width="3" fill="none"/>
<rect x="-17" y="-96" width="34" height="14" rx="4" fill="#c97b2d" stroke="${INK}" stroke-width="3"/>
<rect x="-14" y="128" width="28" height="13" rx="4" fill="#c97b2d" stroke="${INK}" stroke-width="3"/>
<g fill="#ff8a2a"><circle cx="-22" cy="-150" r="4"/><circle cx="20" cy="-110" r="3.5"/><circle cx="-19" cy="-30" r="3.5"/><circle cx="18" cy="40" r="4"/></g>
</g>`;

// Bode de Thor (Tanngrisnir/Tanngnjóstr): corpo cinza, chifres, barba.
export const GOAT = `<g>
<ellipse cx="0" cy="0" rx="70" ry="42" fill="#b8b0a4" stroke="${INK}" stroke-width="4"/>
<ellipse cx="-58" cy="-28" rx="26" ry="24" fill="#b8b0a4" stroke="${INK}" stroke-width="4"/>
<path d="M-72 -48 Q-88 -70 -70 -78 Q-58 -66 -60 -48 Z" fill="#d9d2c2" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M-48 -50 Q-58 -74 -38 -80 Q-32 -64 -40 -48 Z" fill="#d9d2c2" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M-84 -30 Q-96 -34 -92 -20 Q-82 -20 -80 -28 Z" fill="#8a6d3a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<circle cx="-62" cy="-34" r="4" fill="#111111"/>
<path d="M-78 -12 L-66 -4 L-78 2 Z" fill="#c9a227" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M-70 -8 Q-64 8 -58 -6" stroke="#8a6d3a" stroke-width="3" fill="none"/>
<path d="M-52 30 L-52 52 M-20 38 L-20 52 M20 38 L20 52 M52 30 L52 52" stroke="#8a8378" stroke-width="10" stroke-linecap="round"/>
<path d="M62 -10 Q84 -20 78 6 Q66 14 58 2 Z" fill="#b8b0a4" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<g stroke="#59b7ff" stroke-width="3.5" stroke-linecap="round" fill="none">
  <polyline points="-84,-62 -96,-78 -106,-66"/><polyline points="30,-52 42,-68 54,-56"/><polyline points="-6,48 -16,62 -28,54"/>
</g>
</g>`;

// Pele do leão de Nemeia como bloqueio: círculo tawny com focinho de leão.
export const LIONSKIN = `<g>
<circle r="95" fill="#c9a227" stroke="${INK}" stroke-width="5"/>
<circle r="95" fill="none" stroke="#8a6d1a" stroke-width="10"/>
<g stroke="#8a6d1a" stroke-width="3" fill="none"><path d="M-95 0 L95 0 M0 -95 L0 95"/></g>
<circle cx="-28" cy="-28" r="12" fill="#8a6d1a" stroke="${INK}" stroke-width="3"/>
<circle cx="28" cy="-28" r="12" fill="#8a6d1a" stroke="${INK}" stroke-width="3"/>
<ellipse cx="0" cy="18" rx="34" ry="26" fill="#e8c96a" stroke="${INK}" stroke-width="3"/>
<ellipse cx="0" cy="8" rx="12" ry="8" fill="#8a6d1a" stroke="${INK}" stroke-width="2.5"/>
<path d="M0 16 L0 30 M0 30 L-12 40 M0 30 L12 40" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M-40 -60 Q-30 -75 -14 -68 M40 -60 Q30 -75 14 -68" stroke="#8a6d1a" stroke-width="4" fill="none" stroke-linecap="round"/>
<g stroke="#ffb35c" stroke-width="7" stroke-linecap="round">
  <path d="M0 -118 L0 -96 M84 -84 L68 -68 M118 0 L96 0 M84 84 L68 68 M0 118 L0 96 M-84 84 L-68 68 M-118 0 L-96 0 M-84 -84 L-68 -68"/>
</g>
<circle r="104" fill="none" stroke="#ffd98a" stroke-width="5" opacity="0.85"/>
</g>`;

export const BOLT = `<g>
<circle r="105" fill="#59b7ff" opacity="0.18"/>
<polygon points="10,-95 34,-30 16,-28 40,55 -6,-18 10,-20 -14,-95" fill="#59b7ff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<polygon points="10,-80 24,-35 12,-33 26,35 0,-12 10,-14 -2,-80" fill="#ffffff" opacity="0.9"/>
<g fill="none" stroke="#9fdcff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
  <polyline points="34,-30 62,-10 78,-34"/><polyline points="-14,-95 -40,-70 -58,-88"/>
  <polyline points="40,55 66,72 84,56"/><polyline points="-6,-18 -34,4 -52,-12"/>
  <polyline points="16,-28 44,-52 66,-46"/><polyline points="-6,-18 -28,-44 -48,-40"/>
</g>
</g>`;

export const FLAME = `<g>
<path d="M0,-75 C28,-30 40,0 32,42 C27,62 13,75 0,75 C-13,75 -27,62 -32,42 C-40,0 -28,-30 0,-75 Z" fill="#ff9d00" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M0,-30 C16,-5 22,12 17,35 C14,48 6,55 0,55 C-6,55 -14,48 -17,35 C-22,12 -16,-5 0,-30 Z" fill="#ffd23f"/>
</g>`;
export const FLAME_BLUE = `<g>
<path d="M0,-75 C28,-30 40,0 32,42 C27,62 13,75 0,75 C-13,75 -27,62 -32,42 C-40,0 -28,-30 0,-75 Z" fill="#1e6fd9" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M0,-30 C16,-5 22,12 17,35 C14,48 6,55 0,55 C-6,55 -14,48 -17,35 C-22,12 -16,-5 0,-30 Z" fill="#9fdcff"/>
</g>`;
// Onda de choque laranja da clava / força bruta de Hércules.
export const SHOCK_ORANGE = `<g fill="none" stroke-linecap="round">
<ellipse rx="150" ry="46" stroke="#ff8a2a" stroke-width="13" opacity="0.9"/>
<ellipse rx="108" ry="32" stroke="#ffb35c" stroke-width="9" opacity="0.9"/>
<ellipse rx="64" ry="19" stroke="#ffe0b3" stroke-width="6"/>
<g stroke="#ff8a2a" stroke-width="8">
  <path d="M-150 0 L-196 -18 M150 0 L196 -18 M-96 -34 L-126 -66 M96 -34 L126 -66 M0 -46 L0 -86"/>
</g>
</g>`;
// Rachaduras laranja/bronze no chão (força bruta).
export const CRACK_ORANGE = `<g fill="none" stroke-linejoin="round" stroke-linecap="round">
<polyline points="0,0 -70,26 -130,18 -210,52" stroke="#3a2410" stroke-width="11"/>
<polyline points="0,0 74,22 138,12 216,46" stroke="#3a2410" stroke-width="11"/>
<polyline points="0,0 -34,44 -88,74" stroke="#3a2410" stroke-width="8"/>
<polyline points="0,0 40,48 96,80" stroke="#3a2410" stroke-width="8"/>
<polyline points="0,0 -70,26 -130,18 -210,52" stroke="#ff8a2a" stroke-width="3.5"/>
<polyline points="0,0 74,22 138,12 216,46" stroke="#ff8a2a" stroke-width="3.5"/>
<polyline points="0,0 -34,44 -88,74" stroke="#ffb35c" stroke-width="2.5"/>
<polyline points="0,0 40,48 96,80" stroke="#ffb35c" stroke-width="2.5"/>
</g>`;
export const DUST_ORANGE = `<g fill="#c98a4a">
<ellipse cx="-90" cy="10" rx="70" ry="34" opacity="0.8"/>
<ellipse cx="0" cy="-16" rx="90" ry="44" opacity="0.85"/>
<ellipse cx="95" cy="8" rx="66" ry="30" opacity="0.8"/>
<ellipse cx="-40" cy="28" rx="60" ry="26" opacity="0.65"/>
<ellipse cx="50" cy="30" rx="58" ry="24" opacity="0.65"/>
</g>`;
export const BOLT_WHITE = `<g>
<polygon points="10,-60 -25,10 -5,10 -15,60 25,-10 5,-10 15,-60" fill="#dff3ff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
</g>`;

export const SPHERE = `<g>
<circle r="140" fill="#1e6fd9" opacity="0.22"/>
<circle r="112" fill="#59b7ff" opacity="0.4"/>
<circle r="84" fill="#bfe6ff"/>
<circle r="56" fill="#ffffff"/>
<g fill="#2c4a66" opacity="0.9">
  <ellipse cx="-72" cy="-78" rx="62" ry="26"/><ellipse cx="66" cy="-86" rx="70" ry="28"/>
  <ellipse cx="0" cy="-108" rx="76" ry="30"/><ellipse cx="-96" cy="30" rx="48" ry="20"/>
  <ellipse cx="98" cy="22" rx="50" ry="21"/>
</g>
<g fill="none" stroke="#dff3ff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
  <polyline points="-95,-40 -60,-10 -80,30 -52,58"/>
  <polyline points="90,-50 60,-5 85,25 58,62"/>
  <polyline points="-20,95 0,60 25,90"/>
  <polyline points="0,-120 -16,-84 8,-78 -10,-44"/>
</g>
<g fill="none" stroke="#59b7ff" stroke-width="4" stroke-linecap="round">
  <polyline points="-60,-10 -96,6"/><polyline points="60,-5 98,-22"/><polyline points="0,60 -34,84"/>
</g>
</g>`;

export const DUST = `<g fill="#9a97a3">
<ellipse cx="-90" cy="10" rx="70" ry="34" opacity="0.85"/>
<ellipse cx="0" cy="-16" rx="90" ry="44" opacity="0.9"/>
<ellipse cx="95" cy="8" rx="66" ry="30" opacity="0.85"/>
<ellipse cx="-40" cy="28" rx="60" ry="26" opacity="0.7"/>
<ellipse cx="50" cy="30" rx="58" ry="24" opacity="0.7"/>
</g>`;

// ---- Text overlays ----
export function bigText(lines, { y = 500, size = 110, gap = 130, fill = YELLOW, stroke = "#111111", sw = 12 } = {}) {
  const ts = lines.map((t, i) =>
    `<text x="540" y="${y + i * gap}" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="${size}" font-weight="900" letter-spacing="2" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round">${t}</text>`).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${ts}</svg>`;
}

// Medidor de poder de Thor: TROVÃO 20% → 50% → 80% → 100%.
export function meter(pct) {
  const w = Math.round(480 * pct / 100);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
<text x="540" y="64" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="34" font-weight="900" letter-spacing="6" fill="#ffffff" stroke="#111111" stroke-width="7" paint-order="stroke">TROVÃO</text>
<rect x="290" y="82" width="500" height="36" rx="18" fill="#000000" opacity="0.55" stroke="#ffffff" stroke-width="4"/>
<rect x="298" y="90" width="${w}" height="20" rx="10" fill="#59b7ff"/>
<text x="810" y="112" font-family="DejaVu Sans, sans-serif" font-size="28" font-weight="900" fill="#9fdcff" stroke="#111111" stroke-width="6" paint-order="stroke">${pct}%</text>
</svg>`;
}

function sunburst(cx, cy, r, n, color) {
  let s = "";
  for (let i = 0; i < n; i += 2) {
    const a0 = (i / n) * Math.PI * 2;
    const a1 = ((i + 0.55) / n) * Math.PI * 2;
    s += `<polygon points="${cx},${cy} ${(cx + Math.cos(a0) * r).toFixed(0)},${(cy + Math.sin(a0) * r).toFixed(0)} ${(cx + Math.cos(a1) * r).toFixed(0)},${(cy + Math.sin(a1) * r).toFixed(0)}" fill="${color}"/>`;
  }
  return s;
}
const goldGradDef = `<linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE27A"/><stop offset="0.55" stop-color="#F6C543"/><stop offset="1" stop-color="#F0A81C"/></linearGradient>`;
const silverGradDef = `<linearGradient id="silverGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#C9D2DC"/></linearGradient>`;
const vigDef = `<radialGradient id="vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity="0.35"/></radialGradient>`;

// VS card copiado do referencial @roletadofolcloreofc (ver ref-frames/).
// Protetor em cima, em VERDE: THOR. Caçador embaixo, em VERMELHO: HÉRCULES.
// Diagonal rasgada subindo da esquerda para a direita (~25°), sunburst,
// nome dourado enorme, VS prateado gigante no centro, faixa amarela com a
// dica, chamas nas laterais e ⚡ ao lado do VS. Sem rótulos de
// atacante/defensor — é BATALHA.
export function vsCardBG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
<defs>${goldGradDef}${vigDef}
<clipPath id="greenClip"><polygon points="0,0 1080,0 1080,720 0,1210"/></clipPath>
<clipPath id="redClip"><polygon points="0,1210 1080,720 1080,1920 0,1920"/></clipPath>
</defs>
<polygon points="0,0 1080,0 1080,720 0,1210" fill="#45B877"/>
<g clip-path="url(#greenClip)">${sunburst(540, 420, 1500, 16, "#5CC98A")}</g>
<polygon points="0,1210 1080,720 1080,1920 0,1920" fill="#A81E2C"/>
<g clip-path="url(#redClip)">${sunburst(540, 1500, 1500, 16, "#C04050")}</g>
<polygon points="0,1196 1080,706 1080,734 0,1224" fill="#0d0d0d"/>
<polyline points="0,1210 1080,720" fill="none" stroke="#F6C543" stroke-width="5"/>
<g stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <polyline points="170,1135 198,1108 178,1092 212,1066"/>
  <polyline points="510,990 538,963 518,947 552,921"/>
  <polyline points="850,845 878,818 858,802 892,776"/>
</g>
<text x="10" y="165" font-family="DejaVu Sans, sans-serif" font-size="170" font-weight="900" fill="url(#goldGrad)" stroke="#111111" stroke-width="15" paint-order="stroke" stroke-linejoin="round">THOR</text>
<rect x="12" y="185" width="330" height="58" rx="10" fill="#0d3d24" opacity="0.6" stroke="#3CBF76" stroke-width="4"/>
<text x="177" y="226" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="38" font-weight="900" letter-spacing="1" fill="#3CBF76">BATALHA</text>
<g font-family="DejaVu Sans, sans-serif" font-weight="900" text-anchor="end" stroke="#111111" stroke-width="6" paint-order="stroke">
<text x="1070" y="330" font-size="52" fill="#F6C543">NÓRDICO</text>
<text x="1070" y="400" font-size="44" fill="#ffffff">• MJOLNIR</text>
<text x="1070" y="460" font-size="44" fill="#ffffff">• TROVÃO</text>
<text x="1070" y="520" font-size="44" fill="#ffffff">• CINTO DE FORÇA</text>
<text x="1070" y="580" font-size="44" fill="#ffffff">• BARBA RUIVA</text>
</g>
<rect width="1080" height="1920" fill="url(#vig)"/>
</svg>`;
}

export function vsCardFG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
<defs>${goldGradDef}${silverGradDef}</defs>
<text x="1070" y="1845" text-anchor="end" font-family="DejaVu Sans, sans-serif" font-size="150" font-weight="900" fill="url(#goldGrad)" stroke="#111111" stroke-width="15" paint-order="stroke" stroke-linejoin="round">HÉRCULES</text>
<g font-family="DejaVu Sans, sans-serif" font-weight="900" stroke="#111111" stroke-width="6" paint-order="stroke">
<text x="10" y="1560" font-size="52" fill="#F6C543">GRÉCIA</text>
<text x="10" y="1630" font-size="44" fill="#ffffff">• CLAVA</text>
<text x="10" y="1690" font-size="44" fill="#ffffff">• PELE DE LEÃO</text>
<text x="10" y="1750" font-size="44" fill="#ffffff">• ARCO</text>
<text x="10" y="1810" font-size="40" fill="#ffffff">• 12 TRABALHOS</text>
</g>
<rect x="800" y="1862" width="270" height="56" rx="10" fill="#F43E4D" stroke="#7A0A18" stroke-width="3"/>
<text x="935" y="1902" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="32" font-weight="900" fill="#ffffff">THOR VS HÉRCULES</text>
</svg>`;
}

// VS gigante e faixa amarela como PROPS animáveis — o VS entra com slam em
// 1.4s e pulsa; a faixa desliza em 2.0s.
export const VS_PROP = `<g>
<text x="0" y="120" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="360" font-weight="900" font-style="italic" letter-spacing="10" fill="#ffffff" stroke="#111111" stroke-width="26" paint-order="stroke" stroke-linejoin="round" transform="skewX(-6)">VS</text>
</g>`;
export const BANNER_PROP = `<g transform="rotate(-2)">
<rect x="-410" y="-65" width="820" height="130" rx="16" fill="#F6C543" stroke="#111111" stroke-width="6"/>
<text x="0" y="23" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="64" font-weight="900" fill="#111111">NÃO OLHE!</text>
</g>`;

// Cartão individual de Thor (o vencedor), no modelo do cartão individual
// do referencial: cartão verde em cima (personagem à esquerda, nome/tags/
// poderes à direita, caixa PODER), área escura embaixo com o confronto.
export function thorCard() {
  const bar = (x, y, filled) => {
    let s = "";
    for (let i = 0; i < 10; i++) {
      const bx = x + i * 49;
      s += i < filled
        ? `<rect x="${bx}" y="${y}" width="42" height="26" rx="4" fill="#F43E4D" stroke="#111111" stroke-width="2"/>`
        : `<rect x="${bx}" y="${y}" width="42" height="26" rx="4" fill="#7A0A18" opacity="0.55" stroke="#F43E4D" stroke-width="2"/>`;
    }
    return s;
  };
  const row = (label, y, filled) =>
    `<text x="540" y="${y}" font-family="DejaVu Sans, sans-serif" font-size="40" font-weight="900" fill="#ffffff" stroke="#111111" stroke-width="6" paint-order="stroke">${label}</text>${bar(540, y + 18, filled)}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
<defs>${goldGradDef}${vigDef}</defs>
<rect width="1080" height="1000" fill="#2E7D46"/>
${sunburst(540, 300, 1300, 16, "#45B877")}
<rect x="0" y="0" width="1080" height="8" fill="#F6C543"/>
<rect x="800" y="30" width="250" height="56" rx="8" fill="#F6C543" stroke="#111111" stroke-width="3"/>
<text x="925" y="68" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="28" font-weight="900" fill="#111111">★ ESCOLHIDO ★</text>
<text x="540" y="210" font-family="DejaVu Sans, sans-serif" font-size="150" font-weight="900" fill="url(#goldGrad)" stroke="#111111" stroke-width="13" paint-order="stroke" stroke-linejoin="round">THOR</text>
<rect x="540" y="235" width="210" height="56" rx="8" fill="#F43E4D" stroke="#111111" stroke-width="3"/>
<text x="645" y="274" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="38" font-weight="900" fill="#111111">BATALHA</text>
<rect x="770" y="235" width="210" height="56" rx="8" fill="#F6C543" stroke="#111111" stroke-width="3"/>
<text x="875" y="274" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="38" font-weight="900" fill="#111111">NÓRDICO</text>
${row("MARTELO", 360, 10)}
${row("TROVÃO", 480, 10)}
${row("FORÇA", 600, 9)}
${row("PACIÊNCIA", 720, 0)}
<rect x="540" y="820" width="500" height="120" rx="10" fill="#000000" stroke="#F43E4D" stroke-width="3"/>
<text x="565" y="865" font-family="DejaVu Sans, sans-serif" font-size="32" font-weight="900" fill="#F43E4D">PODER</text>
<text x="565" y="915" font-family="DejaVu Sans, sans-serif" font-size="38" fill="#ffffff">o martelo sempre volta</text>
<rect y="1000" width="1080" height="920" fill="#171029"/>
<polygon points="60,1560 95,1470 130,1560 110,1560 110,1620 80,1620 80,1560" fill="#ff9d00" stroke="#111111" stroke-width="4"/>
<polygon points="72,1550 95,1500 118,1550 106,1550 106,1600 84,1600 84,1550" fill="#ffd23f"/>
<polygon points="70,1620 120,1620 110,1660 80,1660" fill="#5a3a1a" stroke="#111111" stroke-width="3"/>
<polygon points="950,1560 985,1470 1020,1560 1000,1560 1000,1620 970,1620 970,1560" fill="#ff9d00" stroke="#111111" stroke-width="4"/>
<polygon points="962,1550 985,1500 1008,1550 996,1550 996,1600 974,1600 974,1550" fill="#ffd23f"/>
<polygon points="960,1620 1010,1620 1000,1660 970,1660" fill="#5a3a1a" stroke="#111111" stroke-width="3"/>
<text x="540" y="1330" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="88" font-weight="900" fill="#ffffff" stroke="#111111" stroke-width="10" paint-order="stroke">THOR VS HÉRCULES</text>
<text x="540" y="1470" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="84" font-weight="900" fill="#F6C543" stroke="#111111" stroke-width="10" paint-order="stroke">BATALHA DE DEUSES!</text>
<rect width="1080" height="1920" fill="url(#vig)"/>
</svg>`;
}

export function locationCard() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
<rect width="1080" height="1920" fill="#0d1a2e" opacity="0.82"/>
<text x="540" y="850" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="118" font-weight="900" fill="${YELLOW}" stroke="#111111" stroke-width="12" paint-order="stroke">ASGARD</text>
<text x="540" y="980" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="118" font-weight="900" fill="${YELLOW}" stroke="#111111" stroke-width="12" paint-order="stroke">× OLIMPO</text>
<rect x="240" y="1040" width="600" height="8" fill="${GOLD}"/>
<text x="540" y="1140" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="58" font-weight="900" fill="#ffffff" stroke="#111111" stroke-width="8" paint-order="stroke">NOITE DE TEMPESTADE</text>
</svg>`;
}
