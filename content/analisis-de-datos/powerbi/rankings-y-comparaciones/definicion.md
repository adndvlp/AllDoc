---
titulo: Rankings y comparaciones
orden: 10
busqueda:
  - rankx
  - ranking
  - top clientes
plantilla: curso
---

## Explicación

Un ranking asigna posiciones según una métrica dentro de un conjunto de entidades.

## Ejemplo [1] · Ordenar clientes por ventas

```dax
Ranking cliente = RANKX(FILTER(ALL(Clientes[Nombre]), NOT ISBLANK([Ventas])), [Ventas], , DESC, DENSE)
```

### Resultado

En tabla por nombre sin Diego: Ana 1, Marta 2, Luis 3.

## Para recordar

Define el conjunto y tratamiento de empates.

## Nota

Para que Diego no muestre posición, añade IF(ISBLANK([Ventas]), BLANK(), …); en el total también puedes ocultar ranking con ISINSCOPE.
