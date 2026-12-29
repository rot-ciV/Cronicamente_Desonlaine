const observadouro = new MutationObserver(redirecionamento);
observadouro.observe(document.body, { childList: true, subtree: true });