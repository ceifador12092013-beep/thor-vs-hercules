# Thor vs Hércules — 1080x1920, 30 fps, ~61 s

Vídeo 2D chapado (traço grosso, vertical 9:16) feito com **animeStudio**
(TypeScript, sem Manim, sem Remotion, sem voxel). **THOR VENCE.** Mitologia
original, sem Marvel, sem filme, sem roleta, sem historinha — só batalha.

## Quem vence e por quê (mitologia original)

**Thor vence.** Hércules (Heracles) é um semideus — filho de Zeus com a
mortal Alcmena — enquanto Thor é um deus pleno, filho de Odin e da Terra.
Thor luta à distância e de perto: o Mjolnir retorna à mão e esmaga tudo o
que atinge, ele controla trovão e tempestade, e o cinto Megingjörð dobra a
força dele. O feito de escala maior é de Thor: em Útgarda-Loki ele ergue
parcialmente a Serpente do Mundo (Jörmungandr) disfarçada de gato, bebe
do chifre ligado ao oceano e, no Ragnarök, mata Jörmungandr. Hércules tem
feitos imensos — os 12 trabalhos, segurar o céu por Atlas, a pele do leão
de Nemeia impenetrável a lâminas — mas a pele não protege contra o impacto
do martelo e o raio, e ele não tem resposta para um deus que ataca de
longe e volta sempre com o martelo na mão.

Fontes (comparações modernas a partir das fontes primárias — Edda em
Prosa/Poética e Biblioteca de Apolodoro; nenhum mito antigo encena esse
confronto direto, então o veredito é uma leitura dos feitos):

- MythologyNow — "Heracles vs Thor: The Ultimate Strongman Match":
  "Thor is the raw-output pick: better gear, heavier single hits" —
  https://www.mythologynow.app/en/blog/heracles-vs-thor
- GoBookMart — "Greek vs. Norse vs. Egyptian Gods: Who Would Win?":
  Mjolnir "kills giants instantly", Megingjord "doubling his already
  immense strength"; Hércules segurou o céu, mas Thor ergueu a serpente
  que circunda a Terra — https://gobookmart.com/greek-vs-norse-vs-egyptian-gods-who-would-win/
- GreekMythology.com — "Greek vs Norse Mythology": Thor e Hércules são
  o par natural ("the strongest of their kind"), com a diferença decisiva
  de que "Heracles is a mortal who earns a place on Olympus, while Thor
  is a god" — https://www.greekmythology.com/Myths/The_Myths/Greek_vs_Norse_Mythology/greek_vs_norse_mythology.html
- FanVerse — "Hercules (Mythology) vs Thor (Mythology)": "Thor is a god,
  Hercules is a demigod. Thor wins." —
  https://www.fanverse.org/threads/hercules-mythology-vs-thor-mythology.772459/

## Stack

- **animeStudio 0.6.2** (MIT) — `@anime-studio/core`, `@anime-studio/kit`,
  `@anime-studio/cli` (`toon`). Personagens `cartoonCharacter()` + injeções de
  SVG por código (barba ruiva de Thor, cinto Megingjörð, capa vermelha,
  capuz de pele de leão de Hércules com orelhas e patas) e adereços SVG
  (Mjolnir, clava, pele de leão, bode de Thor, esfera de tempestade)
  animados por `tracks`. FX do motor: lightning, explosion, shockwave,
  impact, beam, dust, smoke, stars.
- **rsvg-convert** (librsvg2-bin, LGPL) — rasterização dos frames SVG do
  `toon video`.
- **ffmpeg** — concatenação dos shots e mixagem da narração.
- **Narração pt-BR v2 (energizante)** — voz `avocado_v2:MAI_03_pt_br`.
  Energia veio de texto exclamativo e `--speed 110`. Arquivos em
  `audio_v2_energetica/` (s01–s12, total 41,15 s) e completo em
  `audio_v2_energetica/narr-v2-completa.mp3` (41,15 s). Cada narração cabe
  no seu shot (narração começa 0,3 s dentro do shot).
