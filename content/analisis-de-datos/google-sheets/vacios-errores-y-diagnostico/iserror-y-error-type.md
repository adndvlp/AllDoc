---
titulo: ISERROR y ERROR.TYPE
orden: 60
busqueda:
  - ISERROR y ERROR.TYPE
  - identificar una división inválida
plantilla: curso
---

## Explicación

ISERROR detecta errores; ERROR.TYPE identifica su categoría.

## Ejemplo [1] · Identificar una división inválida

```excel probar
={ISERROR(1/0),ERROR.TYPE(1/0)}
```

### Resultado

TRUE, 2.

## Para recordar

\#DIV/0! tiene código 2.
