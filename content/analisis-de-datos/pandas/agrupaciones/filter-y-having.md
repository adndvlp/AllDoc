---
titulo: filter y HAVING
orden: 60
busqueda:
  - filter y having
  - conservar pedidos de clientes con al menos tres
  - pandas agrupaciones
plantilla: curso
---

## Explicación

filter conserva las filas de grupos que cumplen una condición; también puedes filtrar una tabla ya agregada.

## Ejemplo [1] · Conservar pedidos de clientes con al menos tres

```python probar
pedidos.groupby('cliente_id').filter(lambda g: len(g)>=3)[['pedido_id','cliente_id']]
```

filter devuelve filas originales, no una fila por grupo.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  cliente_id
0        101           1
2        103           1
6        107           1
```

## Para recordar

filter devuelve filas originales, no una fila por grupo.
