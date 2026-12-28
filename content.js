function apagaBotaoShorts(){

    const botoes = document.querySelectorAll('.ytChipShapeChip');

    for (const botao of botoes) {

        if (botao.textContent === "Shorts") {
            botao.style.display = "none";
        }
    }
}

apagaBotaoShorts();

const observadouro = new MutationObserver(apagaBotaoShorts);
observadouro.observe(document.body, { childList: true, subtree: true });