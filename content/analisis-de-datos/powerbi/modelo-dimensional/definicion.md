---
titulo: Modelo dimensional
orden: 10
busqueda:
  - star schema
  - facts
  - dimensions
plantilla: curso
---

## Explicación

Un modelo estrella separa dimensiones descriptivas de hechos medibles y los conecta mediante claves.

## Ejemplo [1] · Construir una estrella

1. En Modelo coloca Pedidos al centro y Clientes, Productos, Calendario alrededor.
2. Verifica relaciones 1:* y filtro único.

### Resultado

Clientes y Productos filtran Pedidos sin una relación directa entre dimensiones.

## Para recordar

Las dimensiones filtran; los hechos se agregan.
