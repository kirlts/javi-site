# Decisiones de Diseño de Interfaz de Usuario (USER-DECISIONS)

> Registro histórico de decisiones que alteran el curso estético o arquitectónico del proyecto.

## [ADR-001] Reset Integral del Proyecto "Blank Canvas"

* **Contexto:** El usuario ha decidido hacer un "borrón y cuenta nueva" con la estética previa (Y2K / saturada), solicitando una base completamente limpia, pero conservando las carpetas de recursos (`public/sketches`, `Dibujos Dolly`) e infraestructura (`.agent`).
* **Decisión:** Limpiar todo el código fuente del proyecto (`index.html`, `style.css`, `main.ts` y documentación base), e instalar y configurar TailwindCSS (v4) para preparar un lienzo en blanco.
* **Alternativas Descartadas:** Mantener el código antiguo en ramas secundarias o comentarlo. Se descartó en favor de una limpieza absoluta.
* **Consecuencias:** Todo el diseño anterior ha desaparecido, lo cual permite iniciar el nuevo diseño sin fricción o "restos" del CSS modificado anteriormente. Se utilizará Vite y `@tailwindcss/vite`.
* **Condiciones de Reversión:** Solo se revertirá a través de git recuperando commits de la historia previa si el usuario decide volver al diseño anterior.

## [ADR-002] Adopción de Interfaz SPA Nativa (Vanilla DOM)

* **Contexto:** Tras el reset a un lienzo en blanco, se construyó un portafolio completo ("Mi Universo" y "Galería Mágica") para Dolly Rodentia. Se requería una navegación fluida entre estilos y galerías sin perder el contexto visual.
* **Decisión:** Implementar un enfoque Single Page Application (SPA) transicionando clases `hidden` y `opacity` directamente en el DOM nativo, manejando la interactividad con Vanilla TS (`main.ts`) sin librerías de UI pesadas (como React/Vue) y con Tailwind CSS v4 para el estilo de transiciones y fondos Oklch dependientes del scroll (IntersectionObservers).
* **Alternativas Descartadas:** 1. Usar un framework JS reactivo (React, PReact); descartado por agregar complejidad excesiva para un portafolio puramente visual. 2. Sitios estáticos muti-página tradicionales; descartados por romper la inmersión al recargar para cambiar vistas o temas.
* **Consecuencias:** Se obtiene una experiencia extremadamente rápida y fluida (`scroll-smooth`, themes dinámicos) y una Galería con Masonry layout y Lightbox, gestionado puramente desde el cliente. El tamaño del bundle es mínimo.
* **Condiciones de Reversión:** Revertir o refactorizar únicamente si en el futuro se requieren lógicas complejas de estado o ruteos dinámicos (gestor de rutas) que excedan las capacidades seguras de un script Vanilla TS monolítico.

## [ADR-003] Actualización Gráfica Modular Interactiva

* **Contexto:** Se ha volcado un gran lote de ilustraciones en `elementos gráficos` para ser integradas a la SPA monolítica.
* **Decisión:** El humano priorizó mantener ciertos gifs orgánicos elaborados previamente ("hola, soy dolly", "animación javi") descartando piezas secundarias, además de establecer que los nuevos elementos gráficos de "gatos" se utilicen como capas flotantes interactivas activadas mediante suposición de hover (opacity alpha) en lugar de recargas complejas u otro asset.
* **Alternativas Descartadas:** Integrar mediante lógica JS de "src=cambio", en pos de utilizar Tailwind `group-hover` como una medida visual puramente decorativa y eficiente en el cliente.
* **Consecuencias:** Se incrementa el payload en KB por las pre-cargas de imágenes en hover, pero la interacción es nativa e instantánea logrando el diseño "Mágico" y psicodélico que la SPA busca.
* **Condiciones de Reversión:** Si los gifs se ven entrecortados y se exige WebM o formatos MP4 controlados por JS, se debe revertir el uso de componentes `<img>` puros.

## [ADR-004] Refactorización Responsiva Obligatoria

