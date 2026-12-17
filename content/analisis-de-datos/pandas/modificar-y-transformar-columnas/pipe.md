---
titulo: pipe
orden: 100
busqueda:
  - pipe
  - encadenar un filtro y selección
  - pandas modificar y transformar columnas
plantilla: curso
---

## Explicación

Encadena una función que recibe un DataFrame o Series.

## Ejemplo [1] · Encadenar un filtro y selección

```python probar
pedidos.pipe(lambda t: t[t['estado']=='completado'])[['pedido_id','monto']]
```

La función debe devolver el objeto que necesita el siguiente paso.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  monto
0        101    100
1        102    200
3        104    200
5        106    300
6        107    150
```

## Para recordar

La función debe devolver el objeto que necesita el siguiente paso.
