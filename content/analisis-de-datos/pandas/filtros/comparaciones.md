---
titulo: Comparaciones
orden: 20
busqueda:
  - comparaciones
  - seleccionar pedidos de más de 200
  - pandas filtros
plantilla: curso
---

## Explicación

==, !=, >, >=, < y <= comparan valores de una columna.

## Ejemplo [1] · Seleccionar pedidos de más de 200

```python probar
pedidos.loc[pedidos['monto'] > 200, ['pedido_id','monto']]
```

En Python igualdad se escribe ==, no =.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  monto
5        106    300
```

## Para recordar

En Python igualdad se escribe ==, no =.
