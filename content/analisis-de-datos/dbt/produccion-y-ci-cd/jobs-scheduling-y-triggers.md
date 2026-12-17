---
titulo: Jobs, scheduling y triggers
orden: 50
busqueda:
  - Jobs, scheduling y triggers
  - Crear un job diario en dbt Platform
plantilla: curso
---

## Explicación

Un job agrupa comandos, entorno y condiciones de ejecución; puede ser programado o activado por eventos.

## Ejemplo [1] · Crear un job diario en dbt Platform

```text
Elegir entorno de despliegue → añadir dbt source freshness y dbt build → programar a las 06:00 en zona elegida → activar notificaciones
```

Un job agrupa comandos, entorno y condiciones de ejecución.

### Resultado

El job ejecuta comandos en su entorno a la hora configurada y registra estados; requiere acceso a la plataforma.

## Para recordar

Ejecutar después de que las fuentes necesarias estén listas.
