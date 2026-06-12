// Gerenciamento de autenticação e exibição no header

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Auth.js carregado');
    verificarSessao();
    
    // Verificar novamente após um delay (para garantir que funciona após redirecionamento)
    setTimeout(() => {
        verificarSessao();
    }, 1000);
    
    // Verificar permissões se estiver na página admin
    if (window.location.pathname.includes('admin.html')) {
        verificarAdmin();
    }
});

// Verificar sessão periodicamente (a cada 3 segundos) para manter atualizado
setInterval(() => {
    verificarSessao();
}, 3000);

function verificarSessao() {
    // Determinar o caminho correto baseado na localização atual
    const pathname = window.location.pathname;
    const href = window.location.href;
    let caminho = '';
    
    // Verificar se está na pasta HTML ou na raiz
    if (pathname.includes('/HTML/') || href.includes('/HTML/')) {
        caminho = 'verificar_sessao.php';
    } else {
        caminho = 'HTML/verificar_sessao.php';
    }
    
    console.log('🔍 Verificando sessão em:', caminho);
    console.log('🔍 Pathname:', pathname);
    console.log('🔍 Href:', href);
    
    fetch(caminho, {
        method: 'GET',
        cache: 'no-cache',
        credentials: 'same-origin'
    })
        .then(response => {
            console.log('📡 Response status:', response.status);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.text();
        })
        .then(text => {
            console.log('📄 Response text:', text);
            try {
                const data = JSON.parse(text);
                console.log('✅ Dados da sessão parseados:', data);
                atualizarHeader(data);
            } catch (e) {
                console.error('❌ Erro ao parsear JSON:', e);
                console.error('📄 Texto recebido:', text);
                atualizarHeader({ logado: false });
            }
        })
        .catch(error => {
            console.error('❌ Erro ao verificar sessão:', error);
            atualizarHeader({ logado: false });
        });
}

