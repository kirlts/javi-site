# MASTER-SPEC: Javi Portfolio (Dolly Rodentia SPA)

> **Propósito:** Portafolio interactivo "Single Page Application" (SPA) para la talentosa ilustradora Dolly Rodentia, con temática visual dinámica liderada por TailwindCSS v4 y Vanilla TS.

## 1. El Propósito Guía (Outcome)

Construir una experiencia digital minimalista pero juguetona y creativa que sirva como galería personal para Dolly Rodentia, priorizando la claridad visual y la presentación íntegra de sus obras.

## 2. Definición del Artefacto (Output)

- **Framework:** Vanilla Typescript + Vite.
- **Estilos:** TailwindCSS v4.
- **Estética y Estilo**:
    *   **Atmósfera Principal**: Minimalista, limpia, "playful". Fondo global con transiciones suaves (**muerte suave**) administradas por el body.
    *   **Temas de Sección**:
        *   "Algunos dibujos": Fondo rosado suave (oklch 96% 0.04 350) con cuadrícula sutil.
        *   "Vent Art": Oscuridad brutal (oklch 10% 0.1 0) con **cuadrícula temática oscura**.
        *   "Cuentos": Psicodelia pastel aplicada a la sección.
        *   "Footer": Cierre sólido en atmósfera púrpura profunda, sin transiciones de color.
    *   **Elementos Interactivos**:
        *   Gato con sombrero: Inclinación dinámica de 12° a la derecha en hover.
        *   Gato meditando: Reemplazo de imagen por versión activa y escala suave (1.1).
- **Estructura Base:** SPA ligero con secciones despejadas y enfoque en la visualización completa de ilustraciones.

## 3. Requisitos de Usuario

- [x] [TASK-040] Implementación de Hero Minimalista con líneas rosas.
- [x] [TASK-042] Re-implementación de Gatos Interactivos (Base 12deg / Escala 1.1).
- [x] [TASK-043] Restauración de Psicodelia Pastel y eliminación de cuadrícula en Cuentos.
- [x] [TASK-072] Reversión de transiciones complejas y restauración de estabilidad global.
- [x] [TASK-045] Ajuste de cadencia para entrada a Vent Art (2.5s).
- [x] [TASK-054] Refinamiento de fondo del Hero (Contraste y suavizado).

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
