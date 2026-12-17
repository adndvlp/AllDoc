---
titulo: left_on, right_on y suffixes
orden: 50
busqueda:
  - left_on
  - right_on y suffixes
  - unir claves con nombres distintos
  - pandas merge y relaciones
plantilla: curso
---

## Explicación

Permiten unir columnas con nombres diferentes y distinguir columnas de nombre repetido.

## Ejemplo [1] · Unir claves con nombres distintos

```python probar
c = clientes[['cliente_id','nombre']].rename(columns={'cliente_id':'id'})
pedidos[['pedido_id','cliente_id']].merge(c,left_on='cliente_id',right_on='id').head(3)
```

Indica las claves explícitamente para evitar uniones accidentales.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  cliente_id  id nombre
0        101           1   1    Ana
1        102           2   2   Luis
2        103           1   1    Ana
```

## Para recordar

Indica las claves explícitamente para evitar uniones accidentales.
