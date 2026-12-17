---
titulo: Esquema estrella
orden: 30
busqueda:
  - star schema
  - fact
  - dimension
plantilla: curso
---

## Explicación

Organiza una tabla de hechos central y dimensiones de análisis alrededor.

## Ejemplo [1] · Diseñar ventas

En vista de diagrama conecta tCustomers y tProducts con tSales mediante sus claves; no conectes directamente las dos dimensiones. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

Dos relaciones 1:N hacia la tabla central de pedidos.

## Para recordar

Conserva la granularidad del hecho y evita relaciones ambiguas.
