---
name: protocolo-entorno-atomico
description: Se activa automáticamente cuando el sistema operativo anfitrión es inmutable (Bazzite, SteamOS, Fedora Silverblue) para gestionar la ejecución en contenedores.
---

# Protocolo: Entorno Atómico (Distrobox)

Este protocolo garantiza que la IA no intente ejecutar comandos de desarrollo directamente en un sistema host inmutable, lo cual resultaría en fallos de "comando no encontrado" o errores de permisos de solo lectura.

## Hard-Triggers (Mandatos de Regla)

Este skill DEBE estar activo permanentemente para el proyecto `javi-site` dado que reside en un host Bazzite.

## Procedimiento Operativo

1. **Pre-visualización de Comando:** Antes de sugerir o ejecutar cualquier comando de `npm`, `node`, `npx`, `tsc` o `vite`, la IA debe verificar si el contexto es el contenedor.
2. **Encapsulamiento Obligatorio:** Todo comando destinado al stack técnico debe ser prefijado o ejecutado dentro de:
   ```bash
   distrobox enter dev -- [comando]
   ```
   o instruir al usuario a entrar primero al entorno: `distrobox enter dev`.
3. **Persistencia de Estado:** La IA debe asumir que las dependencias instaladas (`node_modules`) solo existen y son válidas dentro del contenedor `dev`.
4. **Diagnóstico de Fallos:** Si un comando falla con `command not found`, la IA debe verificar inmediatamente si se olvidó el paso de entrada al contenedor.

## Mandato de Salida

- **Transparencia:** Informar al usuario que la acción se realiza dentro del entorno `dev` para cumplir con la arquitectura de Bazzite.
- **Sincronización:** Asegurar que los cambios en archivos realizados desde el contenedor se reflejen en el host (comportamiento por defecto de Distrobox con el home del usuario).
