---
titulo: GETPIVOTDATA
orden: 90
busqueda: [IMPORTARDATOSDINAMICOS, pivot fórmula, traer un valor de una tabla dinámica]
ensena: getpivotdata
terminos: [GETPIVOTDATA, IMPORTARDATOSDINAMICOS]
requiere: [analisis-de-datos/excel/tablas-dinamicas/definicion, analisis-de-datos/excel/tablas-dinamicas/filas-columnas-y-filtros]
referencia: https://support.microsoft.com/es-es/Excel/functions/getpivotdata-function
---

## Qué aprenderás

A usar en una fórmula un número concreto de una tabla dinámica.

## Para qué sirve

Quieres poner en otra celda el total de lo completado, que en el resumen está en B5. Puedes escribir `=B5`. Pero si filtras el resumen o aparece un estado nuevo, las filas pueden moverse. Entonces B5 enseña otro grupo, sin avisar.

## Idea intuitiva

En la biblioteca puedes pedir «el tercer libro del estante» o pedirlo por su título. Si alguien añade un libro, el tercero pasa a ser otro; el título sigue llevando al mismo.

```datos
tablas:
  - nombre: estante de hoy
    columnas: [puesto, libro]
    filas: [[1, Atlas], [2, Cuentos], [3, Recetas]]
  - nombre: estante de mañana
    columnas: [puesto, libro]
    filas: [[1, Atlas], [2, Cocina], [3, Cuentos], [4, Recetas]]
    resaltar: {filas: [4]}
operacion: añadir un libro
descripcion: Hoy el tercer libro del estante es Recetas. Mañana se añade Cocina en el puesto 2, el tercero pasa a ser Cuentos y Recetas, resaltado, queda en el 4.
```

## Definición precisa

`GETPIVOTDATA` (IMPORTARDATOSDINAMICOS) busca un número dentro de una tabla dinámica por los nombres de sus grupos, no por su celda. Solo encuentra lo que la tabla dinámica muestra en ese momento.

En `=GETPIVOTDATA("amount",$A$3,"status","completed")` hay cuatro partes:

```datos
tablas:
  - nombre: partes de la fórmula
    columnas: [parte, qué dice]
    filas:
      - ['"amount"', qué se calcula]
      - ['$A$3', dónde está el resumen]
      - ['"status"', en qué campo buscar]
      - ['"completed"', qué grupo quieres]
descripcion: Las cuatro partes, en orden. "amount" dice qué se calcula. $A$3, dónde está el resumen. "status", en qué campo buscar. "completed", qué grupo quieres.
```

Los textos van entre comillas. `$A$3` puede ser cualquier celda de la tabla dinámica; los signos $ la dejan fija si copias la fórmula.

## Ejemplo [1] · Extraer total completado

1. Haz clic en la pestaña Resumen, la hoja de la ficha «Tablas dinámicas». Debe tener status (estado) en Filas, Suma de amount (importe) en Valores y ningún filtro. Si no la tienes, créala como en esa ficha.
2. Haz clic en D4, una celda vacía fuera de la tabla dinámica.
3. Escribe `=GETPIVOTDATA("amount",$A$3,"status","completed")` y pulsa Entrar. En un Excel en español, el nombre es IMPORTARDATOSDINAMICOS. Si tu Excel separa con punto y coma, cambia las tres comas.

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=GETPIVOTDATA("amount",$A$3,"status","completed")'
  pestanas: [Resumen, Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [Etiquetas de fila, Suma de amount, '', '']
    - [cancelled, '600', '', '1200']
    - [completed, '1200', '', '']
    - [pending, '300', '', '']
    - [Total general, '2100', '', '']
  desde: A3
  pestana: Resumen
  mostrar: A3:D7
  seleccionar: D4
  dinamica: A3:B7
descripcion: La hoja Resumen. La tabla dinámica está en A3:B7 y completed suma 1200 en B5. D4, seleccionada, muestra 1200. La barra de fórmulas, resaltada, muestra la fórmula con GETPIVOTDATA.
```

D4 muestra 1200, el total de completed (completados). Aunque ese grupo cambie de fila, la fórmula lo encontrará por su nombre.

No hace falta escribirla de memoria. Si escribes = en una celda de fuera y haces clic en B5, Excel suele escribir esta función por ti.

## Comprueba

Pones channel (canal) en el área Filtros y eliges Online (por internet) en B1. El resumen queda así. ¿Qué muestra D4?

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: Online
  pestanas: [Resumen, Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [channel, Online]
    - ['', '']
    - [Etiquetas de fila, Suma de amount]
    - [cancelled, '600']
    - [completed, '800']
    - [Total general, '1400']
  pestana: Resumen
  mostrar: A1:B6
  seleccionar: B1
  lista: B1
  dinamica: A3:B6
descripcion: La tabla dinámica con el filtro Online en B1. Cancelled suma 600 y completed 800. El total general es 1400.
```

### Respuesta

Da 800. La fórmula pide el total de completed que se ve en la tabla dinámica, y ahora solo cuenta los pedidos de Online.

## Error frecuente

Pedir un grupo que no está a la vista. Con el mismo filtro, pending (pendientes) no aparece, porque su único pedido es de la tienda. Una fórmula que pida `"pending"` muestra el error #REF! (#¡REF!). También ocurre si escribes mal el nombre del campo o del grupo. Comprueba que lo que pides se ve en la tabla dinámica y que está escrito igual.

## Para recordar

Si vas a usar el número en otro cálculo, pídelo por su nombre y no por su celda.

Quien filtra el resumen cambia también tu fórmula. Avisa junto al número de qué filtro depende.

## Ejercicio

Si pusiste el filtro de la pregunta anterior, quítalo: elige (Todas) en B1 y quita la marca de channel.

Con solo las dos primeras partes, la función devuelve el total general. Escribe en D5 la fórmula del total general y en D6 qué parte del total es lo completado. ¿Qué resultados esperas?

Al acabar, borra D4, D5 y D6 (selecciónalas y pulsa la tecla Supr).

### Solución

- En D5, `=GETPIVOTDATA("amount",$A$3)` da 2100.
- En D6, `=D4/D5` da 0.571428571, es decir, algo más del 57 %.

La segunda es 1200 ÷ 2100. Si después filtras el resumen, D4, D5 y D6 cambian juntas.
