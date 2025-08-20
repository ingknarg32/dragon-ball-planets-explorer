// JavaScript para planetas.html - Consumo de API y renderizado
const API_BASE_URL = 'https://dragonball-api.com/api';
let currentPage = 1;
let totalPages = 1;

document.addEventListener('DOMContentLoaded', function() {
    loadPlanets();
    addAnimations();
});

async function loadPlanets(page = 1) {
    const loadingSpinner = document.getElementById('loadingSpinner');
    const planetsGrid = document.getElementById('planetsGrid');
    const errorMessage = document.getElementById('errorMessage');
    const pagination = document.getElementById('pagination');

    // Mostrar spinner y ocultar otros elementos
    loadingSpinner.style.display = 'block';
    planetsGrid.style.display = 'none';
    errorMessage.style.display = 'none';
    pagination.style.display = 'none';

    try {
        const response = await fetch(`${API_BASE_URL}/planets?page=${page}&limit=10`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        // Actualizar variables globales
        currentPage = data.meta.currentPage;
        totalPages = data.meta.totalPages;

        // Renderizar planetas
        renderPlanets(data.items);
        renderPagination(data.meta, data.links);

        // Ocultar spinner y mostrar contenido
        loadingSpinner.style.display = 'none';
        planetsGrid.style.display = 'grid';
        pagination.style.display = 'flex';

    } catch (error) {
        console.error('Error al cargar planetas:', error);
        
        // Mostrar mensaje de error
        loadingSpinner.style.display = 'none';
        errorMessage.style.display = 'block';
    }
}

function renderPlanets(planets) {
    const planetsGrid = document.getElementById('planetsGrid');
    planetsGrid.innerHTML = '';

    planets.forEach((planet, index) => {
        const planetCard = createPlanetCard(planet);
        planetCard.style.animationDelay = `${index * 0.1}s`;
        planetsGrid.appendChild(planetCard);
    });
}

function createPlanetCard(planet) {
    const card = document.createElement('div');
    card.className = 'planet-card fade-in';
    card.onclick = () => navigateToPlanetDetail(planet.id);

    const statusClass = planet.isDestroyed ? 'status-destroyed' : 'status-active';
    const statusText = planet.isDestroyed ? 'Destruido' : 'Activo';

    card.innerHTML = `
        <img src="${planet.image}" alt="${planet.name}" class="planet-image" loading="lazy">
        <div class="planet-info">
            <h3 class="planet-name">${planet.name}</h3>
            <span class="planet-status ${statusClass}">
                <i class="fas ${planet.isDestroyed ? 'fa-times-circle' : 'fa-check-circle'}"></i>
                ${statusText}
            </span>
            <p class="planet-description">${planet.description}</p>
            <a href="#" class="planet-link" onclick="event.stopPropagation(); navigateToPlanetDetail(${planet.id})">
                Ver detalles <i class="fas fa-arrow-right"></i>
            </a>
        </div>
    `;

    return card;
}

function renderPagination(meta, links) {
    const pagination = document.getElementById('pagination');
    pagination.innerHTML = '';

    // Botón anterior
    if (links.previous) {
        const prevButton = document.createElement('button');
        prevButton.className = 'pagination-button';
        prevButton.innerHTML = '<i class="fas fa-chevron-left"></i> Anterior';
        prevButton.onclick = () => loadPlanets(currentPage - 1);
        pagination.appendChild(prevButton);
    }

    // Números de página
    for (let i = 1; i <= totalPages; i++) {
        const pageButton = document.createElement('button');
        pageButton.className = `pagination-button ${i === currentPage ? 'active' : ''}`;
        pageButton.textContent = i;
        pageButton.onclick = () => loadPlanets(i);
        pagination.appendChild(pageButton);
    }

    // Botón siguiente
    if (links.next) {
        const nextButton = document.createElement('button');
        nextButton.className = 'pagination-button';
        nextButton.innerHTML = 'Siguiente <i class="fas fa-chevron-right"></i>';
        nextButton.onclick = () => loadPlanets(currentPage + 1);
        pagination.appendChild(nextButton);
    }
}

function navigateToPlanetDetail(planetId) {
    window.location.href = `detalle.html?id=${planetId}`;
}

function addAnimations() {
    // Intersection Observer para animaciones al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('slide-in');
            }
        });
    }, observerOptions);

    // Observar elementos cuando se carguen
    setTimeout(() => {
        const cards = document.querySelectorAll('.planet-card');
        cards.forEach(card => observer.observe(card));
    }, 100);
}

// Función para manejar errores de imagen
function handleImageError(img) {
    img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjMWExYTFhIi8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNDAiIGZpbGw9IiNmZjZiMzUiLz4KPHRleHQgeD0iMTUwIiB5PSIxNjAiIGZpbGw9IiNjY2NjY2MiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+UGxhbmV0YSBEcmFnb24gQmFsbDwvdGV4dD4KPC9zdmc+';
    img.alt = 'Imagen no disponible';
}
