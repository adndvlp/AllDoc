---
titulo: Logging y automatización
orden: 50
busqueda:
  - logging
  - report
  - scheduler
plantilla: curso
---

## Explicación

Registra estados, métricas y errores sin exponer credenciales ni datos sensibles.

## Ejemplo [1] · Registrar la cantidad de pedidos

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    import logging
    logging.basicConfig(level=logging.INFO)
    cur.execute("SELECT COUNT(*) FROM orders")
    logging.info("Pedidos: %s",cur.fetchone()[0])
```

### Resultado

Un mensaje de nivel INFO con Pedidos: 5, si el nivel de logging lo permite.

## Para recordar

El programador de tareas es externo al conector; no registra ni programa reportes automáticamente.
