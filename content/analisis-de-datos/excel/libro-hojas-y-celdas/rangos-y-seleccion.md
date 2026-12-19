---
monta: hoja-de-calculo/rango
orden: 20
titulo: Rangos y selección
busqueda: [A1, A1:B9, seleccionar rango, rango de celdas]
---

## Ejemplo [1] · Seleccionar importes

En la hoja Sales, la columna I, amount (importe), guarda lo que se cobró en cada pedido. Selecciona todos los importes:

1. Haz clic en el cuadro de nombres.
2. Escribe I2:I9 y pulsa Entrar.

```interfaz
app: excel
resaltar: [cuadro-de-nombres, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos: excel-ventas@1
  pestana: Sales
  mostrar: I1:I9
  seleccionar: I2:I9
descripcion: Excel con la hoja Sales tras escribir I2:I9 en el cuadro de nombres y pulsar Entrar. En la columna I están marcados los ocho importes, de la fila 2 a la 9, y el cuadro de nombres muestra I2. El título amount, en la fila 1, queda sin marcar.
```

### Resultado

Excel marca los 8 importes, de la fila 2 a la 9; el título amount queda fuera. El cuadro de nombres muestra ahora I2, la primera celda del rango. La maqueta solo dibuja la columna I.
