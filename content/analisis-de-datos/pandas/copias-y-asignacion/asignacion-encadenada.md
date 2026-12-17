---
titulo: Asignación encadenada
orden: 30
busqueda:
  - asignación encadenada
  - actualizar únicamente cancelados en una copia
  - pandas copias y asignación
plantilla: curso
---

## Explicación

Seleccionar una columna o subconjunto y asignar otra vez puede modificar un objeto intermedio en lugar del original.

## Ejemplo [1] · Actualizar únicamente cancelados en una copia

```python probar
t = pedidos.copy()
t.loc[t['estado']=='cancelado','monto'] = 0
t[['pedido_id','monto']]
```

Haz toda la selección y modificación en una llamada loc.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  monto
0        101    100
1        102    200
2        103      0
3        104    200
4        105      0
5        106    300
6        107    150
```

## Para recordar

Haz toda la selección y modificación en una llamada loc.
