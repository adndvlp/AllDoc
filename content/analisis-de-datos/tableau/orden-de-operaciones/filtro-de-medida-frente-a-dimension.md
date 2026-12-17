---
titulo: Filtro de medida frente a dimensión
orden: 30
busqueda:
  - where vs having
  - filtro suma
plantilla: curso
---

## Explicación

El filtro de dimensión reduce registros o miembros antes del agregado; el de medida selecciona marcas agregadas.

## Ejemplo [1] · Comparar importes

1. Region en Rows y Ventas en Text
2. filtro SUM(Ventas)>=800
3. en otra hoja filtra Ventas como All Values >=800.

### Resultado

Primera: Sur 1050; segunda: ninguna fila, máximo individual 600.

## Para recordar

Un límite de suma no filtra cada línea individual.
