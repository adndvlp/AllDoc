---
titulo: Decimal y números
orden: 20
busqueda:
  - Decimal
  - int
  - float
  - precisión
plantilla: curso
---

## Explicación

DECIMAL conserva precisión decimal; FLOAT y DOUBLE normalmente se convierten a float.

## Ejemplo [1] · Calcular un descuento exacto

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT amount FROM orders WHERE order_id=101")
    amount = cur.fetchone()[0]
    print(amount * Decimal("0.90"))
```

### Resultado

720.0000.

## Para recordar

Para dinero evita convertir a float si necesitas exactitud.
