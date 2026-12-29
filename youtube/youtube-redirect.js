function redirecionamentoShorts(){

    const paginaAtual = window.location.pathname;

    if(paginaAtual.startsWith("/shorts/")){

        window.location.replace("https://www.youtube.com/");
    }
}

redirecionamentoShorts();