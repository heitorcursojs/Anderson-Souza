// MENU MOBILE
const navToggle = document.getElementById("navToggle");
const navList = document.querySelector(".nav-list");

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    navList.classList.toggle("show");
  });

  // Fechar menu ao clicar em algum link
  navList.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      navList.classList.remove("show");
    }
  });
}

// ANO ATUAL NO FOOTER
const spanAno = document.getElementById("anoAtual");
if (spanAno) {
  spanAno.textContent = new Date().getFullYear();
}

// SIMULADOR DE PONTOS
const formPontos = document.getElementById("formPontos");
const resultadoPontos = document.getElementById("resultadoPontos");

if (formPontos && resultadoPontos) {
  formPontos.addEventListener("submit", (event) => {
    event.preventDefault();

    const valorCompra = parseFloat(
      document.getElementById("valorCompra").value.replace(",", ".")
    );
    const categoria = document.getElementById("categoriaCliente").value;
    const pontosAtuais = parseInt(
      document.getElementById("pontosAtuais").value || "0",
      10
    );

    if (isNaN(valorCompra) || valorCompra <= 0) {
      resultadoPontos.innerHTML =
        "<p>Informe um valor de compra válido para calcular os pontos.</p>";
      return;
    }

    let multiplicador = 1;

    switch (categoria) {
      case "prata":
        multiplicador = 1.2;
        break;
      case "ouro":
        multiplicador = 1.5;
        break;
      case "diamante":
        multiplicador = 2;
        break;
      default:
        multiplicador = 1;
    }

    const pontosGerados = Math.round(valorCompra * multiplicador);
    const totalPontos = pontosAtuais + pontosGerados;

    let nivel = "Bronze";

    if (totalPontos >= 3000) {
      nivel = "Diamante";
    } else if (totalPontos >= 1500) {
      nivel = "Ouro";
    } else if (totalPontos >= 500) {
      nivel = "Prata";
    }

    resultadoPontos.innerHTML = `
      <p>Compra de <strong>R$ ${valorCompra.toFixed(2).replace(".", ",")}</strong> na categoria <strong>${categoria.toUpperCase()}</strong> gera aproximadamente <strong>${pontosGerados} pontos</strong>.</p>
      <p>Somando com seus pontos atuais, você terá <strong>${totalPontos} pontos</strong>.</p>
      <p>Nível estimado do cliente: <strong>${nivel}</strong>.</p>
      <p style="margin-top: 0.4rem; font-size: 0.8rem; color: #9ca3af;">
        * Regras e conversões poderão ser ajustadas no sistema final, de acordo com a estratégia do Anderson.
      </p>
    `;
  });
}

// ANIMAÇÃO SIMPLES AO SCROLL (seções aparecendo)
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("section-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".section, .hero-card, .card").forEach((el) => {
  el.classList.add("section-hidden");
  observer.observe(el);
});
