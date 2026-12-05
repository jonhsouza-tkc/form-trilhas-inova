import { aplicarMascaras } from './masks.js';

import {
  validarEmail,
  validarTelefone,
  validarCPF,
  validarData
} from './validation.js';

const form = document.querySelector('.form');

const email = document.getElementById('email');
const telefone = document.getElementById('telefone');
const cpf = document.getElementById('cpf');
const data = document.getElementById('date');

aplicarMascaras();

function mostrarErro(campo, mensagem) {
  const grupo = campo.closest('.input-grupo');
  const erro = grupo.querySelector('.error-message');

  erro.textContent = mensagem;
  campo.classList.add('input-erro');
  campo.setAttribute('aria-invalid', 'true');
}

function limparErro(campo) {
  const grupo = campo.closest('.input-grupo');
  const erro = grupo.querySelector('.error-message');

  erro.textContent = '';
  campo.classList.remove('input-erro');
  campo.removeAttribute('aria-invalid');
}

function validarCampo(campo, funcao, mensagem) {
  if (!funcao(campo.value)) {
    mostrarErro(campo, mensagem);
    return false;
  }

  limparErro(campo);
  return true;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const emailValido = validarCampo(
    email,
    validarEmail,
    'Insira um e-mail válido'
  );

  const telefoneValido = validarCampo(
    telefone,
    validarTelefone,
    'Insira um número de telefone válido'
  );

  const cpfValido = validarCampo(
    cpf,
    validarCPF,
    'Insira um CPF válido'
  );

  const dataValida = validarCampo(
    data,
    validarData,
    'Insira uma data de nascimento válida'
  );

  if (emailValido && telefoneValido && cpfValido && dataValida) {
    alert('Dados validados com sucesso!');
  }
});

[email, telefone, cpf, data].forEach((campo) => {
  campo.addEventListener('input', () => {
    limparErro(campo);
  });
});