---
titulo: Columnas calculadas
orden: 30
busqueda:
  - new column
  - calculated column
  - row context
plantilla: curso
---

## Explicación

Una columna DAX evalúa una expresión por fila y en Import almacena el resultado en el modelo.

## Ejemplo [1] · Crear importe por pedido

```dax
ImporteLinea = Pedidos[Cantidad] * Pedidos[Precio]
```

### Resultado

Pedido 3: 120; pedido 6: 300.

## Para recordar

Útil para clasificación o atributo por fila, no para totales dinámicos.

## Nota

Nueva columna en Pedidos.
