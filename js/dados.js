/* =====================================================================
   DADOS DO PORTFÓLIO — é SÓ ESTE ARQUIVO que você edita no dia a dia.
   Para colocar um trabalho novo: copie um bloco { ... }, cole embaixo
   e troque os textos/arquivos. Não esqueça a vírgula entre os blocos.
   ===================================================================== */

const PERFIL = {
  nome: "Seu Nome",
  nomeCurto: "Seu Nome",             // aparece no menu do topo
  funcao: "Social Media & Edição de Vídeo",
  frase: "Conteúdo que para o scroll e vira cliente",
  bio: "Crio reels, vídeos e artes para marcas que querem crescer nas redes sociais, com estratégia e edição que prende do primeiro ao último segundo.",
  foto: "",                          // ex.: "assets/foto.jpg" (vazio = mostra as iniciais)

  whatsapp: "5511999999999",         // só números: 55 + DDD + número
  mensagemWhatsapp: "Olá! Vi seu portfólio e quero fazer um orçamento.",
  instagram: "https://instagram.com/seuusuario",
  email: "contato@exemplo.com",

  // Números de destaque (apague a lista toda, deixando [], se não quiser)
  numeros: [
    { valor: "+300", rotulo: "vídeos editados" },
    { valor: "+40",  rotulo: "marcas atendidas" },
    { valor: "12M",  rotulo: "visualizações geradas" },
    { valor: "5 anos", rotulo: "de experiência" },
  ],
};

/* ---------------------------------------------------------------------
   SEÇÕES DE TRABALHOS
   formato: "vertical" (9:16, reels) | "horizontal" (16:9, YouTube)
            "retrato" (4:5, posts)   | "quadrado" (1:1)

   Cada item pode ter:
     titulo   → nome do trabalho
     cliente  → para quem foi feito (opcional)
     capa     → imagem de capa, ex.: "assets/capas/reel-01.webp"
     previa   → vídeo CURTO sem som que fica rodando na grade (3–6 s, até ~3 MB)
                ex.: "assets/previas/reel-01.mp4"
     youtube  → link ou código do vídeo completo no YouTube (abre por cima do site)
     video    → OU um arquivo .mp4 completo dentro do site (só se for pequeno!)
     link     → OU um link externo (Instagram, TikTok, Behance...) que abre em nova aba
     imagem   → para artes: a imagem grande que abre ao clicar (se vazio, usa a capa)
   --------------------------------------------------------------------- */

const SECOES = [
  {
    id: "reels",
    titulo: "Reels & Vídeos Curtos",
    menu: "Reels",                   // nome curto no menu do topo
    subtitulo: "Vídeos verticais para Instagram, TikTok e Shorts.",
    formato: "vertical",
    itens: [
      { titulo: "Lançamento de coleção", cliente: "Loja Exemplo", capa: "", previa: "", youtube: "https://www.youtube.com/watch?v=aqz-KE-bpKQ" },
      { titulo: "Bastidores do restaurante", cliente: "Restaurante Exemplo", capa: "", previa: "", youtube: "aqz-KE-bpKQ" },
      { titulo: "Antes e depois", cliente: "Clínica Exemplo", capa: "", previa: "", youtube: "aqz-KE-bpKQ" },
      { titulo: "Trend com produto", cliente: "Marca Exemplo", capa: "", previa: "", youtube: "aqz-KE-bpKQ" },
      { titulo: "Depoimento de cliente", cliente: "Academia Exemplo", capa: "", previa: "", youtube: "aqz-KE-bpKQ" },
    ],
  },
  {
    id: "videos",
    titulo: "Vídeos & YouTube",
    menu: "Vídeos",
    subtitulo: "Vídeos institucionais, comerciais e conteúdo para YouTube.",
    formato: "horizontal",
    itens: [
      { titulo: "Vídeo institucional", cliente: "Empresa Exemplo", capa: "", previa: "", youtube: "aqz-KE-bpKQ" },
      { titulo: "Comercial de fim de ano", cliente: "Loja Exemplo", capa: "", previa: "", youtube: "aqz-KE-bpKQ" },
      { titulo: "Episódio de podcast", cliente: "Podcast Exemplo", capa: "", previa: "", youtube: "aqz-KE-bpKQ" },
      { titulo: "Cobertura de evento", cliente: "Evento Exemplo", capa: "", previa: "", youtube: "aqz-KE-bpKQ" },
    ],
  },
  {
    id: "artes",
    titulo: "Artes para Redes Sociais",
    menu: "Artes",
    subtitulo: "Posts, carrosséis e anúncios.",
    formato: "retrato",
    itens: [
      { titulo: "Post de promoção", cliente: "Loja Exemplo", capa: "" },
      { titulo: "Carrossel educativo", cliente: "Clínica Exemplo", capa: "" },
      { titulo: "Anúncio Black Friday", cliente: "Marca Exemplo", capa: "" },
      { titulo: "Cardápio da semana", cliente: "Restaurante Exemplo", capa: "" },
      { titulo: "Post de lançamento", cliente: "Empresa Exemplo", capa: "" },
      { titulo: "Identidade do feed", cliente: "Academia Exemplo", capa: "" },
      { titulo: "Story de evento", cliente: "Evento Exemplo", capa: "" },
      { titulo: "Post institucional", cliente: "Empresa Exemplo", capa: "" },
    ],
  },
];

const FERRAMENTAS = [
  "Premiere Pro", "After Effects", "CapCut", "Photoshop", "Canva", "Meta Ads", "Lightroom",
];
