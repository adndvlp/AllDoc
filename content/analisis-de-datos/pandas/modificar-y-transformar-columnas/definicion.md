---
titulo: Modificar y transformar columnas
orden: 10
busqueda:
  - modificar y transformar columnas
  - qué es modificar y transformar columnas
  - cómo usar modificar y transformar columnas en pandas
plantilla: curso
---

## Explicación

Crea, elimina, renombra o actualiza columnas mediante operaciones que conservan la estructura tabular.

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

Usa asignaciones explícitas; evita modificar copias accidentales.
