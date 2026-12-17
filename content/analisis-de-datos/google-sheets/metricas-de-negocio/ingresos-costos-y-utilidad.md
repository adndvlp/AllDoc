---
titulo: Ingresos costos y utilidad
orden: 20
busqueda:
  - Ingresos costos y utilidad
  - calcular utilidad bruta
plantilla: curso
---

## Explicación

Utilidad bruta es ingreso menos costo de mercancía para las mismas ventas.

## Ejemplo [1] · Calcular utilidad bruta

```excel probar
=SUMIF(Ventas!H2:H9,"completed",Ventas!J2:J9)-SUMIF(Ventas!H2:H9,"completed",Ventas!K2:K9)
```

### Resultado

860 MXN.

## Para recordar

No mezcles costos de cancelados con ingresos de completados.
