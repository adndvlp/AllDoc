---
titulo: AVERAGEIF y AVERAGEIFS
orden: 40
busqueda:
  - AVERAGEIF y AVERAGEIFS
  - promediar pedidos web completados
plantilla: curso
---

## Explicación

Promedian valores de filas que cumplen condiciones.

## Ejemplo [1] · Promediar pedidos web completados

```excel probar
=AVERAGEIFS(Ventas!J2:J9,Ventas!H2:H9,"completed",Ventas!I2:I9,"web")
```

### Resultado

350\.

## Para recordar

No incluyen los pedidos que no pasan los filtros.
