---
titulo: nsmallest
orden: 60
busqueda:
  - nsmallest
  - encontrar los dos pedidos más pequeños
  - pandas ordenamiento y límites
plantilla: curso
---

## Explicación

Devuelve las n filas con valores más bajos de una columna.

## Ejemplo [1] · Encontrar los dos pedidos más pequeños

```python probar
pedidos.nsmallest(2,'monto')[['pedido_id','monto']]
```

keep='all' conserva todos los empates del límite.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  monto
4        105     50
0        101    100
```

## Para recordar

keep='all' conserva todos los empates del límite.
