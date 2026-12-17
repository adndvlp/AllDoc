---
titulo: Exportar JSON
orden: 60
busqueda:
  - json
  - serialize
  - dictionary
plantilla: curso
---

## Explicación

json.dumps serializa filas en una representación intercambiable; Decimal y date requieren una política explícita.

## Ejemplo [1] · Exportar un pedido como objeto JSON

```python
import json
with abrir() as cnx, cnx.cursor(dictionary=True) as cur:
    cur.execute("SELECT order_id,amount,order_date FROM orders WHERE order_id=101")
    print(json.dumps(cur.fetchall()[0], default=str))
```

### Resultado

{"order_id": 101, "amount": "800.00", "order_date": "2026-02-01"} (orden de claves según el SELECT).

## Para recordar

Define cómo representar fechas y dinero; no pierdas precisión sin querer.
