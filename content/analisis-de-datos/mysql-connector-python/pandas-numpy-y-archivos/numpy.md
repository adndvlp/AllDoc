---
titulo: NumPy
orden: 30
busqueda:
  - numpy
  - array
  - mean
plantilla: curso
---

## Explicación

NumPy puede procesar arreglos numéricos construidos a partir de filas SQL.

## Ejemplo [1] · Calcular una media numérica

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    import numpy as np
    cur.execute("SELECT amount FROM orders WHERE status='completed'")
    values = np.array([float(r[0]) for r in cur.fetchall()])
    print(values.mean())
```

### Resultado

687.5.

## Para recordar

La conversión a float puede perder precisión monetaria.

## Nota

Instala numpy. Para dinero exacto usa Decimal o SQL DECIMAL.
