// Menú para celulares
const menuButton = document.querySelector('.menu-toggle');
const mainMenu = document.querySelector('.main-nav');

if (menuButton && mainMenu) {
  menuButton.addEventListener('click', function () {
    const menuIsOpen = mainMenu.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', menuIsOpen ? 'true' : 'false');
    menuButton.textContent = menuIsOpen ? '×' : '☰';
  });

  mainMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mainMenu.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.textContent = '☰';
    });
  });
}

// Ventana ampliada para fotografías e información adicional
const lightbox = document.querySelector('.lightbox');

if (lightbox) {
  const largeImage = lightbox.querySelector('img');
  const closeButton = lightbox.querySelector('button');
  const caption = lightbox.querySelector('.lightbox-caption');

  function openImage(image, extraInfo) {
    if (!image || !largeImage) return;
    largeImage.src = image.src;
    largeImage.alt = image.alt || 'Fotografía de Santa Rosa';
    if (caption) caption.textContent = extraInfo || image.alt || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }

  // Las imágenes de las galerías se amplían al tocarlas.
  document.querySelectorAll('.gallery button').forEach(function (button) {
    button.addEventListener('click', function () {
      const image = button.querySelector('img');
      const label = button.querySelector('.gallery-label');
      openImage(image, (label ? label.textContent + ' · ' : '') + (image ? image.alt : ''));
    });
  });

  // Las imágenes de artículos muestran también su título y una breve descripción.
  document.querySelectorAll('.feature img, .info-card img, .intro-image').forEach(function (image) {
    image.addEventListener('click', function () {
      const container = image.closest('.feature, .info-card, .intro');
      const title = container && container.querySelector('h2, h3');
      const description = container && container.querySelector('p:not(.eyebrow)');
      const details = [
        title ? title.textContent.trim() : '',
        description ? description.textContent.trim() : image.alt
      ].filter(Boolean).join(' — ');
      openImage(image, details);
    });
  });

  function closeGallery() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  if (closeButton) closeButton.addEventListener('click', closeGallery);
  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) closeGallery();
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeGallery();
  });
}

// Botón para volver al inicio
const backToTopButton = document.querySelector('.back-top');
if (backToTopButton) {
  function updateBackToTopButton() {
    backToTopButton.hidden = window.scrollY < 450;
  }
  backToTopButton.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  window.addEventListener('scroll', updateBackToTopButton);
  updateBackToTopButton();
}
