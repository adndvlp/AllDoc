---
titulo: MODE.SNGL
orden: 25
busqueda: [moda, MODA.UNO, mode, más frecuente, más repetido]
ensena: moda
terminos: [moda, MODE.SNGL, MODA.UNO, MODE.MULT, MODA.VARIOS]
requiere: [analisis-de-datos/excel/agregaciones/average]
referencia: https://support.microsoft.com/es-es/excel/functions/mode-sngl-function
---

## Qué aprenderás

A encontrar el número que más se repite.

## Para qué sirve

Una zapatería vendió hoy siete pares, de los números 37, 38, 38, 38, 40, 41 y 42. ¿De qué número pide más? La media es 39.14, y no existe un zapato del 39.14.

## Idea intuitiva

Apila las cajas vendidas, cada número en su montón. El montón más alto es el del 38.

```grafica
tipo: columnas
titulo: Cajas vendidas de cada número
categorias: ['37', '38', '40', '41', '42']
series: {cajas: [1, 3, 1, 1, 1]}
descripcion: Cinco columnas, una por número de zapato. La del 38 llega a 3 cajas. Las del 37, 40, 41 y 42 llegan a 1.
```

## Definición precisa

La **moda** (mode) es el número que más se repite en una lista. MODE.SNGL (MODA.UNO) lo busca.

- Si varios números empatan, da solo uno de ellos. De ahí SNGL, de *single*, uno solo. MODE.MULT (MODA.VARIOS) los da todos, uno por celda.
- Si ninguno se repite, da un error (`#N/A`).

## Ejemplo [1] · El importe más repetido

1. En la hoja de ventas (Sales), cuenta cuántos pedidos hay de cada importe (amount):

```datos
tablas:
  - nombre: pedidos de cada importe
    columnas: [importe, pedidos]
    filas: [[100, 2], [200, 2], [300, 3], [600, 1]]
    resaltar: {filas: [3]}
descripcion: Hay 2 pedidos de 100, 2 de 200, 3 de 300 y 1 de 600. Está resaltado el importe 300.
```

2. En A2301 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar.

```excel probar
=MODE.SNGL(tSales[amount])
```

### Resultado

```text
300
```

Vuelve a seleccionar A2301 para ver su fórmula en la barra:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=MODE.SNGL(tSales[amount])'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['300', '']
    - ['', '']
    - ['', '']
  desde: A2301
  pestana: Scratch
  mostrar: A2301:B2303
  seleccionar: A2301
descripcion: Excel en la hoja Scratch. A2301, seleccionada, muestra 300. La barra de fórmulas contiene =MODE.SNGL(tSales[amount]).
```

El resultado es el importe, 300. No es cuántas veces sale, que son 3. Tampoco quiere decir que la mayoría de los pedidos valga 300: son tres de ocho.

## Comprueba

Imagina, sin tocar la hoja, que el pedido 106 valiera 100 en lugar de 200. ¿Cuántos pedidos habría de cada importe? ¿Qué problema tendría MODE.SNGL?

### Respuesta

Habría 3 de 100, 1 de 200, 3 de 300 y 1 de 600. Empatarían 100 y 300, y MODE.SNGL daría solo uno de los dos, sin avisar. Con MODE.MULT saldrían los dos.

## Error frecuente

Buscar así la palabra más repetida. Con la columna del estado (status), MODE.SNGL da un error (`#N/A`), porque solo mira números y esa columna guarda palabras. Para saber qué palabra sale más, cuenta cada una con COUNTIF (CONTAR.SI).

## Para recordar

Usa la moda cuando tengas que elegir algo que exista: una talla, un tamaño de mesa, una cantidad por caja.

## Ejercicio

Un restaurante apunta cuántas personas vienen en cada grupo: 2, 4, 2, 3, 2, 7, 4 y 2. ¿Cuál es la moda? ¿Y la media? ¿De qué tamaño pondrías más mesas?

### Solución

La moda es 2, que sale cuatro veces. La media es 26 ÷ 8 = 3.25, y ningún grupo es de 3.25 personas. Pondrías más mesas para dos.
