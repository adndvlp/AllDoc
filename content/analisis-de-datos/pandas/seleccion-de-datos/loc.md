---
titulo: loc
orden: 30
busqueda:
  - loc
  - elegir las etiquetas 0 a 2
  - pandas selección de datos
plantilla: curso
---

## Explicación

Selecciona filas y columnas por etiquetas; los extremos de un corte por etiquetas se incluyen.

## Ejemplo [1] · Elegir las etiquetas 0 a 2

```python probar
pedidos.loc[0:2, ['pedido_id','monto']]
```

loc[filas, columnas].

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  monto
0        101    100
1        102    200
2        103    150
```

## Para recordar

loc[filas, columnas].
