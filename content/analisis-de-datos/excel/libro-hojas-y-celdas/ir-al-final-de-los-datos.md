---
titulo: Ir al final de los datos
orden: 47
ensena: atajo-de-teclado
terminos: [atajo de teclado, atajos de teclado, Ctrl]
referencia: https://support.microsoft.com/es-es/office/m%C3%A9todos-abreviados-de-teclado-de-excel-1798d9d5-842a-42b8-9c99-9b7213f0040f
busqueda: [Ctrl flechas, atajo de teclado, ir al final, Ctrl+Inicio]
---

## Qué aprenderás

A saltar con el teclado al final de una columna de datos y a volver al principio de la hoja.

## Para qué sirve

Con miles de pedidos, bajar con el ratón (mouse) hasta el último lleva mucho tiempo. Un atajo te lleva de un salto.

## Idea intuitiva

Un atajo de teclado es una combinación de teclas que hace algo de inmediato. **Ctrl+↓** significa: mantén pulsada la tecla Ctrl (Control), abajo a la izquierda del teclado, y pulsa la flecha hacia abajo.

```diagrama
tipo: flujo
nodos:
  - {id: inicio, rotulo: A1 · order_id}
  - {id: fin, rotulo: A9 · 108}
flechas:
  - [inicio, fin, Ctrl+↓]
descripcion: Desde A1, el atajo Ctrl+flecha abajo salta hasta A9, el último pedido de la columna.
```

## Definición precisa

Según la ayuda de Excel, Ctrl+tecla de dirección se desplaza hasta el extremo del área de datos actual, es decir, hasta donde termina el bloque de celdas llenas. Ctrl+Inicio va al principio de la hoja. Así funcionan en la mayoría de las computadoras; en una Mac, las teclas pueden ser otras.

## Ejemplo [1] · Ir al último pedido

En la hoja Sales, haz clic en A1 y pulsa Ctrl+↓.

```interfaz
app: excel
resaltar: [cuadro-de-nombres, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos: excel-ventas@1
  pestana: Sales
  mostrar: A1:A9
  seleccionar: A9
descripcion: Excel con la hoja Sales. Después de Ctrl+flecha abajo está seleccionada A9, el pedido 108, y el cuadro de nombres muestra A9.
```

### Resultado

Excel salta a A9, el pedido 108, el último de la columna. El cuadro de nombres lo confirma.

## Ejemplo [2] · Volver al principio

Desde cualquier celda, pulsa Ctrl+Inicio (Ctrl+Home). Aquí Inicio es una tecla, no la pestaña de la cinta: en muchos teclados está encima de las flechas.

```interfaz
app: excel
resaltar: cuadro-de-nombres
valores:
  barra-de-titulo: ventas.xlsx - Excel
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos: excel-ventas@1
  pestana: Sales
  mostrar: A1:A4
  seleccionar: A1
descripcion: Después de Ctrl+Inicio, Excel vuelve a A1 y el cuadro de nombres muestra A1.
```

### Resultado

Vuelves a A1, el principio de la hoja.

## Comprueba

En la hoja Customers, los nombres van de B2 a B6. Si estás en B1 y pulsas Ctrl+↓, ¿adónde llegas?

### Respuesta

A B6, el último nombre, porque ahí termina el bloque de celdas llenas.

## Error frecuente

Esperar que Ctrl+↓ llegue al final aunque haya una celda vacía en medio. En Customers, la celda C5 está vacía: a ese cliente le falta el país. Desde C1, Ctrl+↓ se detiene en C4, el último país antes del hueco, porque ahí termina el área de datos.

## Para recordar

Ctrl con una flecha salta hasta donde terminan los datos.

Ctrl+Inicio te devuelve a A1.

## Ejercicio

En la hoja Targets (metas) estás en A1. ¿Adónde te lleva Ctrl+↓? ¿Y Ctrl+→? La maqueta muestra la hoja entera: después de la fila 3 y de la columna C no hay nada.

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - [month, target, actual, ""]
    - [2026-01-01, 600, 500, ""]
    - [2026-02-01, 650, 700, ""]
    - ["", "", "", ""]
  pestana: Targets
  mostrar: A1:D4
  seleccionar: A1
descripcion: Excel con la hoja Targets entera, A1 seleccionada. Los datos ocupan de A1 a C3; la fila 4 y la columna D están vacías.
```

### Solución

Ctrl+↓ te lleva a A3, el último mes. Ctrl+→ te lleva a C1, actual, el último título de la fila 1.
