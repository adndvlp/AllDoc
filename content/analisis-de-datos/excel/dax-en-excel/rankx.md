---
titulo: RANKX
orden: 110
busqueda:
  - ranking DAX
  - dense
  - skip
plantilla: curso
---

## Explicación

Rankea una expresión sobre una tabla de valores, con tratamiento de empates configurable.

## Ejemplo [1] · Rankear canales

```dax
RankingCanal := RANKX(ALL(tSales[channel]), [Ventas], , DESC, Dense)
```

El conjunto que se rankea debe corresponder al universo elegido. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

En una pivot por channel: Online 1, Store 2.

## Para recordar

El conjunto que se rankea debe corresponder al universo elegido.
