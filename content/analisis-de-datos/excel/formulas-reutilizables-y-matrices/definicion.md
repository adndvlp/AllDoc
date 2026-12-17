---
titulo: Fórmulas reutilizables y matrices
orden: 10
busqueda:
  - array formulas
  - LET
  - LAMBDA
plantilla: curso
---

## Explicación

Las fórmulas pueden operar sobre conjuntos de valores, nombrar cálculos internos y encapsular lógica para reutilizarla.

## Ejemplo [1] · Calcular un total con nombre

```excel probar
=LET(total,SUM(tSales[amount]),total*10%)
```

Elige una fórmula legible antes que una combinación innecesariamente compleja.

### Resultado

210\.

## Para recordar

Elige una fórmula legible antes que una combinación innecesariamente compleja.
