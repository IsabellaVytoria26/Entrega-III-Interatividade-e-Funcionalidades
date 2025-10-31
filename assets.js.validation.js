// Sistema de Verificação de Consistência de Dados em Formulários
// Seção: Validações Específicas
function validarCPF(cpf) {
    cpf = cpf.replace(/\D/g, '');
    if (cpf.length !== 11) return false;
    // Lógica básica de validação de CPF (pode ser expandida)
    let soma = 0;
    for (let i = 0; i < 9; i++) soma += parseInt(cpf[i]) * (10 - i);
    let resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf[9])) return false;
    soma = 0;
    for (let i = 0; i < 10; i++) soma += parseInt(cpf[i]) * (11 - i);
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    return resto === parseInt(cpf[10]);
}

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Seção: Validação Geral e Avisos
function validarCampo(campo) {
    const erroSpan = document.getElementById('erro-' + campo.id);
    let mensagem = '';

    if (!campo.checkValidity()) {
        if (campo.validity.valueMissing) {
            mensagem = 'Este campo é obrigatório.';
        } else if (campo.validity.typeMismatch) {
            mensagem = campo.type === 'email' ? 'E-mail inválido.' : 'Formato inválido.';
        } else if (campo.validity.patternMismatch) {
            if (campo.id === 'cpf') {
                mensagem = validarCPF(campo.value) ? '' : 'CPF inválido.';
            } else if (campo.id === 'cep') {
                mensagem = 'CEP deve ter formato 00000-000.';
            } else {
                mensagem = 'Formato incorreto.';
            }
        }
    } else {
        if (campo.id === 'email' && !validarEmail(campo.value)) {
            mensagem = 'E-mail deve ter formato válido (ex.: nome@dominio.com).';
        }
    }

    if (erroSpan) {
        erroSpan.textContent = mensagem;
        erroSpan.style.display = mensagem ? 'block' : 'none';
    }
    campo.classList.toggle('invalid', !!mensagem);
}

function validarFormulario(form) {
    let valido = true;
    const campos = form.querySelectorAll('input[required], select[required]');
    campos.forEach(validarCampo);

    const alertDiv = document.getElementById('alert');
    if (alertDiv) {
        alertDiv.style.display = 'none';
        alertDiv.className = 'alert';
    }

    if (!valido || [...campos].some(c => c.classList.contains('invalid'))) {
        if (alertDiv) {
            alertDiv.textContent = 'Corrija os erros destacados e tente novamente.';
            alertDiv.classList.add('error');
            alertDiv.style.display = 'block';
        }
        return false;
    } else {
        if (alertDiv) {
            alertDiv.textContent = 'Formulário enviado com sucesso!';
            alertDiv.classList.add('success');
            alertDiv.style.display = 'block';
        }
        showToast('Cadastro realizado!', 'success');
        openModal('modal');
        form.reset();
        return true;
    }
}

// Seção: Eventos de Validação
document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            validarFormulario(form);
        });

        // Validação em tempo real
        const campos = form.querySelectorAll('input, select');
        campos.forEach(campo => {
            campo.addEventListener('blur', () => validarCampo(campo));
            campo.addEventListener('input', () => validarCampo(campo));
        });
    });
});