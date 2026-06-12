// Dados dos conteúdos
const contentData = [
    {
        id: 1,
        title: "Ação Explosiva",
        type: "Filme",
        year: 2024,
        duration: "2h 15min",
        genre: "Ação",
        description: "Um thriller de ação alternativa que vai te manter na ponta da cadeira.",
        rating: 4.8,
        image: "./IMG/image1.jpg"
    },
    {
        id: 2,
        title: "Série Thriller",
        type: "Série",
        year: 2023,
        duration: "8 episódios",
        genre: "Thriller",
        description: "Uma série de mistérios que vai te deixar sem ar a cada episódio.",
        rating: 4.6,
        image: "./IMG/image2.jpg"
    },
    {
        id: 3,
        title: "Comédia Romântica",
        type: "Filme",
        year: 2024,
        duration: "1h 45min",
        genre: "Comédia",
        description: "Uma comédia leve e divertida sobre o amor nos tempos modernos.",
        rating: 4.3,
        image: "./IMG/image3.jpg"
    },
    {
        id: 4,
        title: "Natureza Selvagem",
        type: "Documentário",
        year: 2024,
        duration: "10 horas",
        genre: "Documentário",
        description: "Uma jornada fascinante pela natureza selvagem do planeta.",
        rating: 4.9,
        image: "./IMG/image4.jpg"
    },
    {
        id: 5,
        title: "Drama Original",
        type: "Série",
        year: 2023,
        duration: "12 episódios",
        genre: "Drama",
        description: "Um drama original UniFlix que explora relações humanas complexas.",
        rating: 4.7,
        image: "./IMG/image5.jpg"
    },
    {
        id: 6,
        title: "Suspense Cinematográfico",
        type: "Filme",
        year: 2024,
        duration: "2h 05min",
        genre: "Suspense",
        description: "Um suspense psicológico que vai mexer com sua mente.",
        rating: 4.5,
        image: "./IMG/image1.jpg"
    }
];

let currentCarouselIndex = 0;

// Inicializar a página
document.addEventListener('DOMContentLoaded', () => {
    populateCarousel();
    populateContentGrids();
    
    // Definir o primeiro item do carrossel como ativo
    if (contentData.length > 0) {
        updateHeroContent(contentData[0]);
    }
});

// Preencher o carrossel com imagens
function populateCarousel() {
    const heroCarousel = document.getElementById('heroCarousel');
    heroCarousel.innerHTML = '';
    
    contentData.forEach((item, index) => {
        const carouselItem = document.createElement('div');
        carouselItem.className = 'carousel-item';
        if (index === 0) carouselItem.classList.add('active');
        
        carouselItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
        `;
        
        carouselItem.addEventListener('click', () => {
            selectCarouselItem(index);
        });
        
        heroCarousel.appendChild(carouselItem);
    });
}

// Preencher os grids de conteúdo
function populateContentGrids() {
    const populareGrid = document.getElementById('populareGrid');
    const continuarGrid = document.getElementById('continuarGrid');
    
    populareGrid.innerHTML = '';
    continuarGrid.innerHTML = '';
    
    // Populares (primeiros 4 itens)
    contentData.slice(0, 4).forEach((item) => {
        const card = createContentCard(item);
        populareGrid.appendChild(card);
    });
    
    // Continuar Assistindo (últimos 3 itens)
    contentData.slice(3, 6).forEach((item) => {
        const card = createContentCard(item);
        continuarGrid.appendChild(card);
    });
}

// Criar um card de conteúdo
function createContentCard(item) {
    const card = document.createElement('div');
    card.className = 'content-card';
    
    card.innerHTML = `
        <img src="${item.image}" alt="${item.title}">
        <h3>${item.title}</h3>
    `;
    
    // Ao clicar no card, atualizar o hero content
    card.addEventListener('click', () => {
        const index = contentData.indexOf(item);
        selectCarouselItem(index);
        
        // Scroll para o topo para ver o hero content
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    return card;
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
    const heroCarousel = document.getElementById('heroCarousel');
    const itemWidth = 150 + 15; // Largura do item + gap
    const offset = index * itemWidth - (heroCarousel.offsetWidth / 2) + (itemWidth / 2);
    
    heroCarousel.scrollLeft = offset;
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
