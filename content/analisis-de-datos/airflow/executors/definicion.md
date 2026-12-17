---
titulo: Executors y workers
orden: 10
busqueda:
  - Definición
  - Executors y workers
  - Inspeccionar la configuración
plantilla: curso
---

## Explicación

Un executor conecta las decisiones del scheduler con el mecanismo de ejecución de tareas.

## Ejemplo [1] · Inspeccionar la configuración

```bash
airflow config get-value core executor
airflow info
```

No cambies de executor en un entorno activo sin plan de migración.

### Resultado

Se muestra el executor efectivo y el entorno.

## Para recordar

Escoge según aislamiento, infraestructura, escala y latencia.
