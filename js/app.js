/**
 * =================================================================
 * FIBRATEC - MAIN APPLICATION LOGIC
 * =================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Inicializar Lucide Icons si están cargados
  if (window.lucide) {
    lucide.createIcons();
  }

  // 1. CARGAR DATOS DINÁMICOS DESDE CONFIG
  initDynamicContent();

  // 2. NAVEGACIÓN Y MENÚ HAMBURGUESA
  initNavigation();

  // 3. SECCIÓN PLANES Y PESTAÑAS (Hogar / Empresarial)
  initPlansSection();

  // 4. SIMULADOR DE VELOCIDAD INTERACTIVO EN EL HERO
  initSpeedWidget();

  // 5. CÁLCULO EN VIVO DE ESTADO DE HORARIO (Abierto / Cerrado)
  initLiveScheduleStatus();

  // 6. CONTROLADOR DE MODALES (Solicitar instalación)
  initModals();

  // 7. REVELADO AL HACER SCROLL (Scroll Reveal Animation)
  initScrollReveal();
});

/**
 * Carga información de la empresa desde FIBRATEC_CONFIG en la página
 */
function initDynamicContent() {
  const cfg = window.FIBRATEC_CONFIG;
  if (!cfg) return;

  // Insertar teléfonos y WhatsApp en enlaces
  const waButtons = document.querySelectorAll('.js-whatsapp-link');
  waButtons.forEach(btn => {
    btn.href = `https://wa.me/${cfg.company.whatsapp}?text=${encodeURIComponent("Hola FIBRATEC, deseo información sobre el servicio de internet por fibra óptica.")}`;
    btn.target = "_blank";
  });

  // Reemplazar textos de dirección y contacto en el DOM si existen los selecciones
  const addressEls = document.querySelectorAll('.js-address');
  addressEls.forEach(el => el.textContent = cfg.company.address);

  const phoneEls = document.querySelectorAll('.js-phone');
  phoneEls.forEach(el => el.textContent = cfg.company.phoneDisplay);

  const emailEls = document.querySelectorAll('.js-email');
  emailEls.forEach(el => el.textContent = cfg.company.email);

  // Renderizar Servicios
  renderServices(cfg.services);

  // Renderizar Por Qué Elegir Fibratec
  renderWhyChooseUs(cfg.whyChooseUs);

  // Renderizar Horarios en Footer y Sección
  renderScheduleList(cfg.schedules.detailed);
}

/**
 * Control del Header fijo y Menú Móvil
 */
function initNavigation() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Efecto Header Scrolled
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Toggle Hamburger Menu
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Cerrar al hacer clic en un enlace
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // ScrollSpy para marcar enlace activo
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');
      const link = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

      if (link) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    });
  });
}

/**
 * Renderiza y gestiona las pestañas de los planes de internet (Hogar vs Empresarial)
 */
function initPlansSection() {
  const cfg = window.FIBRATEC_CONFIG;
  if (!cfg || !cfg.plans) return;

  const tabHogarBtn = document.getElementById('tab-hogar');
  const tabEmpresarialBtn = document.getElementById('tab-empresarial');
  const plansContainer = document.getElementById('plans-container');

  if (!plansContainer) return;

  // Renderizar inicialmente el plan Hogar
  renderPlanCards(cfg.plans.hogar, plansContainer);

  if (tabHogarBtn && tabEmpresarialBtn) {
    tabHogarBtn.addEventListener('click', () => {
      tabHogarBtn.classList.add('active');
      tabEmpresarialBtn.classList.remove('active');
      renderPlanCards(cfg.plans.hogar, plansContainer);
    });

    tabEmpresarialBtn.addEventListener('click', () => {
      tabEmpresarialBtn.classList.add('active');
      tabHogarBtn.classList.remove('active');
      renderPlanCards(cfg.plans.empresarial, plansContainer);
    });
  }
}

/**
 * Genera el HTML de las tarjetas de planes dinámicamente
 */
function renderPlanCards(plansList, container) {
  const cfg = window.FIBRATEC_CONFIG;

  container.innerHTML = plansList.map(plan => `
    <div class="plan-card ${plan.popular ? 'popular' : ''}">
      ${plan.popular ? `<div class="popular-badge">${plan.tag}</div>` : ''}
      <div class="plan-header">
        <h3 class="plan-title">${plan.name}</h3>
        <div class="plan-speed-badge">${plan.speed}</div>
        <p style="font-size:0.85rem; color: var(--color-accent-green); font-weight:600;">Simétrica (Subida = Bajada)</p>
      </div>
      
      <div class="plan-price-box">
        <span class="plan-price">${plan.price}</span>
        <span class="plan-period">${plan.period}</span>
      </div>
      
      <ul class="plan-features">
        ${plan.features.map(feat => `
          <li class="plan-feature-item">
            <i data-lucide="check-circle-2"></i>
            <span>${feat}</span>
          </li>
        `).join('')}
      </ul>

      <div class="plan-actions">
        <button class="btn btn-primary btn-full js-btn-hire" data-plan="${plan.name}">
          Contratar Ahora
        </button>
        <a href="https://wa.me/${cfg.company.whatsapp}?text=${encodeURIComponent(`Hola FIBRATEC, me gustaría recibir más información sobre el ${plan.name} de ${plan.speed}.`)}" 
           target="_blank" 
           class="btn btn-secondary btn-full">
          Solicitar Información
        </a>
      </div>
    </div>
  `).join('');

  // Re-inicializar iconos de Lucide
  if (window.lucide) {
    lucide.createIcons();
  }

  // Asignar evento a los botones de Contratar
  container.querySelectorAll('.js-btn-hire').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const planName = e.currentTarget.getAttribute('data-plan');
      openHireModal(planName);
    });
  });
}

