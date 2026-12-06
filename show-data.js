/* ============================================================
   A COREOGRAFIA — "virtual insanity"
   ------------------------------------------------------------
   Este arquivo é feito pra ser SUBSTITUÍDO pelo editor.
   Abre o site, digita  vi edit  na barra de busca, monta a dança,
   clica em "exportar" e cola o resultado aqui por cima.

   Como funciona:
     poses  = fotografias do layout em um instante do vídeo.
     Entre duas poses as janelas deslizam e giram sozinhas,
     que é o efeito "móvel andando pelo chão" do clipe.
     O clipe toca dentro da som.exe; o fundo do site não muda.

     t         segundos do vídeo
     pos       { "nome da janela": [x, y] } em pixels, relativo ao
               lugar natural dela
     rot       { "nome da janela": graus }  (negativo = anti-horário)
     ease      suavização da POSIÇÃO ao chegar nessa pose
     easeRot   suavização do GIRO — independente da de cima

     as duas aceitam:
       glide  = desliza suave (o padrão, cara de Jamiroquai)
       drift  = sai rápido e vai parando
       swing  = passa um pouco do ponto e volta
       snap   = corta seco no tempo exato (bom pra batida)
       linear = velocidade constante

   O que você não citar em pos/rot continua indo até a próxima pose que
   cita aquela janela. Ou seja: dá pra inserir poses pra UMA janela sem
   congelar as outras. Pra uma janela ficar parada, cite o valor dela de novo.
   Os nomes são os das barras de título ("hey.txt", "som.exe",
   "explorer: /things_i_like", "links/....html" etc).

   No editor: roda do mouse sobre uma janela gira ela
   (shift = passo fino), e "zerar giros" devolve tudo a 0°.
   ============================================================ */
