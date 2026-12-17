---
titulo: Retención
orden: 90
busqueda:
  - retention
  - repeat customers
plantilla: curso
---

## Explicación

Mide cuántas entidades de una cohorte vuelven en un periodo posterior.

## Ejemplo [1] · Retención de enero en febrero

1. Filtra completados
2. usa cohorte de primera compra y Mes venta para una tabla COUNTD(ClienteID). Para cohorte enero compara febrero con enero.

### Resultado

1 de 2 clientes vuelve en febrero: 50%.

## Para recordar

El denominador es el tamaño inicial de la cohorte, no los compradores del periodo posterior.
