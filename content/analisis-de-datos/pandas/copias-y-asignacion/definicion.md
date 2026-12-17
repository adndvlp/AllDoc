---
titulo: Copias y asignación
orden: 10
busqueda:
  - copias y asignación
  - qué es copias y asignación
  - cómo usar copias y asignación en pandas
plantilla: curso
---

## Explicación

Pandas distingue el objeto original de otros objetos derivados; Copy-on-Write evita cambios indirectos.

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

Usa loc para modificar el objeto que realmente quieres cambiar.
