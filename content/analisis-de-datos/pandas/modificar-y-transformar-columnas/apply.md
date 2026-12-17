---
titulo: apply
orden: 90
busqueda:
  - apply
  - calcular ingresos con una función por fila
  - pandas modificar y transformar columnas
plantilla: curso
---

## Explicación

Aplica una función a valores de una Series o a filas/columnas de un DataFrame.

## Ejemplo [1] · Calcular ingresos con una función por fila

```python probar
detalle.head(3).apply(lambda fila: fila['cantidad']*fila['precio_unitario'], axis=1)
```

axis=1 recorre filas; prefiere operaciones vectorizadas si existen.

### Resultado · Ver resultado en pandas 2.2.3

```text
0     50
1     50
2    200
```

## Para recordar

axis=1 recorre filas; prefiere operaciones vectorizadas si existen.
