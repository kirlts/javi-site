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
