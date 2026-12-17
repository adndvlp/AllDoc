---
titulo: UPPER, LOWER y TRIM
orden: 20
busqueda:
  - normalizar
  - espacios
  - casing
plantilla: curso
---

## Explicación

Cambian mayúsculas/minúsculas o eliminan espacios de extremos.

## Ejemplo [1] · Limpiar origen

1. Conecta leads.csv
2. crea LOWER(TRIM([Origen]))
3. muestra por LeadID.

### Resultado

L01 y L02: web; L03: tienda.

## Para recordar

TRIM no elimina espacios internos.
