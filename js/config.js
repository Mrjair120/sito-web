/**
 * =================================================================
 * FIBRATEC - ARCHIVO DE CONFIGURACIÓN PRINCIPAL
 * =================================================================
 * Este archivo contiene toda la información editable de la empresa FIBRATEC.
 * Puedes modificar los datos de contacto, dirección, horarios, redes sociales,
 * planes de internet, cobertura y servicios de forma fácil y rápida.
 * =================================================================
 */

const FIBRATEC_CONFIG = {
  // INFORMACIÓN GENERAL DE LA EMPRESA
  company: {
    name: "FIBRATEC",
    slogan: "Internet de Alta Velocidad por Fibra Óptica Simétrica",
    address: "Av. Mariano Melgar 579",
    reference: "Frente a la plaza principal, Melgar",
    city: "Arequipa / Perú",
    phone: "+51 987 654 321",
    phoneDisplay: "(054) 987-6543",
    whatsapp: "51928520279", // Número en formato internacional sin el signo '+' ni espacios
    email: "contacto@fibratec.pe",
    salesEmail: "ventas@fibratec.pe",
    supportPhone: "+51 987 654 322"
  },

  // HORARIOS DE ATENCIÓN DE FIBRATEC
  schedules: {
    weekday: {
      days: "Lunes a Sábado",
      hours: "8:00 AM - 7:00 PM",
      openTime: "08:00",
      closeTime: "19:00"
    },
    sunday: {
      days: "Domingo",
      hours: "8:00 AM - 5:00 PM",
      openTime: "08:00",
      closeTime: "17:00"
    },
    detailed: [
      { day: "Lunes", hours: "8:00 AM - 7:00 PM" },
      { day: "Martes", hours: "8:00 AM - 7:00 PM" },
      { day: "Miércoles", hours: "8:00 AM - 7:00 PM" },
      { day: "Jueves", hours: "8:00 AM - 7:00 PM" },
      { day: "Viernes", hours: "8:00 AM - 7:00 PM" },
      { day: "Sábado", hours: "8:00 AM - 7:00 PM" },
      { day: "Domingo", hours: "8:00 AM - 5:00 PM" }
    ]
  },

  // ENLACES A REDES SOCIALES
  social: {
    facebook: "https://web.facebook.com/FibraTecPeru/",
    instagram: "https://instagram.com/fibratec.pe",
    whatsapp: "https://wa.me/51928520279",
    linkedin: "https://linkedin.com/company/fibratec-pe"
  },

  // COORDENADAS DE MAPA DE COBERTURA (Av. Mariano Melgar 579)
  map: {
    lat: -16.4025, // Coordenadas de ejemplo centradas en Av. Mariano Melgar
    lng: -71.5278,
    zoom: 15,
    coverageRadiusMeters: 2500, // Radio de cobertura primaria en metros
    locationName: "Sede Principal FIBRATEC - Av. Mariano Melgar 579",
    supportedDistricts: [
      "Mariano Melgar",
      "Miraflores",
      "Paucarpata",
      "Cercado",
      "Jose Luis Bustamante y Rivero",
      "Yanahuara"
    ]
  },

  // EDITABLE: PLANES DE INTERNET
  // Puedes cambiar nombres, velocidades, precios y características aquí.
  plans: {
    hogar: [
      {
        id: "plan-basico",
        name: "Plan Hogar Básico",
        tag: "Ideal Navegación",
        speed: "100 Mbps",
        downloadSpeed: "100 Mbps",
        uploadSpeed: "100 Mbps",
        price: "S/ 59.90",
        period: "/mes",
        popular: false,
        features: [
          "100% Fibra Óptica Simétrica",
          "Navegación y Redes Sociales fluidas",
          "Streaming HD en 2 pantallas",
          "Router Dual Band Wi-Fi 5 incluido",
          "Instalación en 24-48 horas",
          "Soporte técnico preferencial"
        ]
      },
      {
        id: "plan-plus",
        name: "Plan Hogar Plus",
        tag: "MÁS POPULAR ⭐",
        speed: "250 Mbps",
        downloadSpeed: "250 Mbps",
        uploadSpeed: "250 Mbps",
        price: "S/ 79.90",
        period: "/mes",
        popular: true,
        features: [
          "100% Fibra Óptica Simétrica Ultra Rápida",
          "Ideal para Teletrabajo y Clases Online",
          "Streaming 4K Ultra HD simultáneo",
          "Baja latencia para Gaming online",
          "Router de Alta Gama Wi-Fi 6",
          "Instalación Rápida Prioritaria",
          "Soporte técnico 24/7 sin costo"
        ]
      },
      {
        id: "plan-premium",
        name: "Plan Premium Gamer",
        tag: "Máxima Potencia",
        speed: "500 Mbps",
        downloadSpeed: "500 Mbps",
        uploadSpeed: "500 Mbps",
        price: "S/ 109.90",
        period: "/mes",
        popular: false,
        features: [
          "500 Mbps Simétricos (Sin restricciones)",
          "Ping ultrabajo optimizado para Gaming",
          "Descargas masivas a máxima velocidad",
          "Múltiples dispositivos 4K/8K conectados",
          "Router Wi-Fi 6 de Malla (Mesh ready)",
          "Asistencia técnica técnica VIP instantánea",
          "IP Dinámica limpia"
        ]
      }
    ],
    empresarial: [
      {
        id: "plan-pyme",
        name: "Plan Pyme Pro",
        tag: "Para Emprendedores",
        speed: "300 Mbps",
        downloadSpeed: "300 Mbps",
        uploadSpeed: "300 Mbps",
        price: "S/ 149.90",
        period: "/mes",
        popular: false,
        features: [
          "Fibra Óptica Dedicada para Negocios",
          "Garantía de Ancho de Banda",
          "Soporte Técnico Corporativo 24/7",
          "SLA de resolución de fallas < 4 horas",
          "Facturación Electrónica Automática",
          "Router Empresarial con firewall básico"
        ]
      },
      {
        id: "plan-empresarial-full",
        name: "Plan Empresarial Gold",
        tag: "Alto Rendimiento",
        speed: "1 Gbps (1000 Mbps)",
        downloadSpeed: "1000 Mbps",
        uploadSpeed: "1000 Mbps",
        price: "S/ 249.90",
        period: "/mes",
        popular: true,
        features: [
          "1 GigaSimétrico (1000 Mbps reales)",
          "IP Pública Fija / Estática incluida",
          "Prioridad de Tráfico en Hora Punta",
          "Atención y Gestor de Cuenta Dedicado",
          "SLA Garantizado 99.9% Uptime",
          "Instalación técnica especializada en rack"
        ]
      }
    ]
  },

  // EDITABLE: LISTA DE SERVICIOS
  services: [
    {
      id: "internet-hogares",
      icon: "home",
      title: "Internet para Hogares",
      description: "Conexión ultrafiel por fibra óptica para conectar televisores, laptops, smartphones y consolas de toda la familia simultáneamente."
    },
    {
      id: "internet-negocios",
      icon: "building-2",
      title: "Internet para Negocios",
      description: "Soluciones corporativas de alta estabilidad con banda ancha simétrica para oficinas, tiendas, restaurantes y PYMEs."
    },
    {
      id: "fibra-optica",
      icon: "zap",
      title: "Fibra Óptica Dedicada",
      description: "Tecnología FTTH (Fiber To The Home) directo a tu inmueble, garantizando velocidad real de subida y bajada sin atenuación."
    },
    {
      id: "instalacion",
      icon: "wrench",
      title: "Instalación de Internet",
      description: "Técnicos certificados equipados con fusionadoras de fibra óptica para una instalación rápida, estética y profesional."
    },
    {
      id: "soporte",
      icon: "headset",
      title: "Soporte Técnico 24/7",
      description: "Monitoreo constante de la red y equipo de asistencia técnica rápida ante cualquier consulta o eventualidad."
    },
    {
      id: "mantenimiento",
      icon: "shield-check",
      title: "Mantenimiento y Asistencia",
      description: "Mantenimiento preventivo de cableado, optimización de cobertura Wi-Fi y configuración de routers dual band."
    }
  ],

  // EDITABLE: RAZONES PARA ELEGIR FIBRATEC
  whyChooseUs: [
    {
      icon: "gauge",
      title: "Alta Velocidad Real",
      desc: "Navega a la velocidad contratada sin caídas. Misma velocidad para descargar y subir archivos."
    },
    {
      icon: "activity",
      title: "Conexión Ultra Estable",
      desc: "Olvídate de interrupciones o cortes por lluvias. La fibra óptica no sufre por interferencias electromagnéticas."
    },
    {
      icon: "clock",
      title: "Atención Rápida",
      desc: "Respondemos tus llamadas y WhatsApp sin esperas interminables. Atención humana y cercana."
    },
    {
      icon: "life-buoy",
      title: "Soporte Técnico Local",
      desc: "Contamos con brigadas técnicas locales listas para atender tus requerimientos en tiempo récord."
    },
    {
      icon: "cpu",
      title: "Tecnología de Vanguardia",
      desc: "Infraestructura con routers Wi-Fi 6 y cableado directo a tu hogar que garantiza cero latencia."
    },
    {
      icon: "wallet",
      title: "Planes Accesibles",
      desc: "Tarifas transparentes sin letras chicas ni cobros sorpresa. El mejor precio por Megabit del mercado."
    }
  ]
};

// Exponer la configuración globalmente
window.FIBRATEC_CONFIG = FIBRATEC_CONFIG;
