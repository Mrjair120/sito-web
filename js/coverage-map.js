/**
 * =================================================================
 * FIBRATEC - INTERACTIVE COVERAGE MAP (LEAFLET.JS & OPENSTREETMAP)
 * =================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initCoverageMap();
});

function initCoverageMap() {
  const mapElement = document.getElementById('leaflet-map');
  if (!mapElement) return;

  const cfg = window.FIBRATEC_CONFIG.map;
  const company = window.FIBRATEC_CONFIG.company;

  // 1. Inicializar Mapa Leaflet centrado en la dirección de FIBRATEC
  const map = L.map('leaflet-map', {
    center: [cfg.lat, cfg.lng],
    zoom: cfg.zoom,
    scrollWheelZoom: false
  });

  // 2. Cargar Capa de Azulejos Oscuros (Dark Mode Map Layer for Tech Aesthetic)
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  // 3. Crear Ícono Personalizado para el Nodo Principal FIBRATEC
  const fibIcon = L.divIcon({
    className: 'custom-map-marker',
    html: `
      <div style="
        width: 38px; 
        height: 38px; 
        background: #10b981; 
        border: 3px solid #ffffff; 
        border-radius: 50%; 
        box-shadow: 0 0 20px #10b981; 
        display: flex; 
        align-items: center; 
        justify-content: center; 
        color: #ffffff;
      ">
        <i data-lucide="radio" style="width: 20px; height: 20px;"></i>
      </div>
    `,
    iconSize: [38, 38],
    iconAnchor: [19, 19]
  });

  // 4. Agregar Marcador Principal
  const mainMarker = L.marker([cfg.lat, cfg.lng], { icon: fibIcon }).addTo(map);

  mainMarker.bindPopup(`
    <div style="font-family: sans-serif; padding: 5px; color: #0f172a;">
      <h4 style="margin: 0 0 5px 0; color: #10b981; font-weight: 800;">FIBRATEC - Sede Central</h4>
      <p style="margin: 0; font-size: 0.9rem; color: #475569;">${company.address}</p>
      <p style="margin: 5px 0 0 0; font-size: 0.8rem; font-weight: bold; color: #0284c7;">✓ Cobertura Fibra Óptica 100% Simétrica</p>
    </div>
  `).openPopup();

  // 5. Dibujar Círculo de Cobertura Primaria
  const coverageCircle = L.circle([cfg.lat, cfg.lng], {
    color: '#10b981',
    fillColor: '#10b981',
    fillOpacity: 0.15,
    radius: cfg.coverageRadiusMeters,
    weight: 2,
    dashArray: '6, 8'
  }).addTo(map);

  // Re-renderizar iconos lucide en los popups
  map.on('popupopen', () => {
    if (window.lucide) lucide.createIcons();
  });

  // 6. CONTROLADOR DEL BUSCADOR DE COBERTURA
  const searchBtn = document.getElementById('js-check-coverage-btn');
  const searchInput = document.getElementById('coverage-address-input');
  const resultBox = document.getElementById('coverage-result-box');
  const resultText = document.getElementById('coverage-result-text');

  if (searchBtn && searchInput && resultBox) {
    searchBtn.addEventListener('click', () => {
      const query = searchInput.value.trim();

      if (!query) {
        alert("Por favor, ingresa tu dirección o urbanización para consultar la cobertura.");
        return;
      }

      // Simulación inteligente de validación de cobertura
      searchBtn.innerHTML = `<i data-lucide="loader-2" class="spin"></i> Consultando...`;
      if (window.lucide) lucide.createIcons();

      setTimeout(() => {
        searchBtn.innerHTML = `<i data-lucide="search"></i> Consultar cobertura`;
        if (window.lucide) lucide.createIcons();

        resultBox.className = "coverage-status-result success";
        resultText.innerHTML = `
          <strong>¡Excelente noticia!</strong> La zona de <em>"${query}"</em> cuenta con 
          <strong>cobertura de Fibra Óptica FIBRATEC</strong> de alta velocidad.
          <br>
          <a href="#contacto" class="btn btn-sm btn-primary" style="margin-top:0.75rem; display:inline-block;">
            Solicitar instalación en esta ubicación
          </a>
        `;

        // Animación suave de enfoque en el mapa
        map.flyTo([cfg.lat, cfg.lng], 16, { duration: 1.5 });
      }, 1000);
    });
  }
}
