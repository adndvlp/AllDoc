---
titulo: Solver
orden: 50
busqueda: [solver, optimización lineal, maximizar, minimizar, restricciones, programación lineal]
ensena: solver
terminos: [Solver, Parámetros de Solver]
requiere: [analisis-de-datos/excel/analisis-de-escenarios/definicion, analisis-de-datos/excel/analisis-de-escenarios/goal-seek, analisis-de-datos/excel/pronosticos-y-analisis-estadistico/analysis-toolpak-y-regresion]
referencia: https://support.microsoft.com/es-es/office/definir-y-resolver-un-problema-con-solver-5d1a388f-079d-43ac-a7eb-f63e45925040
---

## Qué aprenderás

A pedirle a Excel la mejor combinación posible cuando el tiempo o el material tienen un límite.

## Para qué sirve

Para la feria siguiente harás tazas y platos. Una taza te deja 6: la vendes a 10 y hacerla cuesta 4. Un plato te deja 10. Parece fácil: solo platos. Pero cada plato lleva el doble de tiempo, y este mes tienes 40 horas y 30 kilos de barro. ¿Cuántas piezas haces de cada clase?

Aquí la ganancia no descuenta el alquiler del puesto, porque lo pagas igual hagas lo que hagas.

## Idea intuitiva

Preparas la maleta para un viaje en avión. Hay un límite de peso y otro de espacio. No metes solo lo que más te gusta: buscas la mezcla que más te sirve sin pasarte de ninguno de los dos.

Con las tazas y los platos pasa lo mismo. Una taza lleva 1 hora y 1 kilo; un plato, 2 horas y 1 kilo. Pruebas a mano tres combinaciones que caben en los límites:

```datos
tablas:
  - nombre: 'probar a mano'
    columnas: ['tazas', 'platos', 'ganancia']
    filas: [[30, 0, 180], [0, 20, 200], [10, 15, 210]]
descripcion: Tres combinaciones. 30 tazas y ningún plato dejan 180. Ninguna taza y 20 platos dejan 200. 10 tazas y 15 platos dejan 210.
```

Aquí mezclar deja más que hacer una sola cosa. ¿Habrá otra mezcla todavía mejor?

## Definición precisa

**Solver** es un complemento (add-in) que cambia varias celdas hasta que una fórmula da el valor más alto, o el más bajo, sin pasarse de unos límites. Se le dan tres cosas:

- El objetivo (Objective): la celda con la fórmula que quieres subir o bajar.
- Las celdas de variables (Variable Cells): las que Solver puede cambiar.
- Las restricciones (Constraints): los límites, escritos como comparaciones. Por ejemplo, horas usadas `<=` horas que tienes.

No es lo mismo que Buscar objetivo. Aquel cambia una celda y se detiene en el número que le pides. Solver cambia varias y busca el mejor número que permiten los límites.

## Ejemplo [1] · Maximizar la ganancia

1. Activa Solver. Solo hace falta la primera vez. El camino es el de la ficha «Herramientas para análisis» (Archivo > Opciones > Complementos y, abajo, Administrar: Complementos de Excel > Ir). Marca Solver (Solver Add-in) y pulsa Aceptar (OK):

```interfaz
app: excel-complementos
resaltar: complementos
valores:
  complementos: ['☑ Herramientas para análisis', '☑ Solver']
  botones: ['Aceptar', 'Cancelar']
elegir: {botones: 'Aceptar'}
descripcion: El cuadro Complementos, con la lista recortada. Están marcados Herramientas para análisis y Solver. Abajo está elegido Aceptar.
```

2. En feria.xlsx, añade una hoja con el botón + (Nueva hoja) y llámala Taller. Escribe esta tabla. En la fila Total, de momento, solo el nombre:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: feria.xlsx - Excel
  barra-de-formulas: '0'
  pestanas: ['Puesto', 'Clase', 'Taller']
hoja:
  datos:
    - ['', 'Piezas', 'Horas', 'Kilos', 'Deja']
    - ['Tazas', '0', '1', '1', '6']
    - ['Platos', '0', '2', '1', '10']
    - ['Total', '', '', '', '']
    - ['Límite', '', '40', '30', '']
  desde: A1
  pestana: Taller
  mostrar: A1:E5
  seleccionar: B2
descripcion: 'La hoja Taller. La fila 1 tiene los encabezados Piezas, Horas, Kilos y Deja, de B1 a E1. Tazas: 0, 1, 1 y 6. Platos: 0, 2, 1 y 10. En la fila 4 solo está escrito Total. En la fila 5, Límite: 40 horas y 30 kilos.'
```

En B2 y B3 irá la respuesta: cuántas piezas haces de cada clase. Empieza con cero. Las columnas C, D y E dicen lo que lleva una sola pieza y lo que te deja.

3. Escribe los totales en la fila 4. Cada uno multiplica las piezas por su columna y suma:

- En C4, las horas: `=B2*C2+B3*C3`
- En D4, los kilos: `=B2*D2+B3*D3`
- En E4, la ganancia: `=B2*E2+B3*E3`

Los tres dan 0, porque aún no haces ninguna pieza.

4. En la pestaña Datos (Data), a la derecha, pulsa Solver. Se abre el cuadro que verás completo en el paso 6. Rellena sus tres primeros campos:

- Establecer objetivo (Set Objective): escribe E4.
- Para (To): marca Máx (Max), porque quieres la ganancia más alta. Mín (Min) buscaría la más baja y Valor de (Value Of), un número concreto.
- Cambiando las celdas de variables (By Changing Variable Cells): escribe B2:B3.

5. Para cada límite, pulsa Agregar (Add). El primero dice que las horas usadas no pasen de las que tienes:

```interfaz
app: excel-agregar-restriccion
resaltar: [referencia, relacion, restriccion]
valores:
  referencia: 'C4'
  relacion: '<= ▾'
  restriccion: 'C5'
