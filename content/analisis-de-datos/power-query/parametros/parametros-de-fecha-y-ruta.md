---
titulo: Parámetros de fecha y ruta
orden: 30
busqueda:
  - parámetro fecha
  - ruta archivo
  - entorno
plantilla: curso
---

## Explicación

Un parámetro puede representar una fecha límite o una ruta de origen.

## Ejemplo [1] · Cambiar el inicio del periodo

```powerquery
let Desde = #date(2026,2,1) in Table.SelectRows(Pedidos, each [fecha] >= Desde)
```

Cambiar Desde cambia qué pedidos entran.

### Resultado

Ids 104,105,106,107.

## Para recordar

El entorno de destino debe poder acceder a la ruta; no guardes secretos en parámetros.
