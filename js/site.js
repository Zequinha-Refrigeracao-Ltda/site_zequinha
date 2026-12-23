"use strict";
const buscar = (s) => document.querySelector(s);
function criar(tag, texto, classe) {
  const el = document.createElement(tag);
  if (texto != null) el.textContent = texto;
  if (classe) el.className = classe;
  return el;
}
function foto(src, alt, classe) {
  const img = criar("img", null, classe);
  img.alt = alt;
  img.src = src;
  img.loading = "lazy";
  return img;
}
const menu = buscar(".menu"),
  nav = buscar("nav");
function abrirMenu(aberto) {
  nav.classList.toggle("open", aberto);
  menu.setAttribute("aria-expanded", aberto);
  menu.setAttribute("aria-label", aberto ? "Fechar menu" : "Menu");
}
menu.onclick = () => abrirMenu(!nav.classList.contains("open"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") abrirMenu(false);
});
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) abrirMenu(false);
});
const numero = contact.whatsapp.replace(/\D/g, "");
const conversa = (assunto = "atendimento.") =>
  "https://wa.me/" +
  numero +
  "?text=" +
  encodeURIComponent(contact.message + assunto);
function whatsapp(assunto) {
  const link = buscar("header .whats").cloneNode(true);
  link.lastChild.textContent = assunto ? "Consultar pelo WhatsApp" : "WhatsApp";
  if (numero) link.href = conversa(assunto);
  return link;
}
if (numero) {
  document.querySelectorAll("[data-whatsapp]").forEach((a) => {
    a.href = conversa();
    a.title = "Conversar pelo WhatsApp";
    a.setAttribute("aria-label", a.title);
  });
  buscar("#sem-numero")?.replaceWith(whatsapp(), document.createTextNode(" "));
}
const canais = [
  ["WhatsApp", contact.whatsapp, conversa()],
  ["Telefone", contact.phone, "tel:+55" + contact.phone.replace(/\D/g, "")],
  ["E-mail", contact.email, "mailto:" + contact.email],
  [
    "Endereço",
    contact.address,
    "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(contact.address),
  ],
  ["Horário", contact.hours],
  ["Instagram", contact.instagram && "@" + new URL(contact.instagram).pathname.split("/")[1], contact.instagram],
  ["Mercado Livre", contact.market, contact.market],
];
function logoMercadoLivre() {
  const logo = criar("img", null, "logo-ml");
  logo.src = "imagens/mercado-livre.svg";
  logo.alt = "";
  return logo;
}
const simbolosContato = {
  WhatsApp: "M4 17a10 10 0 1 1 4 4l-6 1Z M8 7l2 3-1 1q1 3 4 4l1-1 3 2q-1 3-5 1T7 9Z",
  "E-mail": "M2 5h20v14H2ZM2 6l10 8L22 6",
  Telefone: "M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4q0 2-2 2A18 18 0 0 1 3 5q0-2 2-2Z",
  Endereço: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  Horário: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2",
  Instagram: "M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 7h.2"
};
document.querySelectorAll("dl[data-lista]").forEach((dl) => {
  const institucional = dl.dataset.lista === "identidade";
  const linhas = institucional ? Object.entries(identity) : canais;
  for (const [nome, valor, url] of linhas) {
    if (valor === null) continue;
    const linha = criar("div"),
      dd = criar("dd");
    if (valor && /^(https:\/\/|mailto:|tel:)/i.test(url)) {
      const a = criar("a", valor);
      a.href = url;
      if (!url.startsWith("tel:")) a.target = "_blank";
      a.rel = "noopener noreferrer";
      dd.append(a);
    } else
      dd.textContent =
        valor ||
        (institucional ? "Apresentação oficial pendente" : "A confirmar");
    if (nome === "Horário") dd.style.whiteSpace = "pre-line";
    if (!institucional && !valor) linha.className = "pendente";
    const titulo = criar("dt", nome);
    if (!institucional && nome === "Mercado Livre") titulo.prepend(logoMercadoLivre());
    if (!institucional && simbolosContato[nome]) {
      titulo.insertAdjacentHTML("afterbegin", `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${simbolosContato[nome]}"/></svg>`);
    }
    if (nome === "Endereço" && dd.firstChild)
      dd.firstChild.textContent = valor.replace(" - Eldorado, ", ", Eldorado\n");
    linha.append(titulo, dd);
    dl.append(linha);
  }
});
if (contact.cnpj) buscar("footer .wrap").append(" CNPJ " + contact.cnpj);
const schema = criar("script");
schema.type = "application/ld+json";
schema.textContent = JSON.stringify({
  "@context": "https://schema.org",
  "@type": contact.address ? "LocalBusiness" : "Organization",
  name: "Zequinha Refrigeração",
  url: new URL(".", buscar("link[rel=canonical]").href).href,
  logo: new URL("imagens/marca/logo.svg", buscar("link[rel=canonical]").href)
    .href,
  address: contact.address || undefined,
  telephone: contact.phone || undefined,
  email: contact.email || undefined,
  sameAs: [contact.instagram, contact.market].filter(Boolean),
});
document.head.append(schema);
if (buscar("[data-intro]")) buscar("[data-intro]").textContent = intro;
document.querySelectorAll("[data-identidade]").forEach(el => {
  const texto = identity[el.dataset.identidade];
  if (!el.matches(".proposito h2")) {
    el.textContent = texto;
    return;
  }
  el.replaceChildren(...texto.split(/(DEUS|FAMÍLIA|TRABALHO)/u).map((parte, i) => {
    const trecho = document.createElement(i % 2 ? "strong" : "span");
    trecho.textContent = parte;
    return trecho;
  }));
});
const valores = buscar("[data-principios]");
if (valores) {
  const modo = valores.dataset.principios;
  const itens = modo === "resumo"
    ? principles.filter(([nome]) => ["Confiança", "Honestidade", "Qualidade"].includes(nome))
    : principles;
  itens.forEach(([nome, texto, exemplo], i) => {
    const artigo = criar("article");
    const conteudo = criar("div");
    if (modo === "pratica") {
      const frase = exemplo.replace(/^.+? é /, "");
      conteudo.append(criar("h3", nome), criar("p", frase.charAt(0).toUpperCase() + frase.slice(1)));
    } else {
      conteudo.append(criar("h3", nome), criar("p", texto));
    }
    artigo.append(criar("small", String(i + 1).padStart(2, "0")), conteudo);
    valores.append(artigo);
  });
}
function modal(titulo, ...conteudo) {
  const d = criar("dialog"),
    fechar = criar("button", "×", "close");
  fechar.setAttribute("aria-label", "Fechar");
  fechar.onclick = () => d.close();
  d.setAttribute("aria-label", titulo);
  d.append(fechar, ...conteudo);
  document.body.append(d);
  d.onclose = () => d.remove();
  d.showModal();
}
const galeria = buscar(".gallery");
if (galeria) {
  const fotos = gallery.filter(([, src]) => src);
  function ampliar(i) {
    const imagem = foto(...[fotos[i][1], fotos[i][0], "large"]),
      controles = criar("div", null, "controls"),
      legenda = criar("span", fotos[i][0]);
    legenda.setAttribute("aria-live", "polite");
    function mudar(delta) {
      i = (i + delta + fotos.length) % fotos.length;
      imagem.src = fotos[i][1];
      legenda.textContent = imagem.alt = fotos[i][0];
    }
    for (const delta of [-1, 1]) {
      const b = criar("button", delta < 0 ? "←" : "→");
      b.setAttribute("aria-label", delta < 0 ? "Anterior" : "Próxima");
      b.onclick = () => mudar(delta);
      controles.append(b);
      if (delta < 0) controles.append(legenda);
    }
    modal("Galeria", imagem, controles);
    imagem.closest("dialog").onkeydown = (e) => {
      if (e.key === "ArrowRight") mudar(1);
      if (e.key === "ArrowLeft") mudar(-1);
    };
  }
  fotos.forEach(([nome, src], i) => {
    const b = criar("button");
    b.append(foto(src, ""), criar("span", nome + " ↗"));
    b.onclick = () => ampliar(i);
    galeria.append(b);
  });
  for (const [nome, src] of gallery)
    if (!src) buscar(".slots").append(criar("div", nome + " · foto pendente"));
}
const linha = buscar(".timeline");
if (linha)
  milestones.forEach(({ date, title, text, photo }, i) => {
    const item = criar("details");
    item.open = i === 0;
    item.append(criar("summary", date + " · " + title), criar("p", text));
    if (photo) {
      const img = foto(photo, title);
      img.width = 280;
      item.append(img);
    }
    linha.append(item);
  });
