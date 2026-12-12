# Correcoes 2026-12-12 (revisao do Daniel)

- SEM AUDIO: o MP4 final sai so com video (sem stream de audio). Narracao
  (audio_v2_energetica/) e SFX (sfx/) continuam neste zip para por depois,
  mas nao sao juntados agora.
- Comeco direto no cartao de confronto animado (shot00a = primeiro frame),
  depois cartao de local (00b), individual (00c) e a batalha 01-12.
- Legendas sincronizadas com a narracao queimadas na tela (captions/*.ass,
  parte inferior, tempo de cada frase da narracao).
- Luta sem "bater e voltar de costas": walkTo (que vira o personagem)
  proibido nos shots de luta; movimento via tracks actors.<id>.x/y
  encarando o oponente + guarda/esquiva/contra-ataque.
- Cada habilidade com animacao propria sincronizada: movimento -> efeito
  -> impacto -> reacao no mesmo timing.
- Causa raiz da duracao dobrada/congelada: shots com narracao mono 96kHz
  (loudnorm) + cartoes stereo 44.1kHz; o concat interpretava os samples no
  rate errado e esticava o audio (video 74s, audio 161s). Protecao dura no
  assemble.sh: normaliza cada entrada, corta no total exato e FALHA o build
  se a duracao final != soma dos shots ou se houver stream de audio.

- ARMAS NA MAO (2026-12-12, segunda revisao): Mjolnir e clava presos a mao
  via grab+fit do animeStudio em todos os shots (cartoes incluidos), mao
  por cima do cabo; release no arremesso, retorno do Mjolnir para a mao,
  clava ricocheteia e e pega de volta, arma cai no chao junto ao cair e e
  pega ao levantar com getUp. Clip power removido (maos atras do corpo
  escondiam a arma); carga = stance + aura colorida.
- EFEITOS POR HABILIDADE NA COR DO PERSONAGEM: Thor azul/branco eletrico
  (raios ramificados, esfera de tempestade azul com nuvens, joelhada com
  descarga azul, bode com faiscas azuis); Hercules laranja/bronze (onda de
  choque laranja da clava, pele do leao com brilho dourado, rachaduras e
  poeira bronze). Nada de mesmo efeito recolorido.
- CTA final: COMENTA A PROXIMA BATALHA! (sem "comenta a dupla").
- validate-scenes.mjs roda antes do render (local e workflow).
