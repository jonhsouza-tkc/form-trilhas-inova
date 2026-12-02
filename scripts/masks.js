
// Máscara de telefone
export function mascaraTelefone(valor) {
    valor = valor.replace(/\D/g, '');
    valor = valor.slice(0, 11);

    valor = valor.replace(/^(\d{2})(\d)/, '($1) $2');
    valor = valor.replace(/(\d)(\d{4})$/, '$1-$2');

    return valor;
}

// Máscara de CPF
export function mascaraCPF(valor) {
    valor = valor.replace(/\D/g, '');
    valor = valor.slice(0, 11);

    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');

    return valor;
}

// Máscara de data de nascimento
export function mascaraData(valor) {
    valor = valor.replace(/\D/g, '');
    valor = valor.slice(0, 8);

    valor = valor.replace(/(\d{2})(\d)/, '$1/$2');
    valor = valor.replace(/(\d{2})(\d)/, '$1/$2');

    return valor;
}
