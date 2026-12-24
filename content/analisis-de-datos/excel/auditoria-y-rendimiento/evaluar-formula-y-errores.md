---
titulo: Evaluar fórmula
orden: 30
busqueda: [evaluate formula, error checking, paso a paso, depurar una fórmula]
ensena: evaluar-formula
terminos: [Evaluar fórmula]
requiere: [analisis-de-datos/excel/auditoria-y-rendimiento/definicion, analisis-de-datos/excel/formulas-y-operadores/precedencia-y-parentesis, analisis-de-datos/excel/funciones-logicas/if]
referencia: https://support.microsoft.com/es-es/office/evaluar-una-f%C3%B3rmula-anidada-paso-a-paso-59a201ae-d1dc-4b15-8586-a70aa409b8a7
---

## Qué aprenderás

A ver cómo Excel resuelve una fórmula, parte por parte, para encontrar dónde se equivoca.

## Para qué sirve

El taller te deja pagar hoy la mitad de los 154. Escribes una fórmula con la suma, el impuesto y un 2 para dividir. Te da 147, casi todo. No hay ningún aviso de error. ¿Qué parte está mal?

## Idea intuitiva

En un video, un mago hace desaparecer una moneda. A velocidad normal no ves cómo. Lo pasas imagen por imagen:

```datos
tablas:
  - nombre: 'el video'
    columnas: ['imagen', 'la moneda']
    filas: [['1', 'en la mano izquierda'], ['2', 'en la mano izquierda'], ['3', 'entra en la manga'], ['4', 'no se ve']]
    resaltar: {filas: [3]}
descripcion: El video imagen por imagen. En la 1 y en la 2, la moneda está en la mano izquierda. En la 3, resaltada, entra en la manga. En la 4 no se ve.
```

El truco está en la imagen 3. Con una fórmula pasa igual: miras cada paso hasta ver el que no esperabas.

## Definición precisa

**Evaluar fórmula** (Evaluate Formula) abre un cuadro que resuelve la fórmula de la celda seleccionada por partes, en el mismo orden en que lo hace Excel.

- La parte **subrayada** es la siguiente que va a calcular.
- Al pulsar el botón Evaluar (Evaluate), el resultado ocupa el lugar de esa parte.

El cuadro solo mira. No cambia la fórmula ni la celda, y trabaja con una celda cada vez.

Está en la pestaña Fórmulas (Formulas), en el bloque Auditoría de fórmulas (Formula Auditing).

## Ejemplo [1] · Encontrar el paso que falla

1. Abre taller.xlsx en la hoja Factura. En A9 escribe mitad y en D9, esta fórmula. Pulsa Entrar: D9 muestra 147.

```excel
=D6+D7/2
```

2. Vuelve a seleccionar D9 y pulsa Evaluar fórmula, en la pestaña Fórmulas. El cuadro muestra la fórmula con D6 subrayada.
3. Pulsa Evaluar dos veces y párate a leer.

### Resultado

```interfaz
app: excel-evaluar-formula
resaltar: evaluacion
valores:
  referencia: 'Factura!$D$9'
  evaluacion: ['140+', '14/2']
  botones: ['Evaluar', 'Paso a paso para entrar', 'Paso a paso para salir', 'Cerrar']
elegir: {evaluacion: '14/2'}
descripcion: El cuadro Evaluar fórmula después de pulsar Evaluar dos veces. La referencia es Factura!$D$9. En la evaluación se lee 140+14/2, y la parte subrayada es 14/2.
```

Lo que va a hacer ahora es 14/2: partir en dos solo el impuesto. Ese es el paso que falla. Tú querías partir la suma de los dos.

Estos son todos los pasos:

```datos
tablas:
  - nombre: 'D9 paso a paso'
    columnas: ['pulsaciones', 'se lee']
    filas: [['0', 'D6+D7/2'], ['1', '140+D7/2'], ['2', '140+14/2'], ['3', '140+7'], ['4', '147']]
    resaltar: {filas: [3]}
descripcion: Lo que muestra el cuadro. Sin pulsar, D6+D7/2. Con una pulsación, 140+D7/2. Con dos, resaltada, 140+14/2. Con tres, 140+7. Con cuatro, 147.
```

La división va antes que la suma. Hacen falta paréntesis para que se sume primero.

Cierra el cuadro con el botón Cerrar (Close). En D9 escribe `=(D6+D7)/2` y pulsa Entrar. Muestra 77, la mitad de 154. Guarda el libro.

## Comprueba

Con `=(D6+D7)/2`, Excel ya cambió D6 y D7 por sus valores. ¿Qué parte calcula después, `140+14` o `14/2`? ¿Qué queda por hacer?

### Respuesta

`140+14`, porque está entre paréntesis. Da 154. Solo queda 154/2, que es 77.

## Error frecuente

Ver un error dentro del cuadro y ponerse a buscar un fallo que no existe. Supón que otra celda tiene `=IF(D6>100,D6*0.9,D6)`, un descuento para sumas de más de 100, y muestra 126, lo correcto. Al evaluarla puede aparecer `#N/A` en el lugar de la última parte.

La causa: como la condición se cumple, Excel no necesita esa última parte y no la calcula. Mira el resultado final. Si es bueno, ese `#N/A` no significa nada.

## Nota

Si tu versión de Excel no tiene este botón, haz lo mismo a mano: escribe cada parte en una celda vacía. `=D7/2` da 7, y ahí ves lo que se está dividiendo.

## Para recordar

Antes de cada pulsación, di en voz alta qué número esperas. El fallo está en el primero que no coincide.

## Ejercicio

El taller descuenta el 10% si el total pasa de 150. Tu total es 154 y escribes `=IF(D6>150,D8*0.9,D8)`. La celda muestra 154, sin descuento. Al evaluarla ves, entre otros, estos pasos. Hazlo en papel.

```datos
tablas:
  - nombre: 'el descuento, paso a paso'
    columnas: ['paso', 'se lee']
    filas: [['1', 'IF(D6>150,D8*0.9,D8)'], ['2', 'IF(140>150,D8*0.9,D8)'], ['3', 'IF(FALSE,D8*0.9,D8)'], ['4', '154']]
descripcion: Los pasos de la fórmula. 1, IF(D6>150,D8*0.9,D8). 2, IF(140>150,D8*0.9,D8). 3, IF(FALSE,D8*0.9,D8). 4, 154.
```

1. ¿En qué paso se ve un número que no esperabas?
2. ¿Cuál es el fallo?
3. Escribe la fórmula correcta. ¿Cuánto da?

### Solución

1. En el 2. Dice 140, y tu total es 154.
2. La condición compara D6, la suma sin impuesto, en vez de D8, el total.
3. `=IF(D8>150,D8*0.9,D8)`. 154 es más que 150, así que da 154 × 0.9 = 138.6.
