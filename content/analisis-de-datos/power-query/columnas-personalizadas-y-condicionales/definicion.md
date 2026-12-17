---
titulo: Columnas personalizadas y condicionales
orden: 10
busqueda:
  - Add Column
  - Custom Column
  - columna calculada
plantilla: curso
---

## Explicación

`Table.AddColumn` calcula una columna nueva para cada fila sin quitar las existentes.

## Ejemplo [1] · Calcular comisión del 5 %

```powerquery
Table.AddColumn(Pedidos, "comision", each [importe] * 0.05, type number)
```

Agregar columna > Columna personalizada; escribe [importe] * 0.05.

### Resultado

7 filas; comisiones por id: 5,10,4,7.5,7.5,2.5,15.

## Para recordar

La expresión `each` se evalúa con el registro de la fila.
