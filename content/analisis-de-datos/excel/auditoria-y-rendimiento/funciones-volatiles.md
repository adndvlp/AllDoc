---
titulo: Funciones volátiles
orden: 55
busqueda: [volatile functions, RANDBETWEEN, ALEATORIO.ENTRE, RAND, ALEATORIO, sorteo, cambia solo]
ensena: funcion-volatil
terminos: [función volátil, funciones volátiles, RANDBETWEEN, ALEATORIO.ENTRE, RAND, ALEATORIO]
requiere: [analisis-de-datos/excel/auditoria-y-rendimiento/calculo-automatico-y-manual, analisis-de-datos/excel/edicion-y-pegado/pegado-especial, analisis-de-datos/excel/fechas-y-horas/today-y-now, analisis-de-datos/excel/formulas-reutilizables-y-matrices/offset-e-indirect]
referencia: https://learn.microsoft.com/es-es/office/vba/excel/concepts/excel-performance/excel-improving-calculation-performance
---

## Qué aprenderás

A saber qué funciones se calculan de nuevo con cualquier cambio, y a fijar su resultado.

## Para qué sirve

El taller sortea una revisión gratis entre cuatro clientes. Pides a Excel un número al azar y sale el 3, Eva. Escribes su nombre en otra celda para no olvidarlo y el número cambia a 1.

## Idea intuitiva

Hay un dado sobre una mesa que tiembla con cualquier toque:

```datos
tablas:
  - nombre: 'la mesa'
    columnas: ['qué pasa', 'el dado dice']
    filas: [['lo lanzas', '3'], ['Ana deja un vaso', '1'], ['Leo se apoya', '4']]
descripcion: Lo que pasa en la mesa. Lanzas el dado y dice 3. Ana deja un vaso y dice 1. Leo se apoya y dice 4.
```

Nadie volvió a lanzar el dado. Alguien tocó la mesa y eso bastó. Si quieres conservar el 3, anótalo en un papel.

## Definición precisa

Con cálculo automático, Excel solo vuelve a calcular las fórmulas que dependen de lo que cambiaste. Una **función volátil** (volatile function) es la excepción: se calcula otra vez en cada cambio, aunque ese cambio no tenga que ver con ella. Y con ella, todas las fórmulas que la usan.

Son volátiles, entre otras:

- **RANDBETWEEN** (ALEATORIO.ENTRE), que da un número entero al azar entre dos límites, y RAND (ALEATORIO), que da un decimal al azar entre 0 y 1.
- TODAY (HOY) y NOW (AHORA), la fecha y la hora.
- OFFSET (DESREF) e INDIRECT (INDIRECTO), que buscan una celda por su posición o por su dirección.

La mayoría de las funciones no lo son. SUM, IF, XLOOKUP o INDEX esperan a que cambien sus datos.

## Ejemplo [1] · Hacer un sorteo y fijar el resultado

1. Abre taller.xlsx, añade una hoja con el botón + (Nueva hoja) y llámala Sorteo. Escribe esta lista empezando en A1.

```datos
tablas:
  - nombre: 'Sorteo'
    columnas: ['número', 'cliente']
    filas: [['1', 'Ana'], ['2', 'Luis'], ['3', 'Eva'], ['4', 'Leo']]
descripcion: Los cuatro clientes del sorteo. 1, Ana. 2, Luis. 3, Eva. 4, Leo.
```

2. En D1 escribe gana y en D2, esta fórmula. Pulsa Entrar. El 1 y el 4 son los límites: el número más bajo y el más alto que pueden salir.

```excel
=RANDBETWEEN(1,4)
```

3. Mira qué número sale. Después escribe listo en D4 y pulsa Entrar, sin dejar de mirar D2. El número cambia. Si sale el mismo, escribe otra palabra en D4: con cuatro números, a veces se repite.
4. Ahora fija el resultado. Selecciona D2 y pulsa Ctrl+C.
5. Sin moverte de D2, en la pestaña Inicio (Home), abre la flecha ▾ de Pegar (Paste) y elige Valores (Values). En Excel son iconos, y el nombre aparece al pasar el ratón por encima.

