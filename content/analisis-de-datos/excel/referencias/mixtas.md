---
titulo: Mixtas
orden: 40
ensena: referencia-mixta
terminos: [referencia mixta, referencias mixtas]
referencia: https://support.microsoft.com/es-es/office/cambiar-entre-referencias-relativas-absolutas-y-mixtas-dfec08cd-ae65-4f56-839e-5f0d8d0baca9
busqueda: [mixta, tabla de multiplicación]
---

## Qué aprenderás

A fijar solo la columna o solo la fila de una referencia, para rellenar una tabla con una sola fórmula.

## Para qué sirve

Quieres una tabla con el importe de cada cantidad (filas) por cada precio (columnas). Con una referencia absoluta todas las celdas darían lo mismo; con una relativa, nada cuadraría.

## Idea intuitiva

Es una tabla de multiplicar: cada celda cruza el número de su fila con el de su columna.

```datos
tablas:
  - nombre: tabla de importes
    columnas: [cantidad, precio 100, precio 300]
    filas:
      - ['2', '200', '600']
      - ['3', '300', '900']
    resaltar: {columnas: [precio 100, precio 300]}
descripcion: Las cantidades 2 y 3 van en filas y los precios 100 y 300, en columnas. Cada celda resaltada multiplica las dos, así que la primera fila da 200 y 600, y la segunda, 300 y 900.
```

## Definición precisa

Según la ayuda de Excel, una **referencia mixta** fija solo una parte. `$A1` fija la columna y deja moverse la fila. `A$1` fija la fila y deja moverse la columna. F4 pasa por los cuatro tipos: `$A$1`, `A$1`, `$A1` y `A1`.

## Ejemplo [1] · Combinar cantidades y precios

1. En Scratch, escribe 100 en B41 y 300 en C41, los precios. Escribe 2 en A42 y 3 en A43, las cantidades.
2. En B42, escribe `=$A42*B$41` y pulsa Entrar.
3. Copia B42 y pégala en B42:C43.
4. Haz clic en C43.

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=$A43*C$41'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '100', '300']
    - ['2', '200', '600']
    - ['3', '300', '900']
  pestana: Scratch
  mostrar: A41:C43
  seleccionar: C43
descripcion: Excel en la hoja Scratch después de pulsar Entrar y pegar. La fila 41 muestra los precios 100 y 300, la columna A las cantidades 2 y 3, y B42:C43 los importes 200, 600, 300 y 900. C43 está seleccionada y la barra de fórmulas, resaltada, muestra =$A43*C$41.
```

$A sujeta la columna de las cantidades y $41, la fila de los precios.

## Comprueba

¿Qué fórmula queda en C42?

### Respuesta

`=$A42*C$41`, que da 600: la columna A y la fila 41 no se movieron.

## Error frecuente

Fijar las dos partes de la cantidad. Con `=$A$42*B$41`, la fila 43 también usa el 2 y muestra 200 y 600 en lugar de 300 y 900.

## Para recordar

$ delante de la letra fija la columna; delante del número, la fila.

Una tabla de filas por columnas se rellena con una sola fórmula mixta.

## Ejercicio

Escribes 4 en A44 y copias B43:C43 a B44:C44. ¿Qué valores aparecen?

### Solución

400 y 1200: la fórmula de B44 es `=$A44*B$41`.
