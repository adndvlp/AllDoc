---
titulo: Búsquedas clásicas
orden: 10
busqueda:
  - lookup
  - cruzar tablas
  - buscar id
plantilla: curso
---

## Explicación

Las búsquedas recuperan información de otra tabla usando una clave compartida.

## Ejemplo [1] · Buscar precio

```excel probar
=VLOOKUP("P2",Products!A2:D4,4,FALSE)
```

Una clave repetida puede producir una coincidencia no deseada.

### Resultado

300\.

## Para recordar

Una clave repetida puede producir una coincidencia no deseada.
