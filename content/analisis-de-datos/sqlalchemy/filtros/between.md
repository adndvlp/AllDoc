---
titulo: between()
orden: 60
busqueda:
  - between()
  - Pedidos en un rango
plantilla: curso
---

## Explicación

between(a,b) incluye ambos extremos. Usa ~ para negar la condición.

## Ejemplo [1] · Pedidos en un rango

```python probar
ver(select(pedidos.c.id,pedidos.c.monto).where(pedidos.c.monto.between(100,200)).order_by(pedidos.c.id))
```

100 y 200 también entran en BETWEEN 100 AND 200.

### Resultado · Ver resultado

```text
('id', 'monto')
[(101, 100), (102, 200), (103, 200), (106, 100)]
```

## Para recordar

100 y 200 también entran en BETWEEN 100 AND 200.
