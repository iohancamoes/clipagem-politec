(function () {
  "use strict";

  // topo ganha sombra depois de rolar
  const topo = document.getElementById("topo");
  const atualizarTopo = () => {
    topo.classList.toggle("rolado", window.scrollY > 8);
  };
  atualizarTopo();
  window.addEventListener("scroll", atualizarTopo, { passive: true });

  // ampliação das peças
  const camada = document.getElementById("ampliado");
  const imagem = document.getElementById("ampliado-img");
  const legenda = document.getElementById("ampliado-legenda");
  const fechar = camada.querySelector(".fechar");
  let ultimoFoco = null;

  function abrir(figura) {
    ultimoFoco = document.activeElement;
    imagem.src = figura.dataset.ampliar;
    imagem.alt = figura.querySelector("img")?.alt || "";
    legenda.textContent = figura.dataset.legenda || "";
    camada.hidden = false;
    document.body.style.overflow = "hidden";
    fechar.focus();
  }

  function fecharCamada() {
    camada.hidden = true;
    imagem.removeAttribute("src");
    document.body.style.overflow = "";
    if (ultimoFoco) ultimoFoco.focus();
  }

  document.querySelectorAll(".peca").forEach((figura) => {
    figura.addEventListener("click", () => abrir(figura));
    figura.setAttribute("tabindex", "0");
    figura.setAttribute("role", "button");
    figura.addEventListener("keydown", (evento) => {
      if (evento.key === "Enter" || evento.key === " ") {
        evento.preventDefault();
        abrir(figura);
      }
    });
  });

  fechar.addEventListener("click", fecharCamada);
  camada.addEventListener("click", (evento) => {
    if (evento.target === camada) fecharCamada();
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && !camada.hidden) fecharCamada();
  });
})();
