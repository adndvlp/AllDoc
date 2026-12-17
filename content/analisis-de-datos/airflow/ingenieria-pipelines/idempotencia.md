---
titulo: Idempotencia
orden: 30
busqueda:
  - Idempotencia
  - Ingeniería de pipelines
  - Reemplazar un reporte del lote
plantilla: curso
---

## Explicación

Una tarea idempotente produce el mismo estado final si se repite con la misma entrada.

## Ejemplo [1] · Reemplazar un reporte del lote

```python
@task
def escribir():
    p = Path("/tmp/alldoc_airflow/ventas-2026-09-01.txt")
    p.write_text("1100\n")
    return str(p)
escribir()
```

Para bases de datos usa upsert o reemplazo transaccional de la partición.

### Resultado

Al repetir, el archivo sigue conteniendo una sola línea con 1100.

## Para recordar

No hagas append indiscriminado durante retries o backfills.
