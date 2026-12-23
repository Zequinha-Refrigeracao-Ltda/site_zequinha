"use strict";
const grade = buscar(".grid"),
  filtros = buscar(".filters"),
  campo = buscar("input[type=search]");
const [categoria, disponibilidade, ordem] =
  document.querySelectorAll(".filters select");
const normalizar = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
function acao(p) {
  if (!/^https:\/\//i.test(p.url))
    return whatsapp([p.nome, p.modelo].filter(Boolean).join(" "));
  const link = criar("a", "Ver no Mercado Livre ↗", "btn");
  link.prepend(logoMercadoLivre());
  link.href = p.url;
  link.dataset.anuncio = "mercado-livre";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}
function situacao(p) {
  return (
    p.status +
    (typeof p.preco === "number"
      ? " · " +
        p.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
      : "")
  );
}
function detalhes(p) {
  const ficha = criar("div");
  ficha.append(criar("h2", p.nome));
  p.fotos.forEach((src) => ficha.append(foto(src, p.nome, "large")));
  ficha.append(
    criar("p", [p.id, p.categoria, situacao(p)].join(" · ")),
    criar("strong", [p.marca, p.modelo].join(" ")),
    criar("p", p.descricao),
  );
  for (const [k, v] of Object.entries(p.especificacoes))
    ficha.append(criar("p", k + " — " + v));
  ficha.append(acao(p));
  modal(p.nome, ficha);
}
function mostrar() {
  const lista = filtros
    ? produtos.filter(
        (p) =>
          normalizar(p.nome).includes(normalizar(campo.value.trim())) &&
          (!categoria.value || categoria.value === p.categoria) &&
          (!disponibilidade.value || disponibilidade.value === p.status),
      )
    : produtos.filter((p) => p.destaque).slice(0, 3);
  lista.sort((a, b) =>
    ordem?.value === "az"
      ? a.nome.localeCompare(b.nome, "pt-BR")
      : ordem?.value === "price"
        ? (a.preco ?? Infinity) - (b.preco ?? Infinity)
        : Number(b.destaque) - Number(a.destaque),
  );
  buscar("#aviso").hidden = !lista.some((p) => p.exemplo);
  buscar('[role="status"]').textContent = !lista.length
    ? "Nenhum produto encontrado."
    : filtros
      ? lista.length + " resultado(s)"
      : "";
  grade.replaceChildren();
  for (const p of lista) {
    const card = criar("div"),
      botao = criar("button", "Ver detalhes", "details");
    botao.onclick = () => detalhes(p);
    card.append(
      p.fotos.length
        ? foto(p.fotos[0], p.nome)
        : criar("div", "Foto pendente", "placeholder"),
      criar(
        "small",
        [p.exemplo && "Exemplo", p.destaque && "Destaque", p.categoria]
          .filter(Boolean)
          .join(" · "),
      ),
      criar("h3", p.nome),
      criar("p", situacao(p)),
      botao,
      acao(p),
    );
    grade.append(card);
  }
}
if (filtros) {
  categoria.replaceChildren(new Option("Todas as categorias", ""));
  for (const nome of new Set(produtos.map((p) => p.categoria)))
    categoria.add(new Option(nome, nome));
  filtros.oninput = mostrar;
  filtros.onchange = mostrar;
}
mostrar();
