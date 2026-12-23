---
titulo: LARGE y SMALL
orden: 80
ensena: funcion-large
terminos: [LARGE, SMALL, K.ESIMO.MAYOR, K.ESIMO.MENOR]
referencia: https://support.microsoft.com/es-es/excel/functions/large-function
busqueda: [K.ESIMO.MAYOR, K.ESIMO.MENOR, top]
---

## Qué aprenderás

A encontrar el número que ocupa un puesto concreto, contando desde el mayor o desde el menor.

## Para qué sirve

Con MIN y MAX ya encontraste los valores extremos. ¿Cómo obtienes el segundo importe más alto si hay empates?

## Idea intuitiva

Imagina los importes ordenados de mayor a menor. Para encontrar el segundo, recorre la lista desde arriba y detente en la segunda fila.

```datos
tablas:
  - nombre: amount de mayor a menor
    columnas: [puesto, amount]
    filas: [['1', '600'], ['2', '300'], ['3', '300'], ['4', '300'], ['5', '200']]
    resaltar: {filas: [2]}
descripcion: De mayor a menor, los importes son 600, 300, 300, 300 y 200 en los cinco primeros puestos. El puesto 2, 300, va resaltado.
```

## Definición precisa

En `LARGE(rango, k)`, k es el puesto. La función devuelve el valor de ese puesto contando desde el mayor. `SMALL(rango, k)` cuenta desde el menor. Ambas empiezan en 1 y cuentan las repeticiones. En español se llaman K.ESIMO.MAYOR y K.ESIMO.MENOR.

## Ejemplo [1] · Segundo importe mayor

1. En Scratch, selecciona A171 y escribe la fórmula. La referencia estructurada `tSales[amount]` aporta los ocho importes y el 2 pide el segundo puesto.

```excel probar
=LARGE(tSales[amount],2)
```

2. Pulsa Entrar y selecciona de nuevo A171.

### Resultado

```text
300
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=LARGE(tSales[amount],2)'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['300', '']
    - ['', '']
  desde: A171
  pestana: Scratch
  mostrar: A171:B172
  seleccionar: A171
descripcion: Excel en la hoja Scratch después de pulsar Entrar. A171, seleccionada, muestra 300, y la barra de fórmulas, resaltada, muestra =LARGE(tSales[amount],2).
```

Detrás del 600 viene el 300. Si A171 tiene el formato de número de I2, verás $300.00. La tabla original conserva su orden.

## Comprueba

Mira los ocho importes de Sales. ¿Qué da `=LARGE(tSales[amount],7)`?

### Respuesta

Da 100. Después de 600 vienen tres importes de 300, dos de 200 y dos de 100. El primero de los dos 100 ocupa el puesto 7.

## Error frecuente

Contar solo importes distintos y elegir 200 para el tercer puesto. `=LARGE(tSales[amount],3)` da 300 porque hay varios pedidos de ese importe.

## Para recordar

Elige el extremo por el que empiezas a contar y avanza un puesto por cada número.

## Ejercicio

¿Qué fórmula da el tercer importe más bajo y cuánto es?

### Solución

`=SMALL(tSales[amount],3)` da 200. Desde el menor, los dos primeros importes son 100 y el siguiente es 200.
