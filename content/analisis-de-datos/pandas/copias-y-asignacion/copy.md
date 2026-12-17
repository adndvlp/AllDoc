---
titulo: copy
orden: 20
busqueda:
  - copy
  - modificar un pedido sin alterar los datos base
  - pandas copias y asignación
plantilla: curso
---

## Explicación

Crea una copia explícita del objeto; modificarla no cambia los datos tabulares simples del original.

## Ejemplo [1] · Modificar un pedido sin alterar los datos base

```python probar
t = pedidos.copy()
t.loc[0,'monto'] = 999
t.loc[0,'monto'], pedidos.loc[0,'monto']
```

deep=True no copia recursivamente objetos Python anidados.

### Resultado · Ver resultado en pandas 2.2.3

```text
(999, 100)
```

## Para recordar

deep=True no copia recursivamente objetos Python anidados.
