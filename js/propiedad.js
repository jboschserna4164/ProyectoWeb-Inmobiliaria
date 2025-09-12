/* ============================
   Propiedad (interna)
   Requiere: properties.js, currency.js
   ============================ */

const urlParams = new URLSearchParams(window.location.search);
const propertyId = urlParams.get('id') || '';
const AGENCY_EMAIL = 'contacto@jonathanbosch4164@gmail.com'; // ← pon aquí tu correo real

// Estado
let currentProperty = null;
let currentImageIndex = 0;
let favorites = JSON.parse(localStorage.getItem('favorites') || '[]').map(String);

// Datos
const propertiesData = Array.isArray(window.PROPERTIES_DATA) ? window.PROPERTIES_DATA : [];

// Init
document.addEventListener('DOMContentLoaded', function () {
    if (!propertiesData.length) {
        setTimeout(() => {
            loadPropertyData();
            initContactForm();
            updateFavoriteButton();
            initNavigation();
        }, 80);
    } else {
        loadPropertyData();
        initContactForm();
        updateFavoriteButton();
        initNavigation();
    }
});

// ----------------------------
//   CARGA PRINCIPAL
// ----------------------------
function loadPropertyData() {
    currentProperty = (Array.isArray(window.PROPERTIES_DATA) ? window.PROPERTIES_DATA : []).find(p => String(p.id) === String(propertyId));

    if (!currentProperty) {
        showNotification('Propiedad no encontrada', 'error');
        setTimeout(() => (window.location.href = 'catalogo.html'), 1500);
        return;
    }

    // Título / breadcrumb
    document.title = `${currentProperty.title} - House Masters Medellin`;
    const bc = document.getElementById('breadcrumbTitle');
    if (bc) bc.textContent = currentProperty.title;

    // Encabezado
    loadPropertyHeader();

    // Galería
    loadGallery();

    // Detalles
    loadPropertyDetails();

    // WhatsApp (botón principal)
    updateWhatsAppLink();

    // Correo (boton principal)
    updateEmailLink();

    // Similares (tarjeta independiente a todo el ancho)
    setTimeout(loadSimilarProperties, 300);
}

function buildHeaderHTML() {
    const locationText = [currentProperty.address, currentProperty.sector, currentProperty.city]
        .filter(Boolean).join(', ') || currentProperty.location;

    return `
            <div class="pp-header-row">
            <div class="pp-header-left">
                <h1 class="pp-title">${currentProperty.title}</h1>
                <div class="pp-location"><i class="fas fa-map-marker-alt"></i> ${locationText}</div>

                <!-- PRECIO AHORA VA DEBAJO DE LA UBICACIÓN -->
                <div id="ppPrice"
                    class="pp-price"
                    data-price="${currentProperty.price}"
                    data-transaction="${currentProperty.transaction}">
                ${formatPrice(currentProperty.price, currentProperty.transaction)}
                </div>
            </div>

            <!-- EN LA COLUMNA DERECHA: CTA "VER MAPA" A TODA ALTURA -->
            <div class="pp-header-right">
                <button class="pp-map-cta" onclick="openMapModal()" title="Ver ubicacion">
                Ver ubicacion en el mapa<i class="fas fa-map-marked-alt" aria-hidden="true"></i>
                </button>
            </div>
            </div>`;
}


