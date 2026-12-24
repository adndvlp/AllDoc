---
titulo: Pronósticos y análisis estadístico
orden: 10
busqueda: [forecast, regresión, Analysis ToolPak, pronóstico, predecir]
ensena: pronostico
terminos: [pronóstico, pronósticos]
requiere: [analisis-de-datos/excel/agregaciones/average]
referencia: https://support.microsoft.com/es-es/excel/statistical-functions-reference
---

## Qué aprenderás

A calcular un pronóstico y a medir después cuánto falló.

## Para qué sirve

Tienes una panadería. En las tres últimas semanas vendiste 100, 120 y 140 panes. Hoy compras la harina de la cuarta semana, y esa semana aún no ha llegado. Necesitas un número, aunque nadie pueda asegurarlo.

## Idea intuitiva

Estás en la parada. Han pasado autobuses a las 8:00, a las 8:10 y a las 8:20. Nadie te lo ha dicho, pero esperas otro a las 8:30. Has mirado lo que ya pasó y has supuesto que seguirá igual.

```diagrama
tipo: flujo
nodos:
  - {id: antes, rotulo: '8:00, 8:10, 8:20'}
  - {id: despues, rotulo: '8:30'}
flechas:
  - [antes, despues, 'supones: uno cada 10 minutos']
descripcion: De los autobuses de las 8:00, las 8:10 y las 8:20 sale una flecha hacia las 8:30. La flecha dice supones, uno cada 10 minutos.
```

## Definición precisa

Un **pronóstico** (forecast) es un número calculado para algo que aún no ha pasado. Sale de dos cosas:

- **El historial:** lo que ya pasó, en orden.
- **Una suposición:** lo que crees que seguirá igual.

Con el mismo historial, otra suposición da otro pronóstico.

Cuando llega el día, se ve cuánto falló. El **error** del pronóstico es lo que pasó menos lo pronosticado. Si es positivo, pasó más de lo que decías. Si es negativo, pasó menos.

## Ejemplo [1] · Los panes de la cuarta semana

1. Este es el historial de la panadería:

```datos
tablas:
  - nombre: panes vendidos
    columnas: [semana, panes]
    filas: [[1, 100], [2, 120], [3, 140]]
descripcion: En la semana 1 se vendieron 100 panes, en la 2, 120 y en la 3, 140.
```

2. Abre la hoja de pruebas, Scratch. Escribe A2391 en el cuadro de nombres y pulsa Entrar.
3. Primera suposición: la semana 4 será como la media de las otras tres. Escribe la primera de las dos fórmulas de abajo y pulsa Entrar. AVERAGE (PROMEDIO) calcula la media.
4. Segunda suposición: volverá a subir 20, como las dos veces anteriores. Escribe la segunda fórmula en A2392 y pulsa Entrar.

```excel probar
=AVERAGE(100,120,140)
=140+20
```

### Resultado

```text
120
160
```

Vuelve a seleccionar A2391 para ver su fórmula en la barra:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=AVERAGE(100,120,140)'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['120', '']
    - ['160', '']
    - ['', '']
  desde: A2391
  pestana: Scratch
  mostrar: A2391:B2393
  seleccionar: A2391
descripcion: Excel en la hoja Scratch. A2391 muestra 120 y A2392, 160. A2391 está seleccionada y la barra de fórmulas contiene =AVERAGE(100,120,140).
```

Hay un historial y dos pronósticos. Pasa la semana y vendes 150 panes. Ahora sí puedes medirlos:

```datos
tablas:
  - nombre: cuánto falló cada uno
    columnas: [suposición, cuenta, error]
    filas: [[la media, 150 − 120, 30], [sube 20, 150 − 160, −10]]
    resaltar: {filas: [2]}
descripcion: Con la media, el pronóstico era 120 y el error es 150 menos 120, 30. Con la subida, el pronóstico era 160 y el error es 150 menos 160, menos 10. Está resaltada la segunda fila.
```

Para comparar, no mires el signo: quedarse a 10 panes es mejor que quedarse a 30. La segunda suposición falló menos. La media se queda atrás cuando los números suben cada semana.

## Comprueba

Una heladería vendió 80, 70 y 60 helados en tres semanas. Supón que seguirá bajando lo mismo. ¿Cuál es el pronóstico de la cuarta? Llega la semana y vende 55. ¿Cuál es el error y qué significa?

### Respuesta

Baja 10 cada semana, así que el pronóstico es 60 − 10 = 50.

El error es 55 − 50 = 5. Es positivo: vendió 5 helados más de lo que decía el pronóstico.

## Error frecuente

Dar el número y callar la suposición. «La semana 4 venderemos 160 panes» suena a algo seguro. Di «160, si volvemos a subir 20». Si mañana abre otra panadería enfrente, todos sabrán que ese 160 ya no vale.

## Nota

En este grupo verás varias maneras de calcular un pronóstico. Las dos últimas fichas contestan a otra pregunta: si la casualidad basta para explicar lo que has visto.

## Para recordar

Apunta tus pronósticos antes de saber qué pasó. Al cabo de unas semanas verás qué suposición te sirve mejor.

## Ejercicio

Un gimnasio tuvo 40, 46, 52 y 58 clientes en cuatro meses. Calcula el pronóstico del quinto mes con las dos suposiciones de la ficha. En el quinto mes vienen 61. ¿Qué error tuvo cada una? ¿Cuál falló menos?

### Solución

- Como la media: suman 196, y 196 ÷ 4 = 49. El error es 61 − 49 = 12.
- Sube lo mismo: cada mes sube 6, y 58 + 6 = 64. El error es 61 − 64 = −3.

Falló menos la segunda, por 3 clientes. Para comparar, mira solo la distancia y olvida el signo.
