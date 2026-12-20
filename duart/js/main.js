document.addEventListener("DOMContentLoaded", () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    const elementsToAnimate = document.querySelectorAll('.bio-image, .bio-text, .gallery-item');
    
    elementsToAnimate.forEach((el, index) => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.8s ease-out ${index * 0.1}s, transform 0.8s ease-out ${index * 0.1}s`;
        observer.observe(el);
    });

    // Lightbox Logic
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeBtn = document.querySelector('.lightbox-close');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (lightbox && lightboxImg && galleryItems.length) {
        galleryItems.forEach(item => {
            const img = item.querySelector('img');
            if (!img) return;
            img.addEventListener('click', () => {
                lightbox.style.display = 'flex';
                setTimeout(() => lightbox.classList.add('show'), 10); // slight delay for CSS transition
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;

                if (lightboxCaption) {
                    const { title, year, medium, dimensions, status } = item.dataset;
                    const parts = [];
                    if (title || year) {
                        parts.push(`<span class="caption-title">${[title, year].filter(Boolean).join(', ')}</span>`);
                    }
                    const details = [medium, dimensions].filter(Boolean).join(' · ');
                    if (details) {
                        parts.push(`<span class="caption-details">${details}</span>`);
                    }
                    if (status) {
                        parts.push(`<span class="caption-status">${status}</span>`);
                    }
                    lightboxCaption.innerHTML = parts.join('');
                    lightboxCaption.style.display = parts.length ? 'block' : 'none';
                }

                document.body.style.overflow = 'hidden';
            });
        });

        const closeLightbox = () => {
            lightbox.classList.remove('show');
            setTimeout(() => { lightbox.style.display = 'none'; }, 300);
            document.body.style.overflow = 'auto';
        };

        if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

        lightbox.addEventListener('click', (e) => {
            if (e.target !== lightboxImg) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('show')) {
                closeLightbox();
            }
        });
    }
});
