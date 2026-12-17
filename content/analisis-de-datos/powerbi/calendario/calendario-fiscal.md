---
titulo: Calendario fiscal
orden: 40
busqueda:
  - fiscal year
  - fiscal quarter
plantilla: curso
---

## Explicación

El año fiscal puede comenzar en un mes distinto de enero; crea atributos específicos sin alterar la fecha original.

## Ejemplo [1] · Año fiscal que comienza en julio

```dax
AñoFiscalInicio = YEAR(Calendario[Date]) - IF(MONTH(Calendario[Date]) < 7, 1, 0)
```

### Resultado

Febrero de 2026 pertenece al ejercicio iniciado en 2025.

## Para recordar

Define si el año se etiqueta por inicio o cierre.
