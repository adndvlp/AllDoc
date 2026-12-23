---
titulo: MIN y MAX
orden: 60
ensena: valor-extremo
terminos: [valor extremo, valores extremos]
referencia: https://support.microsoft.com/es-es/excel/functions/max-function
busqueda: [mínimo, máximo, valor extremo, valores extremos]
---

## Qué aprenderás

A encontrar el valor más bajo y el más alto de una columna, aunque se repitan.

## Para qué sirve

Ya usaste MAX y MIN con columnas de una tabla de Excel. Ahora quieres saber cuántas unidades llevan los pedidos más pequeños y los más grandes. ¿Puede haber varios pedidos con el mismo mínimo?

## Idea intuitiva

Si ordenaras las cantidades de menor a mayor, los valores extremos quedarían en las dos puntas. En la tabla puedes encontrarlos sin ordenar nada.

```datos
tablas:
  - nombre: cantidades y precios de tSales
    fuente: excel-ventas@1/Sales
    columnas: [quantity, unit_price]
    filas: [[2, 100], [1, 300], [2, 300], [3, 100], [2, 50], [4, 50], [1, 300], [2, 50]]
    resaltar: {celdas: [[2, quantity], [6, quantity], [7, quantity]]}
descripcion: En tSales, junto a los precios unitarios, aparecen las cantidades 2, 1, 2, 3, 2, 4, 1 y 2. Se resaltan las dos cantidades de 1 unidad y la única de 4.
```

## Definición precisa

El mínimo y el máximo son los **valores extremos**. MIN devuelve el número menor y MAX devuelve el mayor. En un rango ambas funciones ignoran las celdas vacías, el texto y los valores lógicos.

## Ejemplo [1] · Unidades por pedido

1. En Scratch, escribe la primera fórmula en A151 y la segunda en A152. Las dos usan la referencia estructurada de la columna quantity.

```excel probar
=MIN(tSales[quantity])
=MAX(tSales[quantity])
```

2. Pulsa Entrar y vuelve a seleccionar A152.

### Resultado

```text
1
4
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=MAX(tSales[quantity])'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['1', '']
    - ['4', '']
  desde: A151
  pestana: Scratch
  mostrar: A151:B152
  seleccionar: A152
descripcion: Excel en la hoja Scratch después de pulsar Entrar. A151 muestra 1 y A152, seleccionada, muestra 4. La barra de fórmulas resaltada contiene =MAX(tSales[quantity]).
```

Dos pedidos llevan una sola unidad y uno lleva cuatro. Aunque haya dos pedidos con el mínimo, MIN devuelve un solo 1.

## Comprueba

Mira en Sales qué pedidos tienen una sola unidad. ¿Qué números de pedido son y cómo los encontraste?

### Respuesta

Son el 102 y el 107. MIN indica la cantidad. Para identificar los pedidos, busca el 1 en la columna E y lee la columna A de esas mismas filas, la 3 y la 8.

## Error frecuente

Tratar una cantidad vacía como si fuese 0. MIN omite el hueco. Si hubiera un 0 escrito, ese sería el mínimo.

## Para recordar

Un mismo extremo puede corresponder a varias filas. Revisa la tabla si necesitas identificar todas.

## Ejercicio

¿Cuánto separa al precio unitario más alto del más bajo? Escribe una sola fórmula.

### Solución

`=MAX(tSales[unit_price])-MIN(tSales[unit_price])` da 250. Del precio más alto, 300, se resta el más bajo, 50.
