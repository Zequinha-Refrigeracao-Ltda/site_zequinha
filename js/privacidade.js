"use strict";
(() => {
  const { ga4, versao, razaoSocial } = privacidade;
  const email = privacidade.email.trim() || (contact.email || "").trim();
  const canal = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const habilitado = canal && /^G-[A-Z0-9]{6,15}$/.test(ga4);
  const chave = "zequinha.privacidade";
  const versaoAtual = [versao, habilitado ? ga4 : "inativo"].join("-");
  const prazo = 180 * 86400000;
  let ativo = false,
    timer;
  const responsavel = document.querySelector("#responsavel");
  if (responsavel) {
    responsavel.textContent = razaoSocial + " · CNPJ " + contact.cnpj + ".";
    const destino = document.querySelector("#canal-privado");
    if (canal) {
      const link = document.createElement("a");
      link.href = "mailto:" + email;
      link.textContent = email;
      destino.replaceChildren("escreva para ", link, ".");
    }
    document.querySelector("#situacao-ga").textContent = habilitado
      ? "O Analytics só é carregado se você aceitar as estatísticas."
      : "O Google Analytics está desativado neste site. Se for habilitado, pediremos uma nova escolha.";
  }
  function ler() {
    try {
      const r = JSON.parse(localStorage.getItem(chave));
      if (
        r?.versao === versaoAtual &&
        typeof r.analytics === "boolean" &&
        Number.isFinite(r.data) &&
        r.data <= Date.now() &&
        Date.now() - r.data < prazo
      )
        return r;
      if (r && Date.now() - r.data >= prazo) localStorage.removeItem(chave);
    } catch {}
    return null;
  }
  function apagarCookies() {
    try {
      for (const item of document.cookie.split(";")) {
        const nome = item.trim().split("=")[0];
        if (/^zq_ga(?:_|$)/.test(nome))
          document.cookie = nome + "=; Max-Age=0; Path=/; SameSite=Lax";
      }
    } catch {}
  }
  function iniciar() {
    if (ativo || !habilitado || !ler()?.analytics) return;
    ativo = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = gtag;
    gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    gtag("js", new Date());
    gtag("config", ga4, {
      cookie_prefix: "zq",
      cookie_domain: "none",
      cookie_path: "/",
      cookie_update: false,
      cookie_expires: prazo / 1000,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname,
      page_referrer: "",
    });
    const tag = document.createElement("script");
    tag.async = true;
    tag.referrerPolicy = "no-referrer";
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + ga4;
    document.head.append(tag);
  }
  document.addEventListener("click", (evento) => {
    if (
      ativo &&
      ler()?.analytics &&
      evento.target.closest('a[data-anuncio="mercado-livre"]')
    )
      window.gtag("event", "clique_mercado_livre", { send_to: ga4 });
  });
  const aviso = document.createElement("aside");
  aviso.hidden = true;
  aviso.className = "aviso-zq";
  aviso.setAttribute("aria-label", "Preferências de cookies");
  aviso.innerHTML = `
    <div>

      <p>Aceita cookies do Google Analytics para medir visitas e cliques no Mercado Livre? <a href="privacidade.html">Saiba mais</a></p>
    </div>
    <div class="opcoes-zq">
      <button class="ajustar-zq" data-preferencias>Personalizar</button>
      <button class="recusar-zq">Recusar</button>
      <button class="aceitar-zq">Aceitar</button>
    </div>`;
  const painel = document.createElement("dialog");
  painel.className = "preferencias-zq";
  painel.setAttribute("aria-labelledby", "titulo-opcoes");
  painel.innerHTML = `<form>
    <h2 id="titulo-opcoes">Preferências de cookies</h2>
    <p>Você pode mudar sua escolha a qualquer momento pelo rodapé.</p>
    <label>Armazenamento necessário <span>Sempre ativo</span></label>
    <p>Lembra sua decisão por até 180 dias neste navegador.</p>
    <label for="estatisticas">Estatísticas opcionais<input id="estatisticas" type="checkbox"></label>
    <p>O Google Analytics mede visitas e cliques em anúncios do Mercado Livre. Desmarque e salve para retirar a permissão.</p>
    <p class="estado-ga"></p>
    <p><a href="privacidade.html">Política de privacidade</a></p>
    <div><button type="button" class="cancelar-zq">Cancelar</button><button>Salvar escolha</button></div>
  </form>`;
  if (!habilitado) {
    painel.querySelector(".estado-ga").textContent =
      "Analytics desativado. Pediremos nova autorização se for ativado.";
    aviso.querySelector("p").firstChild.textContent =
      "Cookies de estatísticas opcionais. Analytics inativo. Salve sua preferência por até 180 dias. ";
  }
  document.body.append(aviso, painel);
  const opcao = painel.querySelector("input");
  const ajustar = () =>
    document.documentElement.style.setProperty(
      "--altura-aviso",
      aviso.hidden ? "0px" : aviso.offsetHeight + 30 + "px",
    );
  if ("ResizeObserver" in window) new ResizeObserver(ajustar).observe(aviso);
  else window.addEventListener("resize", ajustar);
  function aplicar() {
    const r = ler();
    aviso.hidden = !!r;
    ajustar();
    clearTimeout(timer);
    if (r)
      timer = setTimeout(
        aplicar,
        Math.min(86400000, Math.max(1, r.data + prazo - Date.now())),
      );
    if (r?.analytics && habilitado) {
      iniciar();
      return;
    }
    if (ativo) window["ga-disable-" + ga4] = true;
    apagarCookies();
    if (ativo) location.reload();
  }
  function salvar(analytics) {
    try {
      localStorage.setItem(
        chave,
        JSON.stringify({ versao: versaoAtual, data: Date.now(), analytics }),
      );
    } catch {
      if (ativo) window["ga-disable-" + ga4] = true;
      ativo = false;
      apagarCookies();
      aviso.hidden = true;
      ajustar();
      if (painel.open) painel.close();
      alert(
        "O navegador impediu o salvamento. As estatísticas estão desligadas nesta página. Para apagar escolhas anteriores, limpe os dados do site.",
      );
      return;
    }
    if (painel.open) painel.close();
    aplicar();
  }
  aviso.querySelector(".recusar-zq").onclick = () => salvar(false);
  aviso.querySelector(".aceitar-zq").onclick = () => salvar(true);
  painel.querySelector(".cancelar-zq").onclick = () => painel.close();
  painel.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    salvar(opcao.checked);
  };
  document.querySelectorAll("[data-preferencias]").forEach((b) => {
    b.hidden = false;
    b.onclick = () => {
      opcao.checked = ler()?.analytics === true;
      painel.showModal();
    };
  });
  window.addEventListener("storage", (e) => {
    if (e.key === chave || e.key === null) aplicar();
  });
  window.addEventListener("pageshow", aplicar);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) aplicar();
  });
  aplicar();
})();
