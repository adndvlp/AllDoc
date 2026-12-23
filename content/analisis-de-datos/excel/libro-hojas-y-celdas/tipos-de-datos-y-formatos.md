---
monta: hoja-de-calculo/formato-de-numero
anticipa: [formula]
orden: 30
titulo: Formatos de número
busqueda: [número como texto, fecha, moneda, formato de número]
---

## Ejemplo [1] · Mostrar moneda

En la hoja Sales, I2 guarda 200, el importe del pedido 101.

1. Haz clic en I2.
2. En la cinta, pulsa Inicio (Home). Las palabras de la cinta también son pestañas: al pulsar una, cambian los botones de debajo.
3. Busca la lista de formatos de número: su botón muestra el formato de la celda, y en una celda sin formato dice General. Pulsa su flecha ▾ y elige Moneda (Currency).

```interfaz
app: excel-menu
resaltar: [boton, lista]
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: General ▾
  lista: [General, Número, Moneda, Contabilidad, Fecha corta, Fecha larga, Porcentaje, …]
elegir:
  cinta: Inicio
  lista: Moneda
descripcion: La cinta con la pestaña Inicio elegida. Debajo, el botón General con su lista abierta y Moneda elegida.
```

```interfaz
app: excel
resaltar: [cuadricula, barra-de-formulas]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '200'
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ["", "", "", "", "", "", "", "", amount]
    - ["", "", "", "", "", "", "", "", $200.00]
    - ["", "", "", "", "", "", "", "", 300]
    - ["", "", "", "", "", "", "", "", 600]
  pestana: Sales
  mostrar: I1:I4
  seleccionar: I2
descripcion: Excel con el importe del pedido 101 seleccionado. En la cuadrícula se ve $200.00 y la barra de fórmulas, resaltada, muestra 200.
```

### Resultado

I2 se ve $200.00. Con Moneda, la barra de fórmulas (Formula Bar), a la derecha de fx, sigue mostrando 200: el valor no cambió.

Cuando una fórmula use ese importe, su resultado también puede aparecer en Moneda. Si quieres verlo sin el símbolo, selecciona la celda del resultado y elige General en Inicio. Deja I2 en Moneda.
