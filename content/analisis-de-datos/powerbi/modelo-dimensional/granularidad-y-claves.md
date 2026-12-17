---
titulo: Granularidad y claves
orden: 20
busqueda:
  - grain
  - primary key
  - foreign key
plantilla: curso
---

## Explicación

La granularidad dice qué representa una fila. Una clave identifica una fila o su dimensión relacionada.

## Ejemplo [1] · Comprobar granularidad

1. Inspecciona Pedidos por PedidoID y Productos por ProductoID.
2. Compara con Metas por MesInicio.

### Resultado

Pedidos tiene ocho IDs únicos; Metas tiene dos meses y no una fila por pedido.

## Para recordar

No mezcles granos sin controlar la duplicación.
