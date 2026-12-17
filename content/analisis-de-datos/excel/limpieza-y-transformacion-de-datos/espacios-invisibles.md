---
titulo: Espacios invisibles
orden: 50
busqueda:
  - espacio no separable
  - CHAR(160)
plantilla: curso
---

## Explicación

Algunos caracteres requieren sustitución adicional a TRIM y CLEAN.

## Ejemplo [1] · Eliminar espacio no separable

```excel probar
=TRIM(SUBSTITUTE("Ana"&CHAR(160),CHAR(160)," "))
```

Normaliza antes de hacer búsquedas.

### Resultado

Ana.

## Para recordar

Normaliza antes de hacer búsquedas.
