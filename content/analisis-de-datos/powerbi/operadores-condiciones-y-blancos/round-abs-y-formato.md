---
titulo: ROUND, ABS y formato
orden: 60
busqueda:
  - round
  - abs
  - format
  - formato decimal
plantilla: curso
---

## Explicación

ROUND cambia el valor numérico; ABS devuelve magnitud sin signo; el formato visual modifica presentación sin redondear el cálculo subyacente.

## Ejemplo [1] · Redondear ticket

```dax
Ticket redondeado = ROUND([Ticket], 2)
```

### Resultado

157.14 como número; no texto.

## Para recordar

No uses FORMAT para una medida que debe seguir siendo numérica.
