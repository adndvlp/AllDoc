---
titulo: Agrupar fechas
orden: 40
busqueda: [pivot group dates, por mes, trimestre, desagrupar]
ensena: agrupar-fechas-en-tabla-dinamica
terminos: [agrupar fechas, Agrupar, Desagrupar]
anticipa: [actualizar-tabla-dinamica]
requiere: [analisis-de-datos/excel/tablas-dinamicas/definicion, analisis-de-datos/excel/tablas-dinamicas/filas-columnas-y-filtros]
referencia: https://support.microsoft.com/es-es/excel/get-started/group-or-ungroup-data-in-a-pivottable
---

## Qué aprenderás

A juntar fechas por mes y por año en una tabla dinámica.

## Para qué sirve

Quieres saber cuánto se vendió cada mes. En la tabla tSales cada pedido tiene su día, y casi todos los días son distintos. Si agrupas por la fecha tal cual, sale casi una fila por pedido.

## Idea intuitiva

Guardas los recibos en carpetas, una por mes. Para saber en qué carpeta va cada uno, solo miras el mes de su fecha.

```datos
tablas:
  - nombre: recibos
    columnas: [fecha, importe]
    filas: [[3 de marzo, 10], [21 de marzo, 25], [2 de abril, 40]]
  - nombre: carpetas
    columnas: [mes, suma]
    filas: [[marzo, 35], [abril, 40]]
operacion: guardar cada recibo en la carpeta de su mes
descripcion: Tres recibos, del 3 y el 21 de marzo y del 2 de abril. En la carpeta de marzo hay 35 y en la de abril 40.
```

## Definición precisa

Agrupar fechas es pedir a la tabla dinámica que use una parte de la fecha, como el mes, el trimestre o el año, para formar los grupos. Se hace en el cuadro Agrupar (Group), y puedes elegir varias partes a la vez.

Solo funciona si todas las celdas de la columna son fechas de verdad, no textos que lo parecen. Los datos originales no cambian: cada pedido conserva su día.

## Ejemplo [1] · Ventas mensuales

1. Haz clic en la pestaña Resumen, la hoja de la ficha «Tablas dinámicas», y luego en A4. Debe tener status (estado) en Filas, Suma de amount (importe) en Valores y ningún filtro. Si no la tienes, créala como en esa ficha.
2. En las áreas del panel, arrastra status desde Filas hasta Filtros (Filters). Después arrastra order_date (fecha del pedido) desde la lista de campos hasta Filas (Rows).
3. En B1, pulsa el botón ▾, elige completed (completados) y pulsa Aceptar (OK). Así solo cuentan las ventas completadas.
4. Haz clic con el botón derecho en A4, la primera fecha. Quizá ya veas meses: muchas versiones de Excel agrupan solas las fechas. Haz clic ahí igual. En el menú, elige Agrupar.
5. En la lista Por (By), deja elegidos solo Meses (Months) y Años (Years). Un clic elige una parte y otro clic la quita; si ya hay otra elegida, como Días, quítala. No toques las dos fechas de arriba. Pulsa Aceptar.

```interfaz
app: excel-agrupar
resaltar: por
valores:
  por: [Segundos, Minutos, Horas, Días, '✓ Meses', Trimestres, '✓ Años']
  botones: [Aceptar, Cancelar]
elegir: {botones: Aceptar}
descripcion: El cuadro Agrupar. Arriba, Comenzar en y Terminar en, dos fechas que rellena Excel. En la lista Por, resaltada, están elegidos Meses y Años, señalados aquí con ✓. Abajo está elegido Aceptar.
```

La figura señala con ✓ lo que está elegido; en Excel lo verás con el fondo azul.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '2026'
  pestanas: [Resumen, Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [status, completed]
    - ['', '']
    - [Etiquetas de fila, Suma de amount]
    - ['⊟ 2026', '']
    - ['    ene', '500']
    - ['    feb', '700']
    - [Total general, '1200']
  pestana: Resumen
  mostrar: A1:B7
  seleccionar: A4
  lista: B1
  dinamica: A3:B7
descripcion: La tabla dinámica con el filtro completed en B1. El año 2026 está en A4 y, dentro de él, ene con 500 y feb con 700. El total general es 1200.
```

- ene (enero) suma 200 + 300 = 500 y feb (febrero), 300 + 100 + 200 + 100 = 700.
- Los meses están dentro de su año. El botón ⊟ que hay delante de 2026 los esconde, y entonces muestra ⊞, que los vuelve a abrir.
- En la lista de campos aparecen campos nuevos para los años o los meses. Los ha creado Excel al agrupar.
- Junto a 2026 no hay número. En otras versiones o configuraciones de Excel puede aparecer ahí la suma del año.

## Comprueba

Una tienda tiene 80 en enero de 2025 y 100 en enero de 2026. Agrupas sus fechas solo por Meses. ¿Qué suma sale en ene? ¿Qué cambiarías?

### Respuesta

180: junta los dos eneros, porque ambos son el mes 1. Hay que elegir Meses y también Años. Entonces salen 80 dentro de 2025 y 100 dentro de 2026.

## Error frecuente

Tener una fecha escrita como texto. Si una sola celda de la columna dice, por ejemplo, «5 enero», Excel no puede agrupar las fechas: avisa con un mensaje o deja apagada la opción. Lo mismo puede pasar con una celda vacía. Corrige esa celda en la tabla original, actualiza el resumen con clic derecho y Actualizar (Refresh), y vuelve a agrupar.

## Para recordar

Para separar lo agrupado, haz clic derecho en una de sus fechas y elige Desagrupar (Ungroup).

Un mes a medias parece un mes malo. Comprueba hasta qué día llegan los datos antes de comparar.

## Ejercicio

En B1 cambias completed por cancelled (cancelados). El único pedido cancelado es el 103, del 20 de enero, con 600. ¿Qué filas salen? ¿Aparece feb con un cero?

Al acabar, deja Resumen como estaba. Abre la lista de B1, elige la primera opción, (Todas) (All), y pulsa Aceptar. En la lista de campos, quita las marcas de order_date y de los campos nuevos que creó Excel. Por último, arrastra status desde Filtros hasta Filas.

### Solución

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: cancelled
  pestanas: [Resumen, Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [status, cancelled]
    - ['', '']
    - [Etiquetas de fila, Suma de amount]
    - ['⊟ 2026', '']
    - ['    ene', '600']
    - [Total general, '600']
  pestana: Resumen
  mostrar: A1:B6
  seleccionar: B1
  lista: B1
  dinamica: A3:B6
descripcion: La tabla dinámica con el filtro cancelled en B1. Dentro de 2026 solo está ene, con 600. El total general es 600.
```

Salen 2026, ene con 600 y el total. feb no aparece: una tabla dinámica solo muestra los grupos que tienen algún pedido. Si comparas meses, recuerda que un mes que falta no es un error, es un mes sin pedidos de ese estado.
