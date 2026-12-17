---
titulo: Pivot y Unpivot
orden: 10
busqueda:
  - pivot
  - unpivot
  - dinamizar
  - anular dinamización
plantilla: curso
---

## Explicación

Pivot convierte valores de una columna en encabezados; Unpivot convierte encabezados en valores de filas.

## Ejemplo [1] · Pasar presupuesto mensual a formato largo

```powerquery
Table.Unpivot(Presupuesto, {"Ene","Feb"}, "mes", "presupuesto")
```

Transformar > Anular dinamización de columnas.

### Resultado

4 filas: (Electrónica,Ene,400),(Electrónica,Feb,500),(Hogar,Ene,200),(Hogar,Feb,300).

## Para recordar

Pivot ensancha; Unpivot alarga la tabla.
