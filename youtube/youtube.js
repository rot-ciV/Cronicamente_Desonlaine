const observadouro = new MutationObserver(observaMudancaPagina);

function apagaBotaoShorts(){

    const botoes = document.querySelectorAll('.ytChipShapeChip');

    for (const botao of botoes) {

        if (botao.textContent === "Shorts") {
            botao.style.display = "none";
        }
    }
}

function observaMudancaPagina(){

    apagaBotaoShorts();
    redirecionamentoShorts();
}

apagaBotaoShorts();

observadouro.observe(document.body, { childList: true, subtree: true });
