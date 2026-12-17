---
titulo: Nulos, tipos y errores
orden: 10
busqueda:
  - blanks
  - "null"
  - errores Excel
plantilla: curso
---

## Explicación

Excel distingue celdas vacías, texto vacío, cero y errores de cálculo.

## Ejemplo [1] · Comprobar país faltante

```excel probar
=ISBLANK(Customers!C5)
```

Vacío no equivale siempre a cero ni a "".

### Resultado

TRUE.

## Para recordar

Vacío no equivale siempre a cero ni a "".
