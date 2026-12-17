---
titulo: GENERATESERIES y parámetros numéricos
orden: 50
busqueda:
  - generateseries
  - what if parameter
plantilla: curso
---

## Explicación

GENERATESERIES genera una tabla de números; un parámetro de hipótesis permite seleccionar valores en un segmentador.

## Ejemplo [1] · Simular descuento

```dax
Descuentos = GENERATESERIES(0, 0.2, 0.05)
```

### Resultado

Cinco filas Value: 0, 0.05, 0.10, 0.15, 0.20.

## Para recordar

Un parámetro desconectado no filtra hechos automáticamente.

## Nota

Nueva tabla. Medida de simulación: `[Ventas] * (1 - SELECTEDVALUE(Descuentos[Value], 0))`; al seleccionar 0.10, devuelve 990.
