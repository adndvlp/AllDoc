---
titulo: Row context
orden: 20
busqueda:
  - row context
  - fila actual
plantilla: curso
---

## Explicación

Una columna calculada o un iterador dispone de los valores de la fila que evalúa.

## Ejemplo [1] · Multiplicar campos de la fila

```dax
ImporteFila = Pedidos[Cantidad] * Pedidos[Precio]
```

### Resultado

Pedido 2 devuelve 200; pedido 4 devuelve 80.

## Para recordar

Un contexto de fila por sí solo no filtra un SUM sobre toda la tabla.

## Nota

Nueva columna de Pedidos.
