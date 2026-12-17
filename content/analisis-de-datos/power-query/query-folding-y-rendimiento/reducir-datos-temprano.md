---
titulo: Reducir datos temprano
orden: 30
busqueda:
  - optimizar
  - filtrar temprano
  - projection
plantilla: curso
---

## Explicación

Filtrar filas y seleccionar columnas pronto puede reducir memoria, transferencia y trabajo posterior.

## Ejemplo [1] · Preparar una salida pequeña

```powerquery
let F = Table.SelectRows(Pedidos,each [estado] = "completado"), C = Table.SelectColumns(F,{"cliente","importe"}) in C
```

Se conservan solo datos necesarios antes de otras transformaciones.

### Resultado

5 filas y 2 columnas.

## Para recordar

No cambies el orden si altera el significado del cálculo.
