---
titulo: RELATED
orden: 80
busqueda:
  - related
  - buscar dimensión
plantilla: curso
---

## Explicación

Recupera un atributo de la tabla relacionada del lado uno en un contexto de fila.

## Ejemplo [1] · Traer categoría a tSales

```dax
=RELATED(tProducts[category])
```

Requiere una relación adecuada y contexto de fila. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

Primera fila Electronics; pedido 105 Accessories.

## Para recordar

Requiere una relación adecuada y contexto de fila.
