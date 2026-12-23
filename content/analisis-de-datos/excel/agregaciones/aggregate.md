---
titulo: AGGREGATE
orden: 100
ensena: funcion-aggregate
terminos: [AGGREGATE, AGREGAR]
referencia: https://support.microsoft.com/es-es/excel/functions/aggregate-function
busqueda: [AGREGAR, ignorar errores]
---

## Qué aprenderás

A sumar un rango aunque tenga un error, con AGGREGATE.

## Para qué sirve

Tienes dos importes válidos y una división entre cero. SUM devuelve el error. ¿Cómo obtienes la suma de los dos importes sin borrar la fórmula que falló?

## Idea intuitiva

En una lista con 10, un error y 20, puedes sumar los dos números y dejar el error a la vista para revisarlo después.

```datos
tablas:
  - nombre: A191:A193
    columnas: [celda, guarda, se ve]
    filas: [[A191, '10', '10'], [A192, '=1/0', '#DIV/0!'], [A193, '20', '20']]
  - nombre: resultados
    columnas: [cálculo, resultado]
    filas: [[SUM, '#DIV/0!'], ['AGGREGATE con 9 y 6', '30']]
    resaltar: {filas: [2]}
descripcion: 'A191 contiene 10 y A193 contiene 20. A192 divide entre cero y muestra el error #DIV/0!. SUM sobre A191:A193 también da #DIV/0!. AGGREGATE con 9 y 6 omite el error y da 30, resaltado.'
```

## Definición precisa

La función AGGREGATE se llama AGREGAR en español. En este ejemplo recibe tres argumentos.

- El primero elige el cálculo, como en SUBTOTAL. El 9 suma, el 1 calcula la media y el 4 busca el máximo.
- El segundo indica qué omitir. El 6 excluye los errores, como #DIV/0! (#¡DIV/0! en español), que aparece al dividir entre cero.
- El tercero señala el rango donde se encuentran los datos.

## Ejemplo [1] · Sumar los dos importes válidos

Haz este ejemplo en Excel. El motor de la práctica web aún no admite AGGREGATE.

1. En Scratch, escribe 10 en A191, `=1/0` en A192 y 20 en A193. El error de A192 es intencional.
2. En B191, escribe `=AGGREGATE(9,6,A191:A193)` y pulsa Entrar.
3. En C191, escribe `=SUM(A191:A193)` y pulsa Entrar. Vuelve a seleccionar B191 para comparar los dos resultados.

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=AGGREGATE(9,6,A191:A193)'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['10', '30', '#DIV/0!']
    - ['#DIV/0!', '', '']
    - ['20', '', '']
  desde: A191
  pestana: Scratch
  mostrar: A191:C193
  seleccionar: B191
descripcion: 'En Scratch, después de pulsar Entrar, A191 muestra 10, A192 muestra el error #DIV/0! y A193 muestra 20. B191, seleccionada, muestra 30. C191 muestra #DIV/0!. La barra de fórmulas resaltada contiene =AGGREGATE(9,6,A191:A193).'
```

B191 da 30 porque AGGREGATE suma 10 y 20. C191 muestra el mismo error que A192 porque SUM lo incluye en el cálculo.

## Comprueba

¿Qué da `=AGGREGATE(4,6,A191:A193)`?

### Respuesta

Da 20. El 4 pide el máximo y el 6 deja fuera el error. Solo se comparan 10 y 20.

## Error frecuente

Elegir la opción 0 para ignorar errores. Esa opción los incluye, así que `=AGGREGATE(9,0,A191:A193)` devuelve #DIV/0!.

## Para recordar

Omitir un error permite calcular con los datos disponibles. La celda que falló sigue necesitando revisión.

## Ejercicio

¿Qué fórmula da la media de A191:A193 sin el error, y cuánto es?

### Solución

`=AGGREGATE(1,6,A191:A193)` da 15. El 1 pide la media y el 6 excluye A192. La suma de 10 y 20 se divide entre 2.
