---
titulo: Schedules y triggers
orden: 30
busqueda:
  - schedule
  - cron
  - timezone
  - file arrival trigger
plantilla: curso
---

## Explicación

Un schedule ejecuta un job en horarios; otros triggers pueden reaccionar a eventos admitidos, como llegada de archivos.

## Ejemplo [1] · Programar la actualización diaria

1. Abre el job de prueba y añade un schedule diario a las 06:00.
2. Selecciona America/Mexico_City si corresponde.
3. Comprueba la próxima ejecución mostrada.

### Resultado

El horario se expresa en la zona seleccionada; no depende de la hora de la notebook.

## Para recordar

Configura la zona horaria explícitamente.
