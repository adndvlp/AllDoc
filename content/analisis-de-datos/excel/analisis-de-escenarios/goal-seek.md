---
titulo: Buscar objetivo
orden: 20
busqueda: [buscar objetivo, goal seek, búsqueda de objetivo, punto de equilibrio, calcular al revés]
ensena: buscar-objetivo
terminos: [Buscar objetivo, Goal Seek]
anticipa: [administrador-de-escenarios, tabla-de-datos]
requiere: [analisis-de-datos/excel/analisis-de-escenarios/definicion]
referencia: https://support.microsoft.com/es-es/excel/use-goal-seek-to-find-the-result-you-want-by-adjusting-an-input-value
---

## Qué aprenderás

A preguntar al revés: tú dices el resultado que quieres y Excel busca el valor que lo consigue.

## Para qué sirve

En la feria quieres ganar 300 y crees que venderás 50 tazas. ¿A cuánto las pones? Puedes escribir 11, mirar, escribir 13, mirar, y seguir así hasta acertar.

## Idea intuitiva

Abres la ducha. No sabes cuánto hay que girar la llave, pero sí qué temperatura quieres. Giras un poco, notas el agua y corriges, hasta que está bien.

Con el precio harías lo mismo. Estos son los intentos, siempre con 50 tazas:

```datos
tablas:
  - nombre: 'probar a mano'
    columnas: ['precio', 'ganancia']
    filas: [[11, 230], [13, 330], [12, 280], [12.4, 300]]
    resaltar: {filas: [4]}
descripcion: Cuatro intentos. Con precio 11 la ganancia es 230. Con 13, 330. Con 12, 280. Con 12.4, resaltado, la ganancia es 300.
```

Excel sabe hacer esos intentos por ti, y tarda menos de un segundo.

## Definición precisa

**Buscar objetivo** (Goal Seek) cambia el valor de una celda hasta que una fórmula da el resultado que pides. Hay que decirle tres cosas:

- Definir la celda (Set cell): la celda del resultado. Tiene que contener una fórmula.
- Con el valor (To value): el número que quieres conseguir. Se escribe a mano.
- Cambiando la celda (By changing cell): el supuesto que Excel puede mover. Es una sola celda, y contiene un número, no una fórmula.

La fórmula del resultado tiene que depender de ese supuesto, directamente o a través de otras fórmulas. Si no, moverlo no sirve de nada.

## Ejemplo [1] · Alcanzar una ganancia

1. Abre feria.xlsx en la hoja Puesto, con 10 en B1 y 50 en B2. La ganancia está en B7 y depende del precio, que está en B1:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: feria.xlsx - Excel
  barra-de-formulas: '=B5-B6'
  pestanas: ['Puesto', 'Clase']
hoja:
  datos:
    - ['Precio por taza', '10']
    - ['Tazas vendidas', '50']
    - ['Costo por taza', '4']
    - ['Alquiler del puesto', '120']
    - ['Ingresos', '500']
    - ['Costos', '320']
    - ['Ganancia', '180']
  desde: A1
  pestana: Puesto
  mostrar: A1:B7
  seleccionar: B7
descripcion: La hoja Puesto. Precio 10, tazas 50, costo 4, alquiler 120, ingresos 500, costos 320 y ganancia 180. B7 está seleccionada y su fórmula es =B5-B6.
```

2. En la pestaña Datos (Data) de la cinta, hacia la derecha, pulsa Análisis de hipótesis (What-If Analysis) y elige Buscar objetivo:

```interfaz
app: excel-menu
resaltar: lista
valores:
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos']
  boton: 'Análisis de hipótesis ▾'
  lista: ['Administrador de escenarios…', 'Buscar objetivo…', 'Tabla de datos…']
elegir: {cinta: 'Datos', lista: 'Buscar objetivo…'}
descripcion: La pestaña Datos con el botón Análisis de hipótesis abierto. Su lista tiene Administrador de escenarios, Buscar objetivo y Tabla de datos. Está elegido Buscar objetivo.
```

3. Rellena el cuadro. Dice: «haz que B7 valga 300 cambiando B1». Pulsa Aceptar (OK):

```interfaz
app: excel-buscar-objetivo
resaltar: [definir-la-celda, con-el-valor, cambiando-la-celda]
valores:
  definir-la-celda: 'B7'
  con-el-valor: '300'
  cambiando-la-celda: 'B1'
  botones: ['Aceptar', 'Cancelar']
