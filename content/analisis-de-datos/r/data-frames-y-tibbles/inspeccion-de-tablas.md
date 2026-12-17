---
titulo: Inspección de tablas
orden: 30
busqueda:
  - inspección
  - columnas
  - filas
  - esquema
plantilla: curso
---

## Explicación

`head()`, `tail()`, `str()`, `glimpse()`, `dim()` y `names()` permiten revisar datos antes de analizarlos.

## Ejemplo [1] · Ver tamaño y nombres

```r probar
dim(pedidos)
names(pedidos)
```

`dim()` devuelve filas y columnas en ese orden.

### Resultado

6 filas, 6 columnas: id, cliente_id, fecha, monto, estado, cupon.

## Para recordar

Inspecciona tipos y dimensiones antes de transformar.
