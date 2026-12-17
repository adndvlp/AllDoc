---
titulo: head, tail y paginación
orden: 50
busqueda:
  - head
  - tail y paginación
  - obtener la segunda página de dos pedidos
  - pandas ordenamiento y límites
plantilla: curso
---

## Explicación

Tras ordenar, head(n) selecciona los primeros n; iloc permite saltar filas.

## Ejemplo [1] · Obtener la segunda página de dos pedidos

```python probar
pedidos.sort_values('pedido_id').iloc[2:4][['pedido_id','monto']]
```

Ordena antes de pedir un top.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  monto
2        103    150
3        104    200
```

## Para recordar

Ordena antes de pedir un top.