function loadGallery() {
    const images = (currentProperty.images && currentProperty.images.length)
        ? currentProperty.images
        : [currentProperty.image];

    currentImageIndex = 0;

    // Texto/clase según transacción
    const isRent = /^(arriendo|renta|alquiler)$/i.test(currentProperty.transaction || '');
    const badgeClass = isRent ? 'renta' : 'venta';   // ← usa 'renta', no 'arriendo'
    const badgeText = isRent ? 'Arriendo' : 'Venta';

    const badgeHTML = `<div class="pp-badge ${badgeClass}">${badgeText}</div>`;

    const html = `
    <div class="pp-hero">
      ${badgeHTML}                                         <!-- NUEVO -->
      <button class="pp-nav prev" aria-label="Anterior" onclick="previousImage()"><i class="fas fa-chevron-left"></i></button>
      <img id="heroImage" src="${images[0]}" alt="${currentProperty.title}">
      <button class="pp-nav next" aria-label="Siguiente" onclick="nextImage()"><i class="fas fa-chevron-right"></i></button>

      <div class="pp-actions">
        <button id="shareBtn" class="pp-iconbtn" title="Compartir" onclick="shareProperty()">
          <i class="fas fa-share-alt"></i>
        </button>
        <button id="favoriteBtn" class="pp-iconbtn heart" title="Favorito" onclick="toggleFavorite()">
          <i class="${favorites.includes(propertyId) ? 'fas' : 'far'} fa-heart"></i>
        </button>
      </div>

      <div class="pp-counter" id="heroCounter">1 / ${images.length}</div>
    </div>

    ${buildHeaderHTML()}
  `;

    const container = document.getElementById('galleryContainer');
    container.classList.add('pp-fullbleed');
    container.innerHTML = html;

    const heroImg = document.getElementById('heroImage');
    if (heroImg && typeof openGalleryModal === 'function') {
        heroImg.style.cursor = 'zoom-in';
        heroImg.addEventListener('click', () => openGalleryModal(currentImageIndex));
    }

    updateFavoriteButton();
    updateWhatsAppLink();
}



// eliminar la card de acciones si existe
(function () {
    const el = document.querySelector('.property-actions');
    if (el) el.remove();
})();


// Actualiza imagen/counter del hero (y del modal si existe)
function setImageByIndex(idx) {
    const images = (currentProperty.images && currentProperty.images.length)
        ? currentProperty.images
        : [currentProperty.image];
    const n = images.length;
    currentImageIndex = (idx % n + n) % n;

    const hero = document.getElementById('heroImage');
    if (hero) hero.src = images[currentImageIndex];

    const counter = document.getElementById('heroCounter');
    if (counter) counter.textContent = `${currentImageIndex + 1} / ${n}`;

    const modalImg = document.getElementById('modalImage');
    if (modalImg) modalImg.src = images[currentImageIndex];
}

function nextImage() { setImageByIndex(currentImageIndex + 1); }
function previousImage() { setImageByIndex(currentImageIndex - 1); }

function loadPropertyHeader() {
    // ya no usamos este bloque: lo limpiamos y ocultamos
    const el = document.getElementById('propertyHeader');
    if (!el) return;
    el.innerHTML = '';
    el.style.display = 'none';
}

function loadPropertyDetails() {
    const features = (Array.isArray(currentProperty.features) && currentProperty.features.length > 0)
        ? currentProperty.features
        : [
            { icon: "fas fa-bed", title: `${currentProperty.bedrooms} Habitaciones`, description: "Numero de habitaciones" },
            { icon: "fas fa-bath", title: `${currentProperty.bathrooms} Baños`, description: "Numero de baños" },
            { icon: "fas fa-ruler-combined", title: `${currentProperty.area} m²`, description: "Área construida" },
            { icon: "fas fa-car", title: `${currentProperty.type}`, description: "Tipo de inmueble" },
            { icon: "fas fa-layer-group", title: `Estrato ${currentProperty.stratum}`, description: "Estrato" },
            { icon: "fas fa-calendar-alt", title: `Año ${currentProperty.year}`, description: "Año de Construcción" }
        ];

    let featuresHTML = '';
    features.forEach(feature => {
        featuresHTML += `
            <div class="feature-item">
                <i class="${feature.icon} feature-icon"></i>
                <div><strong>${feature.title}</strong><br><small>${feature.description}</small></div>
            </div>`;
    });

    const extras = Array.isArray(currentProperty.caracteristicasAdicionales)
        ? currentProperty.caracteristicasAdicionales
        : (Array.isArray(currentProperty.additionalFeatures) ? currentProperty.additionalFeatures : []);

    const extrasHTML = (extras && extras.length)
        ? extras.map(txt => `
                    <li class="extras-item">
                        <span class="extras-icon"><i class="fas fa-check"></i></span>
                        <span class="extras-text">${txt}</span>
                    </li>
                    `).join('')
        : `<p class="no-extras">No registra características adicionales</p>`;

    const detailsHTML = `
            <h2 class="section-title">Características</h2>
            <div class="features-grid">${featuresHTML}</div>

            <h3 class="section-title">Descripción</h3>
            <div class="description"><p>${currentProperty.description}</p></div>

            <h3 class="section-title">Información Adicional</h3>
            <ul class="extras-list">
                ${extrasHTML}
            </ul>
            `;


    document.getElementById('propertyDetails').innerHTML = detailsHTML;
}

