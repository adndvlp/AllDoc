---
titulo: Dirección de filtro
orden: 30
busqueda:
  - cross filter direction
  - bidirectional
plantilla: curso
---

## Explicación

Single propaga normalmente desde dimensión a hechos; Both permite ambos sentidos y puede crear ambigüedad.

## Ejemplo [1] · Comprobar filtros

1. Con filtro Productos[Categoria]=Muebles, muestra Ventas y una tabla de Clientes sin medidas.

### Resultado

Ventas 450; la dimensión Clientes no se filtra automáticamente por Pedidos en el modelo unidireccional.

## Para recordar

Usa dirección única por defecto.
