# 🌍 Dragon Ball Planets Explorer

Un proyecto web moderno que consume la API de Dragon Ball para mostrar información detallada sobre los planetas del universo Dragon Ball.

## 🚀 Características

- **Diseño Moderno**: Interfaz futurista con animaciones CSS avanzadas
- **Responsive**: Optimizado para todos los dispositivos
- **API en Tiempo Real**: Consume datos actualizados de la Dragon Ball API
- **Navegación Fluida**: Transiciones suaves entre páginas
- **Grid Dinámico**: Visualización en cuadrícula de todos los planetas
- **Detalles Completos**: Información detallada de cada planeta y sus personajes
- **Manejo de Errores**: Sistema robusto de manejo de errores y estados de carga

## 📁 Estructura del Proyecto

```
dragon-ball-planets/
├── index.html          # Página principal
├── planetas.html       # Lista de planetas en grid
├── detalle.html        # Página de detalle de planeta
├── styles.css          # Estilos CSS modernos
├── main.js             # JavaScript para página principal
├── planetas.js         # JavaScript para lista de planetas
├── detalle.js          # JavaScript para página de detalle
└── README.md           # Documentación
```

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Animaciones, Grid, Flexbox, Variables CSS
- **JavaScript Vanilla**: Fetch API, DOM manipulation
- **Dragon Ball API**: https://dragonball-api.com/api
- **Font Awesome**: Iconografía
- **Google Fonts**: Tipografías Orbitron y Roboto

## 🎨 Características de Diseño

### Paleta de Colores
- **Primario**: #ff6b35 (Naranja Dragon Ball)
- **Secundario**: #f7931e (Naranja dorado)
- **Acento**: #ffd700 (Dorado)
- **Fondo**: #0a0a0a (Negro profundo)
- **Tarjetas**: #1a1a1a (Gris oscuro)

### Animaciones
- Rotación de planetas
- Efectos de hover 3D
- Transiciones suaves
- Partículas flotantes
- Efectos de brillo (glow)

## 📱 Páginas

### 1. Página Principal (index.html)
- Hero section con animación de planeta
- Características del proyecto
- Navegación hacia la lista de planetas

### 2. Lista de Planetas (planetas.html)
- Grid responsivo de planetas
- Información básica de cada planeta
- Estado (Activo/Destruido)
- Paginación
- Loading states

### 3. Detalle de Planeta (detalle.html)
- Imagen hero del planeta
- Información completa
- Lista de personajes relacionados
- Estadísticas del planeta

## 🔧 Instalación y Uso

1. **Clonar o descargar** el proyecto
2. **Abrir** `index.html` en un navegador web
3. **Navegar** por las diferentes secciones

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conexión a internet (para consumir la API)

## 🌐 API Endpoints Utilizados

```javascript
// Lista de planetas con paginación
GET https://dragonball-api.com/api/planets?page=1&limit=10

// Detalle de planeta específico
GET https://dragonball-api.com/api/planets/{id}
```

## 📊 Funcionalidades JavaScript

### Consumo de API
```javascript
// Fetch con manejo de errores
async function loadPlanets(page = 1) {
    try {
        const response = await fetch(`${API_BASE_URL}/planets?page=${page}&limit=10`);
        const data = await response.json();
        renderPlanets(data.items);
    } catch (error) {
        showError('Error al cargar planetas');
    }
}
```

### Renderizado Dinámico
- Creación de elementos DOM
- Manejo de estados de carga
- Paginación dinámica
- Navegación entre páginas

## 🎯 Características Destacadas

### 1. **Diseño Futurista**
- Gradientes dinámicos
- Efectos de neón
- Animaciones CSS avanzadas
- Tipografía espacial (Orbitron)

### 2. **UX/UI Excepcional**
- Loading spinners personalizados
- Estados de error elegantes
- Transiciones fluidas
- Feedback visual inmediato

### 3. **Código Limpio**
- Separación de responsabilidades
- Funciones modulares
- Comentarios descriptivos
- Manejo robusto de errores

### 4. **Responsive Design**
- Mobile-first approach
- Breakpoints optimizados
- Grid adaptativo
- Navegación móvil

## 🚀 Optimizaciones

- **Lazy loading** de imágenes
- **Debounce** en interacciones
- **Intersection Observer** para animaciones
- **Error boundaries** para manejo de fallos
- **Fallback images** para imágenes rotas

## 📈 Mejoras Futuras

- [ ] Búsqueda y filtros
- [ ] Modo oscuro/claro
- [ ] Favoritos locales
- [ ] PWA (Progressive Web App)
- [ ] Caché offline
- [ ] Compartir en redes sociales

## 👨‍💻 Desarrollo

Este proyecto fue desarrollado siguiendo las mejores prácticas de desarrollo web moderno:

- **Semántica HTML5**
- **CSS Grid y Flexbox**
- **JavaScript ES6+**
- **API REST consumption**
- **Responsive Web Design**
- **Progressive Enhancement**

## 📄 Licencia

Proyecto educativo para demostración de habilidades en desarrollo web front-end.

---

**Desarrollado con ❤️ para el curso de Desarrollo Web**

*API proporcionada por Dragon Ball API - https://dragonball-api.com*
