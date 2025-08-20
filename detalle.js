// JavaScript para detalle.html - Página de detalle del planeta
const API_BASE_URL = 'https://dragonball-api.com/api';

document.addEventListener('DOMContentLoaded', function() {
    loadPlanetDetail();
    addAnimations();
});

async function loadPlanetDetail() {
    const loadingSpinner = document.getElementById('loadingSpinner');
    const planetDetail = document.getElementById('planetDetail');
    const errorMessage = document.getElementById('errorMessage');

    // Obtener ID del planeta desde URL
    const urlParams = new URLSearchParams(window.location.search);
    const planetId = urlParams.get('id');

    if (!planetId) {
        showError('No se especificó un planeta válido');
        return;
    }

    // Mostrar spinner
    loadingSpinner.style.display = 'block';
    planetDetail.style.display = 'none';
    errorMessage.style.display = 'none';

    try {
        const response = await fetch(`${API_BASE_URL}/planets/${planetId}`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const planet = await response.json();
        
        // Renderizar detalle del planeta
        renderPlanetDetail(planet);

        // Ocultar spinner y mostrar contenido
        loadingSpinner.style.display = 'none';
        planetDetail.style.display = 'block';

        // Actualizar título de la página
        document.title = `${planet.name} - Dragon Ball Universe`;

    } catch (error) {
        console.error('Error al cargar detalle del planeta:', error);
        showError('Error al cargar la información del planeta');
    }
}

function renderPlanetDetail(planet) {
    const planetDetail = document.getElementById('planetDetail');
    
    const statusClass = planet.isDestroyed ? 'status-destroyed' : 'status-active';
    const statusText = planet.isDestroyed ? 'Destruido' : 'Activo';
    const statusIcon = planet.isDestroyed ? 'fa-times-circle' : 'fa-check-circle';

    planetDetail.innerHTML = `
        <div class="planet-hero">
            <img src="${planet.image}" alt="${planet.name}" class="planet-hero-image" onerror="handleImageError(this)">
            <div class="planet-hero-overlay">
                <h1 class="planet-detail-name">${planet.name}</h1>
                <span class="planet-status ${statusClass}">
                    <i class="fas ${statusIcon}"></i>
                    Estado: ${statusText}
                </span>
            </div>
        </div>
        
        <div class="planet-detail-content">
            <div class="planet-info-section">
                <h3 class="info-title">
                    <i class="fas fa-info-circle"></i>
                    Información del Planeta
                </h3>
                <p class="planet-detail-description">${planet.description}</p>
                
                <div class="planet-stats">
                    <div class="stat-item">
                        <i class="fas fa-globe"></i>
                        <span class="stat-label">Nombre:</span>
                        <span class="stat-value">${planet.name}</span>
                    </div>
                    <div class="stat-item">
                        <i class="fas ${statusIcon}"></i>
                        <span class="stat-label">Estado:</span>
                        <span class="stat-value ${statusClass}">${statusText}</span>
                    </div>
                    <div class="stat-item">
                        <i class="fas fa-hashtag"></i>
                        <span class="stat-label">ID:</span>
                        <span class="stat-value">#${planet.id}</span>
                    </div>
                </div>
            </div>

            ${planet.characters && planet.characters.length > 0 ? renderCharactersSection(planet.characters) : ''}
        </div>
    `;

    // Agregar animaciones
    planetDetail.classList.add('fade-in');
}

function renderCharactersSection(characters) {
    return `
        <div class="characters-section">
            <h3 class="characters-title">
                <i class="fas fa-users"></i>
                Personajes Relacionados (${characters.length})
            </h3>
            <div class="characters-grid">
                ${characters.map(character => `
                    <div class="character-card">
                        <img src="${character.image}" alt="${character.name}" class="character-image" onerror="handleCharacterImageError(this)">
                        <h4 class="character-name">${character.name}</h4>
                        <p class="character-race">
                            <i class="fas fa-dna"></i>
                            ${character.race}
                        </p>
                        <p class="character-gender">
                            <i class="fas ${character.gender === 'Male' ? 'fa-mars' : 'fa-venus'}"></i>
                            ${character.gender}
                        </p>
                        <div class="character-power">
                            <span class="power-label">Poder:</span>
                            <span class="power-value">${formatPower(character.ki)}</span>
                        </div>
                        <div class="character-affiliation">
                            <i class="fas fa-flag"></i>
                            ${character.affiliation}
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function formatPower(power) {
    if (!power || power === 'unknown') return 'Desconocido';
    return power.toLocaleString();
}

function showError(message) {
    const loadingSpinner = document.getElementById('loadingSpinner');
    const planetDetail = document.getElementById('planetDetail');
    const errorMessage = document.getElementById('errorMessage');

    loadingSpinner.style.display = 'none';
    planetDetail.style.display = 'none';
    errorMessage.style.display = 'block';
    
    const errorText = errorMessage.querySelector('p');
    if (errorText) {
        errorText.textContent = message;
    }
}

function addAnimations() {
    // Intersection Observer para animaciones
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
        const elements = document.querySelectorAll('.character-card, .planet-info-section');
        elements.forEach(el => observer.observe(el));
    }, 500);
}

