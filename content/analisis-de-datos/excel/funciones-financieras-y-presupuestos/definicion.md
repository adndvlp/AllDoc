---
titulo: Funciones financieras y presupuestos
orden: 10
busqueda: [finance, presupuesto, rentabilidad, cash flow, flujo de efectivo]
ensena: flujo-de-caja
terminos: [flujo de caja, flujos de caja, función financiera, funciones financieras]
anticipa: [presupuesto]
requiere: [analisis-de-datos/excel/agregaciones/sum, analisis-de-datos/excel/libro-hojas-y-celdas/rangos-y-seleccion]
referencia: https://support.microsoft.com/es-es/excel/go-with-the-cash-flow-calculate-npv-and-irr-in-excel
---

## Qué aprenderás

A escribir el dinero que entra y sale en orden y con su signo, que es como Excel lo necesita.

## Para qué sirve

Haces tazas y pagas a un taller para que te las cueza. Un horno propio cuesta 1200. Cociendo también las piezas de tus vecinos, calculas que te quedarán 750 al año, y el horno durará dos años. ¿Te conviene comprarlo? Antes de hacer cuentas hay que poner ese dinero en orden.

## Idea intuitiva

Mira los movimientos de una cuenta del banco. Cada línea dice cuándo pasó y cuánto dinero fue. El signo dice hacia dónde: con + entró en la cuenta y con − salió.

```datos
tablas:
  - nombre: 'movimientos de la cuenta'
    columnas: ['día', 'qué fue', 'dinero']
    filas: [['1', 'sueldo', '+800'], ['3', 'compra', '−50'], ['9', 'luz', '−30']]
descripcion: Tres movimientos de una cuenta. Día 1, sueldo, más 800. Día 3, compra, menos 50. Día 9, luz, menos 30.
```

## Definición precisa

Un **flujo de caja** (cash flow) es dinero que entra o sale en un momento concreto. Se escribe con dos datos:

- **El momento:** el día, el mes o el año.
- **La cantidad con su signo:** positiva si el dinero te entra y negativa si te sale.

El momento 0 es hoy. Lo que pagas hoy va en el 0, y lo que cobrarás dentro de un año, en el 1. Si en el mismo momento entra y sale dinero, escribe una sola cantidad: lo que entra menos lo que sale.

Las **funciones financieras** (financial functions) son funciones de Excel para cuentas de dinero. Las de este grupo trabajan con flujos de caja: la cuota de un préstamo o lo que deja una compra. No saben de qué trata tu negocio. Solo ven cantidades, signos y el orden en que llegan. La columna del año la escribes para ti; dos funciones que verás más adelante sí leen fechas.

Un presupuesto, que verás al final del grupo, también es una lista de dinero que entra y sale: la que planeas.

## Ejemplo [1] · Anotar los flujos del horno

1. Crea un libro en blanco (Archivo > Nuevo > Libro en blanco; en inglés, File > New > Blank workbook). Haz doble clic en la pestaña Hoja1 (Sheet1), escribe Flujos y pulsa Entrar.
2. Guárdalo (Archivo > Guardar como; en inglés, File > Save As). Pulsa el botón para buscar una carpeta (Examinar, Browse). Una carpeta es un cajón de la computadora donde se guardan archivos. Elige la de tus documentos (Documentos, Documents), escribe el nombre dinero y pulsa el botón de guardar (Save). Usarás dinero.xlsx en varias fichas de este grupo.
3. En A1 escribe año y en B1, flujo. Debajo, un año por fila: 0, 1 y 2.
4. En la columna B escribe el dinero de cada año. Hoy pagas el horno: `-1200` en B2. Cada año cobras 750: 750 en B3 y en B4.
5. En A6 escribe Suma. En B6 escribe `=SUM(B2:B4)` y pulsa Entrar. SUM (SUMA) también resta, porque suma los números con su signo.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: dinero.xlsx - Excel
  barra-de-formulas: '=SUM(B2:B4)'
  pestanas: ['Flujos']
hoja:
  datos:
    - ['año', 'flujo']
    - ['0', '-1200']
    - ['1', '750']
    - ['2', '750']
    - ['', '']
    - ['Suma', '300']
  desde: A1
  pestana: Flujos
  mostrar: A1:B6
  seleccionar: B6
descripcion: La hoja Flujos del libro dinero.xlsx. Año 0, flujo -1200. Año 1, 750. Año 2, 750. La fila 5 está vacía. En la fila 6 pone Suma y 300. B6 está seleccionada y su fórmula es =SUM(B2:B4).
```

Pagas 1200, cobras 1500 y te quedan 300. Pero esta suma trata igual el dinero de hoy y el que llegará dentro de dos años. Las fichas siguientes tienen en cuenta la espera.

Guarda el libro (Archivo > Guardar).

## Comprueba

Un amigo te pide 300 hoy. Te devolverá 100 al año durante tres años. Escribe los cuatro flujos, del año 0 al 3, como los ves tú. Después escríbelos como los ve tu amigo.

### Respuesta

- Tú: −300, 100, 100 y 100. Hoy el dinero sale de tu bolsillo.
- Tu amigo: 300, −100, −100 y −100. A él hoy le entra.

El dinero es el mismo. El signo depende de quién hace la lista.

## Error frecuente

Escribir 1200 en B2, sin el signo menos. La suma da 2700 y parece un negocio buenísimo.

La causa: sin signo, Excel entiende que hoy te regalan 1200. No puede saber que era un pago. Selecciona B2, escribe `-1200` y pulsa Entrar.

## Para recordar

Elige de quién es el bolsillo antes de escribir el primer número, y no lo cambies a mitad de la lista.

## Ejercicio

Resuélvelo en papel, para no cambiar la hoja Flujos. Compras hoy una máquina de coser por 400. Cada uno de los tres años siguientes cobras 230 por arreglos y pagas 50 por la revisión de la máquina.

1. Escribe un flujo por año, del 0 al 3.
2. ¿Cuánto suman?
3. Al terminar el tercer año vendes la máquina por 90. ¿Qué flujo cambia y cuánto suman ahora?

### Solución

1. −400, 180, 180 y 180. Cada año entran 230 y salen 50: quedan 180.
2. Suman 140.
3. Cambia el del año 3: 180 + 90 = 270. Ahora suman 230.
