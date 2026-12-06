/* ============================================================
   EDIT THIS FILE to make the site yours.
   - SITE: your name, bio, photo and social links (shown in the footer)
   - POSTS: one object per entry (optional "subcategory" adds a second filter row). Newest first is nicer, but they're
     sorted by date automatically.
   Categories are created automatically from the "category" field.
   ============================================================ */

window.SITE = {
  title: "",
  eyebrow: "chegaí",
  tagline: "Decidi criar um site onde ue possa\
   expressar meus interesses de maneira mais livre, onde outras pessoas possam explorar tópicos ecléticos, sem rastreamento, sem feed e sem propagandas",
  statuses: [
    "status: resolvendo algum pepino no meu carro",
    "status: reassistindo Seinfeld",
    "status: me jogando pro meio do mato sem destino",
    "status: largado na lama",
    "status: diboa na lagoa",
    "status: dando um mergulho",
    "status: suave na nave"
  ],
  name: "Nichmetsa",
  badges: ["Melhor apreciado quando bater uma curiosidade de explorar tópicos ecléticos."],
  photo: "assets/me.jpg",          // put your picture at assets/me.jpg
  bio: "Engenheiro mecânico formado na PUC-Rio, trabalha no ecossistema da saúde,\
   nas horas vagas gosta de explorar sua curiosidade e mostrar pras demais pessoas seus achados.",
  links: [
    { label: "LinkedIn",  url: "https://www.linkedin.com/in/nicholasmetsavaht/" },
    { label: "Instagram", url: "https://www.instagram.com/nichmetsa" },
    { label: "Letterboxd", url: "https://letterboxd.com/astemchin" }
    // add more: { label: "GitHub", url: "https://github.com/you" }
  ]
};

