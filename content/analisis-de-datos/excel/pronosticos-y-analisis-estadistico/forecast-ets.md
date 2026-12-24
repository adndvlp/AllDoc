---
titulo: FORECAST.ETS
orden: 40
busqueda: [ETS, estacionalidad, PRONOSTICO.ETS, seasonality, suavizado exponencial]
ensena: pronostico-con-estacionalidad
terminos: [FORECAST.ETS, PRONOSTICO.ETS, estacionalidad]
requiere: [analisis-de-datos/excel/graficos/lineas]
referencia: https://support.microsoft.com/es-es/office/pronostico-ets-funci%C3%B3n-pronostico-ets-15389b8b-677e-4fbd-bd95-21d464333f41
---

## Qué aprenderás

A pronosticar números que repiten el mismo dibujo cada año o cada semana.

## Para qué sirve

Una heladería apunta sus ventas cada trimestre, es decir, cada tres meses. Todos los años vende mucho de julio a septiembre y poco de enero a marzo. Una recta no sabe nada de eso: pasa por en medio, y se queda corta justo cuando más helado hace falta.

## Idea intuitiva

Estos son tres años de la heladería. Cada cuatro trimestres hay una montaña, y cada montaña es 10 más alta que la anterior. Tapa el gráfico con la mano. ¿Cómo dibujarías el cuarto año?

```grafica
tipo: lineas
titulo: Helados por trimestre
categorias: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']
series: {helados: [20, 50, 90, 40, 30, 60, 100, 50, 40, 70, 110, 60]}
ejes: {horizontal: trimestre, vertical: cajas}
descripcion: Una línea de doce trimestres con tres montañas de la misma forma, cada una 10 más alta que la anterior. Las cimas están en los trimestres 3, 7 y 11, con 90, 100 y 110 cajas. Los puntos más bajos son los trimestres 1, 5 y 9, con 20, 30 y 40.
```

Has mirado dos cosas: el dibujo que se repite y cuánto sube de un año a otro.

## Definición precisa

La **estacionalidad** (seasonality) es un dibujo que se repite cada cierto número de filas. Aquí, cada 4.

FORECAST.ETS (PRONOSTICO.ETS) hace un pronóstico que sigue tres cosas: si los últimos números son altos o bajos, si van subiendo o bajando y su estacionalidad. Lo más reciente pesa más que lo antiguo. Lleva estas partes:

1. La posición de la que quieres saber el número.
2. Los números que ya conoces.
3. Sus posiciones, siempre con el mismo paso: 1, 2, 3…
4. Cada cuántas filas se repite el dibujo. Si no la escribes, Excel intenta averiguarlo.

Está en Excel para computadora desde la versión 2016. En Excel para la web y en el celular no funciona: si solo tienes uno de esos, lee el ejemplo sin escribir la fórmula.

## Ejemplo [1] · El próximo trimestre fuerte

1. Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva escribe esta tabla. Los trimestres 1 a 4 son el primer año, 5 a 8 el segundo y 9 a 12 el tercero.

```hoja
datos: [[trimestre, cajas], [1, 20], [2, 50], [3, 90], [4, 40], [5, 30], [6, 60], [7, 100], [8, 50], [9, 40], [10, 70], [11, 110], [12, 60]]
pestana: Hoja1
mostrar: A1:B13
seleccionar: A1
descripcion: Una hoja con dos columnas desde A1, trimestre y cajas. Del trimestre 1 al 12, las cajas son 20, 50, 90, 40, 30, 60, 100, 50, 40, 70, 110 y 60.
```

2. Quieres el trimestre 15, el de julio a septiembre del cuarto año. En D1 escribe esta fórmula y pulsa Entrar:

```excel
=FORECAST.ETS(15,B2:B13,A2:A13,4)
```

3. Para comparar, en D2 pide lo mismo a la recta y pulsa Entrar:

```excel
=FORECAST.LINEAR(15,B2:B13,A2:A13)
```

### Resultado

- D1 muestra 120 o un número muy parecido.
- D2 muestra 87.937063.

```datos
tablas:
  - nombre: los trimestres de julio a septiembre
    columnas: [trimestre, cajas]
    filas: [[3, 90], [7, 100], [11, 110], ['15, con FORECAST.ETS', 'cerca de 120'], ['15, con la recta', 'cerca de 88']]
    resaltar: {filas: [4]}
descripcion: En los trimestres 3, 7 y 11 se vendieron 90, 100 y 110 cajas. Para el 15, FORECAST.ETS da cerca de 120 y la recta, cerca de 88. Está resaltado el resultado de FORECAST.ETS.
```

La recta pronostica menos que cualquiera de esos tres trimestres. FORECAST.ETS continúa la serie de las cimas: 90, 100, 110 y 120.

## Comprueba

¿Qué cambias en la fórmula de D1 para el trimestre 13? ¿Qué número esperas ver, más o menos?

### Respuesta

Cambias el 15 por un 13. Es un trimestre de enero a marzo, como el 1, el 5 y el 9, que valen 20, 30 y 40. Lo esperable es algo cercano a 50.

## Error frecuente

Poner 12 en la cuarta parte porque el año tiene 12 meses. Ese número cuenta filas de tu tabla, no meses. Aquí cada fila es un trimestre, y el dibujo vuelve a empezar cada 4 filas. Con una fila por mes, entonces sí sería 12.

## Para recordar

Haz antes un gráfico de líneas solo con la columna de los números, aquí B1:B13. Necesitas ver el dibujo repetido al menos dos veces; con un solo año no se sabe si era costumbre o casualidad.

## Ejercicio

Elige entre FORECAST.ETS y FORECAST.LINEAR para cada caso. Si es la primera, di qué pones en la cuarta parte.

1. Las visitas diarias a una piscina durante cuatro semanas. Los sábados y los domingos se llena.
2. La altura de una planta, medida cada día durante un mes.
3. Las ventas mensuales de una juguetería en tres años. En diciembre se multiplican.

En la piscina, los cuatro sábados fueron 200, 210, 220 y 230 visitas. ¿Qué esperas para el quinto?

Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma.

### Solución

1. FORECAST.ETS con 7: hay una fila por día y el dibujo se repite cada semana.
2. FORECAST.LINEAR: la planta crece y no repite ningún dibujo.
3. FORECAST.ETS con 12: hay una fila por mes y se repite cada año.

Para el quinto sábado, cerca de 240: el dibujo se repite y cada sábado suma 10 al anterior.
