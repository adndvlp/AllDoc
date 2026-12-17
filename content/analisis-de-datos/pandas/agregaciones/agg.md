---
titulo: agg
orden: 60
busqueda:
  - agg
  - resumir precios y cantidades
  - pandas agregaciones
plantilla: curso
---

## Explicación

Aplica una o más agregaciones; puede usar un diccionario por columna.

## Ejemplo [1] · Resumir precios y cantidades

```python probar
detalle.agg({'cantidad':'sum','precio_unitario':'mean'}).round(2)
```

Una llamada puede producir varias métricas.

### Resultado · Ver resultado en pandas 2.2.3

```text
cantidad           16.00
precio_unitario    94.44
```

## Para recordar

Una llamada puede producir varias métricas.
