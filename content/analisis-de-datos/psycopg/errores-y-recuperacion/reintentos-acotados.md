---
titulo: Reintentos acotados
orden: 100
busqueda:
  - Reintentos acotados
  - Reintentar una lectura transaccional
  - Errores y recuperación
plantilla: curso
---

## Explicación

Algunos fallos de serialización o deadlocks permiten repetir toda la transacción; no todas las operaciones se pueden repetir sin efectos duplicados.

## Ejemplo [1] · Reintentar una lectura transaccional

```python
import time
for intento in range(3):
    try:
        with psycopg.connect(DSN) as c:
            total = c.execute("SELECT COUNT(*) FROM pedidos").fetchone()[0]
        break
    except (psycopg.errors.SerializationFailure, psycopg.errors.DeadlockDetected):
        if intento == 2:
            raise
        time.sleep(0.1 * (2 ** intento))
print(total)
```

Reintentar la unidad de trabajo completa, con límite y espera.

### Resultado

`5` en ejecución normal; si persiste un fallo permitido, se propaga en el tercer intento.

## Para recordar

Reintentar la unidad de trabajo completa, con límite y espera.

## Nota

Ante una desconexión durante commit puede desconocerse si se confirmó; no repetir escrituras no idempotentes a ciegas.
