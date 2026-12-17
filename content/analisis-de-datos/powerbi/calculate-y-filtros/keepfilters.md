---
titulo: KEEPFILTERS
orden: 50
busqueda:
  - keepfilters
  - intersección de filtros
plantilla: curso
---

## Explicación

Hace que un filtro de CALCULATE se intersecte con el filtro existente en lugar de sustituirlo sobre la misma columna.

## Ejemplo [1] · Respetar el estado seleccionado

```dax
Ventas respetadas = CALCULATE([Importe], KEEPFILTERS(Pedidos[Estado] = "completed"))
```

### Resultado

Con Estado=cancelled, BLANK; la medida Ventas original devuelve 1100 sin otros filtros.

## Para recordar

Permite respetar selección previa del usuario.
