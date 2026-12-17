---
titulo: SUMIF y SUMIFS
orden: 20
busqueda:
  - SUMIF y SUMIFS
  - sumar ventas web completadas
plantilla: curso
---

## Explicación

SUMIF usa un criterio; SUMIFS combina varios con AND.

## Ejemplo [1] · Sumar ventas web completadas

```excel probar
=SUMIFS(Ventas!J2:J9,Ventas!H2:H9,"completed",Ventas!I2:I9,"web")
```

### Resultado

1400\.

## Para recordar

SUMIFS empieza con el rango a sumar.
