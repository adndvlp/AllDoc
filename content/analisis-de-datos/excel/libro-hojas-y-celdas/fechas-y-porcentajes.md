---
monta: hoja-de-calculo/porcentaje
orden: 40
titulo: Porcentajes
busqueda: [serial fecha, porcentaje]
---

## Ejemplo [1] · Mostrar una proporción

La hoja Scratch (borrador) de ventas.xlsx está vacía para practicar.

1. Pulsa la pestaña de hoja Scratch, abajo, y haz clic en A1. Escribe 0.25 y pulsa Entrar. Si en tu país los decimales llevan coma, escribe 0,25.
2. Entrar baja la selección a A2: vuelve a hacer clic en A1.
3. En Inicio (Home), abre la lista General ▾ y elige Porcentaje (Percentage).

```interfaz
app: excel-menu
resaltar: lista
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: General ▾
  lista: [General, Número, Moneda, Contabilidad, Fecha corta, Fecha larga, Porcentaje, …]
elegir:
  cinta: Inicio
  lista: Porcentaje
descripcion: La lista de formatos de número abierta en la pestaña Inicio, con Porcentaje elegido.
```

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: 25%
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - [25%]
  pestana: Scratch
  mostrar: A1:A1
  seleccionar: A1
descripcion: Excel con la hoja Scratch. Tras escribir 0.25, pulsar Entrar y elegir Porcentaje, la celda A1 se ve como 25%.
```

### Resultado

A1 se ve 25%, y la barra de fórmulas también dice 25%. Para ver lo que guarda, 0.25, elige General en la misma lista.
