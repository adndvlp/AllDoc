---
titulo: first, last y nth
orden: 80
busqueda:
  - first
  - last y nth
  - obtener el primer pedido de cada cliente
  - pandas agrupaciones
plantilla: curso
---

## Explicación

first y last toman los primeros o últimos valores no nulos por columna; nth selecciona una fila por posición dentro del grupo.

## Ejemplo [1] · Obtener el primer pedido de cada cliente

```python probar
pedidos.sort_values(['fecha','pedido_id']).groupby('cliente_id').nth(0)[['cliente_id','pedido_id','fecha']]
```

Para una fila completa usa nth después de ordenar.

### Resultado · Ver resultado en pandas 2.2.3

```text
   cliente_id  pedido_id      fecha
0           1        101 2026-02-01
1           2        102 2026-02-01
3           3        104 2026-02-03
```

## Para recordar

Para una fila completa usa nth después de ordenar.
