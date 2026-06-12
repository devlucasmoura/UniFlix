// Seleciona o formulário
const form = document.querySelector('.cadastro-form');

	// Seleciona os campos pelo ID
	const nome = document.getElementById('nome');
	const nascimento = document.getElementById('nascimento');
	const mae = document.getElementById('mae');
	const cpf = document.getElementById('cpf');
	const email = document.getElementById('email');
	const telefone = document.getElementById('telefone');
	const cep = document.getElementById('cep');
	const endereco = document.getElementById('endereco');
	const login = document.getElementById('login');
	const senha = document.getElementById('senha');
	const confirmaSenha = document.getElementById('confirmaSenha');
	const sexo = document.getElementById('sexo');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // impede envio automático

    // Limpa mensagens de erro anteriores
    document.querySelectorAll('.erro').forEach(div => div.remove());

	// 1. Verifica se os campos estão preenchidos
	const campos = [nome, nascimento, sexo, mae, cpf, email, telefone, cep, endereco, login, senha, confirmaSenha]; // Todos os campos do formulário (Regra 1)
    for (let campo of campos) {
        if (!campo.value.trim()) {
            mostrarErro(campo, 'Este campo é obrigatório.');
	        // return;
        }
    }

    // 2. Validação do nome
    if (nome.value.trim().length < 15 || nome.value.trim().length > 80) {
        mostrarErro(nome, 'O nome deve ter entre 15 e 80 caracteres.');
	        // return;
    }
    if (!/^[A-Za-zÀ-ú\s]+$/.test(nome.value.trim())) { // apenas letras e espaços
        mostrarErro(nome, 'O nome deve conter apenas letras.');
        return;
    }

    // 3. Validação CPF (digito verificador)
    if (!validarCPF(cpf.value.trim())) {
        mostrarErro(cpf, 'CPF inválido.');
        return;
    }

    // 4. Validação do CEP (Regra 4)
    const cepLimpo = cep.value.trim().replace(/\D/g, '');
    if (cepLimpo.length !== 8) {
        mostrarErro(cep, 'CEP inválido. Deve conter 8 dígitos.');
        return;
    }

	    // 5. Validação do telefone (Regra 5)
	    if (!/^\(\+55\)\d{2}-\d{8,9}$/.test(telefone.value.trim())) {
	        mostrarErro(telefone, 'O telefone deve ter o formato (+55)XX-XXXXXXXX.');
	        return;
	    }

    // 6. Validação do login
    if (!/^[A-Za-z]{6}$/.test(login.value.trim())) {
        mostrarErro(login, 'O login deve ter exatamente 6 letras.');
        return;
    }

	    // 7. Validação da senha (Regra 7)
	    // A regra 7 diz "8 caracteres alfabéticos, criptografada"
	    const senhaValue = senha.value.trim();
	    if (senhaValue.length !== 8) {
	        mostrarErro(senha, 'A senha deve ter exatamente 8 caracteres.');
	        return;
	    }
	    if (!/^[A-Za-zÀ-ú]+$/.test(senhaValue)) {
	        mostrarErro(senha, 'A senha deve conter apenas letras (8 caracteres alfabéticos).');
	        return;
	    }

	    // 8. Confirmação da senha (Regra 8)
	    if (senha.value.trim() !== confirmaSenha.value.trim()) {
	        mostrarErro(confirmaSenha, 'As senhas não coincidem.');
	        return;
	    }

    // Se passou por todas as validações
    form.submit();
});

// Função para mostrar erro dinamicamente
function mostrarErro(campo, mensagem) {
    const erro = document.createElement('div');
    erro.className = 'erro';
    erro.style.color = 'red';
    erro.textContent = mensagem;
    campo.insertAdjacentElement('afterend', erro);
}

// Função para validar CPF
function validarCPF(strCPF) {
    strCPF = strCPF.replace(/[^\d]+/g, ''); // remove tudo que não é número
    if (strCPF.length !== 11) return false;

    let soma = 0;
    let resto;

    // Primeiro dígito verificador
    for (let i = 1; i <= 9; i++) soma += parseInt(strCPF.substring(i-1, i)) * (11 - i);
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(strCPF.substring(9, 10))) return false;

    // Segundo dígito verificador
    soma = 0;
    for (let i = 1; i <= 10; i++) soma += parseInt(strCPF.substring(i-1, i)) * (12 - i);
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(strCPF.substring(10, 11))) return false;

    return true;
}

