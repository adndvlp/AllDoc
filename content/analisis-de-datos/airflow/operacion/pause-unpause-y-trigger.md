---
titulo: Pause, unpause y trigger
orden: 40
busqueda:
  - Pause, unpause y trigger
  - Interfaz, CLI y REST API
  - Activar y disparar un DAG
plantilla: curso
---

## Explicación

Pausar deshabilita planificación normal; activar habilita la programación; trigger solicita un nuevo run.

## Ejemplo [1] · Activar y disparar un DAG

```bash
airflow dags unpause ventas_manual
airflow dags trigger ventas_manual
```

Crea antes ventas_manual.

### Resultado

El DAG queda activo y se crea una ejecución manual.

## Para recordar

Pausar no equivale a cancelar una tarea en ejecución.
