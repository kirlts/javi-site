# Decisiones de Diseño de Interfaz de Usuario (USER-DECISIONS)

> Registro histórico de decisiones que alteran el curso estético o arquitectónico del proyecto.

### [ADR-001] Reset Integral del Proyecto "Blank Canvas"

* **Contexto:** El usuario ha decidido hacer un "borrón y cuenta nueva" con la estética previa (Y2K / saturada), solicitando una base completamente limpia, pero conservando las carpetas de recursos (`public/sketches`, `Dibujos Dolly`) e infraestructura (`.agent`).
* **Decisión:** Limpiar todo el código fuente del proyecto (`index.html`, `style.css`, `main.ts` y documentación base), e instalar y configurar TailwindCSS (v4) para preparar un lienzo en blanco.
* **Alternativas Descartadas:** Mantener el código antiguo en ramas secundarias o comentarlo. Se descartó en favor de una limpieza absoluta.
* **Consecuencias:** Todo el diseño anterior ha desaparecido, lo cual permite iniciar el nuevo diseño sin fricción o "restos" del CSS modificado anteriormente. Se utilizará Vite y `@tailwindcss/vite`.
* **Condiciones de Reversión:** Solo se revertirá a través de git recuperando commits de la historia previa si el usuario decide volver al diseño anterior.
