---
titulo: FORECAST.LINEAR
orden: 20
busqueda: [previsión lineal, tendencia, TREND, PRONOSTICO, FORECAST]
ensena: pronostico-lineal
terminos: [FORECAST.LINEAR, PRONOSTICO.LINEAL, TREND]
requiere: [analisis-de-datos/excel/graficos/dispersion, analisis-de-datos/excel/graficos/lineas, analisis-de-datos/excel/matrices-dinamicas/derrame-y-operador]
referencia: https://support.microsoft.com/es-es/excel/functions/forecast-and-forecast-linear-functions
---

## Qué aprenderás

A pronosticar el número siguiente cuando los datos suben o bajan a saltos.

## Para qué sirve

Un puesto vendió 30, 40, 30, 50 y 50 zumos en cinco semanas. Las ventas suben, pero no siempre lo mismo: una semana suben 10, otra bajan 10 y otra suben 20. No puedes decir «suma 20 a la última». Necesitas la subida del conjunto.

## Idea intuitiva

Dibuja un punto por semana. Pon encima una regla, de modo que pase lo más cerca posible de los cinco. Alárgala hasta la semana 6 y mira a qué altura llega.

```grafica
tipo: dispersion
titulo: La regla sobre los puntos
puntos: [[1, 30], [2, 40], [3, 30], [4, 50], [5, 50]]
tendencia: true
ejes: {horizontal: semana, vertical: zumos}
descripcion: Cinco puntos, semana 1 con 30 zumos, semana 2 con 40, semana 3 con 30 y semanas 4 y 5 con 50. Una recta sube entre ellos, de 30 en la semana 1 a 50 en la semana 5.
```

## Definición precisa

FORECAST.LINEAR (PRONOSTICO.LINEAL) busca la recta que pasa más cerca de los puntos y dice qué altura tiene en la posición que pidas. Lleva tres partes, en este orden:

1. La posición de la que quieres saber el número. Aquí, la semana 6.
2. Los números que ya conoces. Aquí, los zumos.
3. La posición de cada uno. Aquí, las semanas.

Para elegir la recta, mide cuánto queda cada punto por encima o por debajo y multiplica cada distancia por sí misma. Se queda con la recta en la que esos resultados suman menos.

Su suposición es que los números seguirán en esa misma recta.

## Ejemplo [1] · Los zumos de la semana 6

1. Este es el historial del puesto:

```datos
tablas:
  - nombre: zumos vendidos
    columnas: [semana, zumos]
    filas: [[1, 30], [2, 40], [3, 30], [4, 50], [5, 50]]
descripcion: Semana 1, 30 zumos. Semana 2, 40. Semana 3, 30. Semana 4, 50. Semana 5, 50.
```

2. En A2401 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar. Cada pareja de llaves, `{` y `}`, encierra una lista escrita a mano: primero los zumos y después sus semanas. Si tu Excel usa la coma para los decimales, escribe los datos en una hoja y usa rangos, como se explica al final del ejemplo.

```excel probar
=FORECAST.LINEAR(6,{30,40,30,50,50},{1,2,3,4,5})
```

### Resultado

```text
55
```

Vuelve a seleccionar A2401 para ver su fórmula en la barra:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=FORECAST.LINEAR(6,{30,40,30,50,50},{1,2,3,4,5})'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['55', '']
    - ['', '']
    - ['', '']
  desde: A2401
  pestana: Scratch
  mostrar: A2401:B2403
  seleccionar: A2401
descripcion: Excel en la hoja Scratch. A2401, seleccionada, muestra 55. La barra de fórmulas contiene =FORECAST.LINEAR(6,{30,40,30,50,50},{1,2,3,4,5}).
```

El pronóstico es 55 zumos. Esta es la altura de la recta en cada semana:

```datos
tablas:
  - nombre: los puntos y la recta
    columnas: [semana, zumos, recta]
    filas: [[1, 30, 30], [2, 40, 35], [3, 30, 40], [4, 50, 45], [5, 50, 50], [6, '?', 55]]
    resaltar: {filas: [6]}
descripcion: La recta vale 30, 35, 40, 45 y 50 en las semanas 1 a 5 y 55 en la 6. Los zumos reales fueron 30, 40, 30, 50 y 50. La semana 6 está resaltada y aún no tiene venta.
```

La recta sube 5 cada semana. Unos puntos quedan por encima y otros, por debajo.

Si tienes los datos en una hoja, pon los rangos en lugar de las llaves. Con las semanas en A2:A6 y los zumos en B2:B6 sería `=FORECAST.LINEAR(6,B2:B6,A2:A6)`.

## Comprueba

Quieres el pronóstico de la semana 8. ¿Qué cambias en la fórmula? ¿Qué número saldrá?

### Respuesta

Cambias solo la primera parte: un 8 en lugar del 6. La recta sube 5 por semana, así que desde los 55 de la semana 6 sube dos veces más. Saldrá 65.

## Error frecuente

Cambiar el orden de las listas y poner antes las semanas:

`=FORECAST.LINEAR(6,{1,2,3,4,5},{30,40,30,50,50})`

Excel no avisa. Da −1.25, porque ahora contesta a otra pregunta: qué semana correspondería a 6 zumos. De las dos listas, primero va la de los zumos, que son lo que pronosticas, y después la de las semanas.

## Nota

TREND (TENDENCIA) hace la misma cuenta y puede dar varias semanas de una vez. En un libro antiguo puedes ver FORECAST (PRONOSTICO), el nombre que tenía esta función antes de Excel 2016.

## Para recordar

Cuanto más lejos esté la semana que pides, menos te fíes. Ningún negocio sube lo mismo para siempre.

## Ejercicio

Mides una planta cuatro días seguidos: 2, 5, 6 y 9 centímetros. Escribe en A2402 de Scratch la fórmula que pronostica el quinto día. Después cambia el 5 por 100 en la misma celda. ¿Te crees los dos resultados?

### Solución

`=FORECAST.LINEAR(5,{2,5,6,9},{1,2,3,4})` da 11. Es creíble: el quinto día sigue a los otros cuatro.

Con 100 en lugar de 5 da 220. La cuenta está bien, pero la suposición no: esa planta no tiene por qué crecer igual durante tres meses hasta medir más que una persona.
