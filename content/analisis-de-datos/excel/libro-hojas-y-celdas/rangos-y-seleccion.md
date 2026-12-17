---
titulo: Rangos y selección
orden: 20
busqueda:
  - A1
  - A1:B9
  - seleccionar rango
plantilla: curso
---

## Explicación

Un rango es un grupo de celdas. En I2:I9, la letra I indica la columna y los números 2 y 9 indican las filas donde empieza y termina la selección.

## Ejemplo [1] · Seleccionar importes

Abre la pestaña Sales. Busca la columna I. La primera fila dice «amount» (importe) y debajo están los valores. Haz clic en el cuadro de nombres, a la izquierda de la barra de fórmulas. Escribe I2:I9 y pulsa Enter.

```hoja
datos: excel-ventas@1
pestana: Sales
mostrar: H1:I9
seleccionar: I2:I9
descripcion: Cuenta desde la fila 2 hasta la 9, incluidas ambas. Son ocho importes. El encabezado de la fila 1 queda fuera.
```

### Resultado

Se seleccionan 8 importes.

## Para recordar

Los dos extremos de un rango están incluidos.
