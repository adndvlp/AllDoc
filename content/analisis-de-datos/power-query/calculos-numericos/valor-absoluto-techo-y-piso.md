---
titulo: Valor absoluto, techo y piso
orden: 30
busqueda:
  - ABS
  - CEIL
  - FLOOR
plantilla: curso
---

## Explicación

`Number.Abs`, `Number.RoundUp` y `Number.RoundDown` calculan magnitud o redondean hacia arriba o abajo.

## Ejemplo [1] · Comparar ajustes

```powerquery
{Number.Abs(-25), Number.RoundUp(2.1), Number.RoundDown(2.9)}
```

Se ejecuta una función sobre cada número.

### Resultado

{25,3,2}.

## Para recordar

RoundUp va hacia positivo y RoundDown hacia negativo.
