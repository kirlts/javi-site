# HEURÍSTICAS

> **Criterio de inclusión:** Este archivo contiene solo heurísticas **transferibles** y patrones estratégicos observados. No es un log de cambios.

---

## Catálogo de Heurísticas

### [HEU-001] La Trampa del Minimalismo por Defecto en Arte

**Patrón:** La IA tiende a converger hacia el minimalismo moderno como "estándar de calidad".
**Heurística:** En portafolios de ilustración/arte, la "riqueza visual" y la saturación suelen ser indicadores de identidad más potentes que el espacio en blanco. [Confirmado por usuario - sin fuente externa].

### [HEU-002] El Elitismo de la Obra Real

**Patrón:** En portafolios de artistas tradicionales/digitales, el uso de IA degrada la percepción de autoridad del autor.
**Heurística:** La IA debe ser tratada como una herramienta de andamiaje (ej: generación de planos) pero nunca como contenido final si el usuario declara una identidad basada en su destreza técnica. La purga total es preferible a la mezcla. [Confirmado por usuario - sin fuente externa].

### [HEU-003] Mitigación del Scroll Fantasma en interfaces Posicionadas Absolutamente

**Patrón:** La IA diseña "imágenes gigantes, flotantes y dinámicas" desbordando los bordes perimetrales de la aplicación (`-left-20`, rotaciones amplias) creando una interfaz rica pero que instaura un letal `overflow-x` nativo en el navegador al abrirlo en viewports Mobile.
**Heurística:** Toda interfaz basada en desborde espacial intencional en escritorio (Position Absolute fuera del bounding-box) DEBE acompañarse de un lock generalizado en el contenedor maestro (`body { overflow-x: hidden; width: 100% }`). Es la salvaguarda imperativa antes de empezar a refactorizar individualmente la escala de cada activo superpuesto.

### [HEU-004] La Fragilidad del `whitespace-pre-line` en Texto Dinámico

**Patrón:** El uso de `whitespace-pre-line` para preservar saltos de línea del código fuente suele introducir "envolturas fantasmas" (ghost-wrapping) si el código no está minificado o tiene indentación profunda.
**Heurística:** En bloques de texto narrativo (Bio, Descripciones), es preferible el uso de layouts fluidos estándar y el uso explícito de `<br>` para saltos de línea intencionales. Esto asegura que el texto se adapte al contenedor sin heredar la estructura accidental del archivo HTML. [Confirmado por usuario - sin fuente externa].
### [HEU-005] [Relacional] La Ceguera del Observer en Transiciones Críticas

**Patrón:** El uso de `rootMargin: -50%` en `IntersectionObserver` para cambios de tema provoca que la transición sea percibida como un "salto" abrupto si las secciones tienen alturas variables.
**Heurística:** Para transiciones que el usuario describe como "muerte suave" o "desvanecimiento atmosférico", se DEBE usar un trigger anticipado (`rootMargin: -20%`) y tiempos de transición de CSS superiores a los `3s` con curvas de aceleración lenta (`cubic-bezier(0.2, 0, 0, 1)`). Esto permite que el color cambie mientras el usuario aún ve la sección anterior, fundiendo ambas realidades.

### [HEU-006] El Umbral de Percepción de la Inclinación (Hover)

**Patrón:** La IA suele proponer rotaciones sutiles (5-10deg) bajo el criterio de "elegancia".
**Heurística:** Si el usuario solicita un elemento "dinámico" o "que se incline", el umbral de satisfacción visual suele estar por encima de los `20deg`. Menos de eso se percibe como un error de renderizado o falta de respuesta. Fijar siempre el `transform-origin` en la base del activo artesanal para evitar el efecto de "pivotaje flotante".

### [HEU-007] Visibilidad de Patrones en Fondos Oscuros

**Patrón:** En portafolios con fondos oscuros profundos (oklch L < 20%), las texturas o cuadrículas necesitan valores de croma (C > 0.1) y luminosidad (L > 30%) significativamente más altos para ser percibidos como "intencionales" y no como ruido técnico. [Confirmado por usuario - sin fuente externa].

### [HEU-008] Gestión Relacional: El Umbral de la Reversión

**Patrón:** Ante una serie de 2+ fallos iterativos en la interpretación de una directiva visual subjetiva ("pasión", "difuminado"), la insistencia en nuevas arquitecturas tácticas incrementa exponencialmente la frustración del usuario.
**Heurística:** La reversión proactiva al último "estado estable de confianza" es la única acción de gobernanza que preserva el campo relacional ante bloqueos creativos de la IA. [Relacional].