// ----------------------------
//   SIMILARES (tarjeta aparte)
// ----------------------------
function loadSimilarProperties() {
    if (!Array.isArray(window.PROPERTIES_DATA)) return;

    const similar = window.PROPERTIES_DATA
        .filter(p => p.id !== currentProperty.id && (p.type === currentProperty.type || p.location === currentProperty.location))
        .slice(0, 3);

    if (!similar.length) return;

    const container = document.getElementById('similarContainer');
    if (!container) return;

    let html = `
            <h3 class="section-title">Propiedades Similares</h3>
            <div class="similar-grid">
            `;

    similar.forEach(p => {
        html += `
            <div class="property-card" onclick="window.location.href='propiedad.html?id=${p.id}'"
                 style="cursor:pointer;background:#fff;border-radius:15px;overflow:hidden;box-shadow:0 5px 15px rgba(0,0,0,0.1);">
                <div style="position:relative;">
                <img src="${p.image}" alt="${p.title}" style="width:100%;height:150px;object-fit:cover;display:block;">
                <span class="pp-badge ${/^(arriendo|renta|alquiler)$/i.test(p.transaction || '') ? 'renta' : 'venta'}">
                    ${/^(arriendo|renta|alquiler)$/i.test(p.transaction || '') ? 'Arriendo' : 'Venta'}
                </span>
                </div>
                <div style="padding:15px;">
                    <div style="font-weight:600;color:#193A8A;margin-bottom:5px;"data-price="${p.price}"
                        data-transaction="${p.transaction}">
                    ${formatPrice(p.price, p.transaction)}
                    </div>
                    <div style="font-size:14px;color:#333;margin-bottom:5px;">${p.title}</div>
                    <div style="font-size:12px;color:#666;"><i class="fas fa-map-marker-alt"></i> ${p.location}</div>
                </div>
            </div>
        `;
    });
    html += `</div>`;

    container.innerHTML = html;
    container.style.display = 'block';
}

// ----------------------------
//   WHATSAPP / COMPARTIR
// ----------------------------
function updateWhatsAppLink() {
    const msg = `Hola, estoy interesado en la propiedad: ${currentProperty.title} - ${currentProperty.location}. Precio: ${Currency.format(currentProperty.price)}`;
    const url = `https://wa.me/573145069405?text=${encodeURIComponent(msg)}`;

    const side = document.getElementById('whatsappLink');     // botón del sidebar (ya existente)
    const head = document.getElementById('whatsappBtnMain');  // botón nuevo bajo el hero
    if (side) side.href = url;
    if (head) head.href = url;
}

