---
titulo: División y porcentajes
orden: 40
busqueda:
  - ratio
  - porcentaje
  - dividir por cero
plantilla: curso
---

## Explicación

Un porcentaje se obtiene como parte dividida entre total, multiplicada por 100 si necesitas escala 0–100.

## Ejemplo [1] · Calcular porcentaje protegido

```powerquery
let Porcentaje = (parte as number, total as number) => if total = 0 then null else parte / total * 100 in {Porcentaje(5,7), Porcentaje(0,0)}
```

La condición evita dividir por cero.

### Resultado

{aprox. 71.4286, null}.

## Para recordar

Comprueba el denominador: M puede devolver infinito o NaN al dividir por cero.
