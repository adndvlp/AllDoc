---
titulo: Cardinalidad 1:1 y 1:*
orden: 20
busqueda:
  - one to many
  - one to one
  - cardinality
plantilla: curso
---

## Explicación

1:* exige unicidad en el lado 1; 1:1 exige unicidad en ambos lados.

## Ejemplo [1] · Validar relación de clientes

1. En Modelo revisa Clientes[ClienteID] a Pedidos[ClienteID].

### Resultado

1 en Clientes, * en Pedidos; ClienteID 1 tiene tres pedidos.

## Para recordar

Una dimensión duplicada no puede ocupar el lado 1.
