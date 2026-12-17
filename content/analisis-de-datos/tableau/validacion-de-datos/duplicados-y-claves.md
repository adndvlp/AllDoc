---
titulo: Duplicados y claves
orden: 30
busqueda:
  - duplicate
  - countd
  - clave
plantilla: curso
---

## Explicación

Comparar conteo total y distinto ayuda a distinguir duplicados de una granularidad legítima.

## Ejemplo [1] · Comprobar unicidad

Crea COUNT([Linea])-COUNTD([Linea]) y COUNT([Pedido])-COUNTD([Pedido]).

### Resultado

0 para Linea; 1 para Pedido, esperado por P01.

## Para recordar

Varias líneas del mismo pedido no son duplicados de línea.
