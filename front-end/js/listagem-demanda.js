const form = document.getElementById("form-filtros");
const campoBusca = document.getElementById("busca");
const erroBusca = document.getElementById("erroBusca");

// função que mostra o erro correspondente ao usuário
function mostrarErro(elemento, mensagem){
    elemento.classList.remove("oculto");
    elemento.innerText = mensagem;
}

// função que limpa o erro
function limparErro(){
    erroBusca.classList.add("oculto");
}

form.addEventListener("submit", function(event) {
    event.preventDefault();
    limparErro();

    const busca = campoBusca.value.trim();

    // validação busca
    if (busca === "") {
        mostrarErro(erroBusca, "Digite algo para buscar.");
    } else if (busca.length < 3) {
        mostrarErro(erroBusca, "A busca deve ter pelo menos 3 caracteres.");
    } else if (busca.length > 100) {
        mostrarErro(erroBusca, "A busca deve ter no máximo 100 caracteres.");
    }
});