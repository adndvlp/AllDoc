---
titulo: IF y SWITCH
orden: 30
busqueda:
  - if
  - switch
  - case when
plantilla: curso
---

## Explicación

IF elige dos ramas; SWITCH compara valores o condiciones ordenadas mediante SWITCH(TRUE(),…).

## Ejemplo [1] · Clasificar ticket por importe

```dax
Segmento pedido =
SWITCH(TRUE(), Pedidos[Cantidad]*Pedidos[Precio]>=200,"Alto", Pedidos[Cantidad]*Pedidos[Precio]>=100,"Medio","Bajo")
```

### Resultado

Pedido 6 Alto; pedido 3 Medio; pedido 5 Bajo.

## Para recordar

Coloca primero la condición más restrictiva.

## Nota

Nueva columna.