```interfaz
app: excel-menu
resaltar: lista
valores:
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos']
  boton: 'Pegar ▾'
  lista: ['Pegar', 'Valores', 'Formatos', '…', 'Pegado especial…']
elegir: {cinta: 'Inicio', lista: 'Valores'}
descripcion: La pestaña Inicio elegida. Debajo, el botón Pegar con su lista abierta, con el nombre de cada icono. Valores está elegido.
```

6. Pulsa Esc para quitar el borde que parpadea.

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: taller.xlsx - Excel
  barra-de-formulas: '2'
  pestanas: ['Factura', 'Piezas', 'Sorteo']
hoja:
  datos:
    - ['número', 'cliente', '', 'gana']
    - ['1', 'Ana', '', '2']
    - ['2', 'Luis', '', '']
    - ['3', 'Eva', '', 'listo']
    - ['4', 'Leo', '', '']
  desde: A1
  pestana: Sorteo
  mostrar: A1:D5
  seleccionar: D2
descripcion: La hoja Sorteo. Los clientes son 1 Ana, 2 Luis, 3 Eva y 4 Leo. D2 está seleccionada y muestra 2. La barra de fórmulas dice 2, sin fórmula. En D4 dice listo.
```

Aquí quedó un 2: ganó Luis. A ti puede salirte otro número. Lo importante está en la barra de fórmulas: ya no dice RANDBETWEEN, dice un número. Escribe lo que quieras en la hoja y no se moverá.

Borra la palabra de D4 y guarda el libro.

## Comprueba

Imagina que todavía no fijaste el sorteo y que E2 contiene `=INDEX(B2:B5,D2)`, que da el nombre que está en esa posición de la lista. INDEX no es volátil. ¿Puede cambiar E2 cuando escribes algo en otra celda?

### Respuesta

Sí. E2 usa D2, y D2 se calcula de nuevo con cada cambio. Si sale otro número, E2 muestra otro nombre. INDEX no es volátil, pero depende de una celda con una función que sí lo es.

## Error frecuente

Guardar el libro con la fórmula y dar el sorteo por hecho. Al día siguiente lo abres delante de los clientes y puede ganar otra persona.

La causa: al abrir el libro, Excel vuelve a calcular las funciones volátiles. Guardar conserva la fórmula, no el número que salió. Pega los valores antes de anunciar nada.

## Nota

En un libro grande, miles de fórmulas con OFFSET o INDIRECT hacen lento cada cambio, porque Excel las repite todas. Para leer una posición de una lista, INDEX da lo mismo y solo se calcula cuando cambian sus datos.

## Para recordar

Antes de anunciar o imprimir un número al azar, pega su valor.

Volver a calcular no siempre es cambiar.

## Ejercicio

Una hoja tiene estas cinco fórmulas. Escribes tu nombre en Z1, una celda que ninguna usa. Hazlo en papel.

```datos
tablas:
  - nombre: 'la hoja'
    columnas: ['celda', 'contiene']
    filas: [['F1', '=SUM(D2:D5)'], ['F2', '=NOW()'], ['F3', '=INDIRECT("D8")'], ['F4', '=F2+1'], ['F5', '=INDEX(D2:D5,2)']]
descripcion: F1 contiene =SUM(D2:D5). F2, =NOW(). F3, =INDIRECT("D8"). F4, =F2+1. F5, =INDEX(D2:D5,2).
```

1. ¿Qué fórmulas vuelve a calcular Excel?
2. De esas, ¿cuáles pueden mostrar algo distinto?
3. ¿Qué cambia si copias F2 y pegas su valor encima?

### Solución

1. F2 y F3, porque sus funciones son volátiles, y F4, porque usa F2.
2. F2 y F4, si ya pasó un minuto. F3 lee D8, que no ha cambiado, y muestra lo mismo.
3. F2 queda con la hora de ese momento, sin fórmula. F4 ya no depende de una función volátil, y las dos dejan de moverse.
