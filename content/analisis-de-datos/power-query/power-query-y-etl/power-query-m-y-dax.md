---
titulo: Power Query, M y DAX
orden: 20
busqueda:
  - diferencia M DAX SQL
  - cuándo usar Power Query
plantilla: curso
---

## Explicación

M prepara datos; DAX calcula sobre el modelo de Power BI o Power Pivot.

## Ejemplo [1] · Crear importe con impuesto en la preparación

```powerquery
Table.AddColumn(Pedidos, "con_impuesto", each [importe] * 1.16, type number)
```

Table.AddColumn añade una columna; each aplica el cálculo a cada fila y [importe] lee su importe. La columna se incorpora a la tabla que se cargará al modelo.

### Resultado

7 filas; id 101 tiene con_impuesto=116. No se ha creado una medida DAX.

## Para recordar

M se evalúa al consultar o actualizar; una medida DAX responde al contexto del informe.