* **Contexto:** El usuario validó la entrega exitosa del diseño desktop visual (ADR-003) visualizándolo en un dispositivo celular, evidenciando un sitio "inabarcable" por superposición y sobreescala masiva.
* **Decisión:** Adoptar una enmienda responsiva radical bloqueando el desborde con `overflow-x: hidden` a nivel `body` e implementando reducción fluida a tipografías y gatos flotantes absolutos.
* **Alternativas Descartadas:** El humano descartó rediseñar "otra vista para teléfono" e instruyó adaptar los elementos enormes preexistentes (como un gato de 32rem meditando).
* **Consecuencias:** El DOM mantiene la complejidad de assets y layers superpuestos pero es 100% contenible en anchos de `<768px` sin scroll lateral indeseado.
* **Condiciones de Reversión:** N/A. La responsividad es un estándar exigido y no se desestimará en el SPA.

## [ADR-005] Evolución Estructural "Vent Art" (Simetría)

* **Contexto:** Se sumó una 4ta pieza a la curaduría de *Vent Art* ("clown vent art"), rompiendo el esquema original de tríptico centrado.
* **Decisión:** El humano instruyó mantener una diagramación simétrica con enfoque doble: "dos dibujos centrales y uno a cada lado".
* **Alternativas Descartadas:** 1. Flexbox envolvente asimétrico (wrap). 2. Grilla dispersa (grid-cols-2). Ambas alternativas fallaban estéticamente al diluir la presión del centro de la composición.
* **Consecuencias:** Se construyó una retícula Flex en 4 cuartos, reteniendo a los "actores principales" al centro (elevados mediante translateY, bordes carmesí) y manteniendo el halo satélite b&w a las piezas de los costados, logrando cabida para nuevas ilustraciones sin pervertir la esencia de la página.
* **Condiciones de Reversión:** Ninguna. Este seteo escalar de 4 columnas será fijo para albergar subsecuentes bloques si se decide seguir ampliando en multiplicidades de 2 y 4.

## [ADR-006] Refinamiento de Estilo y Copywriting (Sobre Mí & Algunos dibujos)

* **Contexto:** El usuario solicitó cambiar los nombres de las secciones ("¿Quién soy?" -> "Sobre mí", "Estilo Anime" -> "Algunos dibujos") y actualizar el contenido narrativo para reflejar mejor su identidad (incluyendo el trabajo con acuarelas).
* **Decisión:** Se actualizaron los textos en `index.html` eliminando el uso de `whitespace-pre-line` en favor de un layout fluido (HEU-004) para evitar errores de lectura. Se amplió el contenedor de la bio (`max-w-7xl`) para mejorar la legibilidad.
* **Alternativas Descartadas:** Mantener el nombre "Anime" por ser un término de búsqueda; se descartó para priorizar la voz auténtica de la artista.
* **Consecuencias:** Mayor claridad en la propuesta de valor de la artista y mejor experiencia de lectura en desktop.
* **Condiciones de Reversión:** Modificación directa del HTML si el copy requiere nuevos matices.

## [ADR-007] Identidad Visual del Lightbox (Pastel & Narrativa)

* **Contexto:** El lightbox original con fondo negro fue percibido como "opresivo" y desconectado de la estética general. Se requería además mostrar contexto narrativo para cada obra.
* **Decisión:** Implementar un fondo de gradiente pastel (`pink-100` via `purple-100` to `blue-50`) con `backdrop-blur` y un sistema de leyendas dinámicas vía `data-caption` en el DOM, renderizadas por `main.ts`.
* **Alternativas Descartadas:** Fondos de colores sólidos; se descartaron por ser demasiado planos y menos "mágicos" que los gradientes.
* **Consecuencias:** Una experiencia de galería inmersiva y coherente. Las obras ahora cuentan su propia historia sin saturar la vista principal.
* **Condiciones de Reversión:** Ajuste de tokens de color en `index.html` si se desea volver a tonos oscuros.
## [ADR-008] Rediseño de Navegación "Smart Nav" y Purga de Fanarts

