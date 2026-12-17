---
titulo: Claves, relaciones y cardinalidad
orden: 20
busqueda:
  - primary key
  - foreign key
  - 1:N
plantilla: curso
---

## Explicación

Una relación conecta una clave de dimensión única con valores repetibles de hechos.

## Ejemplo [1] · Relacionar productos

Añade tProducts al modelo; relaciona tSales[product_id] con tProducts[product_id]. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

Cada pedido se vincula a uno de tres productos.

## Para recordar

El lado uno debe tener claves únicas.
