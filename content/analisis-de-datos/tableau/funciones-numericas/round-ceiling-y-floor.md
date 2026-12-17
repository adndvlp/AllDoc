---
titulo: ROUND, CEILING y FLOOR
orden: 20
busqueda:
  - redondear
  - techo
  - piso
plantilla: curso
---

## Explicación

ROUND redondea a cierta precisión; CEILING y FLOOR aproximan hacia arriba y abajo respectivamente.

## Ejemplo [1] · Redondear un valor

Crea un campo calculado con esta expresión y muéstralo por `Linea`:

```text
ROUND([Ventas]/3,2)
```

### Resultado

Linea 1: 33.33.

## Para recordar

CEILING y FLOOR dependen del soporte del conector.
