---
titulo: Ordenamiento, paginación y valores únicos
orden: 10
busqueda:
  - Definición
  - Mostrar los dos pedidos de mayor monto
plantilla: curso
---

## Explicación

order_by() ordena; limit() limita filas y offset() omite filas iniciales. distinct() elimina filas duplicadas del resultado.

## Ejemplo [1] · Mostrar los dos pedidos de mayor monto

```python probar
ver(select(pedidos.c.id,pedidos.c.monto).order_by(pedidos.c.monto.desc(),pedidos.c.id).limit(2))
```

Usa un orden estable antes de paginar.

### Resultado · Ver resultado

```text
('id', 'monto')
[(105, 300), (102, 200)]
```

## Para recordar

Usa un orden estable antes de paginar.
