---
titulo: Administrador de escenarios
orden: 30
busqueda: [administrador de escenarios, base, pesimista, optimista, scenario manager, resumen de escenarios]
ensena: administrador-de-escenarios
terminos: [Administrador de escenarios, Scenario Manager]
anticipa: [tabla-de-datos]
requiere: [analisis-de-datos/excel/analisis-de-escenarios/definicion, analisis-de-datos/excel/libro-hojas-y-celdas/rangos-y-seleccion]
referencia: https://support.microsoft.com/es-es/office/cambiar-entre-varios-conjuntos-de-valores-mediante-escenarios-2068afb1-ecdf-4956-9822-19ec479f55a2
---

## Qué aprenderás

A guardar varios escenarios con nombre, pasar de uno a otro con un botón y verlos juntos.

## Para qué sirve

Tienes tres planes para la feria. En un día normal vendes a 10. Si hace sol, vendrá más gente y subirás el precio. Si llueve, lo bajarás para vender algo. Para ver cada plan vuelves a escribir el precio y las tazas, y al llegar al tercero ya no recuerdas los números del primero.

## Idea intuitiva

En algunos autos el asiento tiene memoria. El botón 1 guarda tu posición y el 2, la de otra persona. Pulsas uno y el asiento se coloca entero: altura, distancia y respaldo a la vez. La posición que tenía antes se pierde, salvo que esté guardada en otro botón.

Tus tres planes serían tres botones. Base es el día normal:

```datos
tablas:
  - nombre: 'tres días posibles'
    columnas: ['escenario', 'precio', 'tazas']
    filas: [['Base', 10, 50], ['Sol', 12, 70], ['Lluvia', 8, 25]]
descripcion: 'Tres escenarios con su precio y sus tazas. Base, el día normal: 10 y 50. Sol: 12 y 70. Lluvia: 8 y 25.'
```

## Definición precisa

El **Administrador de escenarios** (Scenario Manager) guarda en una hoja escenarios con nombre. De cada uno guarda dos cosas:

- Las celdas cambiantes (Changing cells): las celdas de los supuestos, hasta 32.
- Un valor para cada una de esas celdas.

El botón Mostrar (Show) escribe esos valores en sus celdas, encima de lo que haya, y las fórmulas se recalculan. El botón Resumen (Summary) crea una hoja que los compara.

La lista pertenece a la hoja en la que estás. Otra hoja del libro tiene la suya.

## Ejemplo [1] · Comparar tres escenarios

1. Abre feria.xlsx en la hoja Puesto. El precio es 10 y las tazas, 50. Haz clic en B1 y, sin soltar, baja hasta B2. Así seleccionas B1:B2, las dos celdas que cambian:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: feria.xlsx - Excel
  barra-de-formulas: '10'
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
  seleccionar: B1:B2
descripcion: La hoja Puesto. Precio 10, tazas 50, costo 4, alquiler 120, ingresos 500, costos 320 y ganancia 180. Están seleccionadas B1 y B2.
```

2. En la pestaña Datos (Data), pulsa Análisis de hipótesis (What-If Analysis) y elige Administrador de escenarios:

```interfaz
app: excel-menu
resaltar: lista
valores:
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos']
  boton: 'Análisis de hipótesis ▾'
  lista: ['Administrador de escenarios…', 'Buscar objetivo…', 'Tabla de datos…']
elegir: {cinta: 'Datos', lista: 'Administrador de escenarios…'}
descripcion: La pestaña Datos con el botón Análisis de hipótesis abierto. En su lista está elegido Administrador de escenarios.
```

3. Empieza siempre guardando lo que hay ahora. Pulsa Agregar (Add) y escribe el nombre Base. En Celdas cambiantes ya está B1:B2, porque lo seleccionaste. Deja lo demás como está y pulsa Aceptar (OK):

```interfaz
app: excel-agregar-escenario
resaltar: [nombre, celdas-cambiantes]
valores:
  nombre: 'Base'
  celdas-cambiantes: 'B1:B2'
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Agregar escenario, recortado. El nombre del escenario es Base y las celdas cambiantes son B1:B2.
```

4. Excel pide los valores y propone los de la hoja, 10 y 50. Son los que quieres guardar, así que pulsa Aceptar.
5. Repite con los otros dos. Pulsa Agregar, escribe Sol, pulsa Aceptar y cambia los valores por 12 y 70:

```interfaz
app: excel-valores-del-escenario
resaltar: valores
valores:
  valores: ['$B$1: 12', '$B$2: 70']
descripcion: 'El cuadro Valores del escenario. Hay un campo por celda cambiante: $B$1 con 12 y $B$2 con 70.'
```

Pulsa Aceptar. Haz lo mismo con Lluvia, que lleva 8 y 25. `$B$1` es la misma celda que B1: Excel la escribe así, y tú puedes escribirla sin los signos.

6. Los tres están en la lista. Haz clic en Sol y pulsa Mostrar (Show). En la hoja, detrás del cuadro, B1 pasa a 12, B2 pasa a 70 y la ganancia, a 440:

```interfaz
app: excel-administrador-de-escenarios
resaltar: [escenarios, botones]
valores:
  escenarios: ['Base', 'Sol', 'Lluvia']
  celdas-cambiantes: '$B$1:$B$2'
  botones: ['Mostrar', 'Cerrar']
