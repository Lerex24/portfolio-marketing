/* Lógica do site. Normalmente você NÃO precisa mexer aqui: edite js/dados.js. */
(function () {
  "use strict";

  const $ = (sel) => document.querySelector(sel);
  const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, attrs, ...filhos) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k === "texto") e.textContent = v;
      else e.setAttribute(k, v);
    }
    for (const f of filhos) if (f) e.append(f);
    return e;
  }

  function linkWhatsapp() {
    const msg = encodeURIComponent(PERFIL.mensagemWhatsapp || "");
    return `https://wa.me/${PERFIL.whatsapp}${msg ? "?text=" + msg : ""}`;
  }

  // Aceita link completo do YouTube (watch, youtu.be, shorts, embed) ou só o código
  function idYoutube(valor) {
    if (!valor) return "";
    const m = String(valor).match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/);
    if (m) return m[1];
    return /^[\w-]{11}$/.test(valor) ? valor : "";
  }

  function iniciais(nome) {
    return nome.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
  }

  // Cores das capas provisórias (enquanto não tem imagem)
  const GRADIENTES = [
    ["#ff4d1c", "#ff9a3c"], ["#1d1d1d", "#4a4a4a"], ["#2f5bff", "#7aa2ff"],
    ["#0f7b5f", "#3fc49b"], ["#7a2cff", "#c08bff"], ["#c2185b", "#ff6f91"],
  ];
  let contadorCor = 0;

  /* ---------------- Perfil / topo ---------------- */
  function montarPerfil() {
    document.querySelectorAll("[data-nome-curto]").forEach((e) => (e.textContent = PERFIL.nomeCurto || PERFIL.nome));
    document.querySelectorAll("[data-link-whatsapp]").forEach((e) => (e.href = linkWhatsapp()));

    $("#hero-funcao").textContent = PERFIL.funcao;
    $("#hero-frase").textContent = PERFIL.frase;
    $("#hero-bio").textContent = PERFIL.bio;

    const foto = $("#hero-foto");
    if (PERFIL.foto) {
      foto.append(el("img", { src: PERFIL.foto, alt: "Foto de " + PERFIL.nome }));
    } else {
      foto.classList.add("hero__foto--iniciais");
      foto.textContent = iniciais(PERFIL.nome);
    }

    const numeros = $("#numeros");
    (PERFIL.numeros || []).forEach((n) => {
      numeros.append(el("div", { class: "numero revelar" }, el("strong", { texto: n.valor }), el("span", { texto: n.rotulo })));
    });

    const menu = $("#menu");
    SECOES.forEach((s) => menu.append(el("a", { href: "#" + s.id, texto: s.menu || s.titulo })));
    menu.append(el("a", { href: "#contato", texto: "Contato" }));

    const links = $("#contato-links");
    links.append(el("a", { class: "botao", href: linkWhatsapp(), target: "_blank", rel: "noopener", texto: "WhatsApp" }));
    if (PERFIL.instagram) links.append(el("a", { class: "botao botao--contorno", href: PERFIL.instagram, target: "_blank", rel: "noopener", texto: "Instagram" }));
    if (PERFIL.email) links.append(el("a", { class: "botao botao--contorno", href: "mailto:" + PERFIL.email, texto: PERFIL.email }));

    $("#rodape-texto").textContent = `© ${new Date().getFullYear()} ${PERFIL.nome}. Todos os direitos reservados.`;

    $("#lista-ferramentas").append(...FERRAMENTAS.map((f) => el("li", { class: "revelar", texto: f })));
  }

  /* ---------------- Seções e cards ---------------- */
  function montarCard(item, secao) {
    const temVideo = idYoutube(item.youtube) || item.video || item.link;
    const card = el("button", {
      class: "card revelar",
      type: "button",
      "aria-label": (temVideo ? "Assistir: " : "Ver: ") + item.titulo,
    });

    const midia = el("div", { class: "card__midia" });
    if (item.capa) {
      midia.append(el("img", { src: item.capa, alt: item.titulo, loading: "lazy" }));
    } else {
      const [c1, c2] = GRADIENTES[contadorCor++ % GRADIENTES.length];
      midia.style.background = `linear-gradient(150deg, ${c1}, ${c2})`;
      midia.append(el("div", { class: "card__provisorio", texto: item.titulo }));
    }
    if (item.previa && !semMovimento) {
      // A prévia só baixa quando o card aparece na tela (ver observarPrevias)
      const v = el("video", { muted: "", loop: "", playsinline: "", preload: "none", "data-src": item.previa });
      v.muted = true;
      midia.append(v);
    }
    card.append(midia);

    if (temVideo) card.append(el("span", { class: "card__play", "aria-hidden": "true", texto: "▶" }));
    card.append(
      el("span", { class: "card__info" },
        el("span", { class: "card__titulo", texto: item.titulo }),
        item.cliente ? el("span", { class: "card__cliente", texto: item.cliente }) : null)
    );

    card.addEventListener("click", () => abrir(item, secao));
    return card;
  }

  function montarSecoes() {
    const alvo = $("#trabalhos");
    SECOES.forEach((s) => {
      const sec = el("section", { class: "secao", id: s.id },
        el("div", { class: "secao__cabecalho revelar" },
          el("h2", { class: "secao__titulo", texto: s.titulo }),
          s.subtitulo ? el("p", { class: "secao__subtitulo", texto: s.subtitulo }) : null));
      const grade = el("div", { class: "grade grade--" + (s.formato || "horizontal") });
      s.itens.forEach((item) => grade.append(montarCard(item, s)));
      sec.append(grade);
      alvo.append(sec);
    });
  }

  /* ---------------- Prévias rodando sozinhas ---------------- */
  function observarPrevias() {
    const videos = document.querySelectorAll(".card__midia video");
    if (!videos.length || !("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach(({ target: v, isIntersecting }) => {
        if (isIntersecting) {
          if (!v.src) v.src = v.dataset.src;
          v.play().then(() => v.classList.add("tocando")).catch(() => {});
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.35 });
    videos.forEach((v) => obs.observe(v));
  }

  /* ---------------- Janela (vídeo / arte) ---------------- */
  const janela = $("#janela");
  const caixa = janela.querySelector(".janela__caixa");
  const conteudo = $("#janela-conteudo");
  const legenda = $("#janela-legenda");
  let focoAnterior = null;

  function abrir(item, secao) {
    if (item.link && !idYoutube(item.youtube) && !item.video) {
      window.open(item.link, "_blank", "noopener");
      return;
    }
    conteudo.replaceChildren();
    caixa.className = "janela__caixa";
    const vertical = secao.formato === "vertical";
    const id = idYoutube(item.youtube);

    if (id || item.video) {
      if (vertical) caixa.classList.add("vertical");
      const prop = el("div", { class: "proporcao" });
      if (id) {
        prop.append(el("iframe", {
          src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`,
          title: item.titulo,
          allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
          allowfullscreen: "",
        }));
      } else {
        prop.append(el("video", { src: item.video, controls: "", autoplay: "", playsinline: "" }));
      }
      conteudo.append(prop);
    } else {
      const src = item.imagem || item.capa;
      if (!src) return; // arte ainda sem imagem: não abre nada
      caixa.classList.add("imagem");
      conteudo.append(el("img", { src, alt: item.titulo }));
    }

    legenda.textContent = item.cliente ? `${item.titulo} · ${item.cliente}` : item.titulo;
    focoAnterior = document.activeElement;
    janela.hidden = false;
    document.body.style.overflow = "hidden";
    janela.querySelector(".janela__fechar").focus();
  }

  function fechar() {
    if (janela.hidden) return;
    janela.hidden = true;
    conteudo.replaceChildren(); // para o vídeo
    document.body.style.overflow = "";
    if (focoAnterior) focoAnterior.focus();
  }

  janela.addEventListener("click", (e) => { if (e.target.closest("[data-fechar]")) fechar(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") fechar(); });

  /* ---------------- Efeitos de rolagem ---------------- */
  function efeitosRolagem() {
    const topo = $("#topo");
    const aoRolar = () => topo.classList.toggle("rolou", window.scrollY > 10);
    window.addEventListener("scroll", aoRolar, { passive: true });
    aoRolar();

    const itens = document.querySelectorAll(".revelar");
    if (semMovimento || !("IntersectionObserver" in window)) {
      itens.forEach((e) => e.classList.add("visivel"));
      return;
    }
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("visivel"); obs.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    itens.forEach((e) => obs.observe(e));
  }

  montarPerfil();
  montarSecoes();
  observarPrevias();
  efeitosRolagem();
})();
