---
titulo: Suma, recuento y promedio
orden: 30
busqueda: [value field settings, count, average, resumir valores por]
ensena: resumir-valores-por
terminos: [Resumir valores por, Promedio de amount, Recuento de amount]
anticipa: [actualizar-tabla-dinamica, mostrar-valores-como]
requiere: [analisis-de-datos/excel/tablas-dinamicas/definicion]
referencia: https://support.microsoft.com/es-es/excel/calculate-values-in-a-pivottable
---

## Qué aprenderás

A cambiar la cuenta que hace una tabla dinámica: sumar, contar o sacar el promedio.

## Para qué sirve

Los pedidos completados suman 1200, pero son muchos. Quieres saber cuánto vale un pedido normal de cada estado. Una suma no lo dice: cuantos más pedidos hay, más grande es.

## Idea intuitiva

Con las mismas tres compras puedes contestar tres preguntas distintas. Cambia la cuenta, no las compras.

```datos
tablas:
  - nombre: compras
    columnas: [compra, importe]
    filas: [[pan, 10], [fruta, 20], [zapatos, 60]]
  - nombre: tres cuentas
    columnas: [pregunta, resultado]
    filas: [['¿cuánto en total?', 90], ['¿cuántas compras?', 3], ['¿cuánto cada una?', 30]]
descripcion: Tres compras de 10, 20 y 60. En total son 90, hay 3 compras y cada una vale 30 de promedio.
```

## Definición precisa

Cada campo del área Valores (Values) lleva una cuenta, que se elige en Resumir valores por (Summarize Values By). Las tres más usadas son:

- Suma (Sum): el total de los números del grupo.
- Recuento (Count): cuántas filas del grupo tienen algo escrito en ese campo.
- Promedio (Average): la suma dividida entre cuántos números hay.

Si el campo tiene números, Excel empieza con la suma. Si encuentra texto, empieza con el recuento.

## Ejemplo [1] · Promedio por estado

1. Haz clic en la pestaña Resumen, la hoja de la ficha «Tablas dinámicas». Debe tener status (estado) en Filas, Suma de amount (importe) en Valores y ningún filtro. Si no la tienes, créala como en esa ficha.
2. Haz clic con el botón derecho en B4, un número de la tabla dinámica. En el menú, elige Resumir valores por y después Promedio:

```interfaz
app: excel-menu-contextual
resaltar: submenu
valores:
  celda: B4
  menu: [Copiar, Actualizar, Resumir valores por ▸, Mostrar valores como ▸]
  submenu: [Suma, Recuento, Promedio, Más opciones…]
elegir: {menu: Resumir valores por ▸, submenu: Promedio}
descripcion: El menú que sale al hacer clic derecho en B4, con algunas de sus opciones. Está elegida Resumir valores por. Su segundo menú, resaltado, ofrece Suma, Recuento, Promedio y Más opciones, con Promedio elegido.
```

La figura muestra solo algunas opciones; en tu menú hay más.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '600'
  pestanas: [Resumen, Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [Etiquetas de fila, Promedio de amount]
    - [cancelled, '600']
    - [completed, '200']
    - [pending, '300']
    - [Total general, '262.5']
  desde: A3
  pestana: Resumen
  mostrar: A3:B7
  seleccionar: B4
  dinamica: A3:B7
descripcion: La tabla dinámica con el encabezado Promedio de amount. Cancelled tiene 600, completed 200 y pending 300. El total general es 262.5.
```

- El encabezado dice ahora Promedio de amount, para que sepas qué cuenta ves.
- Los seis pedidos completed (completados) suman 1200, y 1200 ÷ 6 = 200.
- cancelled (cancelados) y pending (pendientes) tienen un pedido cada uno, así que su promedio es el importe de ese pedido.
- El total general no suma los promedios. Es el promedio de los ocho pedidos: 2100 ÷ 8 = 262.5.

## Comprueba

Repites los pasos y eliges Recuento. ¿Qué números verás en las tres filas y en el total general?

### Respuesta

cancelled 1, completed 6 y pending 1. El total general es 8: todos los pedidos. Aquí ya no se lee dinero, sino cuántos pedidos hay.

## Error frecuente

Creer que ves una suma cuando es un recuento. Marcas un campo de importes, aparecen números pequeños y el encabezado dice «Recuento de…». Excel ha encontrado texto en esa columna, por ejemplo un importe escrito como «300 pesos». Corrígelo en la tabla original. Después actualiza el resumen, con clic derecho y Actualizar (Refresh), y elige Suma en Resumir valores por.

## Para recordar

Lee el encabezado antes que los números: dice qué cuenta estás mirando.

Un promedio alto con un solo pedido detrás dice poco. Mira también el recuento.

## Ejercicio

¿En qué canal vale más un pedido de promedio? En el panel, quita la marca de status y marca channel (canal). La cuenta debe estar en Promedio; si la cambiaste, vuelve a elegirlo. Calcula antes los dos números con estos datos:

```datos
tablas:
  - nombre: pedidos por canal
    columnas: [channel, pedidos, suma]
    filas: [[Online, 5, 1400], [Store, 3, 700]]
descripcion: Online tiene 5 pedidos que suman 1400. Store, la tienda, tiene 3 pedidos que suman 700.
```

Al acabar, vuelve a poner la suma y a agrupar por estado. Haz clic derecho en B4 y elige Resumir valores por y Suma. Después quita la marca de channel y marca status.

### Solución

Online: 1400 ÷ 5 = 280. Store: 700 ÷ 3 = 233.33, con más decimales en la hoja. Vale más un pedido de Online. El total general sigue en 262.5, porque los ocho pedidos son los mismos.
