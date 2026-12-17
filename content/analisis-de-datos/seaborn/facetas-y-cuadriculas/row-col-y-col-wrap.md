---
titulo: row, col y col_wrap
orden: 20
busqueda:
  - row, col y col_wrap
  - Mostrar las cuatro sucursales
plantilla: curso
---

## Explicación

`row` separa por filas, `col` por columnas y `col_wrap` distribuye una serie de columnas en varias filas.

## Ejemplo [1] · Mostrar las cuatro sucursales

```python probar
sns.relplot(data=ventas, x="fecha", y="ingresos", col="sucursal", col_wrap=2, kind="line", errorbar=None)
```

Se limita cada fila a dos facetas.

### Resultado

Cuadrícula 2 × 2 de series temporales.

## Para recordar

`col_wrap` se usa con col sin row.
