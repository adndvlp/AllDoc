---
titulo: Agregaciones condicionales
orden: 10
busqueda:
  - SUMIF
  - COUNTIFS
  - filtrar y agregar
plantilla: curso
---

## Explicación

Las funciones terminadas en IF o IFS resumen datos que satisfacen criterios.

## Ejemplo [1] · Ventas completadas

```excel probar
=SUMIF(tSales[status],"completed",tSales[amount])
```

Las variantes IFS aceptan varios criterios simultáneos.

### Resultado

1200\.

## Para recordar

Las variantes IFS aceptan varios criterios simultáneos.
