document.addEventListener('DOMContentLoaded', function() {

    const dashboardTab = document.getElementById('dashboard-tab');
    const usersTab = document.getElementById('users-tab');
    const contentTab = document.getElementById('content-tab');
    const logsTab = document.getElementById('logs-tab');
    const addTab = document.getElementById('add-tab');
    

    const dashboardContent = document.getElementById('dashboard-content');
    const usersContent = document.getElementById('users-content');
    const contentContent = document.getElementById('content-content');
    const logsContent = document.getElementById('logs-content');
    const addContent = document.getElementById('add-content');
    

    function hideAllSections() {
        const sections = document.querySelectorAll('.admin-section');
        sections.forEach(section => {
            section.classList.remove('active');
        });
    }
    

    function activateTab(tab, content) {

        document.querySelectorAll('.admin-nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        

        tab.classList.add('active');
        

        hideAllSections();
        

        if (content) {
            content.classList.add('active');
        }
        
        // Carregar usuários quando a aba de usuários for ativada
        if (content && content.id === 'users-content') {
            carregarUsuarios();
        }
        
        // Carregar logs quando a aba de logs for ativada
        if (content && content.id === 'logs-content') {
            carregarLogs('', 1, 'all');
        }
    }
    
    if (dashboardTab) {
        dashboardTab.addEventListener('click', function(e) {
            e.preventDefault();
            activateTab(dashboardTab, dashboardContent);
        });
    }
    
    if (usersTab) {
        usersTab.addEventListener('click', function(e) {
            e.preventDefault();
            activateTab(usersTab, usersContent);
        });
    }
    
    if (logsTab) {
        logsTab.addEventListener('click', function(e) {
            e.preventDefault();
            activateTab(logsTab, logsContent);
        });
    }
    
    if (contentTab) {
        contentTab.addEventListener('click', function(e) {
            e.preventDefault();
            activateTab(contentTab, contentContent);
        });
    }
    
    if (logsTab) {
        logsTab.addEventListener('click', function(e) {
            e.preventDefault();
            activateTab(logsTab, logsContent);
        });
    }
    
    if (addTab) {
        addTab.addEventListener('click', function(e) {
            e.preventDefault();
            activateTab(addTab, addContent);
        });
    }

    if (dashboardTab && dashboardContent) {
        activateTab(dashboardTab, dashboardContent);
    }
    
    // Funcionalidade do formulário de adicionar conteúdo
    const formAddContent = document.querySelector('.form-add-content');
    if (formAddContent) {
        formAddContent.addEventListener('submit', function(e) {
            e.preventDefault();
            showSuccess('Conteúdo publicado com sucesso!');
            formAddContent.reset();
        });
        
        // Botão "Salvar como Rascunho"
        const btnDraft = document.querySelector('.btn-draft');
        if (btnDraft) {
            btnDraft.addEventListener('click', function() {
                showSuccess('Conteúdo salvo como rascunho!');
                formAddContent.reset();
            });
        }
    }
    
    // ✅ FUNÇÃO ÚNICA E CORRIGIDA para carregar usuários
    function carregarUsuarios(search = '') {
        const tbody = document.querySelector('#users-content tbody');
        if (!tbody) {
            console.error('Tbody não encontrado!');
            return;
        }
        
        tbody.innerHTML = '<tr><td colspan="8" style="text-align: center;">Carregando...</td></tr>';
        
        // ✅ CAMINHO CORRETO - arquivo está na MESMA pasta (HTML)
        const url = `admin_usuarios.php${search ? '?search=' + encodeURIComponent(search) : ''}`;
        
        console.log('🔍 Buscando em:', url);
        
        fetch(url, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            },
            cache: 'no-cache'
        })
        .then(response => {
            console.log('📡 Status:', response.status);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            console.log('✅ Dados recebidos:', data);
            
            if (data.error) {
                tbody.innerHTML = '<tr><td colspan="8" style="text-align: center; color: red;">Erro: ' + data.error + '</td></tr>';
                return;
            }
            
            if (data.usuarios && data.usuarios.length > 0) {
                console.log('👥 Usuários carregados:', data.usuarios.length);
                tbody.innerHTML = '';
                
                data.usuarios.forEach(usuario => {
                    const tr = document.createElement('tr');
                    tr.setAttribute('data-id', usuario.id);
                    tr.innerHTML = `
                        <td>${usuario.nome || 'Não informado'}</td>
                        <td class="td-cpf" style="text-align: center;">${usuario.cpf || 'Não informado'}</td>
                        <td class="td-email" style="text-align: center;">${usuario.email || 'Não informado'}</td>
                        <td>${usuario.plano || 'Básico'}</td>
                        <td class="td-2fa"><span class="badge badge-success">${usuario.tipo_2fa || 'Perguntas de Segurança'}</span></td>
                        <td><span class="badge badge-published">${usuario.status || 'Ativo'}</span></td>
                        <td class="td-data-entrada" style="text-align: center;">${usuario.data_entrada || 'N/A'}</td>
                        <td class="td-acoes" style="text-align: center;">
                            <button class="btn-action edit" data-id="${usuario.id}" title="Editar usuário"><i class="fas fa-edit"></i></button>
                            <button class="btn-action delete" data-id="${usuario.id}" title="Excluir usuário"><i class="fas fa-trash"></i></button>
                        </td>
                    `;
                    tbody.appendChild(tr);
                });
                
                // Adicionar event listeners aos botões após criar as linhas
                adicionarEventListenersUsuarios();
                
            } else {
                console.log('ℹ️ Nenhum usuário encontrado');
                tbody.innerHTML = '<tr><td colspan="8" style="text-align: center;">Nenhum usuário encontrado</td></tr>';
            }
        })
        .catch(error => {
            console.error('❌ Erro completo:', error);
            tbody.innerHTML = '<tr><td colspan="8" style="text-align: center; color: red;">Erro ao carregar usuários: ' + error.message + '</td></tr>';
        });
    }

    // Variável para controlar a página atual dos logs
    let currentLogsPage = 1;
    let currentLogsFilter = 'all';
    
    // ✅ FUNÇÃO para carregar logs com paginação (tornada global para os botões de paginação)
    window.carregarLogs = function(search = '', page = 1, filterType = 'all') {
        const tbody = document.querySelector('#logs-content tbody');
        const paginationContainer = document.getElementById('logs-pagination');
        
        if (!tbody) {
            console.error('Tbody de logs não encontrado!');
            return;
        }
        
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center;">Carregando logs...</td></tr>';
        if (paginationContainer) {
            paginationContainer.style.display = 'none';
        }
        
        const urlParams = new URLSearchParams();
        if (search) {
            urlParams.append('search', search);
        }
        urlParams.append('page', page);
        urlParams.append('filter_type', filterType);
        
        const url = `admin_logs.php?${urlParams.toString()}`;
        
        console.log('🔍 Buscando logs em:', url);
        
        fetch(url, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            },
            cache: 'no-cache'
        })
        .then(response => {
            console.log('📡 Status:', response.status);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            console.log('✅ Logs recebidos:', data);
            
            if (data.error) {
                tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: red;">Erro: ' + data.error + '</td></tr>';
                if (typeof showError === 'function') {
                    showError(data.error);
                }
                return;
            }
            
            if (data.logs && data.logs.length > 0) {
                console.log('📋 Logs carregados:', data.logs.length);
                tbody.innerHTML = '';
                
                data.logs.forEach(log => {
                    const tr = document.createElement('tr');
                    
                    const statusClass = log.status === 'Sucesso' ? 'badge-success-status' : 'badge-error-status';
                    const tipo2FAClass = (log.tipo_2fa === 'Perguntas de Segurança' || log.tipo_2fa === 'Mae' || log.tipo_2fa === 'Nascimento' || log.tipo_2fa === 'Cep') ? 'badge-success' : (log.tipo_2fa === 'Email' ? 'badge-info' : 'badge-warning');
                    
                    tr.innerHTML = `
                        <td>${log.data_hora}</td>
                        <td>${log.nome_usuario}</td>
                        <td class="td-cpf-logs" style="text-align: center;">${log.cpf}</td>
                        <td class="td-2fa-logs" style="text-align: center;"><span class="badge ${tipo2FAClass}">${log.tipo_2fa}</span></td>
                        <td><span class="badge ${statusClass}">${log.status}</span></td>
                    `;
                    
                    tbody.appendChild(tr);
                });
                
                // Exibir paginação se houver mais de 15 logs
                if (data.pagination && data.pagination.total_logs > 15) {
                    currentLogsPage = data.pagination.current_page;
                    renderizarPaginacaoLogs(data.pagination, search, filterType);
                } else {
                    if (paginationContainer) {
                        paginationContainer.style.display = 'none';
                    }
                }
                
            } else {
                console.log('ℹ️ Nenhum log encontrado');
                tbody.innerHTML = '<tr><td colspan="5" style="text-align: center;">Nenhum log encontrado</td></tr>';
                if (paginationContainer) {
                    paginationContainer.style.display = 'none';
                }
            }
        })
        .catch(error => {
            console.error('❌ Erro ao carregar logs:', error);
            tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: red;">Erro ao carregar logs: ' + error.message + '</td></tr>';
            if (typeof showError === 'function') {
                showError('Erro ao carregar logs');
            }
        });
    };
    
    // ✅ Função para renderizar paginação dos logs
    function renderizarPaginacaoLogs(pagination, search = '', filterType = 'all') {
        const paginationContainer = document.getElementById('logs-pagination');
        if (!paginationContainer) return;
        
        const { current_page, total_pages, total_logs } = pagination;
        
        if (total_pages <= 1) {
            paginationContainer.style.display = 'none';
            return;
        }
        
        paginationContainer.style.display = 'block';
        
        let paginationHTML = '<div class="pagination">';
        
        // Botão Anterior
        if (current_page > 1) {
            paginationHTML += `<button class="pagination-btn" onclick="carregarLogs('${search}', ${current_page - 1}, '${filterType}')">‹ Anterior</button>`;
        } else {
            paginationHTML += `<button class="pagination-btn" disabled>‹ Anterior</button>`;
        }
        
        // Números das páginas
        const maxPagesToShow = 5;
        let startPage = Math.max(1, current_page - Math.floor(maxPagesToShow / 2));
        let endPage = Math.min(total_pages, startPage + maxPagesToShow - 1);
        
        if (endPage - startPage < maxPagesToShow - 1) {
            startPage = Math.max(1, endPage - maxPagesToShow + 1);
        }
        
        if (startPage > 1) {
            paginationHTML += `<button class="pagination-btn" onclick="carregarLogs('${search}', 1, '${filterType}')">1</button>`;
            if (startPage > 2) {
                paginationHTML += `<span class="pagination-ellipsis">...</span>`;
            }
        }
        
        for (let i = startPage; i <= endPage; i++) {
            if (i === current_page) {
                paginationHTML += `<button class="pagination-btn active">${i}</button>`;
            } else {
                paginationHTML += `<button class="pagination-btn" onclick="carregarLogs('${search}', ${i}, '${filterType}')">${i}</button>`;
            }
        }
        
        if (endPage < total_pages) {
            if (endPage < total_pages - 1) {
                paginationHTML += `<span class="pagination-ellipsis">...</span>`;
            }
            paginationHTML += `<button class="pagination-btn" onclick="carregarLogs('${search}', ${total_pages}, '${filterType}')">${total_pages}</button>`;
        }
        
        // Botão Próximo
        if (current_page < total_pages) {
            paginationHTML += `<button class="pagination-btn" onclick="carregarLogs('${search}', ${current_page + 1}, '${filterType}')">Próximo ›</button>`;
        } else {
            paginationHTML += `<button class="pagination-btn" disabled>Próximo ›</button>`;
        }
        
        paginationHTML += `</div>`;
        paginationHTML += `<p class="pagination-info">Página ${current_page} de ${total_pages} (${total_logs} logs no total)</p>`;
        
        paginationContainer.innerHTML = paginationHTML;
    }
    
    // ✅ Busca de usuários corrigida
    const searchInput = document.querySelector('#users-content .search-input-admin');
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                carregarUsuarios(this.value);
            }, 500);
        });
    }
    
    // ✅ Busca de logs com filtro melhorado
    const searchInputLogs = document.getElementById('logs-search-input');
    const filterTypeSelect = document.getElementById('logs-filter-type');
    const searchBtnLogs = document.getElementById('logs-search-btn');
    const clearBtnLogs = document.getElementById('logs-clear-btn');
    
    function executarBuscaLogs() {
        const searchValue = searchInputLogs ? searchInputLogs.value.trim() : '';
        const filterType = filterTypeSelect ? filterTypeSelect.value : 'all';
        currentLogsPage = 1;
        currentLogsFilter = filterType;
        carregarLogs(searchValue, 1, filterType);
    }
    
    if (searchBtnLogs) {
        searchBtnLogs.addEventListener('click', executarBuscaLogs);
    }
    
    if (clearBtnLogs) {
        clearBtnLogs.addEventListener('click', function() {
            if (searchInputLogs) {
                searchInputLogs.value = '';
            }
            if (filterTypeSelect) {
                filterTypeSelect.value = 'all';
            }
            currentLogsPage = 1;
            currentLogsFilter = 'all';
            carregarLogs('', 1, 'all');
        });
    }
    
    if (searchInputLogs) {
        // Buscar ao pressionar Enter
        searchInputLogs.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                executarBuscaLogs();
            }
        });
        
        // Busca automática com delay (opcional)
        let searchTimeoutLogs;
        searchInputLogs.addEventListener('input', function() {
            clearTimeout(searchTimeoutLogs);
            // Se o filtro for "Todos", não buscar automaticamente
            const filterType = filterTypeSelect ? filterTypeSelect.value : 'all';
            if (filterType === 'all' && this.value.trim() === '') {
                currentLogsPage = 1;
                carregarLogs('', 1, 'all');
                return;
            }
            // Para outros filtros, buscar após 500ms de inatividade
            searchTimeoutLogs = setTimeout(() => {
                executarBuscaLogs();
            }, 500);
        });
    }
    
    if (filterTypeSelect) {
        filterTypeSelect.addEventListener('change', function() {
            if (this.value === 'all') {
                if (searchInputLogs) {
                    searchInputLogs.value = '';
                }
                currentLogsPage = 1;
                carregarLogs('', 1, 'all');
            }
        });
    }
    
    // ✅ Função para adicionar event listeners aos botões de editar e excluir
    function adicionarEventListenersUsuarios() {
        const editButtons = document.querySelectorAll('#users-content .btn-action.edit');
        const deleteButtons = document.querySelectorAll('#users-content .btn-action.delete');
        
        editButtons.forEach(btn => {
            // Remover listeners anteriores para evitar duplicação
            btn.replaceWith(btn.cloneNode(true));
        });
        
        deleteButtons.forEach(btn => {
            // Remover listeners anteriores para evitar duplicação
            btn.replaceWith(btn.cloneNode(true));
        });
        
        // Adicionar novos listeners
        document.querySelectorAll('#users-content .btn-action.edit').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                if (id) {
                    editarUsuario(id);
                }
            });
        });
        
        document.querySelectorAll('#users-content .btn-action.delete').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                if (id) {
                    excluirUsuario(id);
                }
            });
        });
    }
    
    // ✅ Função para editar usuário
    function editarUsuario(id) {
        const formData = new FormData();
        formData.append('id', id);
        formData.append('acao', 'buscar');
        
        fetch('admin_editar.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                abrirModalEdicao(data.usuario);
            } else {
                showError('Erro ao carregar dados do usuário: ' + (data.error || 'Erro desconhecido'));
            }
        })
        .catch(error => {
            console.error('Erro:', error);
            showError('Erro ao carregar dados do usuário');
        });
    }
    
    // ✅ Função para excluir usuário
    async function excluirUsuario(id) {
        const confirmed = await confirmAction('Tem certeza que deseja excluir este usuário?\n\nEsta ação não pode ser desfeita!', '⚠️ Confirmar exclusão');
        if (!confirmed) {
            return;
        }
        
        const formData = new FormData();
        formData.append('id', id);
        
        fetch('admin_excluir.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showSuccess('Usuário excluído com sucesso!');
                carregarUsuarios(); // Recarregar a lista
            } else {
                showError('Erro ao excluir usuário: ' + (data.error || 'Erro desconhecido'));
            }
        })
        .catch(error => {
            console.error('Erro:', error);
            showError('Erro ao excluir usuário');
        });
    }
    
    // ✅ Função para abrir modal de edição
    function abrirModalEdicao(usuario) {
        // Criar ou atualizar modal
        let modal = document.getElementById('modal-editar-usuario');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'modal-editar-usuario';
            modal.className = 'modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>✏️ Editar Usuário</h2>
                        <span class="modal-close">&times;</span>
                    </div>
                    <div class="modal-body">
                        <form id="form-editar-usuario">
                            <input type="hidden" id="edit-id" name="id">
                            <div class="form-group">
                                <label for="edit-nome">Nome Completo</label>
                                <input type="text" id="edit-nome" name="nome_completo" class="form-input" required>
                            </div>
                            <div class="form-group">
                                <label for="edit-cpf">CPF</label>
                                <input type="text" id="edit-cpf" name="cpf" class="form-input" required>
                            </div>
                            <div class="form-group">
                                <label for="edit-email">Email</label>
                                <input type="email" id="edit-email" name="email" class="form-input" required>
                            </div>
                            <div class="form-group">
                                <label for="edit-perfil">Perfil/Plano</label>
                                <select id="edit-perfil" name="perfil" class="form-input" required>
                                    <option value="comum">Comum</option>
                                    <option value="basico">Básico</option>
                                    <option value="premium">Premium</option>
                                    <option value="familia">Família</option>
                                    <option value="admin">Admin</option>
                                    <option value="master">Master</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="edit-telefone">Telefone</label>
                                <input type="text" id="edit-telefone" name="telefone" class="form-input">
                            </div>
                            <div class="form-group">
                                <label for="edit-endereco">Endereço</label>
                                <input type="text" id="edit-endereco" name="endereco" class="form-input">
                            </div>
                            <div class="form-actions">
                                <button type="submit" class="btn-submit">💾 Salvar Alterações</button>
                                <button type="button" class="btn-cancel modal-close">❌ Cancelar</button>
                            </div>
                        </form>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
            
            // Event listeners do modal
            modal.querySelector('.modal-close').addEventListener('click', function() {
                modal.style.display = 'none';
            });
            
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    modal.style.display = 'none';
                }
            });
            
            // Submit do formulário
            document.getElementById('form-editar-usuario').addEventListener('submit', function(e) {
                e.preventDefault();
                salvarEdicaoUsuario();
            });
        }
        
        // Preencher formulário
        document.getElementById('edit-id').value = usuario.id;
        document.getElementById('edit-nome').value = usuario.nome_completo || '';
        document.getElementById('edit-cpf').value = usuario.cpf || '';
        document.getElementById('edit-email').value = usuario.email || '';
        document.getElementById('edit-perfil').value = usuario.perfil || 'comum';
        document.getElementById('edit-telefone').value = usuario.telefone || '';
        document.getElementById('edit-endereco').value = usuario.endereco || '';
        
        modal.style.display = 'block';
    }
    
    // ✅ Função para salvar edição do usuário
    function salvarEdicaoUsuario() {
        const form = document.getElementById('form-editar-usuario');
        const formData = new FormData(form);
        formData.append('acao', 'salvar');
        
        fetch('admin_editar.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showSuccess('Usuário atualizado com sucesso!');
                document.getElementById('modal-editar-usuario').style.display = 'none';
                carregarUsuarios(); // Recarregar a lista
            } else {
                showError('Erro ao atualizar usuário: ' + (data.error || 'Erro desconhecido'));
            }
        })
        .catch(error => {
            console.error('Erro:', error);
            showError('Erro ao atualizar usuário');
        });
    }
    
    // ✅ Carregar usuários automaticamente se já estiver na aba
    if (usersContent && usersContent.classList.contains('active')) {
        carregarUsuarios();
    }
    
    // ✅ Carregar logs automaticamente se já estiver na aba
    if (logsContent && logsContent.classList.contains('active')) {
        carregarLogs('', 1, 'all');
    }
    
    // Event listeners para botões de conteúdo
    const editButtonsContent = document.querySelectorAll('#content-content .btn-action.edit');
    const deleteButtonsContent = document.querySelectorAll('#content-content .btn-action.delete');
    
    editButtonsContent.forEach(btn => {
        btn.addEventListener('click', function() {
            showInfo('Função de edição de conteúdo em desenvolvimento');
        });
    });
    
    deleteButtonsContent.forEach(btn => {
        btn.addEventListener('click', async function() {
            const confirmed = await confirmAction('Tem certeza que deseja deletar este conteúdo?', 'Confirmar exclusão');
            if (confirmed) {
                showSuccess('Conteúdo deletado com sucesso');
            }
        });
    });
});
