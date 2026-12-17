---
titulo: facet y layout
orden: 20
busqueda:
  - facet y layout
  - Comparar cuatro sucursales
plantilla: curso
---

## Explicación

`facet` especifica variables para filas o columnas; `layout` ajusta el tamaño de la figura y su disposición.

## Ejemplo [1] · Comparar cuatro sucursales

```python probar
so.Plot(ventas, x="fecha", y="ingresos").facet(col="sucursal", wrap=2).add(so.Line()).layout(size=(8, 6)).show()
```

Se distribuyen cuatro facetas en dos columnas.

### Resultado

Cuadrícula 2 × 2.

## Para recordar

`layout(size=(ancho, alto))` usa pulgadas.
