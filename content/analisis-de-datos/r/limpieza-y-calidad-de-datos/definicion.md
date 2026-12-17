---
titulo: Limpieza y calidad de datos
orden: 10
busqueda:
  - data cleaning
  - calidad
  - validación
plantilla: curso
---

## Explicación

Limpiar datos significa corregir representaciones y tratar inconsistencias con reglas explícitas, preservando el significado original.

## Ejemplo [1] · Contar cupones faltantes

```r probar
sum(is.na(pedidos$cupon))
```

Primero se mide la ausencia.

### Resultado

`3`.

## Para recordar

No conviertas ausencia en cero sin justificación de negocio.
