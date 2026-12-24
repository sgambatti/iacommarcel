// Copiar o texto de um bloco. O navegador de dentro do Instagram às vezes bloqueia a área de transferência:
// nesse caso tenta o jeito antigo e, se falhar, deixa o texto selecionado para a pessoa copiar.
function selecionar(alvo) {
  const faixa = document.createRange();
  faixa.selectNodeContents(alvo);
  const selecao = getSelection();
  selecao.removeAllRanges();
  selecao.addRange(faixa);
}
document.querySelectorAll(".copiar").forEach(botao => botao.addEventListener("click", async () => {
  const alvo = document.getElementById(botao.dataset.alvo);
  const status = botao.parentElement.querySelector(".status");
  let copiou = false;
  try {
    await navigator.clipboard.writeText(alvo.textContent);
    copiou = true;
  } catch {
    selecionar(alvo);
    try { copiou = document.execCommand("copy"); } catch { copiou = false; }
  }
  status.textContent = copiou ? "Copiado. Agora troque o que está entre colchetes." : "Texto selecionado. Toque nele e escolha Copiar.";
}));
