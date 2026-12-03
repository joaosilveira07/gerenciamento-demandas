const form = document.getElementById("form-cadastro");
const campoNome = document.getElementById("nome");
const campoTipo = document.getElementById("tipo");
const campoPrioridade = document.getElementById("prioridade");
const campoProjeto = document.getElementById("projeto");
const campoStatus = document.getElementById("status");

const erroNome = document.getElementById("erroNome");
const erroTipo = document.getElementById("erroTipo");
const erroPrioridade = document.getElementById("erroPrioridade");
const erroProjeto = document.getElementById("erroProjeto");
const erroStatus = document.getElementById("erroStatus");

const camposErro = [
    erroNome,
    erroTipo,
    erroPrioridade,
    erroProjeto,
    erroStatus
];

// função que mostra o erro correspondente ao usuário
function mostrarErro(elemento, mensagem){
    elemento.classList.remove("oculto");
    elemento.innerText = mensagem;
}

// função que limpa os erros
function limparErro(){
    camposErro.forEach(function(campo) {
        campo.classList.add("oculto");
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();
    limparErro();

    const nome = campoNome.value.trim().toLowerCase();
    const tipo = campoTipo.value;
    const prioridade = campoPrioridade.value;
    const projeto = campoProjeto.value;
    const status = campoStatus.value;
    
    const botao = document.getElementById(btn-editar);

    let formValido = true;

    // validação nome
    if (nome === ""){
        mostrarErro(erroNome, "O nome é obrigatório.");
        formValido = false;
    } else if (nome.length < 6) {
        mostrarErro(erroNome, "O nome da demanda deve ter pelo menos 6 caracteres.");
        formValido = false;
    } else if (!nome.includes(" ")){
        mostrarErro(erroNome, "O nome precisa ter pelo menos duas palavras.");
        formValido = false;
    } 

    // validação tipo
    if (!tipo) {
        mostrarErro(erroTipo, "O tipo é obrigatório.");
        formValido = false;
    }

    // validação prioridade
    if (!prioridade) {
        mostrarErro(erroTipo, "A prioridade é obrigatória.");
        formValido = false;
    }

    // validação projeto
    if (!projeto) {
        mostrarErro(erroTipo, "O projeto é obrigatório.");
        formValido = false;
    }

    // validação status
    if (!status){
        mostrarErro(erroStatus, "O status é obrigatório.");
        formValido = false;
    }

    // se o formulario for valido, envia pro back-end
    if (formValido){
        botao.disabled = true;
        form.submit();
    }

    // PARA ADICIONAR, VALIDAÇÃO DE CICLO DE VIDA DAS DEMANDAS
});