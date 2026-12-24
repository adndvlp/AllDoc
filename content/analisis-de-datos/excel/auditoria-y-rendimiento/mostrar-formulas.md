---
titulo: Mostrar fórmulas
orden: 15
busqueda: [show formulas, FORMULATEXT, FORMULATEXTO, ver las fórmulas, salen las fórmulas en vez de los resultados]
ensena: mostrar-formulas
terminos: [Mostrar fórmulas, FORMULATEXT, FORMULATEXTO]
requiere: [analisis-de-datos/excel/auditoria-y-rendimiento/definicion, analisis-de-datos/excel/metricas-de-negocio/porcentaje-y-ratio]
referencia: https://support.microsoft.com/es-es/office/mostrar-u-ocultar-f%C3%B3rmulas-f7f5ab4e-bf24-4efc-8fc9-0c1b77a5356f
---

## Qué aprenderás

A ver todas las fórmulas de una hoja a la vez, cada una en su celda.

## Para qué sirve

En la factura del taller hiciste clic en siete celdas para leer la barra de fórmulas. En una hoja con 200 importes tardarías mucho, y es fácil saltarse justo la que está mal.

## Idea intuitiva

Tres personas traen un flan a una fiesta. Los tres se ven iguales. Pides que cada una ponga su receta al lado:

```datos
tablas:
  - nombre: 'los flanes'
    columnas: ['quién', 'se ve', 'receta']
    filas: [['Ana', 'flan', 'leche, huevo, azúcar'], ['Leo', 'flan', 'leche, huevo, sal'], ['Eva', 'flan', 'leche, huevo, azúcar']]
    resaltar: {celdas: [[2, receta]]}
descripcion: 'Los tres flanes se ven iguales. Receta de Ana: leche, huevo y azúcar. Receta de Leo, resaltada: leche, huevo y sal. Receta de Eva: leche, huevo y azúcar.'
```

Con las recetas juntas no hace falta probarlos. La de Leo no se parece a las otras.

## Definición precisa

**Mostrar fórmulas** (Show Formulas) es un botón que cambia lo que se ve en la hoja. Cada celda deja de mostrar su resultado y muestra lo que guarda: la fórmula, o el número tal como está guardado, sin su formato. Por eso un 10% se ve como 0.1.

Solo cambia la vista. Los datos y los resultados siguen ahí. Al pulsar el botón otra vez, vuelven los resultados.

Está en la pestaña Fórmulas (Formulas) de la cinta. Allí los botones van reunidos en bloques, y debajo de cada bloque está su nombre. El de este botón se llama Auditoría de fórmulas (Formula Auditing).

## Ejemplo [1] · Encontrar un número escondido

Alguien cambió el impuesto sin avisar. Vas a hacer tú ese cambio, para practicar.

1. Abre taller.xlsx (Archivo > Abrir; en inglés, File > Open). En D7 de la hoja Factura escribe `=D6*5%` y pulsa Entrar. D7 muestra 7 y el total baja a 147. Nada en la hoja dice por qué.
2. Vuelve a seleccionar D7. En la pestaña Fórmulas, pulsa el botón Mostrar fórmulas.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: taller.xlsx - Excel
  barra-de-formulas: '=D6*5%'
  pestanas: ['Factura']
hoja:
  datos:
    - ['trabajo', 'horas', 'precio', 'importe']
    - ['frenos', '2', '20', '=B2*C2']
    - ['ruedas', '1', '20', '=B3*C3']
    - ['pintura', '3', '20', '=B4*C4']
    - ['cadena', '1', '20', '=B5*C5']
    - ['suma', '', '', '=SUM(D2:D5)']
    - ['impuesto', '0.1', '', '=D6*5%']
    - ['total', '', '', '=D6+D7']
  desde: A1
  pestana: Factura
  mostrar: A1:D8
  seleccionar: D7