function updateEmailLink() {
    const el = document.getElementById('emailLink');
    if (!el || !currentProperty) return;
    const fullAddress = [currentProperty.address, currentProperty.sector, currentProperty.city]
        .filter(Boolean).join(', ') || (currentProperty.location || '');
    const subject = `Consulta sobre: ${currentProperty.title}`;
    const body = `Hola, me interesa la propiedad "${currentProperty.title}" en ${fullAddress}.
                        Precio: ${Currency.format(currentProperty.price)}
                        Enlace: ${window.location.href}`;
    el.href = `mailto:${AGENCY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Nuevo: agendar visita -> WhatsApp con mensaje específico
function scheduleVisit() {
    if (!currentProperty) return;
    const message = `Hola, deseo agendar una visita para la propiedad: ${currentProperty.title} (${currentProperty.location}). Precio ${Currency.format(currentProperty.price)}. ¿Cuándo está disponible?`;
    const url = `https://wa.me/573145069405?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// Nuevo: impresión -> permite "Guardar como PDF" desde el cuadro de impresión
function printProperty() {
    window.print();
}

// Nuevo: compartir en redes
function shareOnSocial(network) {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`${currentProperty?.title || 'Propiedad'} - House Masters Medellin`);
    let shareUrl = url;

    switch (network) {
        case 'facebook': shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`; break;
        case 'twitter': shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`; break;
        case 'linkedin': shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`; break;
        case 'instagram':
            // Instagram no ofrece un share web directo; dejamos fallback a copiar URL
            navigator.clipboard?.writeText(window.location.href);
            showNotification('Enlace copiado', 'info');
            return;
    }
    window.open(shareUrl, '_blank', 'noopener,noreferrer');
}

// ----------------------------
//   GALERÍA
// ----------------------------
function imagesArray() {
    return (currentProperty?.images && currentProperty.images.length)
        ? currentProperty.images
        : [currentProperty?.image].filter(Boolean);
}

function openGalleryModal(index = currentImageIndex || 0) {
    currentImageIndex = index;
    const modal = document.getElementById('galleryModal');
    modal.style.display = 'block';
    syncModal();
    document.addEventListener('keydown', modalKeyHandler);
}

function closeGalleryModal() {
    const modal = document.getElementById('galleryModal');
    modal.style.display = 'none';
    document.removeEventListener('keydown', modalKeyHandler);
}

function modalKeyHandler(e) {
    if (e.key === 'ArrowRight') nextImage();
    else if (e.key === 'ArrowLeft') previousImage();
    else if (e.key === 'Escape') closeGalleryModal();
}

function syncModal() {
    const imgs = imagesArray();
    const modalImg = document.getElementById('modalImage');
    const counter = document.getElementById('modalCounter');
    if (modalImg) modalImg.src = imgs[currentImageIndex];
    if (counter) counter.textContent = `${currentImageIndex + 1} / ${imgs.length}`;
}

/* Cambia imagen de forma centralizada y sincroniza hero + modal */
function setImageByIndex(idx) {
    const imgs = imagesArray();
    if (!imgs.length) return;
    const n = imgs.length;
    currentImageIndex = (idx % n + n) % n;

    // Hero
    const hero = document.getElementById('heroImage');
    if (hero) hero.src = imgs[currentImageIndex];
    const heroCounter = document.getElementById('heroCounter');
    if (heroCounter) heroCounter.textContent = `${currentImageIndex + 1} / ${n}`;

    // Modal
    syncModal();
}

function nextImage() { setImageByIndex(currentImageIndex + 1); }
function previousImage() { setImageByIndex(currentImageIndex - 1); }

// ----------------------------
//   FAVORITO
// ----------------------------
function updateFavoriteButton() {
    const btn = document.getElementById('favoriteBtn');
    if (!btn) return;
    const icon = btn.querySelector('i');
    if (favorites.includes(propertyId)) {
        icon.className = 'fas fa-heart'; btn.style.color = '#FF0000';
    } else {
        icon.className = 'far fa-heart'; btn.style.color = '#4a5568';
    }
}

function toggleFavorite() {
    const pid = String(propertyId);
    const btn = document.getElementById('favoriteBtn');
    const icon = btn ? btn.querySelector('i') : null;

    if (favorites.includes(pid)) {
        // Quitar de favoritos
        favorites = favorites.filter(id => id !== pid);
        if (icon) {
            icon.className = 'far fa-heart';
            btn.style.color = '#4a5568';
        }
        showNotification('Eliminado de favoritos', 'error');   // ← ROJO
    } else {
        // Agregar a favoritos
        favorites.push(pid);
        if (icon) {
            icon.className = 'fas fa-heart';
            btn.style.color = '#FF0000';
        }
        showNotification('Agregado a favoritos', 'success');    // ← VERDE
    }

    localStorage.setItem('favorites', JSON.stringify(favorites));
}

// ----------------------------
//   CONTACTO
// ----------------------------
function toggleContactForm() {
    const modal = document.getElementById('contactFormModal');
    modal.style.display = (modal.style.display === 'block') ? 'none' : 'block';
}
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        showNotification('Enviando mensaje...', 'info');
        setTimeout(() => {
            showNotification('¡Mensaje enviado! Te contactaremos pronto.', 'success');
            toggleContactForm();
            form.reset();
        }, 1200);
    });
}

// ----------------------------
//   UTILIDADES
// ----------------------------
function showNotification(message, type = 'info') {
    const n = document.createElement('div');
    n.className = `notification ${type}`;
    n.textContent = message;
    n.style.cssText = `
    position:fixed;top:20px;right:20px;
    color:#fff;
    padding:12px 20px;border-radius:8px;
    z-index:9999;
    animation:slideIn .3s ease;
    box-shadow:0 10px 25px rgba(0,0,0,.2)
  `;
    document.body.appendChild(n);
    setTimeout(() => {
        n.style.animation = 'slideOut .3s ease';
        setTimeout(() => n.remove(), 300);
    }, 3000);
}

// ----------------------------
//   MAPA
// ----------------------------
function getFullAddress() {
    // Usa los campos atómicos si existen; si no, cae a location
    return [currentProperty.address, currentProperty.sector, currentProperty.city]
        .filter(Boolean).join(', ') || currentProperty.location || '';
}

function openMapModal() {
    const addr = getFullAddress();
    if (!addr) return;
    const url = `https://www.google.com/maps?q=${encodeURIComponent(addr)}&hl=es&z=16&output=embed`;
    const frame = document.getElementById('mapFrame');
    frame.src = url;
    document.getElementById('mapModal').style.display = 'block';
}

function closeMapModal() {
    const modal = document.getElementById('mapModal');
    modal.style.display = 'none';
    // Limpia el src para que deje de cargar cuando se cierre
    const frame = document.getElementById('mapFrame');
    if (frame) frame.src = '';
}


// Cerrar modales al hacer click fuera
window.onclick = function (event) {
    const galleryModal = document.getElementById('galleryModal');
    const contactModal = document.getElementById('contactFormModal');
    const mapModal = document.getElementById('mapModal');

    if (event.target === galleryModal) galleryModal.style.display = 'none';
    if (event.target === contactModal) contactModal.style.display = 'none';
    if (event.target === mapModal) closeMapModal();
};


// Navegación con teclado en galería
document.addEventListener('keydown', function (e) {
    const galleryModal = document.getElementById('galleryModal');
    if (galleryModal && galleryModal.style.display === 'block') {
        if (e.key === 'ArrowRight') nextImage();
        else if (e.key === 'ArrowLeft') previousImage();
        else if (e.key === 'Escape') closeGalleryModal();
    }
});

function shareProperty() {
    const title = currentProperty?.title || 'Propiedad';
    const price = (typeof Currency !== 'undefined' && currentProperty?.price != null)
        ? Currency.format(currentProperty.price)
        : '';
    const location = currentProperty?.location ? ` - ${currentProperty.location}` : '';
    const url = window.location.href.split('#')[0];
    const text = `${title}${location}${price ? ` | ${price}` : ''}`;

    if (navigator.share) {
        navigator.share({ title, text, url }).catch(() => { /* usuario canceló */ });
        return;
    }

    // Fallback: copiar enlace al portapapeles
    const toCopy = `${title}${location}\n${url}`;
    const copy = async () => {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(toCopy);
                alert('Enlace copiado al portapapeles');
            } else {
                const ta = document.createElement('textarea');
                ta.value = toCopy; document.body.appendChild(ta);
                ta.select(); document.execCommand('copy');
                document.body.removeChild(ta);
                alert('Enlace copiado al portapapeles');
            }
        } catch (_) {
            prompt('Copia este enlace:', url);
        }
    };
    copy();
}

function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Cierra el menú al pulsar un enlace
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

document.addEventListener('currencychange', () => {
    const el = document.getElementById('ppPrice');
    if (el) {
        const base = Number(el.dataset.price) || 0;
        const tx = el.dataset.transaction || '';
        el.textContent = formatPrice(base, tx);
    }
});