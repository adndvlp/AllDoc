---
titulo: Modelo de datos
orden: 10
busqueda:
  - modelo
  - grain
  - relaciones
  - fact
  - dimension
plantilla: curso
---

## Explicación

El modelo define cómo se combinan entidades y qué granularidad tiene cada una. Tableau distingue relaciones lógicas de joins físicos.

## Ejemplo [1] · Relacionar ventas y clientes

1. En Data Source añade conexión a clientes.csv y arrastra clientes junto a ventas en el lienzo lógico
2. edita relación ClienteID = ClienteID.

### Resultado

Dos tablas lógicas relacionadas por el identificador.

## Para recordar

Antes de combinar, identifica qué representa cada fila.
