---
titulo: Reconciliación
orden: 80
busqueda:
  - reconciliation
  - data validation
  - control totals
plantilla: curso
---

## Explicación

Compara conteos, sumas u otras métricas entre origen y destino para detectar pérdidas o duplicaciones.

## Ejemplo [1] · Comparar un resumen de control

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT COUNT(*), SUM(amount) FROM orders")
    count, total = cur.fetchone()
    print(count == 5, total == Decimal("3000.00"))
```

### Resultado

True True.

## Para recordar

Un conteo igual no demuestra que todos los valores coincidan.
