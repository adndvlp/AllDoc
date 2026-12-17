---
titulo: LocalExecutor
orden: 20
busqueda:
  - LocalExecutor
  - Executors y workers
  - Configurar ejecución local
plantilla: curso
---

## Explicación

Ejecuta tareas en procesos locales de la infraestructura del scheduler.

## Ejemplo [1] · Configurar ejecución local

```text
AIRFLOW__CORE__EXECUTOR=LocalExecutor
```

Es configuración de entorno, no una orden para ejecutar en el DAG. Para producción usa una base soportada.

### Resultado

Los procesos usan LocalExecutor al arrancar con configuración y base compatibles.

## Para recordar

No es un clúster distribuido; considera CPU, memoria y base de metadatos.
