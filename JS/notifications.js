/**
 * Sistema de Notificações Elegante
 * Substitui os alerts padrão por toasts modernos
 */

// Tipos de notificação
const NotificationType = {
    SUCCESS: 'success',
    ERROR: 'error',
    WARNING: 'warning',
    INFO: 'info'
};

// Container de notificações
let notificationContainer = null;

/**
 * Inicializa o container de notificações
 */
function initNotificationContainer() {
    if (!notificationContainer) {
        notificationContainer = document.createElement('div');
        notificationContainer.id = 'notification-container';
        notificationContainer.className = 'notification-container';
        document.body.appendChild(notificationContainer);
    }
    return notificationContainer;
}

/**
 * Exibe uma notificação toast
 * @param {string} message - Mensagem a ser exibida
 * @param {string} type - Tipo da notificação (success, error, warning, info)
 * @param {number} duration - Duração em milissegundos (padrão: 4000)
 */
function showNotification(message, type = NotificationType.INFO, duration = 4000) {
    // Inicializar container se necessário
    const container = initNotificationContainer();
    
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    // Ícone baseado no tipo
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    // Conteúdo da notificação
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${icons[type] || icons.info}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
        <div class="notification-progress"></div>
    `;
    
    // Adicionar ao container
    container.appendChild(notification);
    
    // Trigger de animação
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Remover automaticamente após a duração
    const progressBar = notification.querySelector('.notification-progress');
    if (progressBar && duration > 0) {
        progressBar.style.animation = `notificationProgress ${duration}ms linear`;
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        }, duration);
    }
    
    return notification;
}

/**
 * Funções de conveniência para cada tipo
 */
function showSuccess(message, duration) {
    return showNotification(message, NotificationType.SUCCESS, duration);
}

function showError(message, duration) {
    return showNotification(message, NotificationType.ERROR, duration || 5000);
}

function showWarning(message, duration) {
    return showNotification(message, NotificationType.WARNING, duration);
}

function showInfo(message, duration) {
    return showNotification(message, NotificationType.INFO, duration);
}

/**
 * Substitui o alert padrão
 */
function alert(message) {
    // Detectar tipo pela mensagem
    let type = NotificationType.INFO;
    if (message.includes('✅') || message.includes('sucesso') || message.includes('Sucesso')) {
        type = NotificationType.SUCCESS;
        message = message.replace('✅', '').trim();
    } else if (message.includes('❌') || message.includes('Erro') || message.includes('erro')) {
        type = NotificationType.ERROR;
        message = message.replace('❌', '').trim();
    } else if (message.includes('⚠️') || message.includes('Aviso') || message.includes('aviso')) {
        type = NotificationType.WARNING;
        message = message.replace('⚠️', '').trim();
    }
    
    return showNotification(message, type);
}

/**
 * Exibe um modal de confirmação elegante
 * @param {string} message - Mensagem de confirmação
 * @param {string} title - Título do modal (opcional)
 * @returns {Promise<boolean>} - Promise que resolve com true se confirmado, false se cancelado
 */
function confirmAction(message, title = 'Confirmar ação') {
    return new Promise((resolve) => {
        // Criar overlay
        const overlay = document.createElement('div');
        overlay.className = 'confirm-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.7);
            z-index: 10001;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.2s ease;
        `;
        
        // Criar modal
        const modal = document.createElement('div');
        modal.className = 'confirm-modal';
        modal.style.cssText = `
            background-color: #1a1a1a;
            border: 1px solid #333;
            border-radius: 8px;
            padding: 30px;
            max-width: 400px;
            width: 90%;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
            animation: slideDown 0.3s ease;
        `;
        
        modal.innerHTML = `
            <h3 style="color: #ffffff; margin-bottom: 15px; font-size: 20px;">${title}</h3>
            <p style="color: #cccccc; margin-bottom: 25px; line-height: 1.6;">${message}</p>
            <div style="display: flex; gap: 10px; justify-content: flex-end;">
                <button class="confirm-btn-cancel" style="
                    background-color: #333;
                    color: #ffffff;
                    border: 1px solid #444;
                    padding: 10px 20px;
                    border-radius: 4px;
                    cursor: pointer;
                    font-size: 14px;
                    transition: all 0.2s ease;
                ">Cancelar</button>
                <button class="confirm-btn-ok" style="
                    background-color: #00ff00;
                    color: #000000;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 4px;
                    cursor: pointer;
                    font-size: 14px;
                    font-weight: bold;
                    transition: all 0.2s ease;
                ">Confirmar</button>
            </div>
        `;
        
        overlay.appendChild(modal);
        document.body.appendChild(overlay);
        
        // Estilos de hover
        const cancelBtn = modal.querySelector('.confirm-btn-cancel');
        const okBtn = modal.querySelector('.confirm-btn-ok');
        
        cancelBtn.addEventListener('mouseenter', () => {
            cancelBtn.style.backgroundColor = '#444';
        });
        cancelBtn.addEventListener('mouseleave', () => {
            cancelBtn.style.backgroundColor = '#333';
        });
        
        okBtn.addEventListener('mouseenter', () => {
            okBtn.style.backgroundColor = '#00cc00';
        });
        okBtn.addEventListener('mouseleave', () => {
            okBtn.style.backgroundColor = '#00ff00';
        });
        
        // Função para remover modal
        const removeModal = () => {
            overlay.style.animation = 'fadeOut 0.2s ease';
            setTimeout(() => {
                if (overlay.parentElement) {
                    overlay.remove();
                }
            }, 200);
        };
        
        // Event listeners
        cancelBtn.addEventListener('click', () => {
            resolve(false);
            removeModal();
        });
        
        okBtn.addEventListener('click', () => {
            resolve(true);
            removeModal();
        });
        
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                resolve(false);
                removeModal();
            }
        });
        
        // Adicionar animações CSS se não existirem
        if (!document.getElementById('confirm-modal-styles')) {
            const style = document.createElement('style');
            style.id = 'confirm-modal-styles';
            style.textContent = `
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes fadeOut {
                    from { opacity: 1; }
                    to { opacity: 0; }
                }
                @keyframes slideDown {
                    from { 
                        opacity: 0;
                        transform: translateY(-20px);
                    }
                    to { 
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    });
}

// Substituir confirm padrão (opcional - pode ser ativado se necessário)
// window.confirm = function(message) {
//     return confirmAction(message, 'Confirmar');
// };

// Inicializar quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNotificationContainer);
} else {
    initNotificationContainer();
}

