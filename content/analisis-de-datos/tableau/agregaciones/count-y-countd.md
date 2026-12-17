---
titulo: COUNT y COUNTD
orden: 30
busqueda:
  - conteo
  - clientes únicos
  - distinct
plantilla: curso
---

## Explicación

COUNT cuenta valores no nulos; COUNTD cuenta valores distintos no nulos.

## Ejemplo [1] · Contar pedidos

Crea un campo calculado con esta expresión y muéstralo en Text (Marks):

```text
COUNTD([Pedido])
```

### Resultado

7; COUNT([Pedido]) devuelve 8.

## Para recordar

Para pedidos usa COUNTD si hay varias líneas por pedido.
