/**
 * =================================================================
 * FIBRATEC - CONTACT & INSTALLATION FORM HANDLERS
 * =================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
  initInstallationModalForm();
});

/**
 * Formulario de Contacto Principal
 */
function initContactForm() {
  const contactForm = document.getElementById('main-contact-form');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name').value.trim();
    const phone = document.getElementById('contact-phone').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const service = document.getElementById('contact-service').value;
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !phone) {
      alert("Por favor completa al menos tu nombre y número de teléfono.");
      return;
    }

    const cfg = window.FIBRATEC_CONFIG;

    // Crear mensaje formateado para WhatsApp
    const waText = `*NUEVA CONSULTA DE CONTACTO - FIBRATEC*%0A` +
                   `👤 *Nombre:* ${encodeURIComponent(name)}%0A` +
                   `📱 *Teléfono:* ${encodeURIComponent(phone)}%0A` +
                   `✉️ *Correo:* ${encodeURIComponent(email || 'No especificado')}%0A` +
                   `📡 *Servicio:* ${encodeURIComponent(service)}%0A` +
                   `💬 *Mensaje:* ${encodeURIComponent(message || 'Solicito información general')}`;

    const waUrl = `https://wa.me/${cfg.company.whatsapp}?text=${waText}`;

    // Mostrar feedback al usuario y redirigir
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.innerHTML = `<i data-lucide="check"></i> ¡Enviando a WhatsApp!`;
    submitBtn.disabled = true;

    setTimeout(() => {
      window.open(waUrl, '_blank');
      contactForm.reset();
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }, 800);
  });
}

/**
 * Formulario del Modal "Solicitar Instalación"
 */
function initInstallationModalForm() {
  const modalForm = document.getElementById('modal-install-form');
  if (!modalForm) return;

  modalForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('modal-name').value.trim();
    const phone = document.getElementById('modal-phone').value.trim();
    const address = document.getElementById('modal-address').value.trim();
    const plan = document.getElementById('modal-plan-select').value;
    const notes = document.getElementById('modal-notes').value.trim();

    if (!name || !phone || !address) {
      alert("Por favor completa tu nombre, teléfono y dirección de instalación.");
      return;
    }

    const cfg = window.FIBRATEC_CONFIG;

    const waText = `*SOLICITUD DE INSTALACIÓN - FIBRATEC*%0A` +
                   `👤 *Cliente:* ${encodeURIComponent(name)}%0A` +
                   `📱 *Teléfono:* ${encodeURIComponent(phone)}%0A` +
                   `📍 *Dirección:* ${encodeURIComponent(address)}%0A` +
                   `⚡ *Plan elegido:* ${encodeURIComponent(plan)}%0A` +
                   `📝 *Notas adicionales:* ${encodeURIComponent(notes || 'Sin observaciones')}`;

    const waUrl = `https://wa.me/${cfg.company.whatsapp}?text=${waText}`;

    const submitBtn = modalForm.querySelector('button[type="submit"]');
    submitBtn.innerHTML = `<i data-lucide="check-circle-2"></i> Procesando Solicitud...`;
    submitBtn.disabled = true;

    setTimeout(() => {
      window.open(waUrl, '_blank');
      modalForm.reset();
      submitBtn.innerHTML = `Enviar Solicitud de Instalación`;
      submitBtn.disabled = false;

      // Cerrar modal
      const modalOverlay = document.getElementById('modal-installation');
      if (modalOverlay) modalOverlay.classList.remove('active');
    }, 1000);
  });
}
