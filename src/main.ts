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
                const section = entry.target as HTMLElement;
                const theme = section.getAttribute('data-theme');

                if (entry.isIntersecting) {
                    // Activar sección y tema
                    section.classList.add('is-active');
                    if (theme) {
                        document.body.className = `theme-${theme} antialiased`;
                    }
                } else {
                    // Desactivar sección al salir
                    section.classList.remove('is-active');
                }
            });
        },
        {
            root: null,
            // Umbral calibrado para que el fundido cruzado sea orgánico (Muerte del Color)
            rootMargin: '-10% 0px -10% 0px',
            threshold: [0, 0.2, 0.4, 0.6, 0.8, 1.0]
        }
    );

    sections.forEach((section) => themeObserver.observe(section));

    // Refuerzo para scroll inverso y sincronización de clases
    window.addEventListener('scroll', () => {
        // Buscamos la sección que está más al centro de la pantalla
        const currentSections = Array.from(sections);
        const middleViewport = window.scrollY + (window.innerHeight / 2);

        let activeSection: HTMLElement | null = null;

        currentSections.forEach(sec => {
            const htmlSec = sec as HTMLElement;
            const top = htmlSec.offsetTop;
            const bottom = top + htmlSec.offsetHeight;

            if (middleViewport >= top && middleViewport <= bottom) {
                activeSection = htmlSec;
            }
        });

        if (activeSection) {
            const theme = (activeSection as HTMLElement).getAttribute('data-theme');

            (activeSection as HTMLElement).classList.add('is-active');

            if (theme && !document.body.classList.contains(`theme-${theme}`)) {
                document.body.className = `theme-${theme} antialiased`;
            }
        }

    }, { passive: true });

    // 3. SPA Navigation Logic Redesigned (Inicio, Galería, Contacto)
    const navHome = document.getElementById('nav-about');
    const navGallery = document.getElementById('nav-gallery');
    const navContact = document.getElementById('nav-contact');

    const viewUniverso = document.getElementById('view-universo');
    const viewGaleria = document.getElementById('view-galeria');

    const updateNavActive = (activeId: string) => {
        [navHome, navGallery, navContact].forEach(btn => {
            if (!btn) return;
            if (btn.id === activeId) {
                btn.classList.add('text-pink-600', 'font-bold');
                btn.classList.remove('text-gray-500');
            } else {
                btn.classList.remove('text-pink-600', 'font-bold');
                btn.classList.add('text-pink-600'); // Mantener rosa pero sin negrita por defecto en este diseño
            }
        });
    };

    const switchView = (to: 'universo' | 'galeria', sectionId?: string) => {
        if (!viewUniverso || !viewGaleria) return;

        if (to === 'universo') {
            if (viewUniverso.classList.contains('hidden')) {
                viewGaleria.classList.add('opacity-0');
                setTimeout(() => {
                    viewGaleria.classList.add('hidden');
                    viewUniverso.classList.remove('hidden');
                    if (sectionId) {
                        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'instant' });
                    } else {
                        window.scrollTo({ top: 0, behavior: 'instant' });
                    }
                    setTimeout(() => viewUniverso.classList.add('opacity-100'), 50);
                }, 500);
            } else if (sectionId) {
                document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            viewUniverso.classList.add('opacity-0');
            setTimeout(() => {
                viewUniverso.classList.add('hidden');
                viewGaleria.classList.remove('hidden');
                window.scrollTo({ top: 0, behavior: 'instant' });
                setTimeout(() => viewGaleria.classList.remove('opacity-0'), 50);
            }, 500);
        }
    };

    navHome?.addEventListener('click', () => {
        updateNavActive('nav-about');
        switchView('universo');
    });

    navGallery?.addEventListener('click', () => {
        updateNavActive('nav-gallery');
        switchView('galeria');
    });

    navContact?.addEventListener('click', () => {
        updateNavActive('nav-contact');
        // El scroll se maneja via inline onclick o podemos reforzarlo aquí:
        document.querySelector('footer')?.scrollIntoView({ behavior: 'smooth' });
    });

    // 4. Smart Nav Autohide - ELIMINADO para mantener botones fijos según solicitud

    // 5. Lightbox Logic
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (lightbox && lightboxImg && lightboxClose) {
        galleryItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const target = e.target as HTMLImageElement;
                const src = target.src;
                const caption = target.getAttribute('data-caption');

                if (src) {
                    (lightboxImg as HTMLImageElement).src = src;

                    if (lightboxCaption) {
                        if (caption) {
                            lightboxCaption.textContent = caption;
                            lightboxCaption.classList.remove('hidden');
                        } else {
                            lightboxCaption.textContent = '';
                            lightboxCaption.classList.add('hidden');
                        }
                    }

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
