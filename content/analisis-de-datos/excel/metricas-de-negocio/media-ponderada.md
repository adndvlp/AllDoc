---
titulo: Media ponderada
orden: 70
busqueda:
  - weighted average
  - precio medio unidad
plantilla: curso
---

## Explicación

Pondera cada valor por su peso antes de dividir por la suma de pesos.

## Ejemplo [1] · Precio por unidad de todos los pedidos

```excel probar
=SUMPRODUCT(tSales[quantity],tSales[unit_price])/SUM(tSales[quantity])
```

No promedies promedios sin sus ponderaciones.

### Resultado

123.5294 aproximadamente (2100/17).

## Para recordar

No promedies promedios sin sus ponderaciones.
