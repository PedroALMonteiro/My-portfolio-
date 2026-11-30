const ano = document.getElementById("ano");
if (ano) {
  ano.textContent = new Date().getFullYear();
}


function mensagem(chave, padrao) {
  return typeof window.traduzir === "function" ? window.traduzir(chave) || padrao : padrao;
}

const botaoCopiar = document.getElementById("copiar-email");
const avisoCopia = document.getElementById("aviso-copia");

if (botaoCopiar && avisoCopia) {
  botaoCopiar.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(botaoCopiar.dataset.email);
      avisoCopia.textContent = mensagem("msg.copiado", "E-mail copiado!");
    } catch (erro) {
      avisoCopia.textContent = mensagem(
        "msg.erro",
        "Não consegui copiar. Selecione o e-mail acima e copie manualmente."
      );
    }
    setTimeout(() => {
      avisoCopia.textContent = "";
    }, 3000);
  });
}
