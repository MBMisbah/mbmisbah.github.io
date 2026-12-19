const images = document.querySelectorAll(
    '.gallery img, .project-gallery img'
);

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('close');

if (lightbox && lightboxImg && closeBtn) {

    function closeLightbox() {
        lightbox.style.display = 'none';
        lightboxImg.removeAttribute('src');
        document.body.style.overflow = '';
    }

    images.forEach(img => {

        img.addEventListener('click', () => {

            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt || 'Photograph';

            lightbox.style.display = 'flex';
            document.body.style.overflow = 'hidden';

        });

    });

    closeBtn.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', e => {

        if (e.target === lightbox) {
            closeLightbox();
        }

    });

    document.addEventListener('keydown', e => {

        if (e.key === 'Escape') {
            closeLightbox();
        }

    });

}