elegir: {escenarios: 'Sol', botones: 'Mostrar'}
descripcion: El cuadro Administrador de escenarios. La lista tiene Base, Sol y Lluvia, y está elegido Sol. A la derecha están los botones Agregar, Eliminar, Modificar, Combinar y Resumen. Las celdas cambiantes son $B$1:$B$2. Abajo está elegido Mostrar.
```

7. Para verlos juntos pulsa Resumen (Summary). En Celdas de resultado (Result cells) escribe B7, la ganancia. Si el campo ya trae algo, bórralo antes. Pulsa Aceptar:

```interfaz
app: excel-resumen-del-escenario
resaltar: celdas-de-resultado
valores:
  celdas-de-resultado: 'B7'
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Resumen del escenario. En Tipo de informe está marcado Resumen. En Celdas de resultado está escrito B7.
```

### Resultado

Excel crea una hoja nueva, Resumen del escenario (Scenario Summary). Lo importante de ella es esto:

```datos
tablas:
  - nombre: 'Resumen del escenario'
    columnas: ['celda', 'Base', 'Sol', 'Lluvia']
    filas: [['$B$1', 10, 12, 8], ['$B$2', 50, 70, 25], ['$B$7', 180, 440, -20]]
    resaltar: {filas: [3]}
descripcion: 'El resumen, recortado. La celda $B$1, el precio, vale 10 en Base, 12 en Sol y 8 en Lluvia. La celda $B$2, las tazas, vale 50, 70 y 25. La celda $B$7, la ganancia, está resaltada: 180, 440 y -20.'
```

`$B$1` es el precio, `$B$2` son las tazas y `$B$7`, la ganancia. Con sol ganas 440 y con lluvia pierdes 20. La hoja trae además una columna, Valores actuales (Current Values), con lo que había en las celdas al crearla. Aquí repite los números de Sol, que era el que estabas viendo.

Esa hoja es una foto: si cambias un escenario, no se actualiza. Cuando la hayas mirado, elimínala (clic derecho en su pestaña > Eliminar, Delete) y confirma.

Después, en la hoja Puesto, abre otra vez el Administrador de escenarios, elige Base, pulsa Mostrar y pulsa Cerrar (Close). El precio vuelve a ser 10 y las tazas, 50.

## Comprueba

Imagina, sin tocar la hoja, que estás viendo Sol y escribes 14 en B1 a mano. ¿Cambia el escenario Sol? ¿Qué verás en B1 si vuelves a pulsar Mostrar con Sol elegido?

### Respuesta

No cambia: sigue guardando 12. Al pulsar Mostrar, el 14 desaparece y vuelve el 12. Para cambiar lo guardado hay que elegir Sol y pulsar Modificar (Edit).

## Error frecuente

No guardar los valores de partida. Creas solo Sol, pulsas Mostrar y la hoja pasa a 12 y 70. Quieres volver a los números de antes y en la lista solo está Sol.

La causa: Mostrar escribe encima de las celdas, y lo que había no estaba guardado en la lista. Si recuerdas esos números, escríbelos y guárdalos como Base. La próxima vez, crea primero Base.

## Para recordar

Pon nombres que se entiendan dentro de un año. «Lluvia» dice algo; «Escenario 3», no.

## Ejercicio

En la hoja Clase cobras 15 por alumno y esperas 12. Los ingredientes cuestan 5 por alumno y el local, 90. El precio está en B1, los alumnos en B2 y la ganancia en B5. Quieres comparar tres escenarios:

```datos
tablas:
  - nombre: 'la clase de cocina'
    columnas: ['escenario', 'precio', 'alumnos']
    filas: [['Normal', 15, 12], ['Oferta', 10, 20], ['Cara', 25, 7]]
descripcion: 'Tres escenarios. Normal: precio 15 y 12 alumnos. Oferta: precio 10 y 20 alumnos. Cara: precio 25 y 7 alumnos.'
```

1. Abres el Administrador de escenarios en la hoja Clase. ¿Aparecen Base, Sol y Lluvia?
2. ¿Cuáles son las celdas cambiantes? ¿Qué escenario creas primero?
3. ¿Qué escribes en Celdas de resultado?
4. ¿Con cuál ganas más? Calcula las tres ganancias.

### Solución

1. No. Son de la hoja Puesto. En Clase la lista está vacía.
2. B1:B2. Primero Normal, porque son los valores que hay ahora en la hoja.
3. B5.
4. Con Cara, aunque es el que menos alumnos tiene:
   - Normal: 30. Cobras 180 y gastas 150.
   - Oferta: 10. Cobras 200 y gastas 190.
   - Cara: 50. Cobras 175 y gastas 125.

Si los has creado, muestra Normal antes de cerrar.
