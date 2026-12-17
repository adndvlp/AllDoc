---
titulo: Combinar consultas
orden: 10
busqueda:
  - merge queries
  - append queries
plantilla: curso
---

## Explicación

Merge une columnas mediante claves; Append apila filas alineando nombres de columnas.

## Ejemplo [1] · Enriquecer pedidos

1. En referencia de Pedidos, Combinar consultas con Productos por ProductoID, Left outer.
2. Expande Categoria.

### Resultado

Ocho filas; pedido 1 tiene Tecnologia.

## Para recordar

Merge se parece a JOIN; Append a UNION ALL.