descripcion: 'El cuadro Buscar objetivo relleno. Definir la celda: B7. Con el valor: 300. Cambiando la celda: B1.'
```

4. Excel contesta con otro cuadro. Compara sus dos números: el valor del objetivo (Target value) es lo que pediste y el valor actual (Current value), lo que ha conseguido. No lo cierres todavía:

```interfaz
app: excel-estado-de-la-busqueda
resaltar: [valor-del-objetivo, valor-actual]
valores:
  mensaje: 'La búsqueda con la celda B7 ha encontrado una solución.'
  valor-del-objetivo: '300'
  valor-actual: '300'
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Estado de la búsqueda de objetivo. Dice que la búsqueda con la celda B7 ha encontrado una solución. El valor del objetivo es 300 y el valor actual también es 300.
```

### Resultado

Detrás del cuadro, la hoja ya ha cambiado:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: feria.xlsx - Excel
  barra-de-formulas: '12.4'
  pestanas: ['Puesto', 'Clase']
hoja:
  datos:
    - ['Precio por taza', '12.4']
    - ['Tazas vendidas', '50']
    - ['Costo por taza', '4']
    - ['Alquiler del puesto', '120']
    - ['Ingresos', '620']
    - ['Costos', '320']
    - ['Ganancia', '300']
  desde: A1
  pestana: Puesto
  mostrar: A1:B7
  seleccionar: B1
descripcion: La hoja Puesto con 12.4 en B1. Los ingresos son 620, los costos 320 y la ganancia 300.
```

Con 50 tazas, tienes que cobrar 12.4 por cada una. Se comprueba rápido: 12.4 × 50 = 620, y 620 − 320 = 300.

En el cuadro, Aceptar deja el 12.4 escrito en B1 y Cancelar (Cancel) devuelve el 10. Pulsa Cancelar: solo querías saberlo.

## Comprueba

Ahora no quieres subir el precio, que sigue en 10. Pides que B7 valga 200 cambiando B2, y Excel escribe 53.33 en las tazas, con más decimales detrás. ¿Cuántas tienes que vender?

Si lo haces en tu hoja, cierra el cuadro con Cancelar.

### Respuesta

Tienes que vender 54. Con 53 ganas 198 y no llegas; con 54 ganas 204. Buscar objetivo no sabe que las tazas se venden enteras. Eso lo decides tú.

## Error frecuente

Escribir 300 directamente en B7. La hoja dice «Ganancia 300» y parece que ya está. Pero el precio sigue en 10, y si lo cambias, B7 no se mueve.

La causa: al escribir el 300 borraste la fórmula. Excel ya no calcula la ganancia, solo guarda un número. Escribe otra vez `=B5-B6` en B7 y pide el 300 con Buscar objetivo.

## Nota

A veces no hay solución. El cuadro dice entonces que puede no haberla encontrado, y los dos números quedan lejos. Pulsa Cancelar y revisa si la fórmula depende de la celda que cambias. Una diferencia mínima, como 299.9998, no es un fallo: Excel deja de probar cuando está muy cerca.

## Para recordar

Si no sabes si mover el precio o las tazas, haz dos búsquedas, una con cada celda, y cancela la primera antes de empezar la segunda. Después elige la respuesta que te parezca más fácil de cumplir.

## Ejercicio

En la hoja Clase cobras 15 a cada alumno, gastas 5 por alumno en ingredientes y pagas 90 por el local. La ganancia está en B5 y los alumnos, en B2:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: feria.xlsx - Excel
  barra-de-formulas: '=B1*B2-(B3*B2+B4)'
  pestanas: ['Puesto', 'Clase']
hoja:
  datos:
    - ['Precio por alumno', '15']
    - ['Alumnos', '12']
    - ['Ingredientes', '5']
    - ['Local', '90']
    - ['Ganancia', '30']
  desde: A1
  pestana: Clase
  mostrar: A1:B5
  seleccionar: B5
descripcion: La hoja Clase. Precio por alumno 15, alumnos 12, ingredientes 5, local 90 y ganancia 30. B5 está seleccionada y su fórmula es =B1*B2-(B3*B2+B4).
```

1. Quieres saber cuántos alumnos necesitas para no ganar ni perder. ¿Qué escribes en los tres campos?
2. ¿Qué número encontrará Excel? Calcúlalo antes a mano.
3. ¿Y cuántos alumnos necesitas para ganar 75?

### Solución

1. Definir la celda: B5. Con el valor: 0. Cambiando la celda: B2.
2. 9 alumnos. Cada uno deja 10 (15 − 5), y 90 ÷ 10 = 9.
3. Excel encuentra 16.5, porque 90 + 75 = 165 y 165 ÷ 10 = 16.5. Necesitas 17, y ganarás 80.

Cierra las dos búsquedas con Cancelar, para que B2 siga en 12.