// Função para limpar o formulário
function limparFormulario() {
    // Buscar todos os campos diretamente pelos IDs
    const campos = {
        nome: document.getElementById('nome'),
        nascimento: document.getElementById('nascimento'),
        mae: document.getElementById('mae'),
        cpf: document.getElementById('cpf'),
        email: document.getElementById('email'),
        telefone: document.getElementById('telefone'),
        cep: document.getElementById('cep'),
        endereco: document.getElementById('endereco'),
        login: document.getElementById('login'),
        senha: document.getElementById('senha'),
        confirmaSenha: document.getElementById('confirmaSenha'),
        sexo: document.getElementById('sexo'),
        termos: document.getElementById('termos')
    };
    
    // Limpar todos os campos de input
    Object.keys(campos).forEach(key => {
        const campo = campos[key];
        if (campo) {
            if (campo.type === 'checkbox') {
                campo.checked = false;
            } else if (campo.tagName === 'SELECT') {
                campo.selectedIndex = 0;
            } else {
                campo.value = '';
                // Disparar evento input para garantir que máscaras sejam atualizadas
                campo.dispatchEvent(new Event('input', { bubbles: true }));
            }
        }
    });
    
    // Limpar mensagens de erro
    document.querySelectorAll('.erro').forEach(div => div.remove());
    
    // Limpar qualquer estado de validação visual
    const inputs = document.querySelectorAll('.cadastro-form input, .cadastro-form select');
    inputs.forEach(input => {
        input.classList.remove('error', 'invalid');
        input.style.border = '';
    });
    
    console.log('Formulário limpo com sucesso!');
}

// Máscara para CEP
function aplicarMascaraCEP(input) {
    input.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 5) {
            value = value.substring(0, 5) + '-' + value.substring(5, 8);
        }
        e.target.value = value;
    });
}

// Função para buscar CEP na API ViaCEP
async function buscarCEP(cep) {
    const cepLimpo = cep.replace(/\D/g, '');
    
    if (cepLimpo.length !== 8) {
        return null;
    }
    
    try {
        const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
        const data = await response.json();
        
        if (data.erro) {
            return null;
        }
        
        return data;
    } catch (error) {
        console.error('Erro ao buscar CEP:', error);
        return null;
    }
}

// Preencher endereço automaticamente ao sair do campo CEP
function configurarBuscaCEP() {
    const cepInput = document.getElementById('cep');
    const enderecoInput = document.getElementById('endereco');
    
    if (cepInput && enderecoInput) {
        cepInput.addEventListener('blur', async function() {
            const cepValue = cepInput.value.trim();
            
            if (cepValue.length === 9) { // 00000-000
                const enderecoAntigo = enderecoInput.value;
                enderecoInput.value = 'Buscando endereço...';
                enderecoInput.disabled = true;
                
                const dados = await buscarCEP(cepValue);
                
                if (dados && !dados.erro) {
                    // Preencher endereço no formato: Rua, Número, Bairro, Cidade, Estado
                    const enderecoCompleto = `${dados.logradouro || ''}, ${dados.bairro || ''}, ${dados.localidade || ''}, ${dados.uf || ''}`.replace(/^,\s*|,\s*$/g, '');
                    enderecoInput.value = enderecoCompleto;
                } else {
                    enderecoInput.value = enderecoAntigo;
                    mostrarErro(cepInput, 'CEP não encontrado. Você pode preencher o endereço manualmente.');
                }
                
                enderecoInput.disabled = false;
            }
        });
    }
}

// Event listener para o botão Limpar Tela
document.addEventListener('DOMContentLoaded', function() {
    // Aplicar máscara de CEP
    const cepInput = document.getElementById('cep');
    if (cepInput) {
        aplicarMascaraCEP(cepInput);
    }
    
    // Configurar busca automática de CEP
    configurarBuscaCEP();
    
    const btnLimpar = document.getElementById('btn-limpar');
    if (btnLimpar) {
        btnLimpar.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Botão Limpar Tela clicado!');
            limparFormulario();
            return false;
        });
    } else {
        console.error('Botão btn-limpar não encontrado!');
    }
    
    // Lógica de seleção de planos
    const planItems = document.querySelectorAll('.plan-item');

    planItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove a classe 'selected' de todos os planos
            planItems.forEach(p => p.classList.remove('selected'));

            // Adiciona a classe 'selected' ao plano clicado
            this.classList.add('selected');
        });
    });
});