* **Contexto:** La arquitectura original de ruteo de 2 botones ("Mi Universo" / "Galería") resultaba insuficiente tras la expansión de secciones. Existía además preocupación por el impacto de los fanarts en la marca personal.
* **Decisión:** 1. Rediseñar la navegación a una estructura de 3 secciones directas ("Sobre mí", "Portafolio", "Galería") con una barra flotante tipo cápsula. 2. Implementar lógica de ocultamiento dinámico en scroll para maximizar la visibilidad del arte. 3. Eliminar todo el contenido fanart del sitio.
* **Alternativas Descartadas:** Mantener el fanart en una sección aislada; se descartó para blindar la identidad de autora original del portafolio.
* **Consecuencias:** Navegación más intuitiva y una marca personal mucho más coherente y profesional.
* **Condiciones de Reversión:** Modificación del array de navegación en `main.ts` y el modal si la estructura de secciones vuelve a cambiar.

## [ADR-009] Renovación Tipográfica: Estética Quirky & Moderna

* **Contexto:** Se buscaba una renovación estética que equilibrara la personalidad artística con un toque moderno y técnico.
* **Decisión:** Tras evaluar un catálogo de 8 opciones, se implementó la combinación **Bricolage Grotesque** para títulos y **Space Grotesque** para el cuerpo y elementos secundarios.
* **Alternativas Descartadas:** 1. Fraunces + Poppins (anterior). 2. DynaPuff + Inter. 3. Syne + Karla.
* **Consecuencias:** La página adquiere una identidad visual más "edge" y moderna, alineada con las tendencias de diseño contemporáneo, manteniendo la legibilidad pero perdiendo el aire tradicional de las serifas.
## [ADR-010] Rediseño Radical: Minimalismo Juguetón

* **Contexto:** El usuario manifestó insatisfacción con el diseño anterior (inmersivo/oscuro) y solicitó una estética "minimalista pero juguetona y creativa".
* **Decisión:** 
    1. Reemplazar el fondo dinámico por blanco con un patrón de líneas rosas de 50px.
    2. Eliminar el banner hero por una composición tipográfica con icono de Instagram y el GIF principal.
    3. Mover la navegación a la parte superior derecha (Inicio, Galería, Contacto).
    4. Purgar todos los bloques de texto descriptivo en las secciones de portafolio.
    5. Ajustar el formato Polaroid para mostrar imágenes íntegras (`object-contain`).
* **Alternativas Descartadas:** Mantener el banner con opacidad baja; se descartó por petición directa de eliminar el banner y usar fondo blanco.
* **Consecuencias:** El sitio gana en claridad y enfoque en el arte. La navegación es más convencional pero accesible. Se pierde la narrativa de texto en favor de una experiencia puramente visual.
* **Condiciones de Reversión:** Modificación manual de los bloques HTML/CSS si se desea recuperar elementos narrativos.
## [ADR-011] Reversión Estratégica de Transiciones Complejas

* **Contexto:** Tras varios intentos fallidos de implementar un difuminado dinámico ("muerte suave") mediante puentes de degradado y máscaras liminales, el usuario expresó una frustración crítica debido a la pérdida de dinamismo y estabilidad visual.
* **Decisión:** Revertir todas las lógicas de transición experimentales, restaurando la transparencia de las secciones y el desvanecimiento global suave manejado por el `body`.
* **Alternativas Descartadas:** Seguir iterando sobre la "Arquitectura de Zonas Liminales". Se descartó para priorizar la estabilidad del proyecto y el bienestar del colaborador humano.
* **Consecuencias:** Se recupera la fluidez original del SPA, manteniendo las mejoras estéticas (Hero refinado, Grid de Vent Art) pero simplificando la lógica de interacción a niveles predecibles.
* **Condiciones de Reversión:** Ninguna. Esta decisión marca el retorno a la "línea base de estabilidad" para futuros desarrollos.