const anos = buscar(".years span");
if (anos && "IntersectionObserver" in window &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const fundacao = Number(anos.textContent);
  const duracao = 1600;
  const observer = new IntersectionObserver(([entrada]) => {
    if (!entrada.isIntersecting) return;
    observer.disconnect();

    const atual = new Date().getFullYear();
    if (atual <= fundacao) return;
    anos.textContent = atual;
    let inicio;
    function animar(tempo) {
      inicio ??= tempo;
      const progresso = Math.min(1, Math.max(0, tempo - inicio - 180) / duracao);
      const ano = fundacao + Math.ceil((atual - fundacao) * (1 - progresso) ** 1.5);
      if (anos.textContent !== String(ano)) anos.textContent = ano;
      if (progresso < 1) requestAnimationFrame(animar);
    }
    requestAnimationFrame(animar);
  }, { threshold: 0.35 });
  observer.observe(anos);
}

const localZq = document.querySelector(".local-zq");
if (localZq) {
  const destino = encodeURIComponent(contact.address);
  const rota = "https://www.google.com/maps/dir/?api=1&destination=" + destino;
  localZq.querySelector("address").textContent = contact.address;
  localZq.querySelector("[data-rota]").href = rota;
  const nota = criar("a", null, "nota-google");
  nota.href = "https://search.google.com/local/reviews?placeid=ChIJ_1JTSOq15JQROMLuNQ9a4IE&hl=pt-BR";
  nota.target = "_blank";
  nota.rel = "noopener noreferrer";
  nota.setAttribute("aria-label", `Nota ${contact.googleRating} de 5. Ler ${contact.googleReviews} avaliações no Google em nova aba`);
  const estrelas = criar("span", "★★★★★");
  estrelas.setAttribute("aria-hidden", "true");
  nota.append(criar("strong", contact.googleRating), estrelas, contact.googleReviews + " avaliações no Google");
  nota.append(criar("b", "Ler avaliações no Google ↗"));
  localZq.querySelector("address").after(nota);
  const painel = localZq.querySelector(".mapa-zq");
  painel.querySelector("button").onclick = () => {
    const mapa = document.createElement("iframe");
    mapa.title = "Localização da Zequinha Refrigeração";
    mapa.src = "https://www.google.com/maps?q=" + destino + "&z=16&hl=pt-BR&output=embed";
    mapa.tabIndex = -1;
    const link = document.createElement("a");
    link.href = rota;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Abrir rota ↗";
    painel.replaceChildren(mapa, link);
    link.focus({preventScroll:true});
  };
}