function atualizarHeader(sessao) {
    console.log('📝 Atualizando header. Usuário logado:', sessao.logado);
    console.log('📝 Dados completos:', sessao);
    
    // Aguardar um pouco para garantir que o DOM está pronto
    setTimeout(() => {
        const nav = document.querySelector('.nav');
        if (!nav) {
            console.warn('⚠️ Elemento .nav não encontrado');
            return;
        }

        // Controlar visibilidade do botão Admin baseado no perfil
        const adminBtn = document.getElementById('btn-admin-nav');
        if (adminBtn) {
            // Mostrar apenas se for master ou admin
            if (sessao.logado && (sessao.perfil === 'master' || sessao.perfil === 'admin')) {
                adminBtn.style.display = '';
                console.log('✅ Botão Admin visível para perfil:', sessao.perfil);
            } else {
                adminBtn.style.display = 'none';
                console.log('❌ Botão Admin oculto. Perfil:', sessao.perfil || 'não logado');
            }
        }

        // Controlar visibilidade do botão Perfil baseado no login
        const perfilBtn = document.querySelector('.nav-btn.btn-perfil');
        if (perfilBtn) {
            // Mostrar apenas se estiver logado
            if (sessao.logado) {
                perfilBtn.style.display = '';
                console.log('✅ Botão Perfil visível - usuário logado');
            } else {
                perfilBtn.style.display = 'none';
                console.log('❌ Botão Perfil oculto - usuário não logado');
            }
        }

        // Remover elementos de login/logout existentes
        const loginBtnExistente = document.getElementById('btn-login');
        const logoutBtnExistente = document.getElementById('btn-logout');
        const userInfoExistente = document.getElementById('user-info');
        const userContainerExistente = document.getElementById('user-container');
        const authButtonsContainer = document.querySelector('.auth-buttons');
        
        if (loginBtnExistente) loginBtnExistente.remove();
        if (logoutBtnExistente) logoutBtnExistente.remove();
        if (userInfoExistente) userInfoExistente.remove();
        if (userContainerExistente) userContainerExistente.remove();

        if (sessao.logado && sessao.nome) {
            console.log('✅ Usuário logado:', sessao.nome);
            
            // Se existe o container auth-buttons, substituir pelo nome do usuário
            if (authButtonsContainer) {
                console.log('✅ Encontrou auth-buttons, substituindo...');
                
                // Criar container para nome do usuário e logout
                const userContainer = document.createElement('div');
                userContainer.id = 'user-container';
                userContainer.className = 'user-container';
                
                // Criar elemento com nome do usuário
                const userInfo = document.createElement('div');
                userInfo.id = 'user-info';
                userInfo.className = 'user-info';
                userInfo.innerHTML = `
                    <span class="user-name">👤 ${sessao.nome || sessao.usuario || 'Usuário'}</span>
                `;

                // Criar botão de logout
                const logoutBtn = document.createElement('a');
                logoutBtn.id = 'btn-logout';
                logoutBtn.className = 'nav-btn btn-logout';
                
                // Determinar o caminho correto baseado na localização atual
                const pathname = window.location.pathname;
                const href = window.location.href;
                if (pathname.includes('/HTML/') || href.includes('/HTML/')) {
                    logoutBtn.href = 'logout.php';
                } else {
                    logoutBtn.href = 'HTML/logout.php';
                }
                
                logoutBtn.textContent = 'Sair';
                logoutBtn.onclick = async function(e) {
                    e.preventDefault();
                    const confirmed = await confirmAction('Deseja realmente sair?', 'Confirmar logout');
                    if (confirmed) {
                        window.location.href = logoutBtn.href;
                    }
                    return false;
                };

                // Adicionar elementos ao container
                userContainer.appendChild(userInfo);
                userContainer.appendChild(logoutBtn);
                
                // Substituir o auth-buttons pelo user-container
                authButtonsContainer.replaceWith(userContainer);
                
                console.log('✅ Header atualizado - nome do usuário exibido');
            } else {
                console.log('⚠️ auth-buttons não encontrado, criando elementos diretamente');
                
                // Se não existe o container, criar elementos normalmente
                const userInfo = document.createElement('div');
                userInfo.id = 'user-info';
                userInfo.className = 'user-info';
                userInfo.innerHTML = `
                    <span class="user-name">👤 ${sessao.nome || sessao.usuario || 'Usuário'}</span>
                `;

                const logoutBtn = document.createElement('a');
                logoutBtn.id = 'btn-logout';
                logoutBtn.className = 'nav-btn btn-logout';
                
                const pathname = window.location.pathname;
                const href = window.location.href;
                if (pathname.includes('/HTML/') || href.includes('/HTML/')) {
                    logoutBtn.href = 'logout.php';
                } else {
                    logoutBtn.href = 'HTML/logout.php';
                }
                
                logoutBtn.textContent = 'Sair';
                logoutBtn.onclick = async function(e) {
                    e.preventDefault();
                    const confirmed = await confirmAction('Deseja realmente sair?', 'Confirmar logout');
                    if (confirmed) {
                        window.location.href = logoutBtn.href;
                    }
                    return false;
                };

                nav.appendChild(userInfo);
                nav.appendChild(logoutBtn);
            }
        } else {
            console.log('ℹ️ Usuário não logado, mostrando botões de login/cadastro');
            
            // Remover user-container se existir e restaurar auth-buttons
            const userContainerExistente = document.getElementById('user-container');
            if (userContainerExistente) {
                console.log('🔄 Restaurando auth-buttons...');
                
                // Restaurar auth-buttons
                const authButtons = document.createElement('div');
                authButtons.className = 'auth-buttons';
                
                const pathname = window.location.pathname;
                const href = window.location.href;
                const isInHTML = pathname.includes('/HTML/') || href.includes('/HTML/');
                const isAdminPage = pathname.includes('admin.html') || href.includes('admin.html');
                
                // No admin.html, mostrar apenas o botão Cadastrar
                if (!isAdminPage) {
                    const loginBtn = document.createElement('a');
                    loginBtn.href = isInHTML ? 'login.html' : 'HTML/login.html';
                    loginBtn.className = 'nav-btn btn-login-header';
                    loginBtn.textContent = 'Entrar';
                    authButtons.appendChild(loginBtn);
                }
                
                const cadastroBtn = document.createElement('a');
                cadastroBtn.href = isInHTML ? 'cadastro.html' : 'HTML/cadastro.html';
                cadastroBtn.className = 'nav-btn btn-cadastro-header';
                cadastroBtn.textContent = 'Cadastrar';
                authButtons.appendChild(cadastroBtn);
                
                userContainerExistente.replaceWith(authButtons);
            } else {
                // Mostrar botões de login/cadastro se existirem
                if (authButtonsContainer) {
                    authButtonsContainer.style.display = 'flex';
                }
            }
        }
    }, 200); // Delay para garantir que o DOM está pronto
}

// Verificar se usuário é admin
async function verificarAdmin() {
    if (!window.location.pathname.includes('admin.html')) return true;
    
    try {
        console.log('🔐 Verificando permissões...');
        
        // Determinar o caminho correto
        const pathname = window.location.pathname;
        const href = window.location.href;
        let caminho = '';
        
        if (pathname.includes('/HTML/') || href.includes('/HTML/')) {
            caminho = 'verificar_sessao.php';
        } else {
            caminho = 'HTML/verificar_sessao.php';
        }
        
        const response = await fetch(caminho);
        const data = await response.json();
        
        console.log('🎯 DADOS COMPLETOS DA SESSÃO:', data);
        
        if (!data.logado) {
            console.log('❌ Usuário não está logado');
            showError('Você precisa estar logado para acessar o painel admin!');
            
            if (pathname.includes('/HTML/')) {
                window.location.href = 'login.html';
            } else {
                window.location.href = 'HTML/login.html';
            }
            return false;
        }
        
        console.log('📊 Perfil encontrado:', data.perfil);
        console.log('👤 Usuário:', data.usuario);
        
        if (data.perfil !== 'master' && data.perfil !== 'admin') {
            console.log('❌ Perfil não é master/admin:', data.perfil);
            showWarning('Acesso restrito a administradores master! Seu perfil: ' + data.perfil);
            
            if (pathname.includes('/HTML/')) {
                window.location.href = '../index.html';
            } else {
                window.location.href = 'index.html';
            }
            return false;
        }
        
        console.log('✅ Acesso permitido para admin master:', data.usuario);
        return true;
        
    } catch (error) {
        console.error('❌ Erro ao verificar sessão:', error);
        showError('Erro de conexão. Tente novamente.');
        return false;
    }
}
