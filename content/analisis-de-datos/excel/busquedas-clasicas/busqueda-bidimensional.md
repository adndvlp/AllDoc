---
titulo: Búsqueda bidimensional
orden: 80
busqueda:
  - INDEX MATCH MATCH
  - doble búsqueda
plantilla: curso
---

## Explicación

Localiza una fila y una columna por sus encabezados.

## Ejemplo [1] · Buscar precio de Monitor

```excel probar
=INDEX(Products!A2:D4,MATCH("P2",Products!A2:A4,0),MATCH("price",Products!A1:D1,0))
```

Se necesitan dos posiciones relativas.

### Resultado

300\.

## Para recordar

Se necesitan dos posiciones relativas.
