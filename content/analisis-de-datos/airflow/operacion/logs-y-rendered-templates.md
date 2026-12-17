---
titulo: Logs y rendered templates
orden: 30
busqueda:
  - Logs y rendered templates
  - Interfaz, CLI y REST API
  - Inspeccionar el comando de una tarea
plantilla: curso
---

## Explicación

Los logs muestran la ejecución de una instancia; las plantillas renderizadas permiten inspeccionar sus parámetros efectivos.

## Ejemplo [1] · Inspeccionar el comando de una tarea

1. Ejecuta la ficha de BashOperator con env templado.
2. Abre la instancia y su vista de plantillas renderizadas si está disponible.
3. Compara con Logs.

No expongas campos que puedan contener secretos.

### Resultado

El identificador del run se observa en el parámetro renderizado o en el log.

## Para recordar

Consulta el run y el intento correctos antes de diagnosticar.
