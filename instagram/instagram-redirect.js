function redirecionamentoReels(){

    const endereco = window.location.pathname;

    if(endereco.startsWith("/reels/")){

        window.location.replace("https://www.instagram.com/");
    }
}

redirecionamentoReels();