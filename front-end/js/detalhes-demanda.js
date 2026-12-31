// elementos da tela
const form = document.getElementById("form-comentario");
const campoTexto = document.getElementById("comentario");
const btnComentar = document.getElementById("btn-comentar");
const btnCancelar = document.getElementById("btn-cancelar");
const erroComentario = document.getElementById("erroComentario");

const camposErro = [
    erroComentario
];

// função que mostra o erro correspondente ao usuário
function mostrarErro(elemento, mensagem){
    elemento.classList.remove("oculto");
    elemento.innerText = mensagem;
}

// função que limpa o erro, é utilizada toda vez que o usuário aperta em submit
function limparErro(){
    camposErro.forEach(function(campo){
        campo.classList.add("oculto");
    });
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    limparErro();

    const comentario = campoTexto.value.trim();

    if (!comentario) {
        mostrarErro(erroComentario, "O comentário não pode ser vazio.");
    }

    if (comentario.length < 3) {
        mostrarErro(erroComentario, "O comentário deve ter mais que 3 caracteres.");
    }

    if (comentario.length > 300) {
        mostrarErro(erroComentario, "O comentário não pode conter mais que 300 caracteres.");
    }
});

