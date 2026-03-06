# CHANGELOG

### [Unreleased]
#### Added
- **Restauración de Estabilidad**: Revertidas las lógicas de transición complejas, restaurando los desvanecimientos globales suaves originales.
- **Identidad Atmosférica**: Añadida cuadrícula temática oscura a la sección Vent Art para mantener la coherencia textural.
- **Estabilidad Visual**: Fijado el color de fondo del Footer (#2a1635) para eliminar transiciones de color no deseadas al final del portafolio.

#### Changed
- **División Estratégica**: Perfeccionada la transición de "línea dura" exclusivamente entre Vent Art y Cuentos.

### [0.1.0] - 2026-03-05
- **Psicodelia Pastel**: Nueva animación `@keyframes psychedelic-bg` con tonos suaves y fondo orgánico de burbujas gaseosas sutiles.
- **Interactividad Gato-Estudio**: 
    - Gato con sombrero: Giro dinámico de 12° a la derecha en hover.
    - Gato meditando: Cambio de activo a versión coloreada y escala suave (1.1).
- **Hero "Dolly Rodentia"**: Estética minimalista con fondo de líneas rosas, Instagram integrado y animación fade-up.

### Fixed
- **Bug de Transición Ascendente**: Reparado el salto cromático al subir de Cuentos a Vent Art mediante simetría de CSS transitions.
- **Reseteo de Tema en Footer**: Eliminado el cambio a tema blanco al final del scroll, manteniendo la atmósfera de Cuentos persistente.
- **Saturación Cromática**: Ajuste de valores OKLCH para evitar el efecto de "fondo blanco" y recuperar la intensidad pastel.

### Changed
- **Navegación**: Simplificación a tres botones fijos (Inicio, Galería, Contacto) sin barra flotante intrusiva.
- **Visualización de Obra**: Cambio de `object-cover` a `object-contain` en las polaroids para garantizar la integridad total de las ilustraciones.

## [0.1.0] - 2026-03-01
- Estructura base Vite + Tailwind CSS v4.
- Implementación de Scroll Infinito y Grid de portafolio.
