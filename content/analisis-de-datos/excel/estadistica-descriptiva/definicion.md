---
titulo: Estadística descriptiva
orden: 10
busqueda: [estadística, descriptive statistics, resumir datos]
ensena: estadistica-descriptiva
terminos: [estadística descriptiva]
requiere: [analisis-de-datos/excel/tablas-de-excel/referencias-estructuradas, analisis-de-datos/excel/agregaciones/average]
referencia: https://support.microsoft.com/es-es/excel/statistical-functions-reference
---

## Qué aprenderás

A describir una lista de números con unas pocas cifras.

## Para qué sirve

Te preguntan por teléfono cómo son los pedidos de tu tienda. Hoy tienes ocho, y mañana serán ochocientos. No puedes leer la lista entera. Necesitas unas pocas cifras que sirvan para imaginarla.

## Idea intuitiva

Describe esta fila de personas a alguien que no la ve. Puedes decir: «Son cinco. De media miden 170 centímetros. La más baja mide 150 y la más alta, 190». Con cuatro números, quien escucha ya se la imagina.

```datos
tablas:
  - nombre: la fila
    columnas: [persona, centímetros]
    filas: [[Ana, 150], [Luis, 165], [Sara, 170], [Iván, 175], [Noa, 190]]
  - nombre: la descripción
    columnas: [dato, valor]
    filas: [[cuántas, 5], [media, 170], [la más baja, 150], [la más alta, 190]]
operacion: resumir
descripcion: Cinco personas miden 150, 165, 170, 175 y 190 centímetros. La descripción dice que son 5, que la media es 170, que la más baja mide 150 y que la más alta mide 190.
```

## Definición precisa

La **estadística descriptiva** (descriptive statistics) resume una lista de números con unas pocas cifras. Un buen resumen contesta a tres preguntas:

- ¿Cuántos números hay?
- ¿Dónde está el centro? Por ejemplo, la media.
- ¿Cuánto se separan? Por ejemplo, el menor y el mayor.

Solo describe los datos que tienes. No dice por qué son así ni qué pasará mañana.

## Ejemplo [1] · Describir los importes

1. En la hoja de ventas (Sales), la columna del importe se llama amount:

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, amount]
    filas: [['101', '200'], ['102', '300'], ['103', '600'], ['104', '300'], ['105', '100'], ['106', '200'], ['107', '300'], ['108', '100']]
descripcion: Los ocho pedidos con su número (order_id) y su importe. Los importes son 200, 300, 600, 300, 100, 200, 300 y 100.
```

2. Abre Scratch, la hoja de pruebas. Escribe A2281 en el cuadro de nombres y pulsa Entrar.
3. Aquí ves que son ocho. En una lista larga, cuéntalos con COUNT (CONTAR).
4. Escribe estas tres fórmulas, una debajo de otra, y pulsa Entrar después de cada una. AVERAGE (PROMEDIO) da la media, MIN da el menor y MAX, el mayor.

```excel probar
=AVERAGE(tSales[amount])
=MIN(tSales[amount])
=MAX(tSales[amount])
```

### Resultado

```text
262.5
100
600
```

Vuelve a seleccionar A2281 para ver su fórmula en la barra:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=AVERAGE(tSales[amount])'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['262.5', '']
    - ['100', '']
    - ['600', '']
  desde: A2281
  pestana: Scratch
  mostrar: A2281:B2283
  seleccionar: A2281
descripcion: Excel en la hoja Scratch. A2281, A2282 y A2283 muestran 262.5, 100 y 600. A2281 está seleccionada y la barra de fórmulas contiene =AVERAGE(tSales[amount]).
```

Ya puedes contestar por teléfono: son ocho pedidos, con una media de 262.5, y van de 100 a 600.

## Comprueba

Otra tienda te dice: «Tengo ocho pedidos y mi media también es 262.5». ¿Sus pedidos se parecen a los tuyos? ¿Qué le preguntas?

### Respuesta

No se puede saber. Podrían valer todos 262.5, o ser siete muy pequeños y uno enorme. Pregúntale cuánto valen el menor y el mayor.

## Error frecuente

Decir más de lo que dicen los datos. «Mis pedidos van de 100 a 600» describe estos ocho. «Nadie me pedirá nunca más de 600» habla de pedidos que aún no existen, y la hoja no sabe nada de ellos.

## Para recordar

Cuatro cifras bastan para empezar. Si te dan una media sola, pide las otras tres.

## Ejercicio

Cinco viajes en autobús duraron 20, 22, 25, 23 y 60 minutos. Descríbelos con cuatro números. ¿La media se parece a un viaje corriente?

### Solución

Son 5 viajes, con una media de 30 minutos (150 ÷ 5), y van de 20 a 60.

La media no se parece a un viaje corriente: cuatro de los cinco duraron 25 minutos o menos. El de 60 la sube. En la ficha siguiente verás otro centro que no se deja arrastrar.
