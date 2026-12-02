document.addEventListener("DOMContentLoaded", () => {
  // 1) Menu responsivo
  const botao = document.querySelector(".menu-btn");
  const menu = document.getElementById("menu");
  if (botao && menu) {
    botao.addEventListener("click", () => {
      const aberto = menu.classList.toggle("open");
      botao.setAttribute("aria-expanded", String(aberto));
    });
  }

  // 2) Saudação de acordo com o horário
  const saudacao = document.getElementById("saudacao");
  if (saudacao) {
    const hora = new Date().getHours();
    const periodo = hora < 12 ? "Bom dia" : hora < 18 ? "Boa tarde" : "Boa noite";
    saudacao.textContent = periodo + "! Seja bem-vindo ao meu portfólio.";
  }

  // 3) Ano atual no rodapé
  const ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
});
