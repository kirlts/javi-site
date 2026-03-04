# MASTER-SPEC: Javi Portfolio (Blank Canvas)

> **Propósito:** Lienzo en blanco con la infraestructura base preparada (Vite + TailwindCSS v4) para el nuevo sitio.

## 1. El Propósito Guía (Outcome)

Construir una nueva experiencia desde cero, respetando los dibujos previamente existentes en `public/sketches/` y la estructura Kairós.

## 2. Definición del Artefacto (Output)

- **Framework:** Vanilla Typescript + Vite.
- **Estilos:** TailwindCSS v4.
- **Estructura Base:** HTML5 limpio listamente preparado para la nueva capa de diseño.

## 3. Requisitos de Usuario

- [x] Repositorio limpio (borrón y cuenta nueva).
- [x] Tailwind configurado.
- [ ] Definir la nueva dirección técnica visual.

## 4. Límites y Restricciones (Límites Intransgredibles)

- **Conservación de Data:** Mantenimiento intacto del contenido en `Dibujos Dolly`, `public/sketches` y variables de Kairós en `.agent`.

## 5. Trade-offs y Decisiones Técnicas

- Se migró a TailwindCSS v4 con uso de `@tailwindcss/vite` para la inyección de estilos, removiendo las configuraciones manuales de v3 y limpiando la complejidad previa.

## 6. Preguntas Abiertas e Incertidumbre

- [ ] ¿Cuál será la nueva estética a aplicar?
