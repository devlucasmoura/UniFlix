// Dados dos conteúdos - CATÁLOGO EXPANDIDO
const contentData = [
    // Filmes de Ação
    {
        id: 1,
        title: "Ação Explosiva",
        type: "Filme",
        year: 2024,
        duration: "2h 15min",
        genre: "Ação",
        description: "Um thriller de ação alternativa que vai te manter na ponta da cadeira.",
        rating: 4.8,
        image: "../IMG/image1.jpg"
    },
    {
        id: 2,
        title: "Apocalipse na UNISUAM",
        type: "Filme",
        year: 2024,
        duration: "2h 05min",
        genre: "Ação",
        description: "Quando um vírus zumbi ataca a universidade, um grupo de estudantes precisa sobreviver.",
        rating: 4.9,
        image: "../IMG/apocalipse.jpg"
    },
    {
        id: 3,
        title: "Operação Resgate",
        type: "Filme",
        year: 2023,
        duration: "2h 10min",
        genre: "Ação",
        description: "Um ex-militar precisa resgatar sua família de um grupo terrorista.",
        rating: 4.7,
        image: "../IMG/operacao_resgate.jpg"
    },
    {
        id: 4,
        title: "Velocidade Máxima",
        type: "Filme",
        year: 2024,
        duration: "1h 55min",
        genre: "Ação",
        description: "Corridas ilegais nas ruas da cidade com carros tunados e muita adrenalina.",
        rating: 4.5,
        image: "../IMG/velocidade_maxima.jpg"
    },
    {
        id: 5,
        title: "Zona de Combate",
        type: "Filme",
        year: 2023,
        duration: "2h 20min",
        genre: "Ação",
        description: "Soldados de elite enfrentam uma missão impossível em território inimigo.",
        rating: 4.6,
        image: "../IMG/zona_combate.jpg"
    },
    
    // Séries de Suspense/Thriller
    {
        id: 6,
        title: "O Segredo do Bloco C",
        type: "Série",
        year: 2024,
        duration: "8 episódios",
        genre: "Thriller",
        description: "Mistérios sombrios assombram o antigo bloco da universidade.",
        rating: 4.8,
        image: "../IMG/segredo.jpg"
    },
    {
        id: 7,
        title: "Os Corredores do Medo",
        type: "Série",
        year: 2024,
        duration: "10 episódios",
        genre: "Terror",
        description: "Estudantes desaparecem misteriosamente nos corredores da faculdade à noite.",
        rating: 4.7,
        image: "../IMG/corredor.jpg"
    },
    {
        id: 8,
        title: "A Sala 203",
        type: "Série",
        year: 2023,
        duration: "6 episódios",
        genre: "Terror",
        description: "Uma sala de aula abandonada guarda segredos aterrorizantes do passado.",
        rating: 4.6,
        image: "../IMG/sala.jpg"
    },
    {
        id: 9,
        title: "Mistério Noir",
        type: "Série",
        year: 2024,
        duration: "12 episódios",
        genre: "Thriller",
        description: "Um detetive investiga crimes obscuros em uma cidade sombria.",
        rating: 4.9,
        image: "../IMG/conspiracao.jpg"
    },
    {
        id: 10,
        title: "Conspiração Total",
        type: "Série",
        year: 2023,
        duration: "10 episódios",
        genre: "Thriller",
        description: "Uma jornalista descobre uma conspiração governamental perigosa.",
        rating: 4.5,
        image: "../IMG/conspiracao.jpg"
    },
    
    // Comédias Românticas
    {
        id: 11,
        title: "Presos no Elevador",
        type: "Filme",
        year: 2024,
        duration: "1h 45min",
        genre: "Comédia",
        description: "Dois estudantes rivais ficam presos no elevador e descobrem o amor.",
        rating: 4.3,
        image: "../IMG/elevador.jpg"
    },
    {
        id: 12,
        title: "Chuva de Amor no Campus",
        type: "Filme",
        year: 2024,
        duration: "2h 05min",
        genre: "Romance",
        description: "Uma comédia romântica que se passa durante dias chuvosos na universidade.",
        rating: 4.5,
        image: "../IMG/chuva.jpg"
    },
    {
        id: 13,
        title: "Amor Inesperado",
        type: "Filme",
        year: 2023,
        duration: "1h 50min",
        genre: "Romance",
        description: "Dois colegas de trabalho descobrem que são almas gêmeas.",
        rating: 4.4,
        image: "../IMG/amor_paris.jpg"
    },
    {
        id: 14,
        title: "Verão do Amor",
        type: "Filme",
        year: 2024,
        duration: "1h 55min",
        genre: "Romance",
        description: "Um romance de verão que muda a vida de dois jovens para sempre.",
        rating: 4.6,
        image: "../IMG/verao_amor.jpg"
    },
    {
        id: 15,
        title: "Casamento às Cegas",
        type: "Filme",
        year: 2023,
        duration: "2h 00min",
        genre: "Comédia",
        description: "Um casal se conhece online e decide se casar sem nunca ter se visto.",
        rating: 4.2,
        image: "../IMG/casamento_cegas.jpg"
    },
    
    // Dramas
    {
        id: 16,
        title: "Noites de Bonsucesso",
        type: "Série",
        year: 2024,
        duration: "10 episódios",
        genre: "Drama",
        description: "As noites de Bonsucesso não são o que parecem. Drama intenso e envolvente.",
        rating: 4.9,
        image: "../IMG/noites.jpg"
    },
    {
        id: 17,
        title: "Nosso Capítulo",
        type: "Série",
        year: 2023,
        duration: "12 episódios",
        genre: "Drama",
        description: "Um drama original UniFlix que explora relações humanas complexas.",
        rating: 4.7,
        image: "../IMG/capitulo.jpg"
    },
    {
        id: 18,
        title: "The Mess of Class B",
        type: "Série",
        year: 2024,
        duration: "8 episódios",
        genre: "Comédia",
        description: "A turma mais bagunceira da UNISUAM vive aventuras hilárias.",
        rating: 4.8,
        image: "../IMG/classe.jpg"
    },
    {
        id: 19,
        title: "Lágrimas do Destino",
        type: "Filme",
        year: 2023,
        duration: "2h 15min",
        genre: "Drama",
        description: "Uma história emocionante sobre superação e esperança.",
        rating: 4.7,
        image: "../IMG/vidas_cruzadas.jpg"
    },
    {
        id: 20,
        title: "Vidas Cruzadas",
        type: "Série",
        year: 2024,
        duration: "10 episódios",
        genre: "Drama",
        description: "Quatro histórias que se entrelaçam de forma surpreendente.",
        rating: 4.6,
        image: "../IMG/vidas_cruzadas.jpg"
    },
    
    // Documentários
    {
        id: 21,
        title: "Natureza Selvagem",
        type: "Documentário",
        year: 2024,
        duration: "1h 30min",
        genre: "Documentário",
        description: "Uma jornada fascinante pela vida selvagem em diferentes continentes.",
        rating: 4.9,
        image: "../IMG/planeta_terra.jpg"
    },
    {
        id: 22,
        title: "História da UNISUAM",
        type: "Documentário",
        year: 2023,
        duration: "1h 15min",
        genre: "Documentário",
        description: "A trajetória inspiradora da Universidade UNISUAM ao longo dos anos.",
        rating: 4.5,
        image: "../IMG/historia_unisuam.jpg"
    },
    {
        id: 23,
        title: "Oceanos Profundos",
        type: "Documentário",
        year: 2024,
        duration: "1h 45min",
        genre: "Documentário",
        description: "Explore as profundezas dos oceanos e suas criaturas misteriosas.",
        rating: 4.8,
        image: "../IMG/oceanos.jpg"
    },
    {
        id: 24,
        title: "Planeta Terra 2050",
        type: "Documentário",
        year: 2024,
        duration: "2h 00min",
        genre: "Documentário",
        description: "Como será nosso planeta nas próximas décadas? Uma análise científica.",
        rating: 4.7,
        image: "../IMG/planeta_terra.jpg"
    },
    
    // Mais Ação e Aventura
    {
        id: 25,
        title: "Caçadores de Tesouros",
        type: "Filme",
        year: 2024,
        duration: "2h 10min",
        genre: "Aventura",
        description: "Exploradores buscam um tesouro perdido em ruínas antigas.",
        rating: 4.6,
        image: "../IMG/cacadores_tesouros.jpg"
    },
    {
        id: 26,
        title: "Invasão Alienígena",
        type: "Filme",
        year: 2023,
        duration: "2h 25min",
        genre: "Ficção Científica",
        description: "A humanidade luta pela sobrevivência contra uma invasão extraterrestre.",
        rating: 4.8,
        image: "../IMG/invasao_alienigena.jpg"
    },
    {
        id: 27,
        title: "Piratas do Caribe Moderno",
        type: "Filme",
        year: 2024,
        duration: "2h 15min",
        genre: "Aventura",
        description: "Piratas modernos navegam pelos mares em busca de fortuna.",
        rating: 4.5,
        image: "../IMG/piratas.jpg"
    },
    {
        id: 28,
        title: "Guerreiros do Futuro",
        type: "Filme",
        year: 2023,
        duration: "2h 30min",
        genre: "Ficção Científica",
        description: "Em um futuro distópico, guerreiros lutam pela liberdade.",
        rating: 4.7,
        image: "../IMG/guerreiros_futuro.jpg"
    },
    
    // Mais Séries
    {
        id: 29,
        title: "Família Unida",
        type: "Série",
        year: 2024,
        duration: "15 episódios",
        genre: "Comédia",
        description: "Uma família maluca enfrenta situações hilárias no dia a dia.",
        rating: 4.4,
        image: "../IMG/familia_unida.jpg"
    },
    {
        id: 30,
        title: "Médicos de Plantão",
        type: "Série",
        year: 2023,
        duration: "12 episódios",
        genre: "Drama",
        description: "A rotina intensa de médicos em um hospital de emergência.",
        rating: 4.6,
        image: "../IMG/medicos.jpg"
    },
    {
        id: 31,
        title: "Detetives Particulares",
        type: "Série",
        year: 2024,
        duration: "10 episódios",
        genre: "Policial",
        description: "Dois detetives excêntricos resolvem casos impossíveis.",
        rating: 4.7,
        image: "../IMG/detetives.jpg"
    },
    {
        id: 32,
        title: "Sobreviventes",
        type: "Série",
        year: 2024,
        duration: "8 episódios",
        genre: "Suspense",
        description: "Após um desastre global, sobreviventes lutam por recursos.",
        rating: 4.8,
        image: "../IMG/sobreviventes.jpg"
    },
    
    // Filmes Variados
    {
        id: 33,
        title: "O Grande Assalto",
        type: "Filme",
        year: 2024,
        duration: "2h 05min",
        genre: "Crime",
        description: "Um grupo de ladrões planeja o assalto do século.",
        rating: 4.6,
        image: "../IMG/grande_assalto.jpg"
    },
    {
        id: 34,
        title: "Fantasmas do Passado",
        type: "Filme",
        year: 2023,
        duration: "1h 50min",
        genre: "Terror",
        description: "Uma casa assombrada revela segredos terríveis de seus antigos moradores.",
        rating: 4.5,
        image: "../IMG/fantasmas.jpg"
    },
    {
        id: 35,
        title: "Corrida Contra o Tempo",
        type: "Filme",
        year: 2024,
        duration: "1h 45min",
        genre: "Suspense",
        description: "Um homem tem 24 horas para salvar sua família de um sequestro.",
        rating: 4.7,
        image: "../IMG/corrida_tempo.jpg"
    },
    {
        id: 36,
        title: "Amor em Paris",
        type: "Filme",
        year: 2023,
        duration: "2h 00min",
        genre: "Romance",
        description: "Dois estranhos se apaixonam durante uma viagem romântica a Paris.",
        rating: 4.4,
        image: "../IMG/amor_paris.jpg"
    },
    {
        id: 37,
        title: "A Última Fronteira",
        type: "Filme",
        year: 2024,
        duration: "2h 20min",
        genre: "Ficção Científica",
        description: "Astronautas exploram um planeta desconhecido em busca de vida.",
        rating: 4.8,
        image: "../IMG/ultima_fronteira.jpg"
    },
    {
        id: 38,
        title: "Vingança Silenciosa",
        type: "Filme",
        year: 2023,
        duration: "2h 10min",
        genre: "Ação",
        description: "Um assassino busca vingança contra aqueles que destruíram sua vida.",
        rating: 4.6,
        image: "../IMG/vinganca.jpg"
    },
    {
        id: 39,
        title: "Comédia Stand-Up",
        type: "Especial",
        year: 2024,
        duration: "1h 15min",
        genre: "Comédia",
        description: "Os melhores comediantes do Brasil em apresentações hilárias.",
        rating: 4.5,
        image: "../IMG/standup.jpg"
    },
    {
        id: 40,
        title: "Mistérios Antigos",
        type: "Documentário",
        year: 2024,
        duration: "1h 40min",
        genre: "Documentário",
        description: "Investigação sobre civilizações antigas e seus mistérios não resolvidos.",
        rating: 4.7,
        image: "../IMG/misterios_antigos.jpg"
    }
];

