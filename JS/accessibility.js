// Sistema de Acessibilidade - Contraste e Zoom

(function() {
    'use strict';

    // Inicializar preferências do localStorage
    function initAccessibility() {
        // Carregar preferências salvas
        const savedContrast = localStorage.getItem('accessibility_contrast');
        const savedZoom = localStorage.getItem('accessibility_zoom');

        // Aplicar contraste salvo
        if (savedContrast === 'high') {
            document.body.classList.add('high-contrast');
            const bar = document.querySelector('.accessibility-bar');
            if (bar) {
                bar.classList.add('high-contrast');
            }
        }

        // Aplicar zoom salvo (escala de 0.8 a 1.5)
        const zoomScale = savedZoom ? parseFloat(savedZoom) : 1.0; // 1.0 = tamanho padrão (100%)
        applyZoom(zoomScale); // Sempre aplicar para garantir estado inicial correto
    }

    // Função para aplicar zoom que escala TODA a página proporcionalmente
    function applyZoom(scale) {
        // Usar CSS zoom no elemento html para escalar TUDO proporcionalmente
        // O zoom CSS escala todos os elementos, incluindo textos, imagens, espaçamentos, etc.
        document.documentElement.style.zoom = scale;
        
        // Também aplicar no body como fallback para melhor compatibilidade
        document.body.style.zoom = scale;
        
        // Salvar o valor atual para referência
        document.body.setAttribute('data-zoom-scale', scale);
        document.documentElement.setAttribute('data-zoom-scale', scale);
        
        const percentage = scale * 100;
        console.log('Zoom aplicado:', scale + 'x (' + percentage + '%) - Toda a página');
    }

    // Função para trocar contraste
    function toggleContrast() {
        const body = document.body;
        const bar = document.querySelector('.accessibility-bar');
        const btn = document.getElementById('btn-contrast');

        if (body.classList.contains('high-contrast')) {
            // Voltar para tema ESCURO (modo normal do site)
            body.classList.remove('high-contrast');
            if (bar) bar.classList.remove('high-contrast');
            localStorage.setItem('accessibility_contrast', 'normal');
            if (btn) {
                btn.innerHTML = '🌙'; // Lua = modo escuro ativo
                btn.title = 'Ativar Modo Claro (Alto Contraste)';
            }
        } else {
            // Ativar modo CLARO (alto contraste)
            body.classList.add('high-contrast');
            if (bar) bar.classList.add('high-contrast');
            localStorage.setItem('accessibility_contrast', 'high');
            if (btn) {
                btn.innerHTML = '🔆'; // Sol = modo claro ativo
                btn.title = 'Voltar ao Modo Escuro';
            }
        }
    }

    // Função para aumentar zoom (com limite máximo de 1.5x = 150%)
    function increaseZoom() {
        const currentScale = parseFloat(localStorage.getItem('accessibility_zoom')) || 1.0;
        const increment = 0.1; // Aumentar em 10% a cada clique
        const MAX_SCALE = 1.5; // Limite máximo 150%
        
        const newScale = Math.min(MAX_SCALE, currentScale + increment);
        const roundedScale = Math.round(newScale * 10) / 10; // Arredondar para 1 casa decimal
        
        applyZoom(roundedScale);
        localStorage.setItem('accessibility_zoom', roundedScale.toString());
        
        console.log('Zoom aumentado para:', roundedScale + 'x');
    }

    // Função para diminuir zoom (com limite mínimo de 0.8x = 80%)
    function decreaseZoom() {
        const currentScale = parseFloat(localStorage.getItem('accessibility_zoom')) || 1.0;
        const decrement = 0.1; // Diminuir em 10% a cada clique
        const MIN_SCALE = 0.8; // Mínimo 80%
        
        const newScale = Math.max(MIN_SCALE, currentScale - decrement);
        const roundedScale = Math.round(newScale * 10) / 10; // Arredondar para 1 casa decimal
        
        applyZoom(roundedScale);
        localStorage.setItem('accessibility_zoom', roundedScale.toString());
        
        console.log('Zoom diminuído para:', roundedScale + 'x');
    }

    // Criar barra de acessibilidade
    function createAccessibilityBar() {
        // Verificar se já existe
        if (document.querySelector('.accessibility-bar')) {
            return;
        }

        const bar = document.createElement('div');
        bar.className = 'accessibility-bar';
        bar.innerHTML = `
            <div class="accessibility-controls">
                <button id="btn-contrast" class="accessibility-btn" title="Ativar Modo Claro (Alto Contraste)">
                    🌙
                </button>
                <div class="font-size-controls">
                    <button id="btn-decrease-font" class="font-size-btn" title="Diminuir Zoom">A-</button>
                    <button id="btn-increase-font" class="font-size-btn" title="Aumentar Zoom">A+</button>
                </div>
            </div>
        `;

        // Inserir no início do body
        document.body.insertBefore(bar, document.body.firstChild);

        // Adicionar event listeners
        const btnContrast = document.getElementById('btn-contrast');
        const btnIncrease = document.getElementById('btn-increase-font');
        const btnDecrease = document.getElementById('btn-decrease-font');

        if (btnContrast) {
            btnContrast.addEventListener('click', toggleContrast);
        }

        if (btnIncrease) {
            btnIncrease.addEventListener('click', increaseZoom);
        }

        if (btnDecrease) {
            btnDecrease.addEventListener('click', decreaseZoom);
        }

        // Atualizar símbolo do botão de contraste baseado no estado salvo
        const savedContrast = localStorage.getItem('accessibility_contrast');
        if (savedContrast === 'high' && btnContrast) {
            // Modo claro ativo
            btnContrast.innerHTML = '🔆'; // Sol
            btnContrast.title = 'Voltar ao Modo Escuro';
        } else {
            // Modo escuro ativo (padrão)
            btnContrast.innerHTML = '🌙'; // Lua
            btnContrast.title = 'Ativar Modo Claro (Alto Contraste)';
        }
    }

    // Inicializar quando o DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            createAccessibilityBar();
            initAccessibility();
        });
    } else {
        createAccessibilityBar();
        initAccessibility();
    }
})();
