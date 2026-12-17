---
titulo: TEXT y TO_TEXT
orden: 30
busqueda:
  - TEXT y TO_TEXT
  - crear etiqueta mensual
plantilla: curso
---

## Explicación

TEXT aplica un patrón y devuelve texto; TO_TEXT convierte a texto sin elegir patrón explícito.

## Ejemplo [1] · Crear etiqueta mensual

```excel probar
=TEXT(Ventas!B2,"yyyy-mm")
```

### Resultado

2026-08.

## Para recordar

El resultado de TEXT deja de ser número.
