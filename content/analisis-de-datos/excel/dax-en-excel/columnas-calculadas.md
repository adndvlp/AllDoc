---
titulo: Columnas calculadas
orden: 20
busqueda:
  - calculated column
  - row context
plantilla: curso
---

## Explicación

Evalúan una expresión para cada fila del modelo y guardan el resultado calculado.

## Ejemplo [1] · Calcular importe

```dax
=tSales[quantity] * tSales[unit_price]
```

Una columna calculada tiene un valor por fila. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

8 valores iguales a amount; suma 2100.

## Para recordar

Una columna calculada tiene un valor por fila.
