
// Validação de e-mail
export function validarEmail(email) {
    const regra = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regra.test(email.trim());
}

// Validação de telefone
export function validarTelefone(telefone) {
    if (!/^[0-9()\s-]+$/.test(telefone)) {
        return false;
    }

    const numeros = telefone.replace(/\D/g, '');

    return numeros.length === 10 || numeros.length === 11;
}
