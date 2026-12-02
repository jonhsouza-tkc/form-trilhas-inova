
import {
    mascaraTelefone,
    mascaraCPF,
    mascaraData
} from './masks.js';

import {
    validarEmail,
    validarTelefone
} from './validation.js';

// Selecionando o formulário e os campos
const form = document.getElementById('cadastroForm');
const telefone = document.getElementById('telefone');
const cpf = document.getElementById('cpf');
const nascimento = document.getElementById('nascimento');
const email = document.getElementById('email');

// Aplicando as máscaras
telefone.addEventListener('input', function () {
    telefone.value = mascaraTelefone(telefone.value);
});

cpf.addEventListener('input', function () {
    cpf.value = mascaraCPF(cpf.value);
});

nascimento.addEventListener('input', function () {
    nascimento.value = mascaraData(nascimento.value);
});

// Função para mostrar mensagens de erro
function mostrarErro(campo, mensagem) {
    campo.classList.add('input-erro');

    const erro = document.getElementById('erro-' + campo.id);
    erro.textContent = mensagem;
}

// Função para remover mensagens de erro
function limparErro(campo) {
    campo.classList.remove('input-erro');

    const erro = document.getElementById('erro-' + campo.id);
    erro.textContent = '';
}

// Validação ao clicar em Fazer inscrição
form.addEventListener('submit', function (event) {
    event.preventDefault();

    // Verificando e-mail
    if (!validarEmail(email.value)) {
        mostrarErro(email, 'Insira um e-mail válido');
    } else {
        limparErro(email);
    }

    // Verificando telefone
    if (!validarTelefone(telefone.value)) {
        mostrarErro(telefone, 'Insira um número de telefone válido');
    } else {
        limparErro(telefone);
    }
});