// Función para manejar errores de imagen de planetas
function handleImageError(img) {
    img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjMWExYTFhIi8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjIwMCIgcj0iNjAiIGZpbGw9IiNmZjZiMzUiLz4KPHRleHQgeD0iMTUwIiB5PSIzMDAiIGZpbGw9IiNjY2NjY2MiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNiIgdGV4dC1hbmNob3I9Im1pZGRsZSI+UGxhbmV0YSBEcmFnb24gQmFsbDwvdGV4dD4KPC9zdmc+';
    img.alt = 'Imagen del planeta no disponible';
}

// Función para manejar errores de imagen de personajes
function handleCharacterImageError(img) {
    img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iNDAiIGZpbGw9IiMxYTFhMWEiLz4KPGNpcmNsZSBjeD0iNDAiIGN5PSIzMCIgcj0iMTUiIGZpbGw9IiNmZjZiMzUiLz4KPGVsbGlwc2UgY3g9IjQwIiBjeT0iNTUiIHJ4PSIyMCIgcnk9IjEwIiBmaWxsPSIjZmY2YjM1Ii8+Cjx0ZXh0IHg9IjQwIiB5PSI3NSIgZmlsbD0iI2NjY2NjYyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkRCPC90ZXh0Pgo8L3N2Zz4K';
    img.alt = 'Imagen del personaje no disponible';
}

// Agregar estilos CSS adicionales para la página de detalle
const additionalStyles = `
    .planet-info-section {
        margin-bottom: 3rem;
    }

    .info-title {
        font-family: 'Orbitron', monospace;
        font-size: 1.8rem;
        color: var(--text-light);
        margin-bottom: 1.5rem;
        display: flex;
        align-items: center;
        gap: 10px;
    }

    .info-title i {
        color: var(--primary-color);
    }

    .planet-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1rem;
        margin-top: 2rem;
        padding: 1.5rem;
        background: var(--gradient-secondary);
        border-radius: var(--border-radius);
        border: 1px solid rgba(255, 107, 53, 0.1);
    }

    .stat-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 0.5rem;
    }

    .stat-item i {
        color: var(--primary-color);
        width: 20px;
    }

    .stat-label {
        font-weight: 500;
        color: var(--text-gray);
    }

    .stat-value {
        font-weight: 700;
        color: var(--text-light);
    }

    .characters-title {
        display: flex;
        align-items: center;
        gap: 10px;
        justify-content: center;
    }

    .characters-title i {
        color: var(--primary-color);
    }

    .character-power {
        margin: 0.5rem 0;
        padding: 0.3rem 0.8rem;
        background: rgba(255, 107, 53, 0.1);
        border-radius: 15px;
        border: 1px solid rgba(255, 107, 53, 0.3);
    }

    .power-label {
        font-size: 0.8rem;
        color: var(--text-gray);
    }

    .power-value {
        font-weight: 700;
        color: var(--accent-color);
        margin-left: 5px;
    }

    .character-affiliation {
        font-size: 0.9rem;
        color: var(--text-gray);
        display: flex;
        align-items: center;
        gap: 5px;
        margin-top: 0.5rem;
    }

    .character-gender {
        font-size: 0.9rem;
        color: var(--text-gray);
        display: flex;
        align-items: center;
        gap: 5px;
        margin-bottom: 0.5rem;
    }
`;

// Agregar estilos al documento
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);
