let voltou = false;
let reel = null;
const observadouro = new MutationObserver(observaMudancaPagina);

function reelSobreposto(){

    if(reel !== null && !voltou){

        voltou = true;
        window.history.back();
    }
}

function reelNaTela(){

    if(reel === null){

        voltou = false;
    }
}

function observaMudancaPagina(){

    reel = document.querySelector('[role="dialog"] a[href*="/reel/"]');
    reelNaTela();
    redirecionamentoReels();
    reelSobreposto();
}

observadouro.observe(document.body, { childList: true, subtree: true });