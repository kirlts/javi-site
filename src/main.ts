import './style.css';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Fade Up Elements Observer
    const fadeElements = document.querySelectorAll('.fade-up-element');
    const fadeObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                }
            });
        },
        {
            root: null,
            rootMargin: '0px',
            threshold: 0.15,
        }
    );

    fadeElements.forEach((el) => fadeObserver.observe(el));

    // 2. Theme Switching Observer (Section Triggers)
    const sections = document.querySelectorAll('.section-trigger');

    const themeObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const theme = entry.target.getAttribute('data-theme');
                    if (theme) {
                        document.body.className = `theme-${theme} scroll-smooth antialiased transition-colors duration-1000 ease-in-out`;
                    }
                }
            });
        },
        {
            root: null,
            rootMargin: '-50% 0px -50% 0px',
            threshold: 0,
        }
    );

    sections.forEach((section) => themeObserver.observe(section));

    // 3. SPA Navigation Logic
    const btnUniverso = document.getElementById('btn-universo');
    const btnGaleria = document.getElementById('btn-galeria');
    const navGlider = document.getElementById('nav-glider');
    const viewUniverso = document.getElementById('view-universo');
    const viewGaleria = document.getElementById('view-galeria');

    if (btnUniverso && btnGaleria && navGlider && viewUniverso && viewGaleria) {
        btnGaleria.addEventListener('click', () => {
            // Activar Tab Galería
            navGlider.classList.add('translate-x-[102%]'); // Se mueve al segundo botón

            btnGaleria.classList.remove('text-gray-500', 'hover:text-pink-400');
            btnGaleria.classList.add('text-pink-600', 'pointer-events-none');

            btnUniverso.classList.remove('text-pink-600', 'pointer-events-none');
            btnUniverso.classList.add('text-gray-500', 'hover:text-pink-400');

            // Transición de vistas
            viewUniverso.classList.remove('opacity-100');
            viewUniverso.classList.add('opacity-0');

            setTimeout(() => {
                viewUniverso.classList.add('hidden');
                viewGaleria.classList.remove('hidden');
                window.scrollTo({ top: 0, behavior: 'instant' });

                setTimeout(() => {
                    viewGaleria.classList.remove('opacity-0');
                    document.body.className = `theme-chubi scroll-smooth antialiased transition-colors duration-1000 ease-in-out`;
                }, 50);
            }, 500);
        });

        btnUniverso.addEventListener('click', () => {
            // Activar Tab Universo
            navGlider.classList.remove('translate-x-[102%]');

            btnUniverso.classList.remove('text-gray-500', 'hover:text-pink-400');
            btnUniverso.classList.add('text-pink-600', 'pointer-events-none');

            btnGaleria.classList.remove('text-pink-600', 'pointer-events-none');
            btnGaleria.classList.add('text-gray-500', 'hover:text-pink-400');

            // Transición de vistas
            viewGaleria.classList.add('opacity-0');

            setTimeout(() => {
                viewGaleria.classList.add('hidden');
                viewUniverso.classList.remove('hidden');
                window.scrollTo({ top: 0, behavior: 'instant' });

                setTimeout(() => {
                    viewUniverso.classList.add('opacity-100');
                    viewUniverso.classList.remove('opacity-0');
                    document.body.className = `theme-anime scroll-smooth antialiased transition-colors duration-1000 ease-in-out`;
                }, 50);
            }, 500);
        });
    }

    // 4. Nav Autohide on Scroll
    const mainNav = document.getElementById('main-nav');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        if (!mainNav) return;

        if (window.scrollY > lastScrollY && window.scrollY > 100) {
            // Scrolling down & past top -> Hide Nav
            mainNav.classList.add('-translate-y-full');
        } else {
            // Scrolling up -> Show Nav
            mainNav.classList.remove('-translate-y-full');
        }

        lastScrollY = window.scrollY;
    }, { passive: true });

    // 5. Lightbox Logic
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (lightbox && lightboxImg && lightboxClose) {
        galleryItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const src = (e.target as HTMLImageElement).src;
                if (src) {
                    (lightboxImg as HTMLImageElement).src = src;
                    lightbox.classList.remove('hidden');
                    // Add slight delay for opacity transition to trigger
                    setTimeout(() => lightbox.classList.remove('opacity-0'), 10);
                }
            });
        });

        const closeLightbox = () => {
            lightbox.classList.add('opacity-0');
            setTimeout(() => lightbox.classList.add('hidden'), 300);
        };

        lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            // Close if clicking outside the image
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
});