- **Efeitos sonoros sintetizados** — `sfx/` (8 arquivos, ver
  `sfx/SFX-SOURCES.md`): zap, trovão, explosão, clava, pele de leão,
  zumbido elétrico, bode, impacto. 100% sintetizados com Python
  (numpy/scipy, `synth-sfx.py`), CC0, sem samples de terceiros. Mix por
  shot em `mux-shot.sh` (narração sempre por cima, exceto a explosão do S09).

## Como renderizar — GitHub Actions (caminho oficial)

Estimativa: **~10-15 min** no total. Os 14 shots rodam EM PARALELO (um job
por shot); localmente, sequencial, levava ~90 min. Em repositório PÚBLICO
no GitHub, o Actions é grátis e sem limite de minutos.

1. Crie um repositório **PÚBLICO** no GitHub (ex.: `thor-vs-hercules`).
   Não suba nada por conta própria para um repositório que não seja o seu —
   o Daniel decide o repositório.
2. Suba o conteúdo DESTE diretório (o ZIP `thor-vs-hercules-codigo.zip`):
   pode ser pela página do GitHub (Add file → Upload files) ou por git:
   ```bash
   git init && git add . && git commit -m "Thor vs Hercules"
   git remote add origin https://github.com/SEU-USUARIO/thor-vs-hercules.git
   git push -u origin main
   ```
3. No GitHub, aba **Actions** → workflow **"Render Thor vs Hercules"** →
   **Run workflow** (ou faça um push na main — o workflow também roda).
4. Aguarde o job `assemble` terminar (os 14 jobs de `render` terminam
   primeiro, em paralelo).
5. Na página da execução do workflow, baixe o artifact
   **thor-vs-hercules-final** — é o `thor-vs-hercules-final.mp4`
   (1080x1920, 30 fps, com narração + efeitos).
6. Os 14 shots separados também ficam nos artifacts `renders-shotXX`
   (7 dias de retenção; o final fica 30 dias).

**NADA foi renderizado localmente nesta versão.** A renderização é feita
pelo GitHub Actions (ver acima).

## Como rodar localmente (alternativa, lento)

```bash
sudo apt-get install -y librsvg2-bin   # rsvg-convert
npm install                            # @anime-studio/core @anime-studio/kit
npm install -g @anime-studio/cli       # comando `toon`
node build-chars.mjs && node customize.mjs   # Thor, Hércules (+ detalhes SVG)
node build-shots.mjs                   # gera shot00a..shot12 .scene.json
./render-all.sh                        # renderiza cada shot em renders/*.mp4
./assemble.sh                          # muxa narração+efeitos e monta o final
```

Saída: `thor-vs-hercules-final.mp4` (1080x1920, 30 fps, com áudio).

## Shots (~61 s)

| # | Duração | Conteúdo |
|---|---------|----------|
| 00b | 2,5 s | Cartão de local: ASGARD × OLIMPO / NOITE DE TEMPESTADE |
| 00c | 2,5 s | Cartão individual: THOR (poderes com barras, PODER: "o martelo sempre volta", selo "ESCOLHIDO"); embaixo "THOR VS HÉRCULES / BATALHA DE DEUSES!" |
| 00a | 5,0 s | **Cartão VS ANIMADO:** THOR verde em cima, HÉRCULES vermelho embaixo, diagonal rasgada, VS gigante com slam e pulso, faixa "NÃO OLHE!", chamas 🔥 e ⚡. Pílulas "BATALHA" (em cima) e "THOR VS HÉRCULES" (embaixo) |
| 01 | 4 s | Entrada Thor vs Hércules, bode de Thor, chamas nas laterais, relâmpago branco ao lado do VS, medidor TROVÃO 20% |
| 02 | 4 s | Thor arremessa o Mjolnir; "CRASH!" com linhas de movimento |
| 03 | 4 s | Hércules cai; "CADA MARTELO = + TROVÃO" |
| 04 | 6 s | Clava de Hércules acerta Thor; "O TRUQUE DE HÉRCULES"; TROVÃO 50% |
| 05 | 4,5 s | Esfera gigante de tempestade; "O TRUQUE DE THOR / ELE VIRA CINZA" |
| 06 | 4 s | Pele do leão de Nemeia bloqueia e Hércules avança; "VOCÊ SOBREVIVEU" |
| 07 | 4 s | Joelhada com trovão; "CRASH!"; TROVÃO 80% |
| 08 | 4 s | "CARDÁPIO: VOCÊ" |
| 09 | 4 s | Choque Mjolnir × clava, explosão, arena racha; "PERDIDO PRA SEMPRE"; TROVÃO 100% |
| 10 | 4 s | Poeira baixa; "OS DOIS DE PÉ!" |
| 11 | 4 s | Golpe final de Thor, Hércules cai; "NÃO SOBREVIVEU" |
| 12 | 4,5 s | "THOR VENCE!" + CTA "COMENTA A PRÓXIMA BATALHA!" |