window.POSTS = [
 /* {
    slug: "seinfeld-episodes-i-rewatch",
    title: "Seinfeld: the episodes I rewatch",
    category: "TV",
    subcategory: "Sitcoms",
    date: "2026-11-10",
    emoji: "TV",
    image: "",                       // optional: "assets/ramen.jpg"
    summary: "A not-quite-ranked list of the episodes I could quote in my sleep.",
    body: `
      <p>Tell the story here. What do you order? Who do you bring? What makes it yours?</p>
      <h2>What to order</h2>
      <p>Be specific; specifics are what make a recommendation useful.</p>
    `,
    links: [{ label: "Google Maps", url: "https://maps.google.com" }]
  },
  {
    slug: "road-trip-playlist",
    title: "Road trip playlist: vaporwave & Nirvana",
    category: "Music",
    subcategory: "Playlists",
    date: "2026-10-28",
    emoji: "MP3",
    image: "",
    summary: "Where to sleep, eat and wander if you only have 48 hours.",
    body: `
      <h2>Day 1</h2>
      <p>Morning, afternoon, evening.</p>
      <h2>Day 2</h2>
      <p>The slower, more local day.</p>
    `,
    links: []
  },
  {
    slug: "my-67-beetle",
    title: "My '67 Beetle project",
    category: "Cars",
    subcategory: "Vintage",
    date: "2026-10-15",
    emoji: "car",
    image: "",
    summary: "What I built, why I built it, and what I'd do differently.",
    body: `<p>Describe the project, add photos, and link to the code or a demo below.</p>`,
    links: [{ label: "Source code", url: "https://github.com" }]
  },
  {
    slug: "movies-that-stuck-with-me",
    title: "Movies that stuck with me (Matrix, The Nice Guys…)",
    category: "Movies",
    subcategory: "Favorites",
    date: "2026-10-01",
    emoji: "film",
    image: "",
    summary: "Not a best-of list, just the ones I keep thinking about.",
    body: `<p>Pair this with your Letterboxd profile for the full list.</p>`,
    links: []
  },*/
  {
    slug: "link-de-tudo-que-pode-imaginar",
    title: "O único link que você precisa deixar salvo",
    category: "Links",
    subcategory: "Ferramentas",
    date: "2026-11-18",
    emoji: "=>",
    image: "",
    summary: "Te apresento ao Free Media Heck Yeah",
    body: `
      <ul>
        <li><a href="https://fmhy.net/">fmhy.net</a>: Imagina um site\
         que junta tudo que voce pode imaginar de entreterimento, filmes, séries, livros, software,\
          tudo em um único lugar. Poisé, essa é a proposta deste site, ele junta\
           tudo que for de fontes confiaveis com acesso gratúito, até trago uma ressalva que\
            não é limitado a entreterimento, é um mundo de opções que nem eu consegui aprofundar tanto, da um confere! </li>
      </ul>
    `
  },
  {
    slug: "book-por-que-crianca-cozinha-na-polenta",
    title: "Por que a criança cozinha na polenta, de Aglaja Veteranyi",
    category: "Leitura",
    subcategory: "Vintage",
    date: "2026-11-18",
    emoji: "",
    image: "",
    summary: "",
    body: `<p></p>`,
    links: []
  },
  {
    slug: "queimadas",
    title: "Onde encontrar dados reais sobre queimadas",
    category: "Links",
    subcategory: "Pesquisa",
    date: "2026-11-18",
    emoji: "",
    image: "",
    summary: "Onde pesquisar com confiança sobre queimadas no Brasil",
    body: `<p>Me lembro que em 2018 tive uma discussão\
     com alguns parentes sobre desmatamaneto e o que de fato era verdade\
      sobre o que estava acontecendo em diveross biomas brasileiros, em meio\
       a essa pesquisa encontrei o banco nacional do INPE que permite\
        consultas públicas sobre esse tema, tanto com gráficos quanto com acesso direto ao banco de dados deles.</p>`,
    links: [{ label: "Site do INPE", url: "https://data.inpe.br/queimadas/portal/" }]
  },
  {
    slug: "winamp",
    title: "Site de skins de players winamp",
    category: "Links",
    subcategory: "Arte",
    date: "2026-11-20",
    emoji: "",
    image: "assets/winamp.png",
    summary: "Repertório de skins nostálgicas",
    body: `<p>Se você é uma criança dos anos 90/2000 provavelmente se lembra do windows media player, nessa mesma época\
    o pessoal buscava personalizar seus players criando suas próproias artes e disponibilizando-as na internet. Esse site faz\
    justamente isso, varias pessoas fazem upload das suas artes aqui e disponibilizam para download, quem dera o Spotify\
    tivesse essa funcionalidade... enfim, é uma viagem nostálgica entrar nesse site, pra ver tudo de bom e ruim da estética daquela época.</p>`,
    links: [{ label: "WebAmpSkins", url: "https://skins.webamp.org/" }]
  },
  {
    slug: "lavemeu",
    title: "Lá vem eu",
    category: "Videos",
    subcategory: "Arte",
    date: "2018-08-20",
    emoji: "]/]",
    image: "",
    summary: "Repertório de skins nostálgicas",
    body: `<p>Meus primos e eu planejamos uma viagem de carro pela costa oeste dos estados unidos. A gente ja queria fazer várias imagens, mas no meio do caminho a gente pensou que só imagem por imagem ia ficar sem graça, snowboard tem toda uma cultura\\
    de humor bem meio nonsense que a gente sentia falta na mídia mainstream na época, então bolamos um roteiro rápido e a partir dai criamos nossa trajetória pra atingir o único objetivo de mostrar essa essência. \\
    O resultado foi esse vído, enjoy.</p>`,
    links: [{ label: "Video Completo", url: "https://vimeo.com/267680693?fl=pl&fe=sh" }]
  },
  {
    slug: "parque-lage-ressaca",
    title: "Parque Lage com a primeira ressaca braba da vida",
    category: "Cotidiano",
    subcategory: "Rio de Janeiro",
    date: "2026-11-27",
    emoji: "^^",
    image: "assets/parque-lage/cover.jpg",
    summary: "Tem que saber aproveitar essa cidade",
    body: `
      <p>Esse dia foi a primeira ressaca braba da minha vida, aquela que você fala nossa, agora tô ficando velho mesmo, que merda. No dia anterior rolou desfile da Osklen e ainda teve o after, que foi só avistar o Dudu, o barman xodó da galera que eu já marquei minha presença recorrente. Nem preciso descrever o dia seguinte...</p>

      <p>A angústia foi enorme, ainda mais com o sol rachando lá fora. Eu me forcei a sair de casa, foda-se, pulei da cama, peguei uma água de coco e parti pro Parque Lage. Na hora parecia maluquice, mas depois de contemplar aquilo tudo pensei que maluco é quem não aproveita isso, eu hein.</p>

      <p>É incrível como nessa cidade a gente não dá valor a um monte de coisa estando de fácil alcance, até que um dia não está mais lá. Essa era a minha ansiedade falando.</p>

      <div class="shots stack">
        <a href="assets/parque-lage/web-01.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-01.jpg" loading="lazy" alt="Trilha de terra entre as árvores do Parque Lage"></a>
        <a href="assets/parque-lage/web-02.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-02.jpg" loading="lazy" alt="Escadaria de pedra subindo na direção do casarão"></a>
        <a href="assets/parque-lage/web-03.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-03.jpg" loading="lazy" alt="Caminho de terra no meio dos troncos altos"></a>
        <a href="assets/parque-lage/web-04.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-04.jpg" loading="lazy" alt="Vegetação fechada e folhagem rasteira sob a mata"></a>
        <a href="assets/parque-lage/web-05.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-05.jpg" loading="lazy" alt="Paredão de pedra aparecendo entre as copas das árvores"></a>
        <a href="assets/parque-lage/web-06.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-06.jpg" loading="lazy" alt="Mata do parque com o sol do meio-dia entrando entre as folhas"></a>
        <a href="assets/parque-lage/web-07.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-07.jpg" loading="lazy" alt="Ruína de pedra tomada por trepadeiras"></a>
        <a href="assets/parque-lage/web-08.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-08.jpg" loading="lazy" alt="Eu tomando a água de coco no meio do parque"></a>
        <a href="assets/parque-lage/web-09.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-09.jpg" loading="lazy" alt="Muro e escada de pedra tomados pelo verde"></a>
        <a href="assets/parque-lage/web-10.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-10.jpg" loading="lazy" alt="O casarão do Parque Lage com o Corcovado atrás"></a>
      </div>
      <p class="shots-note">10 fotos · Parque Lage, Jardim Botânico · 15 de abril de 2026 · clique pra abrir grande</p>
    `
  },
  {
    slug: "itamambuca-marola",
    title: "Contra a corrente",
    category: "Viagens",
    subcategory: "Surf",
    date: "2026-11-27",
    emoji: "~~",
    image: "assets/itamambuca/web-04.jpg",
    summary: "Acordei às 6, dirigi de Paraty pra Itamambuca, quase desisti do mar, e deu tudo certo mesmo assim.",
    body: `
      <p>Eu tava num festival de música em Paraty, com a galera hardcore inimiga do fim, e adivinha o que fiz? Fui surfar cedo, óbvio. Geral tava na pilha de virar a noite, usar droga e os caralho. Eu, por outro lado, vi a previsão e falei tmj galera, nos vemos no churrasco amanhã, além de eu já estar cansado de todos os shows que rolaram.</p>

      <p>Dito isso, combinei com umas amigas que estavam em outra casa pra me encontrar lá em Itammabuca, uns 30 min de Paraty, eu ia mandar mensagem pra avisar em qual pico que tava bom. Acordei bem cedo, 6 da manhã, taquei tudo dentro do carro, comi duas bananas lá ele e parti. No meio do caminho, depois que o pico de adrenalina e aventura passaram, veio a maldita, a FOMO. Pô, e se o som tivesse muito bom lá no festival, ah, e se não tiver onda? Tive que fazer uma sessão de meditação enquanto dirigia. Vai dar tudo certo, olha essa estrada maravilhosa, não tem como dar errado.</p>

      <p>Cheguei num canto, dei uma checada nas ondas e achei o spot pro surf, quando fui avisar pras meninas onde eu tava adivinha: sem sinal, droga, bom mas é isso. Voltei pro mar 10 minutos depois com a prancha e olha só, lotou de gente nesse meio tempo. Merda. A minha prancha não tava dando conta, muito marola, e as ondas boas tinham 50 pessoas querendo pegar no outside. Saí do mar frustrado, totalmente insatisfeito, e a maldita da FOMO voltou, até deitei na areia e fiquei encarando o céu, pensei em até voltar pra casa e dormir.</p>

      <p>Mas olhei pro lado, pro outro, e vi uma escolinha de surf. Quer saber, foda-se, vou alugar um pranchão de espuma colossal e pegar minhas marolas, pisou na merda abre os dedos né. Assim que entro na escolinha tavam as duas ali, a Cris e a Juju, obrigado destino, você é maravilhoso. A Cris ficou com a minha prancha e as duas ficaram lá no outside fazendo escolinha. Eu, por outro lado, com meu olhar maroleiro avaliei melhor o inside e viq ue tava bem mais divertido</p>
      <p>A Matematica é simples: la no outiside tinha uma onda a cada 10 minutos pra disputar na remada com um bando de fominha sendo que a prórpia onda engordava e morria no meio, ou ficar no inside com onda a cada minuto só pra mim que com 3 remadas entrava e só saia na areia, não é muito dificl escolher.</p>
      
      <p>Saindo da água veio um coroa com uma câmera e ele me fala caraca, brother, tu nem pegava as maiores ondas, mas com certeza era o que tava mais em sintonia no mar. Eu nem registrei direito o que ele falou na real de primeira porque eu tava tão exausto que só queria um açaí pra dar energia pra dirigir de volta. Curti muito as fotos, o foda é que com quase 30 anos na cara eu ainda não aprendi a amarrar o cadarço da bermuda.</p>

      <div class="shots stack">
        <a href="assets/itamambuca/web-01.jpg" target="_blank" rel="noopener"><img src="assets/itamambuca/web-01.jpg" loading="lazy" alt="De pé no pranchão, pegando a marola do inside"></a>
        <a href="assets/itamambuca/web-02.jpg" target="_blank" rel="noopener"><img src="assets/itamambuca/web-02.jpg" loading="lazy" alt="Em cima da espuma, com a galera esperando no outside"></a>
        <a href="assets/itamambuca/web-03.jpg" target="_blank" rel="noopener"><img src="assets/itamambuca/web-03.jpg" loading="lazy" alt="Dando um giro com a água espirrando em volta"></a>
      </div>
      <p class="shots-note">4 fotos · Praia de Itamambuca, Ubatuba · 19 de abril de 2026 · fotos do coroa da câmera</p>

      <p class="kicker"></p>
    `
  },
];

/* ---------- som.exe ----------
   TRACKS: suas faixas locais. Põe os arquivos em assets/ e lista aqui. https://vimeo.com/267680693?fl=pl&fe=ti
   Formatos que tocam em todo navegador: .mp3, .m4a (aac), .ogg.
   Deixa a lista vazia e o player abre direto no rádio.           */
window.TRACKS = [
  // { title: "Nome da faixa", artist: "Artista", src: "assets/faixa.mp3" },
];

/* Botões de gênero do rádio (tags do diretório Radio Browser).
   Troca à vontade: qualquer tag de radio-browser.info funciona.   */
window.RADIO_TAGS = ["jazz", "bossa nova", "mpb", "samba", "rock", "grunge", "lofi", "electronic", "ambient", "vaporwave", "soul", "90s"];
