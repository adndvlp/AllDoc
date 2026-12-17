---
titulo: nlargest y nsmallest
orden: 40
busqueda:
  - nlargest y nsmallest
  - obtener los dos pedidos más caros
  - pandas ordenamiento y límites
plantilla: curso
---

## Explicación

Seleccionan los n valores extremos de una columna numérica sin ordenar explícitamente toda la tabla.

## Ejemplo [1] · Obtener los dos pedidos más caros

```python probar
pedidos.nlargest(2,'monto',keep='first')[['pedido_id','monto']]
```

keep controla qué ocurre con los empates.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  monto
5        106    300
1        102    200
```

## Para recordar

keep controla qué ocurre con los empates.
