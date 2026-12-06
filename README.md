# Chegamais

Site pessoal, sem propaganda e sem rastreio. HTML/CSS/JS puro, sem build.

## Como mexer
1. Abra o `content.js`. Edite o `SITE` (nome, bio, links) e a lista `POSTS`.
2. Sua foto vai em `assets/me.jpg`; as imagens dos posts em `assets/`.
3. Pra criar um post, copie um objeto do `POSTS`, dê um `slug` único e preencha os campos.

## Ver no computador
Rode `python3 -m http.server` na pasta e abra http://localhost:8000.
(Abrir o `index.html` com dois cliques quase funciona, mas o `file://` bloqueia a busca
de rádios e a palavra do dia.)

## Publicar no GitHub Pages
1. Crie um repositório no GitHub (pra `https://USUARIO.github.io`, o nome tem que ser exatamente `USUARIO.github.io`).
2. Suba os arquivos (ou `git add . && git commit -m "primeira versão" && git push`).
3. No repositório: **Settings > Pages > Build and deployment > Deploy from a branch > main / (root) > Save**.
4. Espere um minuto e o site está no ar.

## Filtros
- Os botões de categoria saem do campo `category` de cada post; a segunda fileira sai do `subcategory` (opcional).
- A fileira "quando" (ano, mês, ordem) sai do campo `date` de cada post (formato `AAAA-MM-DD`).

## Galerias de foto
Dois formatos, os dois usam a mesma classe `shots`:
- `<div class="shots stack">` — fotos empilhadas, uma embaixo da outra, pra rolar a página.
  Foto em pé é limitada a 80% da altura da tela pra caber inteira.
- `<div class="shots strip">` — fileira lateral, arrastando pro lado.

Cada foto é um `<a>` apontando pro arquivo grande, com um `<img>` dentro.
Sempre preencha o `alt` descrevendo a foto.

## Player (som.exe)
- Arquivos locais: jogue o áudio em `assets/` e liste em `content.js`, no `window.TRACKS`.
- Rádio: estações ao vivo do diretório Radio Browser (de graça, sem cadastro). Os botões de
  gênero saem do `window.RADIO_TAGS`; tem também busca e uma lista de favoritas (salva no navegador).
- Só aparecem estações em https, porque página https não toca áudio http.

## virtual insanity (cheat + coreografia)
- Digite `virtual insanity` na barra de busca: o clipe toca dentro da janela do **som.exe**, no
  formato original, e as outras janelas deslizam e giram no tempo do vídeo, feito os móveis do clipe.
  O fundo do site não muda. Esc sai.
- Digite `vi edit` pra abrir o editor de coreografia: arraste o scrub até o instante da música,
  posicione as janelas, tecle **C** pra gravar a pose, e no fim clique em **exportar** e cole o
  resultado por cima do `show-data.js`. Ele salva rascunho sozinho no navegador enquanto você monta.
- No editor, a **roda do mouse sobre uma janela gira ela** (shift = passo fino); "zerar giros" zera tudo.
- Se o mp4 não estiver na pasta, tudo roda num relógio interno — dá pra montar a dança antes do arquivo chegar.
- Cada pose tem duas suavizações independentes: `ease` pra posição e `easeRot` pro giro
  (as duas aceitam glide / drift / swing / snap / linear).
- Uma pose só precisa citar as janelas que ela muda. Quem **não** é citado continua indo até a
  próxima pose que cita aquela janela — então dá pra inserir poses pra uma janela sem congelar as
  outras. Pra uma janela ficar parada, cite o valor dela de novo.
- Arquivos: `show-data.js` (a dança), `show.js` (o motor), `show-editor.js` (só carrega no `vi edit`).

### Sobre o arquivo de vídeo
`assets/virtual-insanity-web.mp4` é H.264, 960x720, 30 MB, 234,7 s — é esse que o cheat lê.
Está abaixo do limite de 100 MB do GitHub e toca no Safari, coisa que o original em AV1 2880x2160 não fazia.
Foi gerado com:
`ffmpeg -i entrada.mp4 -vf scale=960:-2 -c:v libx264 -crf 23 -preset slow -movflags +faststart -c:a aac -b:a 128k saida.mp4`
Se um dia trocar o arquivo, acerte o `duration` do `show-data.js` junto (235 s), senão a coreografia desencontra.

## Cheats
Digite na barra de busca e aperte enter. `help` lista todos.
Pra criar um novo, edite o `cheats.js` — as instruções estão no comentário do topo do arquivo.