let currentCarouselIndex = 0;
let currentGenreFilter = 'Todos';
let currentTypeFilter = 'Todos';

// Função para aplicar os filtros
function applyFilters() {
    let filteredContent = contentData;

    // 1. Filtrar por Gênero
    if (currentGenreFilter !== 'Todos') {
        filteredContent = filteredContent.filter(item => item.genre === currentGenreFilter);
    }

    // 2. Filtrar por Tipo
    if (currentTypeFilter !== 'Todos') {
        filteredContent = filteredContent.filter(item => item.type === currentTypeFilter);
    }

    // 3. Atualizar o carrossel e o grid
    populateCarousel(filteredContent);
    populateContentGrid(filteredContent);
    updateResultsCount(filteredContent.length);
}

// Função para lidar com o clique no filtro de Gênero
function handleGenreFilterClick(genre) {
    currentGenreFilter = genre;
    currentTypeFilter = 'Todos'; // Resetar o filtro de tipo ao mudar o gênero
    applyFilters();
    updateFilterButtons('genre', genre);
    updateFilterButtons('type', 'Todos');
}

// Função para lidar com o clique no filtro de Tipo
function handleTypeFilterClick(type) {
    currentTypeFilter = type;
    currentGenreFilter = 'Todos'; // Resetar o filtro de gênero ao mudar o tipo
    applyFilters();
    updateFilterButtons('type', type);
    updateFilterButtons('genre', 'Todos');
}

