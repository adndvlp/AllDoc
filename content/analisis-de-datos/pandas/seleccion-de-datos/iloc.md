---
titulo: iloc
orden: 40
busqueda:
  - iloc
  - elegir las dos primeras filas y columnas
  - pandas selección de datos
plantilla: curso
---

## Explicación

Selecciona por posiciones enteras desde cero; el extremo final del corte se excluye.

## Ejemplo [1] · Elegir las dos primeras filas y columnas

```python probar
pedidos.iloc[0:2, 0:2]
```

iloc[0:2] devuelve dos filas.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  cliente_id
0        101           1
1        102           2
```

## Para recordar

iloc[0:2] devuelve dos filas.