/**
 * Renderiza los servicios en la cuadrícula
 */
function renderServices(servicesList) {
  const container = document.getElementById('services-container');
  if (!container) return;

  container.innerHTML = servicesList.map(srv => `
    <div class="service-card">
      <div class="service-icon-wrapper">
        <i data-lucide="${srv.icon}"></i>
      </div>
      <h3 class="service-title">${srv.title}</h3>
      <p class="service-desc">${srv.description}</p>
    </div>
  `).join('');
}

/**
 * Renderiza la sección de ¿Por qué elegir FIBRATEC?
 */
function renderWhyChooseUs(whyList) {
  const container = document.getElementById('why-container');
  if (!container) return;

  container.innerHTML = whyList.map(item => `
    <div class="why-card">
      <div class="why-icon">
        <i data-lucide="${item.icon}"></i>
      </div>
      <div>
        <h4 style="font-size:1.1rem; margin-bottom:0.4rem;">${item.title}</h4>
        <p style="font-size:0.9rem; color:var(--text-light-muted);">${item.desc}</p>
      </div>
    </div>
  `).join('');
}

/**
 * Renderiza la lista detallada de horarios en la sección Contacto/Horarios y Footer
 */
function renderScheduleList(detailedSchedules) {
  const container = document.getElementById('schedule-list-container');
  const footerContainer = document.getElementById('footer-schedule-container');

  const html = detailedSchedules.map(item => `
    <div class="schedule-item">
      <span class="schedule-day">${item.day}</span>
      <span class="schedule-time">${item.hours}</span>
    </div>
  `).join('');

  if (container) container.innerHTML = html;
  if (footerContainer) {
    footerContainer.innerHTML = `
      <p style="color:var(--text-light-muted); font-size:0.9rem;">
        <strong>Lunes a Sábado:</strong> 8:00 AM - 7:00 PM<br>
        <strong>Domingos:</strong> 8:00 AM - 5:00 PM
      </p>
    `;
  }
}

/**
 * Simulador de velocímetro interactivo en la sección Hero
 */
function initSpeedWidget() {
  const gaugeFill = document.getElementById('gauge-fill');
  const gaugeNum = document.getElementById('gauge-num');
  const testBtn = document.getElementById('js-test-speed-btn');

  if (!gaugeFill || !gaugeNum) return;

  const targetSpeed = 500; // Mbps objetivo

  const runSpeedAnimation = () => {
    let currentSpeed = 0;
    const duration = 2000;
    const startTime = performance.now();

    function updateGauge(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      currentSpeed = Math.floor(easeProgress * targetSpeed);
      gaugeNum.textContent = currentSpeed;

      // Calcular dashoffset (283 es el strokeDasharray completo)
      const offset = 283 - (easeProgress * 200); 
      gaugeFill.style.strokeDashoffset = offset;

      if (progress < 1) {
        requestAnimationFrame(updateGauge);
      }
    }

    requestAnimationFrame(updateGauge);
  };

  // Ejecutar animación inicial
  setTimeout(runSpeedAnimation, 800);

  if (testBtn) {
    testBtn.addEventListener('click', () => {
      gaugeFill.style.strokeDashoffset = 283;
      gaugeNum.textContent = "0";
      setTimeout(runSpeedAnimation, 100);
    });
  }
}

/**
 * Verifica la hora actual para determinar si FIBRATEC está Abierto o Cerrado
 */
function initLiveScheduleStatus() {
  const statusEl = document.getElementById('schedule-live-status');
  if (!statusEl) return;

  const now = new Date();
  const day = now.getDay(); // 0 = Domingo, 1 = Lunes, ..., 6 = Sábado
  const hour = now.getHours();

  let isOpen = false;

  if (day === 0) { // Domingo: 8:00 AM a 5:00 PM
    if (hour >= 8 && hour < 17) isOpen = true;
  } else { // Lunes a Sábado: 8:00 AM a 7:00 PM
    if (hour >= 8 && hour < 19) isOpen = true;
  }

  if (isOpen) {
    statusEl.className = "status-indicator open";
    statusEl.innerHTML = `<span class="status-dot"></span> Abierto Ahora - Atendiendo`;
  } else {
    statusEl.className = "status-indicator closed";
    statusEl.innerHTML = `<span class="status-dot"></span> Cerrado Ahora - Déjanos un mensaje`;
  }
}

/**
 * Control del Modal de Solicitud de Instalación y Contratación
 */
function initModals() {
  const modalOverlay = document.getElementById('modal-installation');
  const closeBtn = document.getElementById('modal-close-btn');
  const triggerBtns = document.querySelectorAll('.js-open-install-modal');

  if (!modalOverlay) return;

  triggerBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modalOverlay.classList.add('active');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });
  }

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  });
}

function openHireModal(planName) {
  const modalOverlay = document.getElementById('modal-installation');
  const planSelect = document.getElementById('modal-plan-select');

  if (modalOverlay) {
    if (planSelect) {
      // Buscar si existe la opción del plan o seleccionarla
      for (let option of planSelect.options) {
        if (option.text.includes(planName)) {
          option.selected = true;
          break;
        }
      }
    }
    modalOverlay.classList.add('active');
  }
}

/**
 * Scroll Reveal Animation
 */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    reveals.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;
      const elementVisible = 100;

      if (elementTop < windowHeight - elementVisible) {
        el.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Ejecución inicial
}
