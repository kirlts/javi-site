# Feature: Lightbox Visual Enhancements & Captions

## Checklist de Integridad Kairós
- [ ] Verificación de TODO.md
- [ ] Cambio de código alineado con MASTER-SPEC
- [ ] Sincronización documental final

## Análisis del Requisito
El usuario requiere dos modificaciones estructurales en la Galería Mágica:
1. **Estética del Lightbox**: Reemplazar el fondo negro opresivo (`bg-black/95`) por una amalgama de colores más vibrante y armónica con el resto de la página.
2. **Sistema de Leyendas (Captions)**: Mostrar textos narrativos descriptivos *únicamente* cuando se hace zoom en ilustraciones específicas de la galería.

## Proposed Changes

### Interfaz Principal y Estilos (HTML)
#### [MODIFY] [index.html](file:///home/javi/javi-site/index.html)
- Modificar las clases del div `#lightbox`. Se removerá `bg-black/95` en favor de un gradiente rico basado en los colores de las paletas del portfolio: `bg-gradient-to-br from-[#2a1635]/95 via-purple-900/90 to-pink-900/90 backdrop-blur-xl`.
- Inyectar un elemento `<p id="lightbox-caption">` dentro de la estructura del modal del Lightbox, diseñado para ser elegante y legible (Drop shadow, centrado, tipografía Sans).
- Añadir el atributo escalar `data-caption="[texto completo]"` a las etiquetas `<img>` correspondientes de la galería según el listado proporcionado.

### Lógica de Interacción (TypeScript)
#### [MODIFY] [main.ts](file:///home/javi/javi-site/src/main.ts)
- Capturar la referencia al nuevo elemento `lightbox-caption` en el DOM.
- Al evento `click` de cada `galleryItem`, leer el atributo `dataset.caption` de la imagen clickeada.
- Si existe el caption, inyectar el texto como `textContent` y mostrar el elemento en el lightbox. Si no existe texto para esa pieza, ocultar el elemento limpiamente para mantener la estética depurada de la galería original.

## Verification Plan

### Manual Verification
El usuario deberá:
1. Entrar en la sección "Galería Mágica".
2. Hacer click, por ejemplo, en "chica feliz.jpeg" o "clown loco.webp".
3. Validar que el fondo que cubre la pantalla ha dejado de ser negro puro y ahora es un degradado inmersivo.
4. Validar que debajo de la imagen aparece el texto descriptivo asociado y que la tipografía es legible contra el fondo y no entorpece la imagen.
5. Cerrar la imagen y abrir otra (por ejemplo una sin texto asignado, o la de "princesa padme") para validar que el texto se actualiza (o desaparece) dinámicamente sin que queden "residuos" de la imagen anterior en pantalla.
