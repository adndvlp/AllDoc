---
titulo: EXPLODE, POSEXPLODE e INLINE
orden: 230
busqueda:
  - explode
  - posexplode
  - inline
  - nested data
plantilla: curso
---

## Explicación

EXPLODE convierte elementos de una colección en filas; POSEXPLODE añade posición; INLINE expande un array de structs en columnas y filas.

## Ejemplo [1] · Separar productos de un arreglo

```sql
SELECT col AS product_id FROM explode(array(10,20)) ORDER BY product_id;
```

### Resultado

10 y 20, una fila por producto.

## Para recordar

Expandir una colección cambia la granularidad.
