---
titulo: LOOKUPVALUE
orden: 50
busqueda:
  - lookupvalue
  - buscar valor
plantilla: curso
---

## Explicación

Busca un resultado por coincidencia de una o varias condiciones, sin requerir necesariamente una relación física.

## Ejemplo [1] · Buscar país por identificador

```dax
País encontrado = LOOKUPVALUE(Clientes[Pais], Clientes[ClienteID], Pedidos[ClienteID])
```

### Resultado

Pedido 2: Espana.

## Para recordar

Debe haber un único resultado compatible; si hay relación usa RELATED cuando proceda.

## Nota

Nueva columna de Pedidos.
