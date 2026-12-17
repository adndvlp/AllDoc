---
titulo: query
orden: 70
busqueda:
  - query
  - aplicar un límite variable
  - pandas filtros
plantilla: curso
---

## Explicación

Filtra con una expresión de texto; @ permite usar una variable de Python.

## Ejemplo [1] · Aplicar un límite variable

```python probar
limite = 150
pedidos.query('monto > @limite')[['pedido_id','monto']]
```

No ejecutes expresiones recibidas de usuarios sin validar.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  monto
1        102    200
3        104    200
5        106    300
```

## Para recordar

No ejecutes expresiones recibidas de usuarios sin validar.
