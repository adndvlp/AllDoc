---
titulo: Errores frecuentes
orden: 60
busqueda:
  - "#REF"
  - "#VALUE"
  - "#NAME"
  - "#NUM"
plantilla: curso
---

## Explicación

\#DIV/0!, #N/A, #VALUE!, #REF!, #NAME? y #NUM! señalan problemas distintos.

## Ejemplo [1] · Identificar denominador inválido

```excel probar
=5/0
```

Revisa referencias, tipos y argumentos antes de usar IFERROR.

### Resultado

\#DIV/0!.

## Para recordar

Revisa referencias, tipos y argumentos antes de usar IFERROR.
