export function aplicarMascaras() {
  const cpf = document.getElementById('cpf');
  const telefone = document.getElementById('telefone');

  cpf.addEventListener('input', () => {
    let valor = cpf.value.replace(/\D/g, '').slice(0, 11);

    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');

    cpf.value = valor;
  });

  telefone.addEventListener('input', () => {
    if (/[a-zA-Z]/.test(telefone.value)) {
      return;
    }

    let valor = telefone.value.replace(/\D/g, '').slice(0, 11);

    if (valor.length > 10) {
      valor = valor.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    } else {
      valor = valor.replace(/(\d{2})(\d)/, '($1) $2');
      valor = valor.replace(/(\d{4})(\d)/, '$1-$2');
    }

    telefone.value = valor;
  });
}