descripcion: La hoja Factura con las fórmulas a la vista. En la columna D se leen =B2*C2, =B3*C3, =B4*C4, =B5*C5, =SUM(D2:D5), =D6*5% y =D6+D7. En B7 se lee 0.1 en vez de 10%. D7 está seleccionada.
```

Lee la columna D de arriba abajo:

- De D2 a D5 todas hacen lo mismo, cada una con su fila.
- D6 suma las cuatro.
- D7 no nombra B7, la celda del impuesto. Alguien escribió 5% dentro de la fórmula. B7 dice 10% y no lo usa nadie.

Arréglalo: en D7 escribe `=D6*B7` y pulsa Entrar. Después pulsa Mostrar fórmulas otra vez, para volver a los resultados. D7 muestra 14 y el total es 154. Guarda el libro.

## Comprueba

Esta columna calcula unidades por precio, de la fila 2 a la 5. ¿Qué dos celdas revisarías y por qué?

```datos
tablas:
  - nombre: 'importes, a la vista'
    columnas: ['celda', 'se lee']
    filas: [['D2', '=B2*C2'], ['D3', '=B3*C3'], ['D4', '75'], ['D5', '=B5*C4']]
descripcion: Lo que se lee en cada celda. D2, =B2*C2. D3, =B3*C3. D4, 75. D5, =B5*C4.
```

### Respuesta

D4, porque tiene un número escrito a mano donde las demás tienen una fórmula. D5, porque multiplica las unidades de la fila 5 por el precio de la fila 4. Las que siguen el patrón son D2 y D3.

## Error frecuente

Creer que la hoja se estropeó. Abres un libro y en todas las celdas salen fórmulas en vez de resultados. No falta nada: alguien lo guardó con esta vista puesta. Pulsa Mostrar fórmulas y vuelven los números.

Si le pasa a una sola celda, la causa suele ser otra: tenía el formato Texto cuando escribiste la fórmula, y Excel la guardó como letras. Elige el formato normal (General, en la lista de formatos de número) y escribe la fórmula de nuevo.

## Nota

Para dejar la fórmula de una sola celda a la vista, al lado de su resultado, usa FORMULATEXT (FORMULATEXTO). En una celda vacía, `=FORMULATEXT(D6)` muestra `=SUM(D2:D5)` como texto. Si la celda no tiene fórmula, da el error `#N/A`. Si lo pruebas en la factura, borra después esa celda.

## Para recordar

Busca la celda que no se parece a sus vecinas.

Un número metido dentro de una fórmula no se ve en la hoja, y nadie se acuerda de cambiarlo.

## Ejercicio

Eva calculó la comida de una fiesta para 12 personas. Pulsaste Mostrar fórmulas y ves esto. Hazlo en papel.

```datos
tablas:
  - nombre: 'fiesta, desde A1'
    columnas: ['plato', 'precio', 'personas']
    filas: [['pasta', '3', '12'], ['fruta', '2', '12'], ['postre', '4', '12'], ['suma', '…', '…']]
  - nombre: 'totales, columna D'
    columnas: ['celda', 'fórmula']
    filas: [['D2', '=B2*C2'], ['D3', '=B3*C3'], ['D4', '=B4*12'], ['D5', '=SUM(D2:D4)']]
descripcion: 'La hoja de la fiesta, con los títulos en la fila 1. Pasta, en la fila 2: precio 3 y 12 personas. Fruta, en la fila 3: precio 2 y 12 personas. Postre, en la fila 4: precio 4 y 12 personas. Suma, en la fila 5. Las fórmulas de la columna D: D2 es =B2*C2, D3 es =B3*C3, D4 es =B4*12 y D5 es =SUM(D2:D4).'
```

1. ¿Qué fórmula tiene un número escondido? ¿Está mal el total de hoy?
2. Al final van 15 personas. Eva escribe 15 en C2, C3 y C4. ¿Qué muestra cada total?
3. ¿Cuánto dinero le faltará si compra con esa hoja? ¿Cómo se corrige?

### Solución

1. La del postre, D4. Hoy está bien, porque 4 × 12 = 48. Por eso nadie lo nota.
2. Pasta 45, fruta 30 y postre 48. El postre no se movió. La suma dice 123.
3. El postre para 15 cuesta 60, y la suma correcta es 135. Le faltarán 12. Se corrige con `=B4*C4`.