window.VI_SHOW = {
  video: "assets/virtual-insanity-web.mp4",
  fade: 1.4,
  duration: 235,
  scale: true,
  authorW: 2550,
  poses: [
    { t: 5, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [0, 0],
      "palavra_aleatoria_do_dia.txt": [0, 0],
      "explorer: /things_i_like": [0, 0],
      "som.exe": [0, 0]
    },
    rot: {} },
    { t: 13.362, ease: "swing", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 37],
      "palavra_aleatoria_do_dia.txt": [-2, 338],
      "explorer: /things_i_like": [1084, -641],
      "som.exe": [-963, -153]
    },
    rot: {} },
    { t: 14, ease: "glide", easeRot: "swing",
    pos: {
      "hey.txt": [-995, 37],
      "palavra_aleatoria_do_dia.txt": [-2, 38],
      "explorer: /things_i_like": [1084, -641],
      "som.exe": [-963, -153]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": -30
    } },
    { t: 14.625, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 43]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 15.277, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 50]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 15.928, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 56]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 16, ease: "glide", easeRot: "swing",
    pos: {
      "hey.txt": [-995, 56],
      "palavra_aleatoria_do_dia.txt": [-2, -338],
      "explorer: /things_i_like": [1084, -641],
      "som.exe": [-963, -153]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 0,
      "hey.txt": 3.5
    } },
    { t: 16.58, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 63]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 17.232, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 69]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 17.884, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 76]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 18.536, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 82]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 19.188, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 89]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 19.84, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 95]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 20, ease: "swing", easeRot: "swing",
    pos: {
      "hey.txt": [-995, 95],
      "palavra_aleatoria_do_dia.txt": [-2, 338],
      "explorer: /things_i_like": [1084, -641],
      "som.exe": [-963, -153]
    },
    rot: {
      "hey.txt": 3.1
    } },
    { t: 20.491, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 101]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 21.143, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 108]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 21.795, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 114]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 22.447, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 121]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 23.099, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 127]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 23.751, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 134]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 24.403, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 140]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 25.054, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 147]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 25.549, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 153],
      "palavra_aleatoria_do_dia.txt": [-2, 338],
      "explorer: /things_i_like": [379, -641],
      "som.exe": [-963, -153]
    },
    rot: {
      "hey.txt": -3.1
    } },
    { t: 25.706, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 153]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 26.358, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 159]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 27.01, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 166]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 27.662, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 172]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 28.314, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 179]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 28.965, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 185]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 29.617, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 192]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 30.269, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 198]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 30.921, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 205]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 31.573, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 211]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 32.225, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 217]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 32.877, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 224]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 33.528, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 230]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 34.18, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 237]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 34.832, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 243]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 35, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 244],
      "palavra_aleatoria_do_dia.txt": [-2, 338],
      "explorer: /things_i_like": [379, -641],
      "som.exe": [-963, -153]
    },
    rot: {
      "hey.txt": -3
    } },
    { t: 35.484, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 250]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 36.136, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 256]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 36.788, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 262]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 37.44, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 269]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 38.091, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 275]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 38.743, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 282]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 39.395, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 288]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 40.047, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 295]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 40.699, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 301]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 41.351, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 308]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 42.003, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 314]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 42.239, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 315],
      "palavra_aleatoria_do_dia.txt": [-2, 338],
      "explorer: /things_i_like": [379, -4],
      "som.exe": [-963, -153]
    },
    rot: {
      "hey.txt": 2.2
    } },
    { t: 42.654, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 320]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 43.306, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 327]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 43.958, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 333]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 44.61, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 340]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 45.262, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 346]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 45.914, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 353]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 46.565, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 359]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 47.217, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 366]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 47.869, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 372]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 48.521, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 378]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 49.173, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 385]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 49.825, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 391]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 50.477, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 398]
    },
    rot: {
      "hey.txt": -3.5
    } },
    { t: 51.128, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 404]
    },
    rot: {
      "hey.txt": 3.5
    } },
    { t: 51.78, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 411]
    },
    rot: {
      "hey.txt": -2.6
    } },
    { t: 52.432, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 417]
    },
    rot: {
      "hey.txt": 1.8
    } },
    { t: 53.084, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 424]
    },
    rot: {
      "hey.txt": -0.9
    } },
    { t: 53.736, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 430]
    },
    rot: {
      "hey.txt": 0
    } },
    { t: 53.82, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-995, 430],
      "palavra_aleatoria_do_dia.txt": [-2, 338],
      "explorer: /things_i_like": [676, -4]
    },
    rot: {
      "hey.txt": 0,
      "palavra_aleatoria_do_dia.txt": 0,
      "explorer: /things_i_like": 0
    } },
    { t: 53.984, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-985, 430],
      "palavra_aleatoria_do_dia.txt": [-8, 338],
      "explorer: /things_i_like": [675, -12],
      "som.exe": [-963, -153]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 0.3,
      "hey.txt": 0.1,
      "explorer: /things_i_like": -0.4
    } },
    { t: 54.388, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-965, 437],
      "palavra_aleatoria_do_dia.txt": [-30, 331],
      "explorer: /things_i_like": [687, -32]
    },
    rot: {
      "hey.txt": 0.9,
      "palavra_aleatoria_do_dia.txt": 0.5,
      "explorer: /things_i_like": -1.4
    } },
    { t: 55.04, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-975, 459],
      "palavra_aleatoria_do_dia.txt": [-61, 293],
      "explorer: /things_i_like": [741, -48]
    },
    rot: {
      "hey.txt": 3,
      "palavra_aleatoria_do_dia.txt": -1.2,
      "explorer: /things_i_like": -1.8
    } },
    { t: 55.691, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-1037, 460],
      "palavra_aleatoria_do_dia.txt": [-37, 238],
      "explorer: /things_i_like": [792, -27]
    },
    rot: {
      "hey.txt": 3.5,
      "palavra_aleatoria_do_dia.txt": -4.2,
      "explorer: /things_i_like": 0.7
    } },
    { t: 56.343, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-1097, 417],
      "palavra_aleatoria_do_dia.txt": [51, 207],
      "explorer: /things_i_like": [777, 15]
    },
    rot: {
      "hey.txt": 0.6,
      "palavra_aleatoria_do_dia.txt": -5.5,
      "explorer: /things_i_like": 4.9
    } },
    { t: 56.995, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-1084, 344],
      "palavra_aleatoria_do_dia.txt": [147, 228],
      "explorer: /things_i_like": [683, 34]
    },
    rot: {
      "hey.txt": -4.6,
      "palavra_aleatoria_do_dia.txt": -2.6,
      "explorer: /things_i_like": 7.2
    } },
    { t: 57.189, ease: "swing", easeRot: "drift",
    pos: {
      "hey.txt": [-1060, 323],
      "palavra_aleatoria_do_dia.txt": [164, 245],
      "explorer: /things_i_like": [646, 29],
      "about_the_webmaster.txt": [0, 0],
      "som.exe": [-963, -153]
    },
    rot: {
      "hey.txt": -6.1,
      "palavra_aleatoria_do_dia.txt": -1,
      "explorer: /things_i_like": 7.1
    } },
    { t: 57.647, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-972, 288],
      "palavra_aleatoria_do_dia.txt": [167, 292],
      "explorer: /things_i_like": [565, -6]
    },
    rot: {
      "hey.txt": -8.5,
      "palavra_aleatoria_do_dia.txt": 3.5,
      "explorer: /things_i_like": 5
    } },
    { t: 58.299, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-815, 296],
      "palavra_aleatoria_do_dia.txt": [72, 348],
      "explorer: /things_i_like": [516, -102]
    },
    rot: {
      "hey.txt": -7.4,
      "palavra_aleatoria_do_dia.txt": 9,
      "explorer: /things_i_like": -1.5
    } },
    { t: 58.951, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-713, 374],
      "palavra_aleatoria_do_dia.txt": [-94, 340],
      "explorer: /things_i_like": [595, -204]
    },
    rot: {
      "hey.txt": -1.1,
      "palavra_aleatoria_do_dia.txt": 9.6,
      "explorer: /things_i_like": -8.5
    } },
    { t: 59.553, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-737, 467],
      "palavra_aleatoria_do_dia.txt": [-221, 261],
      "explorer: /things_i_like": [758, -248],
      "about_the_webmaster.txt": [0, 0],
      "som.exe": [-963, -153]
    },
    rot: {
      "hey.txt": 6.5,
      "palavra_aleatoria_do_dia.txt": 4.6,
      "explorer: /things_i_like": -11.1
    } },
    { t: 59.602, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-744, 474],
      "palavra_aleatoria_do_dia.txt": [-227, 252],
      "explorer: /things_i_like": [773, -249]
    },
    rot: {
      "hey.txt": 7.1,
      "palavra_aleatoria_do_dia.txt": 4,
      "explorer: /things_i_like": -11
    } },
    { t: 60.254, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-899, 528],
      "palavra_aleatoria_do_dia.txt": [-232, 123],
      "explorer: /things_i_like": [946, -205]
    },
    rot: {
      "hey.txt": 11.6,
      "palavra_aleatoria_do_dia.txt": -4.8,
      "explorer: /things_i_like": -6.8
    } },
    { t: 60.906, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-1081, 492],
      "palavra_aleatoria_do_dia.txt": [-93, 24],
      "explorer: /things_i_like": [1003, -103]
    },
    rot: {
      "hey.txt": 9.3,
      "palavra_aleatoria_do_dia.txt": -11.2,
      "explorer: /things_i_like": 1.9
    } },
    { t: 61.558, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-1169, 382],
      "palavra_aleatoria_do_dia.txt": [105, 11],
      "explorer: /things_i_like": [907, -13]
    },
    rot: {
      "hey.txt": 1.2,
      "palavra_aleatoria_do_dia.txt": -10.9,
      "explorer: /things_i_like": 9.7
    } },
    { t: 62.21, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-1103, 264],
      "palavra_aleatoria_do_dia.txt": [239, 83],
      "explorer: /things_i_like": [720, 1]
    },
    rot: {
      "hey.txt": -7.5,
      "palavra_aleatoria_do_dia.txt": -4.2,
      "explorer: /things_i_like": 11.7
    } },
    { t: 62.862, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-922, 207],
      "palavra_aleatoria_do_dia.txt": [226, 183],
      "explorer: /things_i_like": [566, -75]
    },
    rot: {
      "hey.txt": -11.4,
      "palavra_aleatoria_do_dia.txt": 4.7,
      "explorer: /things_i_like": 6.7
    } },
    { t: 63.514, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-741, 241],
      "palavra_aleatoria_do_dia.txt": [83, 239],
      "explorer: /things_i_like": [542, -197]
    },
    rot: {
      "hey.txt": -8.4,
      "palavra_aleatoria_do_dia.txt": 10.2,
      "explorer: /things_i_like": -1.7
    } },
    { t: 64.165, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-665, 331],
      "palavra_aleatoria_do_dia.txt": [-90, 211],
      "explorer: /things_i_like": [653, -292]
    },
    rot: {
      "hey.txt": -1,
      "palavra_aleatoria_do_dia.txt": 9.2,
      "explorer: /things_i_like": -8.2
    } },
    { t: 64.348, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-669, 358],
      "palavra_aleatoria_do_dia.txt": [-128, 189],
      "explorer: /things_i_like": [699, -306],
      "about_the_webmaster.txt": [0, 0],
      "som.exe": [-963, -153]
    },
    rot: {
      "hey.txt": 1.2,
      "palavra_aleatoria_do_dia.txt": 7.9,
      "explorer: /things_i_like": -9.1
    } },
    { t: 64.817, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-722, 414],
      "palavra_aleatoria_do_dia.txt": [-186, 118],
      "explorer: /things_i_like": [819, -314]
    },
    rot: {
      "hey.txt": 5.8,
      "palavra_aleatoria_do_dia.txt": 3.2,
      "explorer: /things_i_like": -9
    } },
    { t: 65.469, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-851, 438],
      "palavra_aleatoria_do_dia.txt": [-159, 18],
      "explorer: /things_i_like": [935, -269]
    },
    rot: {
      "hey.txt": 8,
      "palavra_aleatoria_do_dia.txt": -3.3,
      "explorer: /things_i_like": -4.7
    } },
    { t: 66.121, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-953, 397],
      "palavra_aleatoria_do_dia.txt": [-52, -37],
      "explorer: /things_i_like": [945, -206]
    },
    rot: {
      "hey.txt": 5.2,
      "palavra_aleatoria_do_dia.txt": -6.3,
      "explorer: /things_i_like": 1.1
    } },
    { t: 66.773, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-969, 330],
      "palavra_aleatoria_do_dia.txt": [47, -34],
      "explorer: /things_i_like": [875, -175]
    },
    rot: {
      "hey.txt": 0.5,
      "palavra_aleatoria_do_dia.txt": -4.9,
      "explorer: /things_i_like": 4.3
    } },
    { t: 67.425, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-912, 286],
      "palavra_aleatoria_do_dia.txt": [78, -4],
      "explorer: /things_i_like": [801, -193]
    },
    rot: {
      "hey.txt": -2.4,
      "palavra_aleatoria_do_dia.txt": -1.4,
      "explorer: /things_i_like": 3.8
    } },
    { t: 68.076, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-845, 283],
      "palavra_aleatoria_do_dia.txt": [45, 10],
      "explorer: /things_i_like": [781, -236]
    },
    rot: {
      "hey.txt": -2.3,
      "palavra_aleatoria_do_dia.txt": 0.9,
      "explorer: /things_i_like": 1.3
    } },
    { t: 68.728, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-824, 300],
      "palavra_aleatoria_do_dia.txt": [5, -9],
      "explorer: /things_i_like": [813, -267]
    },
    rot: {
      "hey.txt": -0.5,
      "palavra_aleatoria_do_dia.txt": 0.6,
      "explorer: /things_i_like": -0.1
    } },
    { t: 69, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-830, 305],
      "palavra_aleatoria_do_dia.txt": [0, -24],
      "explorer: /things_i_like": [830, -270]
    },
    rot: {
      "hey.txt": 0,
      "palavra_aleatoria_do_dia.txt": 0,
      "explorer: /things_i_like": 0
    } },
    { t: 70, ease: "glide", easeRot: "glide",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, 62]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 0
    } },
    { t: 74, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-830, -515],
      "explorer: /things_i_like": [830, -1090],
      "palavra_aleatoria_do_dia.txt": [0, 62]
    },
    rot: {
      "hey.txt": 0,
      "explorer: /things_i_like": 0,
      "palavra_aleatoria_do_dia.txt": 0
    } },
    { t: 75.247, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [169, 158]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 29
    } },
    { t: 76.551, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [320, 233]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 47.7
    } },
    { t: 77.854, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [422, 262]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 53.9
    } },
    { t: 79.158, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [460, 237]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 59.4
    } },
    { t: 80.462, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [428, 166]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 76.8
    } },
    { t: 81.765, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [331, 67]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 106.6
    } },
    { t: 83.069, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [183, -34]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 137
    } },
    { t: 84.373, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [8, -109]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 155.6
    } },
    { t: 85.676, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-169, -138]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 161.9
    } },
    { t: 86.98, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-320, -113]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 167.4
    } },
    { t: 88.284, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-422, -42]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 184.8
    } },
    { t: 89.588, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-460, 57]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 214.6
    } },
    { t: 90.891, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-428, 158]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 245
    } },
    { t: 92.195, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-331, 233]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 263.6
    } },
    { t: 93.499, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-183, 262]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 269.9
    } },
    { t: 94.802, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-8, 237]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 275.4
    } },
    { t: 96.106, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [169, 166]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 292.8
    } },
    { t: 97.41, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [320, 67]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 322.6
    } },
    { t: 98.713, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [422, -34]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 353
    } },
    { t: 100.017, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [460, -109]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 371.6
    } },
    { t: 101.321, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [428, -138]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 377.9
    } },
    { t: 102.625, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [331, -113]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 383.4
    } },
    { t: 103.928, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [183, -42]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 400.8
    } },
    { t: 105.232, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [8, 57]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 430.6
    } },
    { t: 106.536, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-169, 158]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 461
    } },
    { t: 107.839, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-320, 233]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 479.6
    } },
    { t: 109.143, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-422, 262]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 485.9
    } },
    { t: 110.447, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-460, 237]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 491.4
    } },
    { t: 111.75, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-428, 166]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 508.8
    } },
    { t: 113.054, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-331, 67]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 538.6
    } },
    { t: 114.358, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-183, -34]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 569
    } },
    { t: 115.662, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-8, -109]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 587.7
    } },
    { t: 116.965, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [169, -138]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 593.9
    } },
    { t: 118.269, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [320, -113]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 599.4
    } },
    { t: 119.573, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [422, -42]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 616.8
    } },
    { t: 120.876, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [460, 57]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 646.6
    } },
    { t: 122.18, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [428, 158]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 677
    } },
    { t: 123.484, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [331, 233]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 695.6
    } },
    { t: 124.787, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [183, 262]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 701.9
    } },
    { t: 126.091, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [8, 237]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 707.4
    } },
    { t: 127.395, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-169, 166]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 724.8
    } },
    { t: 128.699, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-320, 67]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 754.6
    } },
    { t: 130.002, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-422, -34]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 785
    } },
    { t: 131.306, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-460, -109]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 803.6
    } },
    { t: 132.61, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-428, -138]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 809.9
    } },
    { t: 133.913, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-331, -113]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 815.4
    } },
    { t: 135.217, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-183, -42]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 832.8
    } },
    { t: 136.521, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-8, 57]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 862.6
    } },
    { t: 137.824, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [169, 158]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 893
    } },
    { t: 139.128, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [320, 233]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 911.6
    } },
    { t: 140.432, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [422, 262]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 917.9
    } },
    { t: 141.736, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [460, 237]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 923.4
    } },
    { t: 143.039, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [409, 161]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 939.4
    } },
    { t: 144.343, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [275, 66]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 957.8
    } },
    { t: 145.647, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [129, -6]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 976.2
    } },
    { t: 146.95, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [5, -37]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 994.6
    } },
    { t: 148.254, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-77, -29]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1013
    } },
    { t: 149.558, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-106, 4]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1031.4
    } },
    { t: 150.861, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-87, 41]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1049.8
    } },
    { t: 152.165, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-37, 62]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1068.2
    } },
    { t: 153, ease: "glide", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, 62]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1080
    } },
    { t: 153.469, ease: "drift", easeRot: "drift",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, 76]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1080
    } },
    { t: 154.121, ease: "drift", easeRot: "drift",
    pos: {
      "palavra_aleatoria_do_dia.txt": [32, 90]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1087
    } },
    { t: 154.773, ease: "drift", easeRot: "drift",
    pos: {
      "palavra_aleatoria_do_dia.txt": [32, 103]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1087
    } },
    { t: 155.424, ease: "drift", easeRot: "drift",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-26, 117]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1075
    } },
    { t: 156.076, ease: "drift", easeRot: "drift",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-26, 131]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1075
    } },
    { t: 156.728, ease: "drift", easeRot: "drift",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, 145]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1080
    } },
    { t: 157.38, ease: "drift", easeRot: "drift",
    pos: {
      "palavra_aleatoria_do_dia.txt": [30, 159]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1086
    } },
    { t: 158.032, ease: "drift", easeRot: "drift",
    pos: {
      "palavra_aleatoria_do_dia.txt": [30, 173]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1086
    } },
    { t: 158.684, ease: "drift", easeRot: "drift",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-24, 186]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1076
    } },
    { t: 159.336, ease: "drift", easeRot: "drift",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-24, 200]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1076
    } },
    { t: 159.987, ease: "drift", easeRot: "drift",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, 214]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1080
    } },
    { t: 160.639, ease: "drift", easeRot: "drift",
    pos: {
      "palavra_aleatoria_do_dia.txt": [26, 228]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1085
    } },
    { t: 161.291, ease: "drift", easeRot: "drift",
    pos: {
      "palavra_aleatoria_do_dia.txt": [-28, 242]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1074
    } },
    { t: 161.943, ease: "drift", easeRot: "drift",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, 256]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1080
    } },
    { t: 162, ease: "linear", easeRot: "drift",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, 256]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1080
    } },
    { t: 171, ease: "linear", easeRot: "linear",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, 456],
      "links/winamp.html": [0, 0],
      "links/link-de-tudo-que-pode-imaginar.html": [0, 0],
      "hey.txt": [-830, -515],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [0, 0],
      "explorer: /things_i_like": [830, -1090],
      "links/queimadas.html": [0, 0],
      "about_the_webmaster.txt": [0, 0]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1080,
      "links/winamp.html": 0,
      "links/link-de-tudo-que-pode-imaginar.html": 0,
      "hey.txt": 0,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 0,
      "explorer: /things_i_like": 0,
      "links/queimadas.html": 0,
      "about_the_webmaster.txt": 0
    } },
    { t: 172.304, ease: "drift", easeRot: "drift",
    pos: {
      "links/winamp.html": [-628, -572],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -112],
      "hey.txt": [-675, 115],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -79],
      "palavra_aleatoria_do_dia.txt": [0, 26],
      "explorer: /things_i_like": [625, -610],
      "links/queimadas.html": [1002, -650],
      "about_the_webmaster.txt": [875, -1429]
    },
    rot: {
      "links/winamp.html": 5.7,
      "links/link-de-tudo-que-pode-imaginar.html": 8,
      "hey.txt": 5.7,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 0,
      "palavra_aleatoria_do_dia.txt": 1074.3,
      "explorer: /things_i_like": -8,
      "links/queimadas.html": -5.7,
      "about_the_webmaster.txt": -0
    } },
    { t: 173.024, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, -519],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -92],
      "hey.txt": [-675, 90],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -134],
      "palavra_aleatoria_do_dia.txt": [0, -28],
      "explorer: /things_i_like": [625, -630],
      "links/queimadas.html": [1002, -625],
      "about_the_webmaster.txt": [875, -1374]
    },
    rot: {
      "links/winamp.html": 8,
      "links/link-de-tudo-que-pode-imaginar.html": 5.2,
      "hey.txt": -0.7,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": -6.1,
      "palavra_aleatoria_do_dia.txt": 1072,
      "explorer: /things_i_like": -5.2,
      "links/queimadas.html": 0.7,
      "about_the_webmaster.txt": 6.1
    } },
    { t: 174.328, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, -527],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -167],
      "hey.txt": [-675, -8],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -198],
      "palavra_aleatoria_do_dia.txt": [0, -20],
      "explorer: /things_i_like": [625, -555],
      "links/queimadas.html": [1002, -527],
      "about_the_webmaster.txt": [875, -1310]
    },
    rot: {
      "links/winamp.html": -0.7,
      "links/link-de-tudo-que-pode-imaginar.html": -6.1,
      "hey.txt": -8,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": -5.2,
      "palavra_aleatoria_do_dia.txt": 1080.7,
      "explorer: /things_i_like": 6.1,
      "links/queimadas.html": 8,
      "about_the_webmaster.txt": 5.2
    } },
    { t: 175.632, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, -625],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -231],
      "hey.txt": [-675, 0],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -123],
      "palavra_aleatoria_do_dia.txt": [0, 79],
      "explorer: /things_i_like": [625, -491],
      "links/queimadas.html": [1002, -535],
      "about_the_webmaster.txt": [875, -1385]
    },
    rot: {
      "links/winamp.html": -8,
      "links/link-de-tudo-que-pode-imaginar.html": -5.2,
      "hey.txt": 0.7,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 6.1,
      "palavra_aleatoria_do_dia.txt": 1088,
      "explorer: /things_i_like": 5.2,
      "links/queimadas.html": -0.7,
      "about_the_webmaster.txt": -6.1
    } },
    { t: 176.935, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, -617],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -156],
      "hey.txt": [-675, 98],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -59],
      "palavra_aleatoria_do_dia.txt": [0, 71],
      "explorer: /things_i_like": [625, -566],
      "links/queimadas.html": [1002, -633],
      "about_the_webmaster.txt": [875, -1449]
    },
    rot: {
      "links/winamp.html": 0.7,
      "links/link-de-tudo-que-pode-imaginar.html": 6.1,
      "hey.txt": 8,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 5.2,
      "palavra_aleatoria_do_dia.txt": 1079.3,
      "explorer: /things_i_like": -6.1,
      "links/queimadas.html": -8,
      "about_the_webmaster.txt": -5.2
    } },
    { t: 178.239, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, -519],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -92],
      "hey.txt": [-675, 90],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -134],
      "palavra_aleatoria_do_dia.txt": [0, -28],
      "explorer: /things_i_like": [625, -630],
      "links/queimadas.html": [1002, -625],
      "about_the_webmaster.txt": [875, -1374]
    },
    rot: {
      "links/winamp.html": 8,
      "links/link-de-tudo-que-pode-imaginar.html": 5.2,
      "hey.txt": -0.7,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": -6.1,
      "palavra_aleatoria_do_dia.txt": 1072,
      "explorer: /things_i_like": -5.2,
      "links/queimadas.html": 0.7,
      "about_the_webmaster.txt": 6.1
    } },
    { t: 179.543, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, -527],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -167],
      "hey.txt": [-675, -8],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -198],
      "palavra_aleatoria_do_dia.txt": [0, -20],
      "explorer: /things_i_like": [625, -555],
      "links/queimadas.html": [1002, -527],
      "about_the_webmaster.txt": [875, -1310]
    },
    rot: {
      "links/winamp.html": -0.7,
      "links/link-de-tudo-que-pode-imaginar.html": -6.1,
      "hey.txt": -8,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": -5.2,
      "palavra_aleatoria_do_dia.txt": 1080.7,
      "explorer: /things_i_like": 6.1,
      "links/queimadas.html": 8,
      "about_the_webmaster.txt": 5.2
    } },
    { t: 180.847, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, -625],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -231],
      "hey.txt": [-675, 0],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -123],
      "palavra_aleatoria_do_dia.txt": [0, 79],
      "explorer: /things_i_like": [625, -491],
      "links/queimadas.html": [1002, -535],
      "about_the_webmaster.txt": [875, -1385]
    },
    rot: {
      "links/winamp.html": -8,
      "links/link-de-tudo-que-pode-imaginar.html": -5.2,
      "hey.txt": 0.7,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 6.1,
      "palavra_aleatoria_do_dia.txt": 1088,
      "explorer: /things_i_like": 5.2,
      "links/queimadas.html": -0.7,
      "about_the_webmaster.txt": -6.1
    } },
    { t: 182.15, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, -617],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -156],
      "hey.txt": [-675, 98],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -59],
      "palavra_aleatoria_do_dia.txt": [0, 71],
      "explorer: /things_i_like": [625, -566],
      "links/queimadas.html": [1002, -633],
      "about_the_webmaster.txt": [875, -1449]
    },
    rot: {
      "links/winamp.html": 0.7,
      "links/link-de-tudo-que-pode-imaginar.html": 6.1,
      "hey.txt": 8,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 5.2,
      "palavra_aleatoria_do_dia.txt": 1079.3,
      "explorer: /things_i_like": -6.1,
      "links/queimadas.html": -8,
      "about_the_webmaster.txt": -5.2
    } },
    { t: 183.454, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, -519],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -92],
      "hey.txt": [-675, 90],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -134],
      "palavra_aleatoria_do_dia.txt": [0, -28],
      "explorer: /things_i_like": [625, -630],
      "links/queimadas.html": [1002, -625],
      "about_the_webmaster.txt": [875, -1374]
    },
    rot: {
      "links/winamp.html": 8,
      "links/link-de-tudo-que-pode-imaginar.html": 5.2,
      "hey.txt": -0.7,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": -6.1,
      "palavra_aleatoria_do_dia.txt": 1072,
      "explorer: /things_i_like": -5.2,
      "links/queimadas.html": 0.7,
      "about_the_webmaster.txt": 6.1
    } },
    { t: 184.758, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, -527],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -167],
      "hey.txt": [-675, -8],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -198],
      "palavra_aleatoria_do_dia.txt": [0, -20],
      "explorer: /things_i_like": [625, -555],
      "links/queimadas.html": [1002, -527],
      "about_the_webmaster.txt": [875, -1310]
    },
    rot: {
      "links/winamp.html": -0.7,
      "links/link-de-tudo-que-pode-imaginar.html": -6.1,
      "hey.txt": -8,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": -5.2,
      "palavra_aleatoria_do_dia.txt": 1080.7,
      "explorer: /things_i_like": 6.1,
      "links/queimadas.html": 8,
      "about_the_webmaster.txt": 5.2
    } },
    { t: 186.061, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, -625],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -231],
      "hey.txt": [-675, 0],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -123],
      "palavra_aleatoria_do_dia.txt": [0, 79],
      "explorer: /things_i_like": [625, -491],
      "links/queimadas.html": [1002, -535],
      "about_the_webmaster.txt": [875, -1385]
    },
    rot: {
      "links/winamp.html": -8,
      "links/link-de-tudo-que-pode-imaginar.html": -5.2,
      "hey.txt": 0.7,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 6.1,
      "palavra_aleatoria_do_dia.txt": 1088,
      "explorer: /things_i_like": 5.2,
      "links/queimadas.html": -0.7,
      "about_the_webmaster.txt": -6.1
    } },
    { t: 187.365, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, -617],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -156],
      "hey.txt": [-675, 98],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -59],
      "palavra_aleatoria_do_dia.txt": [0, 71],
      "explorer: /things_i_like": [625, -566],
      "links/queimadas.html": [1002, -633],
      "about_the_webmaster.txt": [875, -1449]
    },
    rot: {
      "links/winamp.html": 0.7,
      "links/link-de-tudo-que-pode-imaginar.html": 6.1,
      "hey.txt": 8,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 5.2,
      "palavra_aleatoria_do_dia.txt": 1079.3,
      "explorer: /things_i_like": -6.1,
      "links/queimadas.html": -8,
      "about_the_webmaster.txt": -5.2
    } },
    { t: 188.669, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, -519],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -92],
      "hey.txt": [-675, 90],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -134],
      "palavra_aleatoria_do_dia.txt": [0, -28],
      "explorer: /things_i_like": [625, -630],
      "links/queimadas.html": [1002, -625],
      "about_the_webmaster.txt": [875, -1374]
    },
    rot: {
      "links/winamp.html": 8,
      "links/link-de-tudo-que-pode-imaginar.html": 5.2,
      "hey.txt": -0.7,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": -6.1,
      "palavra_aleatoria_do_dia.txt": 1072,
      "explorer: /things_i_like": -5.2,
      "links/queimadas.html": 0.7,
      "about_the_webmaster.txt": 6.1
    } },
    { t: 189.972, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, -527],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -167],
      "hey.txt": [-675, -8],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -198],
      "palavra_aleatoria_do_dia.txt": [0, -20],
      "explorer: /things_i_like": [625, -555],
      "links/queimadas.html": [1002, -527],
      "about_the_webmaster.txt": [875, -1310]
    },
    rot: {
      "links/winamp.html": -0.7,
      "links/link-de-tudo-que-pode-imaginar.html": -6.1,
      "hey.txt": -8,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": -5.2,
      "palavra_aleatoria_do_dia.txt": 1080.7,
      "explorer: /things_i_like": 6.1,
      "links/queimadas.html": 8,
      "about_the_webmaster.txt": 5.2
    } },
    { t: 190, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, -529],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -170],
      "hey.txt": [-675, -10],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -198],
      "palavra_aleatoria_do_dia.txt": [0, -18],
      "explorer: /things_i_like": [625, -552],
      "links/queimadas.html": [1002, -525],
      "about_the_webmaster.txt": [875, -1310]
    },
    rot: {
      "links/winamp.html": -0.9,
      "links/link-de-tudo-que-pode-imaginar.html": -6.3,
      "hey.txt": -7.9,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": -5,
      "palavra_aleatoria_do_dia.txt": 1080.9,
      "explorer: /things_i_like": 6.3,
      "links/queimadas.html": 7.9,
      "about_the_webmaster.txt": 5
    } },
    { t: 191, ease: "glide", easeRot: "swing",
    pos: {
      "links/winamp.html": [-628, -608],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -229],
      "hey.txt": [-675, -15],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -146],
      "palavra_aleatoria_do_dia.txt": [0, 61],
      "explorer: /things_i_like": [625, -493],
      "links/queimadas.html": [1002, -520],
      "about_the_webmaster.txt": [875, -1362]
    },
    rot: {
      "links/winamp.html": 352.2,
      "links/link-de-tudo-que-pode-imaginar.html": 353.1,
      "hey.txt": 358,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 364.1,
      "palavra_aleatoria_do_dia.txt": 1447.8,
      "explorer: /things_i_like": 366.9,
      "links/queimadas.html": 362,
      "about_the_webmaster.txt": 355.9
    } },
    { t: 191.276, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, -625],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -231],
      "hey.txt": [-675, 0],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -123],
      "palavra_aleatoria_do_dia.txt": [0, 79],
      "explorer: /things_i_like": [625, -491],
      "links/queimadas.html": [1002, -535],
      "about_the_webmaster.txt": [875, -1385]
    },
    rot: {
      "links/winamp.html": 352,
      "links/link-de-tudo-que-pode-imaginar.html": 354.8,
      "hey.txt": 360.7,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 366.1,
      "palavra_aleatoria_do_dia.txt": 1448,
      "explorer: /things_i_like": 365.2,
      "links/queimadas.html": 359.3,
      "about_the_webmaster.txt": 353.9
    } },
    { t: 192.58, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, -617],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -156],
      "hey.txt": [-675, 98],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -59],
      "palavra_aleatoria_do_dia.txt": [0, 71],
      "explorer: /things_i_like": [625, -566],
      "links/queimadas.html": [1002, -633],
      "about_the_webmaster.txt": [875, -1449]
    },
    rot: {
      "links/winamp.html": 360.7,
      "links/link-de-tudo-que-pode-imaginar.html": 366.1,
      "hey.txt": 368,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 365.2,
      "palavra_aleatoria_do_dia.txt": 1439.3,
      "explorer: /things_i_like": 353.9,
      "links/queimadas.html": 352,
      "about_the_webmaster.txt": 354.8
    } },
    { t: 193.884, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, -519],
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -92],
      "hey.txt": [-675, 90],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -134],
      "palavra_aleatoria_do_dia.txt": [0, -28],
      "explorer: /things_i_like": [625, -630],
      "links/queimadas.html": [1002, -625],
      "about_the_webmaster.txt": [875, -1374]
    },
    rot: {
      "links/winamp.html": 368,
      "links/link-de-tudo-que-pode-imaginar.html": 365.2,
      "hey.txt": 359.3,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 353.9,
      "palavra_aleatoria_do_dia.txt": 1432,
      "explorer: /things_i_like": 354.8,
      "links/queimadas.html": 360.7,
      "about_the_webmaster.txt": 366.1
    } },
    { t: 195, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, -516]
    },
    rot: {
      "links/winamp.html": 361.1
    } },
    { t: 195.187, ease: "glide", easeRot: "glide",
    pos: {
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -167],
      "hey.txt": [-675, -8],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -198],
      "palavra_aleatoria_do_dia.txt": [0, -20],
      "explorer: /things_i_like": [625, -555],
      "links/queimadas.html": [1002, -527],
      "about_the_webmaster.txt": [875, -1310]
    },
    rot: {
      "links/link-de-tudo-que-pode-imaginar.html": 353.9,
      "hey.txt": 352,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 354.8,
      "palavra_aleatoria_do_dia.txt": 1440.7,
      "explorer: /things_i_like": 366.1,
      "links/queimadas.html": 368,
      "about_the_webmaster.txt": 365.2
    } },
    { t: 196.491, ease: "glide", easeRot: "glide",
    pos: {
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -231],
      "hey.txt": [-675, 0],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -123],
      "palavra_aleatoria_do_dia.txt": [0, 79],
      "explorer: /things_i_like": [625, -491],
      "links/queimadas.html": [1002, -535],
      "about_the_webmaster.txt": [875, -1385]
    },
    rot: {
      "links/link-de-tudo-que-pode-imaginar.html": 354.8,
      "hey.txt": 360.7,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 366.1,
      "palavra_aleatoria_do_dia.txt": 1448,
      "explorer: /things_i_like": 365.2,
      "links/queimadas.html": 359.3,
      "about_the_webmaster.txt": 353.9
    } },
    { t: 197.795, ease: "glide", easeRot: "glide",
    pos: {
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -156],
      "hey.txt": [-675, 98],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -59],
      "palavra_aleatoria_do_dia.txt": [0, 71],
      "explorer: /things_i_like": [625, -566],
      "links/queimadas.html": [1002, -633],
      "about_the_webmaster.txt": [875, -1449]
    },
    rot: {
      "links/link-de-tudo-que-pode-imaginar.html": 366.1,
      "hey.txt": 368,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 365.2,
      "palavra_aleatoria_do_dia.txt": 1439.3,
      "explorer: /things_i_like": 353.9,
      "links/queimadas.html": 352,
      "about_the_webmaster.txt": 354.8
    } },
    { t: 199.098, ease: "glide", easeRot: "glide",
    pos: {
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -92],
      "hey.txt": [-675, 90],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -134],
      "palavra_aleatoria_do_dia.txt": [0, -28],
      "explorer: /things_i_like": [625, -630],
      "links/queimadas.html": [1002, -625],
      "about_the_webmaster.txt": [875, -1374]
    },
    rot: {
      "links/link-de-tudo-que-pode-imaginar.html": 365.2,
      "hey.txt": 359.3,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 353.9,
      "palavra_aleatoria_do_dia.txt": 1432,
      "explorer: /things_i_like": 354.8,
      "links/queimadas.html": 360.7,
      "about_the_webmaster.txt": 366.1
    } },
    { t: 199.563, ease: "glide", easeRot: "glide",
    pos: {
      "links/link-de-tudo-que-pode-imaginar.html": [-926, -105]
    },
    rot: {
      "links/link-de-tudo-que-pode-imaginar.html": 361.1
    } },
    { t: 200.215, ease: "glide", easeRot: "glide",
    pos: {
      "links/winamp.html": [-628, 791]
    },
    rot: {
      "links/winamp.html": 342
    } },
    { t: 200.402, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-675, -8],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -198],
      "palavra_aleatoria_do_dia.txt": [0, -20],
      "explorer: /things_i_like": [625, -555],
      "links/queimadas.html": [1002, -527],
      "about_the_webmaster.txt": [875, -1310]
    },
    rot: {
      "hey.txt": 352,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 354.8,
      "palavra_aleatoria_do_dia.txt": 1440.7,
      "explorer: /things_i_like": 366.1,
      "links/queimadas.html": 368,
      "about_the_webmaster.txt": 365.2
    } },
    { t: 201.706, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-675, 0],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -123],
      "palavra_aleatoria_do_dia.txt": [0, 79],
      "explorer: /things_i_like": [625, -491],
      "links/queimadas.html": [1002, -535],
      "about_the_webmaster.txt": [875, -1385]
    },
    rot: {
      "hey.txt": 360.7,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 366.1,
      "palavra_aleatoria_do_dia.txt": 1448,
      "explorer: /things_i_like": 365.2,
      "links/queimadas.html": 359.3,
      "about_the_webmaster.txt": 353.9
    } },
    { t: 203.009, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-675, 98],
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -59],
      "palavra_aleatoria_do_dia.txt": [0, 71],
      "explorer: /things_i_like": [625, -566],
      "links/queimadas.html": [1002, -633],
      "about_the_webmaster.txt": [875, -1449]
    },
    rot: {
      "hey.txt": 368,
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 365.2,
      "palavra_aleatoria_do_dia.txt": 1439.3,
      "explorer: /things_i_like": 353.9,
      "links/queimadas.html": 352,
      "about_the_webmaster.txt": 354.8
    } },
    { t: 204.126, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-675, 101]
    },
    rot: {
      "hey.txt": 361.1
    } },
    { t: 204.313, ease: "glide", easeRot: "glide",
    pos: {
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -134],
      "palavra_aleatoria_do_dia.txt": [0, -28],
      "explorer: /things_i_like": [625, -630],
      "links/queimadas.html": [1002, -625],
      "about_the_webmaster.txt": [875, -1374]
    },
    rot: {
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 353.9,
      "palavra_aleatoria_do_dia.txt": 1432,
      "explorer: /things_i_like": 354.8,
      "links/queimadas.html": 360.7,
      "about_the_webmaster.txt": 366.1
    } },
    { t: 204.778, ease: "glide", easeRot: "glide",
    pos: {
      "links/link-de-tudo-que-pode-imaginar.html": [-926, 773]
    },
    rot: {
      "links/link-de-tudo-que-pode-imaginar.html": 378
    } },
    { t: 205.617, ease: "glide", easeRot: "glide",
    pos: {
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -198],
      "palavra_aleatoria_do_dia.txt": [0, -20],
      "explorer: /things_i_like": [625, -555],
      "links/queimadas.html": [1002, -527],
      "about_the_webmaster.txt": [875, -1310]
    },
    rot: {
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 354.8,
      "palavra_aleatoria_do_dia.txt": 1440.7,
      "explorer: /things_i_like": 366.1,
      "links/queimadas.html": 368,
      "about_the_webmaster.txt": 365.2
    } },
    { t: 206.921, ease: "glide", easeRot: "glide",
    pos: {
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -123],
      "palavra_aleatoria_do_dia.txt": [0, 79],
      "explorer: /things_i_like": [625, -491],
      "links/queimadas.html": [1002, -535],
      "about_the_webmaster.txt": [875, -1385]
    },
    rot: {
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 366.1,
      "palavra_aleatoria_do_dia.txt": 1448,
      "explorer: /things_i_like": 365.2,
      "links/queimadas.html": 359.3,
      "about_the_webmaster.txt": 353.9
    } },
    { t: 208.224, ease: "glide", easeRot: "glide",
    pos: {
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -59],
      "palavra_aleatoria_do_dia.txt": [0, 71],
      "explorer: /things_i_like": [625, -566],
      "links/queimadas.html": [1002, -633],
      "about_the_webmaster.txt": [875, -1449]
    },
    rot: {
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 365.2,
      "palavra_aleatoria_do_dia.txt": 1439.3,
      "explorer: /things_i_like": 353.9,
      "links/queimadas.html": 352,
      "about_the_webmaster.txt": 354.8
    } },
    { t: 208.689, ease: "glide", easeRot: "glide",
    pos: {
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, -72]
    },
    rot: {
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 361.1
    } },
    { t: 209.341, ease: "glide", easeRot: "glide",
    pos: {
      "hey.txt": [-675, 1679]
    },
    rot: {
      "hey.txt": 342
    } },
    { t: 209.528, ease: "glide", easeRot: "glide",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, -28],
      "explorer: /things_i_like": [625, -630],
      "links/queimadas.html": [1002, -625],
      "about_the_webmaster.txt": [875, -1374]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1432,
      "explorer: /things_i_like": 354.8,
      "links/queimadas.html": 360.7,
      "about_the_webmaster.txt": 366.1
    } },
    { t: 210.832, ease: "glide", easeRot: "glide",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, -20],
      "explorer: /things_i_like": [625, -555],
      "links/queimadas.html": [1002, -527],
      "about_the_webmaster.txt": [875, -1310]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1440.7,
      "explorer: /things_i_like": 366.1,
      "links/queimadas.html": 368,
      "about_the_webmaster.txt": 365.2
    } },
    { t: 212.135, ease: "glide", easeRot: "glide",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, 79],
      "explorer: /things_i_like": [625, -491],
      "links/queimadas.html": [1002, -535],
      "about_the_webmaster.txt": [875, -1385]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1448,
      "explorer: /things_i_like": 365.2,
      "links/queimadas.html": 359.3,
      "about_the_webmaster.txt": 353.9
    } },
    { t: 213.252, ease: "glide", easeRot: "glide",
    pos: {
      "explorer: /things_i_like": [625, -551]
    },
    rot: {
      "explorer: /things_i_like": 355.2
    } },
    { t: 213.439, ease: "glide", easeRot: "glide",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, 71],
      "links/queimadas.html": [1002, -633],
      "about_the_webmaster.txt": [875, -1449]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1439.3,
      "links/queimadas.html": 352,
      "about_the_webmaster.txt": 354.8
    } },
    { t: 213.904, ease: "glide", easeRot: "glide",
    pos: {
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": [-902, 791]
    },
    rot: {
      "leitura/book-por-que-crianca-cozinha-na-polenta.html": 378
    } },
    { t: 214.743, ease: "glide", easeRot: "glide",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, -28],
      "links/queimadas.html": [1002, -625],
      "about_the_webmaster.txt": [875, -1374]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1432,
      "links/queimadas.html": 360.7,
      "about_the_webmaster.txt": 366.1
    } },
    { t: 216.046, ease: "glide", easeRot: "glide",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, -20],
      "links/queimadas.html": [1002, -527],
      "about_the_webmaster.txt": [875, -1310]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1440.7,
      "links/queimadas.html": 368,
      "about_the_webmaster.txt": 365.2
    } },
    { t: 217.35, ease: "glide", easeRot: "glide",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, 79],
      "links/queimadas.html": [1002, -535],
      "about_the_webmaster.txt": [875, -1385]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1448,
      "links/queimadas.html": 359.3,
      "about_the_webmaster.txt": 353.9
    } },
    { t: 217.815, ease: "glide", easeRot: "glide",
    pos: {
      "links/queimadas.html": [1002, -570]
    },
    rot: {
      "links/queimadas.html": 355.2
    } },
    { t: 218.467, ease: "glide", easeRot: "glide",
    pos: {
      "explorer: /things_i_like": [625, 1020]
    },
    rot: {
      "explorer: /things_i_like": 378
    } },
    { t: 218.654, ease: "glide", easeRot: "glide",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, 71],
      "about_the_webmaster.txt": [875, -1449]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1439.3,
      "about_the_webmaster.txt": 354.8
    } },
    { t: 219.958, ease: "glide", easeRot: "glide",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, -28],
      "about_the_webmaster.txt": [875, -1374]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1432,
      "about_the_webmaster.txt": 366.1
    } },
    { t: 221.261, ease: "glide", easeRot: "glide",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, -20],
      "about_the_webmaster.txt": [875, -1310]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1440.7,
      "about_the_webmaster.txt": 365.2
    } },
    { t: 222.378, ease: "glide", easeRot: "glide",
    pos: {
      "about_the_webmaster.txt": [875, -1370]
    },
    rot: {
      "about_the_webmaster.txt": 355.2
    } },
    { t: 222.565, ease: "glide", easeRot: "glide",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, 79]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1448
    } },
    { t: 223.03, ease: "glide", easeRot: "glide",
    pos: {
      "links/queimadas.html": [1002, 376]
    },
    rot: {
      "links/queimadas.html": 342
    } },
    { t: 223.869, ease: "glide", easeRot: "glide",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, 71]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1439.3
    } },
    { t: 225.172, ease: "glide", easeRot: "glide",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, -28]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1432
    } },
    { t: 226.476, ease: "glide", easeRot: "glide",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, -20]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1440.7
    } },
    { t: 226.941, ease: "glide", easeRot: "glide",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, 16]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1444.8
    } },
    { t: 227.593, ease: "glide", easeRot: "glide",
    pos: {
      "about_the_webmaster.txt": [875, -129]
    },
    rot: {
      "about_the_webmaster.txt": 378
    } },
    { t: 232.155, ease: "glide", easeRot: "glide",
    pos: {
      "palavra_aleatoria_do_dia.txt": [0, 1287]
    },
    rot: {
      "palavra_aleatoria_do_dia.txt": 1422
    } }
  ]
};