## Frases na tela (estilo @roletadofolcloreofc, exatas/adaptadas)

Frases de 2–5 palavras em CAIXA ALTA, pergunta/desafio, sem rótulo de
atacante/defensor (é BATALHA). "ZÁS!" não existe no referencial — o impacto
é "CRASH!" (amarelo, estilo quadrinhos, com linhas de movimento), a única
onomatopeia vista nos vídeos. Faixa do cartão VS: "NÃO OLHE!". Textos por
shot na tabela acima. Narração S12: "Thor vence! O deus do trovão!
Comenta a próxima batalha!"

## Narração v2 por shot (texto exato)

| Shot | Texto |
|---|---|
| s01 | Thor contra Hércules! Trovão contra força! |
| s02 | Thor lança o Mjolnir! CRASH! |
| s03 | Hércules cai! Cada martelo é mais trovão! |
| s04 | O truque de Hércules! A clava gira e acerta Thor! O herói vira o jogo! |
| s05 | O truque de Thor! Tempestade gigante! Hércules vira cinza?! |
| s06 | Hércules bloqueia com a pele do leão! Você sobreviveu! |
| s07 | Thor ataca! Joelhada com trovão! CRASH! |
| s08 | Os dois de pé! Cardápio: você! |
| s09 | Martelo contra clava! Explosão! A arena racha! |
| s10 | A poeira baixa! Os dois de pé! Isso não acabou! |
| s11 | Golpe final de Thor! Hércules não sobreviveu! |
| s12 | Thor vence! O deus do trovão! Comenta a próxima batalha! |

## Licenças

- animeStudio — MIT © Dener Fernandes — https://github.com/denerFernandes/animeStudio
- Rhubarb Lip Sync — MIT (não usado; narração é voice-over muxada no ffmpeg)
- ffmpeg — LGPL/GPL (ferramenta de linha de comando)
- Referências de estilo: https://www.youtube.com/shorts/6E9mlVPZFv4 e
  https://www.youtube.com/shorts/ta1H1XU7pJA

## Correção armas na mão + efeitos por cor (2026-12-12)

- **Armas seguradas de verdade**: Mjolnir e clava são props presos à mão
  com `grab` + `fit` do animeStudio (cabo sobre a âncora da mão, mão por
  cima do cabo) em todos os shots, inclusive cartões. Arremesso usa
  `release` no instante em que a arma sai da mão; o Mjolnir volta voando
  para a mão do Thor (S02), a clava ricocheteia e Hércules pega de volta
  (S04), e no choque (S09) as duas voltam para as mãos dos donos. Ao cair,
  a arma é solta no chão (`release` com `keep`) e pega de novo ao levantar
  com `getUp` (S03) — nada flutua, nada teleporta. O clip `power` saiu:
  nele as mãos vão para trás do corpo e a arma some; carga agora é
  `stance` + aura na cor do personagem.
- **Efeitos diferentes por habilidade, na cor do personagem**: Thor =
  azul/branco elétrico (raios ramificados, esfera de tempestade azul com
  nuvens, joelhada com descarga azul, bode com faíscas azuis, feixe azul
  do Mjolnir); Hércules = laranja/bronze (clava com faíscas e onda de
  choque laranja, pele do leão com brilho dourado, força bruta com
  rachaduras e poeira bronze no chão). Sem efeito genérico amarelo e sem
  raio na mão do Hércules.
- CTA final no código: "COMENTA A PRÓXIMA BATALHA!".
- `validate-scenes.mjs` compila as 15 cenas com o motor antes do render
  (também no workflow) — erro tipo "face needs a getUp first" para aqui.