descripcion: El cuadro Agregar restricción. A la izquierda, la referencia de celda es C4. En el centro, la relación es menor o igual que. A la derecha, la restricción es C5.
```

Pulsa Agregar, dentro de este cuadro, para escribir el segundo: D4 `<=` D5, los kilos. Pulsa Agregar otra vez. El tercero dice que las piezas sean enteras: B2:B3 y, en la lista del centro, int (integer, entero). Excel escribe entero a la derecha. Ahora pulsa Aceptar.

6. Deja marcada la casilla Convertir variables sin restricciones en no negativas (Make Unconstrained Variables Non-Negative). Así no saldrá una cantidad menor que cero, como -5 tazas. En Método de resolución (Select a Solving Method) elige Simplex LP. Es el adecuado cuando las fórmulas solo suman cantidades multiplicadas por números fijos, como estas. El cuadro queda así:

```interfaz
app: excel-solver
resaltar: [objetivo, para, variables, restricciones, metodo]
valores:
  objetivo: '$E$4'
  variables: '$B$2:$B$3'
  restricciones: ['$B$2:$B$3 = entero', '$C$4 <= $C$5', '$D$4 <= $D$5']
  no-negativas: '☑ Convertir variables sin restricciones en no negativas'
  metodo: 'Simplex LP'
  botones: ['Resolver', 'Cerrar']
elegir: {botones: 'Resolver'}
descripcion: 'El cuadro de Solver. Establecer objetivo: $E$4. Para: está marcado Máx. Cambiando las celdas de variables: $B$2:$B$3. Hay tres restricciones: $B$2:$B$3 entero, $C$4 menor o igual que $C$5 y $D$4 menor o igual que $D$5. Está marcada la casilla de no negativas. El método es Simplex LP. Abajo está elegido Resolver.'
```

7. Pulsa Resolver (Solve). Solver contesta. Deja marcado Conservar solución de Solver (Keep Solver Solution) y pulsa Aceptar:

```interfaz
app: excel-resultados-de-solver
resaltar: [mensaje, opciones]
valores:
  mensaje: 'Solver encontró una solución. Se cumplen todas las restricciones…'
descripcion: El cuadro Resultados de Solver. Dice que encontró una solución y que se cumplen todas las restricciones. Está marcado Conservar solución de Solver.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: feria.xlsx - Excel
  barra-de-formulas: '=B2*E2+B3*E3'
  pestanas: ['Puesto', 'Clase', 'Taller']
hoja:
  datos:
    - ['', 'Piezas', 'Horas', 'Kilos', 'Deja']
    - ['Tazas', '20', '1', '1', '6']
    - ['Platos', '10', '2', '1', '10']
    - ['Total', '', '40', '30', '220']
    - ['Límite', '', '40', '30', '']
  desde: A1
  pestana: Taller
  mostrar: A1:E5
  seleccionar: E4
descripcion: 'La hoja Taller resuelta. Tazas, 20. Platos, 10. En la fila Total: 40 horas, 30 kilos y una ganancia de 220. E4 está seleccionada y su fórmula es =B2*E2+B3*E3.'
```

20 tazas y 10 platos dejan 220, más que cualquiera de tus tres intentos. Se gastan justo las 40 horas y los 30 kilos.

## Comprueba

Imagina, sin tocar la hoja, que el mes que viene tienes 60 horas y los mismos 30 kilos. Al escribir 60 en C5, la ganancia sigue en 220. ¿Por qué no cambia? ¿Qué falta?

### Respuesta

Porque el 20 y el 10 son números que Solver dejó escritos, no fórmulas. Hay que abrir Solver otra vez y pulsar Resolver. El cuadro recuerda lo que rellenaste. Con 60 horas la respuesta es 0 tazas y 30 platos, que dejan 300: ahora el tiempo alcanza justo para que las 30 piezas sean platos.

## Error frecuente

Olvidar un límite. No escribes el de los kilos y Solver responde, sin ninguna queja, 40 tazas y 0 platos, con una ganancia de 240. Parece mejor que 220, pero D4 dice 40 kilos y solo tienes 30.

La causa: Solver solo respeta lo que está en la lista de restricciones. No mira por su cuenta la fila Límite de tu hoja. Abre Solver, agrega D4 `<=` D5 y resuelve de nuevo.

## Para recordar

Antes de confiar en la respuesta, compara la fila Total con la fila Límite: si algo se pasa, falta una restricción. Después busca tú una combinación que quepa y deje más. Si la encuentras, hay algo mal escrito en el cuadro.

## Ejercicio

Das clases de guitarra y tienes 12 horas a la semana. Una clase individual lleva 1 hora y te deja 12. Una clase en grupo lleva 2 horas y te deja 40, pero la sala grande solo está libre para 4 grupos.

1. Piensa en una hoja como la de Taller. ¿Qué calcularía la celda del objetivo? ¿Qué dos cantidades cambiaría Solver?
2. Escribe las restricciones.
3. Encuentra la mejor combinación a mano. Piensa cuánto deja cada hora.

### Solución

1. El objetivo calcularía lo que ganas en total, y marcarías Máx. Solver cambiaría cuántas clases individuales y cuántas en grupo das.
2. Las horas usadas `<=` 12, los grupos `<=` 4 y las dos cantidades, enteras.
3. Una hora en grupo deja 20 (40 ÷ 2) y una individual, 12. Conviene hacer todos los grupos que se pueda: 4, que ocupan 8 horas y dejan 160. En las 4 horas que quedan caben 4 clases individuales, que dejan 48. En total, 208.