// Função para atualizar o estado visual dos botões de filtro
function updateFilterButtons(filterType, activeValue) {
    const filterButtons = document.querySelectorAll(`.filter-group button[data-filter-type="${filterType}"]`);
    filterButtons.forEach(button => {
        const value = button.getAttribute('data-filter-value');
        if (value === activeValue) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
}

// Função para criar os botões de filtro dinamicamente
function createFilterButtons() {
    const genres = [...new Set(contentData.map(item => item.genre))];
    const types = [...new Set(contentData.map(item => item.type))];
    
    const genreFilterGroup = document.getElementById('genreFilterGroup');
    const typeFilterGroup = document.getElementById('typeFilterGroup');

    // Botões de Gênero
    genreFilterGroup.innerHTML = '';
    // Botão "Todos"
    let allGenreButton = document.createElement('button');
    allGenreButton.className = 'filter-btn active';
    allGenreButton.setAttribute('data-filter-type', 'genre');
    allGenreButton.setAttribute('data-filter-value', 'Todos');
    allGenreButton.innerHTML = '<span class="filter-icon">⚙</span> Todos os Gêneros';
    allGenreButton.addEventListener('click', () => handleGenreFilterClick('Todos'));
    genreFilterGroup.appendChild(allGenreButton);

    genres.forEach(genre => {
        let button = document.createElement('button');
        button.className = 'filter-btn';
        button.setAttribute('data-filter-type', 'genre');
        button.setAttribute('data-filter-value', genre);
        button.textContent = genre;
        button.addEventListener('click', () => handleGenreFilterClick(genre));
        genreFilterGroup.appendChild(button);
    });

    // Botões de Tipo
    typeFilterGroup.innerHTML = '';
    // Botão "Todos"
    let allTypeButton = document.createElement('button');
    allTypeButton.className = 'filter-btn active';
    allTypeButton.setAttribute('data-filter-type', 'type');
    allTypeButton.setAttribute('data-filter-value', 'Todos');
    allTypeButton.textContent = 'Todos os Tipos';
    allTypeButton.addEventListener('click', () => handleTypeFilterClick('Todos'));
    typeFilterGroup.appendChild(allTypeButton);

    types.forEach(type => {
        let button = document.createElement('button');
        button.className = 'filter-btn';
        button.setAttribute('data-filter-type', 'type');
        button.setAttribute('data-filter-value', type);
        button.textContent = type;
        button.addEventListener('click', () => handleTypeFilterClick(type));
        typeFilterGroup.appendChild(button);
    });
}

// Modificar a função performSearch para usar applyFilters
function performSearch(query) {
    const searchTerm = query.toLowerCase().trim();
    
    if (searchTerm === '') {
        // Se a pesquisa estiver vazia, aplicar os filtros atuais
        currentGenreFilter = 'Todos';
        currentTypeFilter = 'Todos';
        updateFilterButtons('genre', 'Todos');
        updateFilterButtons('type', 'Todos');
        applyFilters();
        return;
    }

    // Filtrar o conteúdo
    const filteredContent = contentData.filter(item => 
        item.title.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm) ||
        item.genre.toLowerCase().includes(searchTerm)
    );

    // Atualizar o carrossel e o grid com os resultados
    populateCarousel(filteredContent);
    populateContentGrid(filteredContent);
    updateResultsCount(filteredContent.length);

    // Esconder o hero content se houver resultados filtrados
    const heroContent = document.getElementById('heroContent');
    if (heroContent) {
        heroContent.style.display = filteredContent.length > 0 ? 'none' : 'block';
    }
}

// Modificar o DOMContentLoaded para chamar createFilterButtons
document.addEventListener('DOMContentLoaded', () => {
    // ... (código existente)
    createFilterButtons(); // Adicionar chamada para criar os botões
    // ... (código existente)
});

// Inicializar a página
const searchInput = document.querySelector('.search-input');
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch(searchInput.value);
    }
});
document.addEventListener('DOMContentLoaded', () => {
    // Verificar se há um termo de pesquisa na URL
    const urlParams = new URLSearchParams(window.location.search);
    const searchTerm = urlParams.get('search');
    
    createFilterButtons(); // Criar os botões de filtro

    if (searchTerm) {
        searchInput.value = searchTerm;
        performSearch(searchTerm);
    } else {
        populateCarousel(contentData);
        populateContentGrid(contentData);
        setupCarouselControls();
        
        // Definir o primeiro item do carrossel como ativo
        if (contentData.length > 0) {
            updateHeroContent(contentData[0]);
        }
        updateResultsCount(contentData.length);
    }
});

