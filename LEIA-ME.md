# Portfólio: guia rápido

**Site no ar:** https://lerex24.github.io/portfolio-marketing/  
**Repositório:** https://github.com/Lerex24/portfolio-marketing

Site estático (HTML + CSS + JS). Não precisa de servidor nem banco de dados, e é hospedado de graça no GitHub Pages.

## Estrutura

```
index.html          → página (título/descrição do Google ficam no topo dele)
css/estilo.css      → cores, fontes e visual (as cores ficam logo no início)
js/dados.js         → ★ TODO o conteúdo: nome, contatos, trabalhos, ferramentas
js/site.js          → lógica (não precisa mexer)
assets/
  foto.jpg          → foto do perfil
  og-imagem.jpg     → imagem que aparece ao mandar o link no WhatsApp (1200x630)
  capas/            → capas dos trabalhos (.webp ou .jpg)
  previas/          → vídeos curtos sem som que rodam na grade (.mp4)
  artes/            → artes em tamanho grande (opcional)
```

## Colocar um trabalho novo

1. Coloque a capa em `assets/capas/` (e a prévia em `assets/previas/`, se tiver).
2. Abra `js/dados.js`, copie um bloco `{ ... }` da seção certa e troque os dados:

```js
{ titulo: "Reel da promoção", cliente: "Loja X",
  capa: "assets/capas/promo.webp",
  previa: "assets/previas/promo.mp4",
  youtube: "https://youtube.com/shorts/XXXXXXXXXXX" },
```

3. Salve, faça o commit e o push. O site atualiza sozinho em 1 ou 2 minutos.

O que acontece ao clicar no card:
- `youtube`: o vídeo abre e toca por cima do site (aceita link normal, youtu.be, shorts ou só o código)
- `video`: toca um .mp4 que está no próprio site (só para arquivos pequenos)
- `link`: abre o Instagram, TikTok etc. em nova aba
- sem nenhum dos três (artes): abre a imagem grande (`imagem` ou `capa`)

## Tamanhos recomendados

| Tipo | Tamanho | Peso |
|---|---|---|
| Capa de reel (vertical) | 540 × 960 | até 150 KB |
| Capa de vídeo (horizontal) | 960 × 540 | até 150 KB |
| Arte (retrato) | 1080 × 1350 | até 300 KB |
| Prévia em vídeo | 3 a 6 s, sem som, 540 px de largura | até 3 MB |

Para converter imagens para .webp: https://squoosh.app (grátis, roda no navegador).

Para cortar e comprimir as prévias: **HandBrake** (grátis), ou com ffmpeg:

```
ffmpeg -ss 00:00:05 -t 5 -i video.mp4 -vf "scale=540:-2" -an -c:v libx264 -crf 28 -preset slow -movflags +faststart previa.mp4
```

(`-ss` = onde começa, `-t` = duração, `-an` = tira o som)

Limites do GitHub: arquivo até 100 MB, e o ideal é o site inteiro ficar abaixo de 1 GB. Por isso os vídeos completos ficam no YouTube e no site vão só as prévias curtas.

## Publicar no GitHub Pages (primeira vez)

1. Crie um repositório **público** no GitHub. Se o nome for `SEU-USUARIO.github.io`, o site fica em `https://SEU-USUARIO.github.io`; com outro nome, fica em `https://SEU-USUARIO.github.io/NOME-DO-REPO`.
2. Envie os arquivos (pelo GitHub Desktop: *Add existing repository* → *Publish repository*, desmarcando "Keep this code private").
3. No repositório: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. Em 1 ou 2 minutos o endereço aparece no topo dessa mesma tela.

Domínio próprio (opcional, pago à parte): em **Settings → Pages → Custom domain**.

## Antes de entregar

- [ ] Trocar todos os dados de exemplo em `js/dados.js` (nome, WhatsApp, Instagram, e-mail)
- [ ] Trocar título e descrição no topo do `index.html`
- [ ] Colocar `assets/foto.jpg` e `assets/og-imagem.jpg`
- [ ] Testar no celular: vídeos abrindo, botão do WhatsApp, links
- [ ] Gerar o QR Code do link (ex.: no próprio Chrome: compartilhar → QR Code)
