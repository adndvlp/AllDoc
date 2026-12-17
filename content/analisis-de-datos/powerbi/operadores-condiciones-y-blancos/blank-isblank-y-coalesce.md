---
titulo: BLANK, ISBLANK y COALESCE
orden: 40
busqueda:
  - blank
  - isblank
  - coalesce
  - "null"
plantilla: curso
---

## Explicación

BLANK representa ausencia en DAX; ISBLANK la detecta; COALESCE toma el primer valor no blanco.

## Ejemplo [1] · Mostrar clientes sin ventas como cero

```dax
Ventas con cero = COALESCE([Ventas], 0)
```

### Resultado

En una tabla con nombre, Diego muestra 0 en vez de blanco.

## Para recordar

Un blanco puede señalar que no hay actividad; cero implica otra interpretación.
