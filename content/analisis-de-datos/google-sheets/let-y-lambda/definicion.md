---
titulo: LET y LAMBDA
orden: 10
busqueda:
  - LET y LAMBDA
  - reutilizar un total
plantilla: curso
---

## Explicación

LET nombra resultados intermedios; LAMBDA define cálculos parametrizados.

## Ejemplo [1] · Reutilizar un total

```excel probar
=LET(total,SUM(Ventas!J2:J9),total/8)
```

### Resultado

300\.

## Para recordar

Ayudan a evitar repetir expresiones y a hacerlas legibles.
