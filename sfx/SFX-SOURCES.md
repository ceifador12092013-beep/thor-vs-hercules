# Efeitos sonoros — Thor vs Hercules

Todos os efeitos foram **sintetizados do zero** com Python (numpy + scipy),
pelo script `synth-sfx.py` neste diretório. Nenhum sample de terceiros foi
baixado ou usado. São obras originais, livres para usar (CC0 — domínio público).

| Arquivo | Duração | O que é | Usado em |
|---|---|---|---|
| `zap.wav` | 0.40 s | Estalo de raio (ruído filtrado + crepitações) | S02, S05, S07, S08, S11, S12, cartões |
| `thunder.wav` | 3.00 s | Trovão grave (ruído marrom, passa-baixa) | cartões, S01, S02, S09–S12 |
| `explosion.wav` | 2.00 s | Explosão forte (ruído + subgrave 55 Hz) | S09 (choque Mjolnir × clava) |
| `club.wav` | 0.90 s | Clava girando + pancada de madeira | S04 (clava de Hércules voa e acerta) |
| `lionskin.wav` | 0.70 s | Bloqueio com a pele do leão (baque + clang) | S06 (pele de Nemeia bloqueia o raio) |
| `hum.wav` | 2.50 s | Zumbido elétrico crescendo (120 Hz + harmônicos) | S05 (esfera de tempestade), S08 |
| `goat.wav` | 1.10 s | 2 balidos de bode (bodes de Thor) | S01 (entrada de Thor) |
| `impact.wav` | 0.45 s | Impacto CRASH! (grave 90 Hz + estalo) | S02, S03, S04, S06, S07, S09, S11 |

## Mix

`mux-shot.sh` mistura, por shot: narração v2 (loudnorm −16 LUFS, volume 1.3 —
sempre por cima) + efeitos (volume 0.3–0.9; só a explosão do S09 vai a 1.0).
Narração começa 0.3 s dentro de cada shot.
