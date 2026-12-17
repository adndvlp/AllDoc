---
titulo: Reintentos y backoff
orden: 60
busqueda:
  - retry
  - exponential backoff
  - error 1213
  - "1205"
plantilla: curso
---

## Explicación

Reintenta operaciones recuperables con pausas crecientes y límite de intentos.

## Ejemplo [1] · Reintentar una lectura ante un deadlock

```python
import time
for intento in range(3):
    try:
        with abrir() as cnx, cnx.cursor(buffered=True) as cur:
            cur.execute("SELECT COUNT(*) FROM orders")
            print(cur.fetchone()[0])
        break
    except mysql.connector.Error as exc:
        if exc.errno not in (1205, 1213) or intento == 2:
            raise
        time.sleep(0.2 * 2**intento)
```

### Resultado

5 normalmente; ante los códigos indicados se reintenta hasta tres veces.

## Para recordar

Reintenta la transacción completa; no repitas escrituras de resultado incierto sin idempotencia.