// Preencher o carrossel com imagens
function populateCarousel(data) {
    const carousel = document.getElementById('carousel');
    carousel.innerHTML = '';
    
    data.forEach((item, index) => {
        const carouselItem = document.createElement('div');
        carouselItem.className = 'carousel-item';
        if (index === 0) carouselItem.classList.add('active');
        
        carouselItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
        `;
        
        carouselItem.addEventListener('click', () => {
            selectCarouselItem(index);
        });
        
        carousel.appendChild(carouselItem);
    });
}

// Preencher o grid de conteúdo
function populateContentGrid(data) {
    const contentGrid = document.getElementById('contentGrid');
    contentGrid.innerHTML = '';
    
    data.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'content-card';
        
        card.innerHTML = `
            <div class="card-image">
                <img src="${item.image}" alt="${item.title}">
                <span class="card-label">${item.type}</span>
            </div>
            <div class="card-info">
                <h3>${item.title}</h3>
                <div class="card-meta">
                    <span class="year">${item.year}</span>
                    <span class="duration">${item.duration}</span>
                    <span class="genre">${item.genre}</span>
                </div>
                <p class="card-description">${item.description}</p>
                <div class="card-rating">
                    <span class="star">★</span>
                    <span class="rating">${item.rating}</span>
                </div>
                <button class="btn-watch">▶ Assistir Agora</button>
            </div>
        `;
        
        // Ao clicar no card, ir para a página de detalhes
        card.addEventListener('click', () => {
            window.location.href = `detalhes.html?id=${item.id}`;
        });
        
        contentGrid.appendChild(card);
    });
}

// Selecionar um item do carrossel
function selectCarouselItem(index) {
    currentCarouselIndex = index;
    
    // Atualizar o carrossel visualmente
    const carouselItems = document.querySelectorAll('.carousel-item');
    carouselItems.forEach((item, i) => {
        item.classList.toggle('active', i === index);
    });
    
    // Rolar o carrossel para o item selecionado
    scrollCarouselToItem(index);
    
    // Atualizar o hero content
    updateHeroContent(contentData[index]);
}

// Rolar o carrossel para mostrar o item selecionado
function scrollCarouselToItem(index) {
    const carousel = document.getElementById('carousel');
    const itemWidth = 200 + 15; // Largura do item + gap
    const offset = index * itemWidth - (carousel.parentElement.offsetWidth / 2) + (itemWidth / 2);
    
    carousel.parentElement.scrollLeft = offset;
}

// Atualizar o hero content com a imagem e informações
function updateHeroContent(item) {
    const heroBackground = document.getElementById('heroBackground');
    const heroTitle = document.getElementById('heroTitle');
    const heroDescription = document.getElementById('heroDescription');
    
    // Atualizar o fundo com a imagem
    heroBackground.style.backgroundImage = `linear-gradient(135deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.7) 100%), url('${item.image}')`;
    
    // Atualizar as informações
    heroTitle.textContent = item.title;
    heroDescription.textContent = `${item.type} • ${item.year} • ${item.genre}`;
}

// Configurar os controles do carrossel
function setupCarouselControls() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.addEventListener('click', () => {
        currentCarouselIndex = (currentCarouselIndex - 1 + contentData.length) % contentData.length;
        selectCarouselItem(currentCarouselIndex);
    });
    
    nextBtn.addEventListener('click', () => {
        currentCarouselIndex = (currentCarouselIndex + 1) % contentData.length;
        selectCarouselItem(currentCarouselIndex);
    });
}

// Atualizar o contador de resultados
function updateResultsCount(count) {
    const resultsCount = document.getElementById('resultsCount');
    resultsCount.textContent = `${count} resultado(s) encontrado(s)`;
}

// Função de pesquisa
function performSearch(query) {
    const searchTerm = query.toLowerCase().trim();
    
    if (searchTerm === '') {
        // Se a pesquisa estiver vazia, mostrar todo o conteúdo
        populateCarousel(contentData);
        populateContentGrid(contentData);
        updateResultsCount(contentData.length);
        return;
    }

    // Filtrar o conteúdo
    const filteredContent = contentData.filter(item => 
        item.title.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm) ||
        item.genre.toLowerCase().includes(searchTerm)
    );

    // Atualizar o carrossel e o grid com os resultados
    populateCarousel(filteredContent);
    populateContentGrid(filteredContent);
    updateResultsCount(filteredContent.length);

    // Esconder o hero content se houver resultados filtrados
    const heroContent = document.getElementById('heroContent');
    if (heroContent) {
        heroContent.style.display = filteredContent.length > 0 ? 'none' : 'block';
    }
}

// Chamar a função para atualizar o contador
// updateResultsCount(contentData.length); // Removido para ser chamado dentro do DOMContentLoaded
