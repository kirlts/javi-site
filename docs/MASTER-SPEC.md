# MASTER-SPEC: Javi Portfolio (Dolly Rodentia SPA)

> **Propósito:** Portafolio interactivo "Single Page Application" (SPA) para la talentosa ilustradora Dolly Rodentia, con temática visual dinámica liderada por TailwindCSS v4 y Vanilla TS.

## 1. El Propósito Guía (Outcome)

Construir una experiencia digital fluida que sirva como galería personal, organizando los diferentes estilos de dibujo ("Anime", "Chubi", "Vent Art", "Cuentos") con cambios de atmósfera dinámicos mientras se hace scroll, e incluyendo una Galería Mágica inmersiva.

## 2. Definición del Artefacto (Output)

- **Framework:** Vanilla Typescript + Vite.
- **Estilos:** TailwindCSS v4 (Variables oklch para transiciones fluidas de color).
- **Tipografías:** "Winky Milky" (Display) y "Welcome Darling" (Sans).
- **Estructura Base:** SPA ligero con dos vistas principales (`view-universo` y `view-galeria`) con navegación manual en DOM y animaciones basadas en `IntersectionObserver`.

## 3. Requisitos de Usuario

- [x] Repositorio limpio (borrón y cuenta nueva).
- [x] Navegación SPA fluida sin dependencias pesadas.
- [x] Transiciones automáticas de "atmósfera" (color de fondo) por sección.
- [x] Galería con Masonry layout para optimizar el espacio entre imágenes.
- [x] Modal Lightbox integrado para la galería.
- [x] Animaciones "fade-up" al hacer scroll en los elementos.

## 4. Límites y Restricciones (Límites Intransgredibles)

- **Conservación de Data:** Mantenimiento intacto del contenido en `Dibujos Dolly`, `public/sketches` y variables de Kairós en `.agent`.
- **Vanilla Approach:** Prohibido el uso de React, Vue o similares. Toda la interacción del SPA y modal debe ser programada en Vanilla TS (`src/main.ts`).
- **Entorno Atómico (Bazzite):** El sistema operativo host es inmutable. ESTÁ PROHIBIDO ejecutar `npm`, `node` o `vite` directamente en el host.
- **Uso Obligatorio de Distrobox:** Todo comando de desarrollo DEBE prefijarse con `distrobox enter dev -- [comando]`.

## 5. Trade-offs y Decisiones Técnicas

- **TailwindCSS v4:** Se ha migrado a la versión v4 aprovechando `@tailwindcss/vite` para prescindir de complejas configuraciones manuales.
- **Navegación SPA por DOM:** Se alternan las clases `hidden` y `opacity-0` de bloques lógicos en `index.html` sin intervención de router, primando la velocidad y el diseño visual sobre abstracciones arquitectónicas.
- **Intersection Observers:** Utilizados extensivamente para disparar las animaciones visuales (fade) y transiciones de los temas (Anime, Chubi, Vent, Cuentos) eficientemente.

## 6. Preguntas Abiertas e Incertidumbre

- [ ] ¿Cómo gestionar la adición dinámica de nuevas imágenes a la galería sin tocar el HTML crudo sistemáticamente (posible JSON data fetch)?
