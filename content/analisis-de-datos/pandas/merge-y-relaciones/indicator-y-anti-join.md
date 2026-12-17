---
titulo: indicator y anti join
orden: 70
busqueda:
  - indicator y anti join
  - detectar clientes sin pedidos
  - pandas merge y relaciones
plantilla: curso
---

## Explicación

indicator crea una columna con el origen de cada fila; permite localizar claves sin pareja.

## Ejemplo [1] · Detectar clientes sin pedidos

```python probar
t = clientes[['cliente_id','nombre']].merge(pedidos[['cliente_id']].drop_duplicates(),on='cliente_id',how='left',indicator=True)
t.loc[t['_merge']=='left_only',['cliente_id','nombre']]
```

left_only identifica filas exclusivas de la izquierda.

### Resultado · Ver resultado en pandas 2.2.3

```text
   cliente_id nombre
3           4  Pedro
4           5    Eva
```

## Para recordar

left_only identifica filas exclusivas de la izquierda.
