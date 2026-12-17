---
titulo: Crear columna y assign
orden: 20
busqueda:
  - crear columna y assign
  - calcular ingreso por línea
  - pandas modificar y transformar columnas
plantilla: curso
---

## Explicación

Una asignación o assign añade una columna calculada; assign devuelve un nuevo DataFrame.

## Ejemplo [1] · Calcular ingreso por línea

```python probar
detalle.assign(ingreso=detalle['cantidad']*detalle['precio_unitario']).head(3)
```

Las operaciones entre columnas son elemento a elemento.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  producto_id  cantidad  precio_unitario  ingreso
0        101           10         2               25       50
1        101           20         1               50       50
2        102           30         1              200      200
```

## Para recordar

Las operaciones entre columnas son elemento a elemento.
