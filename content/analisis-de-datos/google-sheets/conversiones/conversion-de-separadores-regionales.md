---
titulo: Conversión de separadores regionales
orden: 50
busqueda:
  - Conversión de separadores regionales
  - convertir un monto europeo en región de estados unidos
plantilla: curso
---

## Explicación

Si el texto importado usa separadores distintos a los del archivo, normalízalos antes de VALUE.

## Ejemplo [1] · Convertir un monto europeo en región de Estados Unidos

```excel probar
=VALUE(SUBSTITUTE(SUBSTITUTE("1.234,50",".",""),",","."))
```

### Resultado

1234.5 como número.

## Para recordar

NUMBERVALUE no figura en el catálogo oficial de Sheets; no presupongas compatibilidad con Excel.
