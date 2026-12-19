const images = document.querySelectorAll('.gallery img, .project-gallery img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('close');

if (lightbox && lightboxImg && closeBtn) {
  lightbox.hidden = true;
  lightbox.style.display = 'none';
  lightboxImg.removeAttribute('src');

  function closeLightbox() {
    lightbox.hidden = true;
    lightbox.style.display = 'none';
    lightboxImg.removeAttribute('src');
    document.body.style.overflow = '';
  }

  images.forEach(img => {
    img.addEventListener('click', () => {
      if (!img.complete || img.naturalWidth === 0) return;
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt || 'Photograph';
      lightbox.hidden = false;
      lightbox.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeLightbox();
  });
}
