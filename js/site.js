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
  ["Telefone", contact.phone, "tel:" + contact.phone],
  ["E-mail", contact.email, "mailto:" + contact.email],
  [
    "Endereço",
    contact.address,
    "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(contact.address),
  ],
  ["Horário", contact.hours],
  ["Instagram", contact.instagram, contact.instagram],
  ["Facebook", contact.facebook, contact.facebook],
  ["Mercado Livre", contact.market, contact.market],
];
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
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      dd.append(a);
    } else
      dd.textContent =
        valor ||
        (institucional ? "Apresentação oficial pendente" : "A confirmar");
    linha.append(criar("dt", nome), dd);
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
  sameAs: [contact.instagram, contact.facebook, contact.market].filter(Boolean),
});
document.head.append(schema);
if (buscar("[data-intro]")) buscar("[data-intro]").textContent = intro;
const valores = buscar("[data-principios]");
if (valores)
  principles.forEach(([nome, texto], i) => {
    const artigo = criar("article"),
      div = criar("div");
    div.append(criar("h3", nome), criar("p", texto));
    artigo.append(criar("small", String(i + 1).padStart(2, "0")), div);
    valores.append(artigo);
  });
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

if (
  anos &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches &&
  "IntersectionObserver" in window
) {
  const total = Number(anos.textContent);
  const duracao = 1500;

  const observer = new IntersectionObserver(([entrada]) => {
    if (entrada.isIntersecting) {
      observer.disconnect();

      let inicio = null;

      function animar(tempo) {
        if (inicio === null) inicio = tempo;

        const progresso = Math.min(
          (tempo - inicio) / duracao,
          1
        );

        const suavizacao = 1 - Math.pow(1 - progresso, 3);

        anos.textContent = Math.round(total * suavizacao);

        if (progresso < 1) {
          requestAnimationFrame(animar);
        }
      }

      requestAnimationFrame(animar);
    }
  });

  observer.observe(anos);
}
