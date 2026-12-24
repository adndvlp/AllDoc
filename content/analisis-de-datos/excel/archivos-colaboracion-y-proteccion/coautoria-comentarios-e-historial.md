---
titulo: Coautoría
orden: 40
busqueda: [coauthoring, comments, version history, editar a la vez, autoguardado, archivo bloqueado para edición]
ensena: coautoria
terminos: [coautoría, Autoguardado]
requiere: [analisis-de-datos/excel/archivos-colaboracion-y-proteccion/compartir-un-libro]
referencia: https://support.microsoft.com/es-es/excel/get-started/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring
---

## Qué aprenderás

A trabajar en un libro al mismo tiempo que otra persona, y a saber qué queda si las dos cambian la misma celda.

## Para qué sirve

Leo y Ana tienen permiso para editar viaje-compartido.xlsx. Esta noche van a corregirlo los dos, cada uno en su casa. Ana teme que, al guardar, uno borre lo que escribió el otro.

## Idea intuitiva

Dos personas escriben en el mismo pizarrón. Si cada una usa su parte, quedan las dos cosas. Si escriben en el mismo lugar, se lee lo último, porque para escribirlo hubo que borrar lo de antes.

```datos
tablas:
  - nombre: 'el pizarrón'
    columnas: ['dónde', 'Ana', 'Leo', 'queda']
    filas: [['izquierda', '8', 'nada', '8'], ['derecha', 'nada', '5', '5'], ['centro', '3', '7', '7']]
    resaltar: {filas: [3]}
descripcion: 'En la parte izquierda Ana escribe 8 y queda 8. En la derecha Leo escribe 5 y queda 5. En el centro, resaltado, Ana escribe 3 y Leo, después, 7: queda 7.'
```

## Definición precisa

La **coautoría** (co-authoring) es editar varias personas el mismo libro a la vez. Excel junta los cambios de todas y se los muestra a las demás en unos segundos. El libro tiene que estar en la nube, compartido con Puede editar y sin contraseña de apertura.

La hace posible el **Autoguardado** (AutoSave), un interruptor que está arriba a la izquierda de la ventana. En un libro de la nube viene encendido y guarda cada pocos segundos, sin que pulses nada. En un libro de tu computadora está apagado.

Cuando dos personas cambian la misma celda, por lo general queda el último cambio que se guardó.

## Ejemplo [1] · Corregir entre dos

Puedes hacerlo tú solo, con el mismo libro abierto en dos sitios: Excel y el navegador. Uno será Ana y el otro, Leo. Si no tienes cuenta de Microsoft, sigue los pasos con la figura y contesta las preguntas.

1. En Excel, abre viaje-compartido.xlsx (Archivo > Abrir > OneDrive - Personal) y comprueba que Autoguardado está encendido. Si no encuentras el interruptor, tu Excel no sabe hacer coautoría: abre el libro en dos pestañas del navegador y haz ahí los dos papeles.
2. En el navegador, escribe onedrive.com, inicia sesión con la misma cuenta y haz clic en viaje-compartido. Se abre en Excel para la web (Excel for the web), que es Excel dentro del navegador.
3. En el navegador, haz de Leo: en C3 escribe 63 y pulsa Entrar. Vuelve a seleccionar C3.
4. En Excel, haz de Ana. En la cabaña faltaba una propina de 6: en C2 escribe 186 y pulsa Entrar. Selecciona C5.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: viaje-compartido.xlsx - Excel
  barra-de-formulas: '=SUM(C2:C4)'
  pestanas: ['Gastos', 'Personas']
hoja:
  datos:
    - ['gasto', 'pagó', 'importe']
    - ['cabaña', 'Ana', '186']
    - ['gasolina', 'Leo', '63']
    - ['comida', 'Eva', '84']
    - ['total', '', '333']
    - ['personas', '', '3']
    - ['cada uno', '', '111']
  desde: A1
  pestana: Gastos
  mostrar: A1:C7
  seleccionar: C5
  personas: {Leo: C3}
descripcion: viaje-compartido.xlsx en la pantalla de Ana. La cabaña es 186, la gasolina 63 y la comida 84. El total es 333 y a cada uno le tocan 111. C5 está seleccionada. Leo tiene seleccionada C3, que lleva un borde y una etiqueta con su nombre.
```

Es la pantalla de Ana. Tiene su cambio y el de Leo, y nadie tuvo que guardar nada. El total los suma: 186 + 63 + 84 = 333. La etiqueta señala la celda que Leo tiene seleccionada. Si lo hiciste solo, dirá tu nombre o no saldrá.

Cierra el libro en los dos sitios.

## Comprueba

Imagina, sin tocar el libro, que a las 9:00 Ana escribe 90 en C4. A las 9:01, Leo escribe 88 en la misma celda. ¿Qué verán los dos? ¿Cómo habrían evitado perder un dato?

### Respuesta

Los dos verán 88, el último cambio.

Con un acuerdo antes de empezar. Por ejemplo: Leo cambia solo C3, y Ana, C2 y C4.

## Error frecuente

Dejar el libro abierto en un Excel viejo. Leo lo abre en una computadora con Excel 2016. Cuando Ana quiere entrar, Excel le dice que el archivo está bloqueado y solo la deja leer.

Las versiones viejas no saben hacer coautoría. Abren el libro para una sola persona, y las demás no pueden escribir hasta que lo cierre.

Que Leo cierre el libro y lo abra en el navegador, con Excel para la web, que siempre está al día.

## Para recordar

Excel junta lo que escriben en celdas distintas; en la misma celda, uno de los dos datos se pierde.

## Ejercicio

Rosa e Iván cuentan a la vez las cajas de una bodega y anotan en el mismo libro. Cada fila es un cambio, en orden:

```datos
tablas:
  - nombre: 'cambios de hoy'
    columnas: ['hora', 'quién', 'celda', 'escribe']
    filas: [['10:00', 'Rosa', 'B2', '10'], ['10:01', 'Iván', 'B3', '4'], ['10:02', 'Iván', 'B2', '12'], ['10:03', 'Rosa', 'B4', '7'], ['10:05', 'Iván', 'B4', '8']]
descripcion: Cinco cambios en orden. A las 10:00 Rosa escribe 10 en B2. A las 10:01 Iván escribe 4 en B3. A las 10:02 Iván escribe 12 en B2. A las 10:03 Rosa escribe 7 en B4. A las 10:05 Iván escribe 8 en B4.
```

1. ¿Qué queda en B2, B3 y B4, y cuánto suman?
2. ¿Qué cambios de Rosa se perdieron?
3. Mañana contarán otra vez. ¿Cómo repartes el trabajo para que no se pierda ninguno?

### Solución

1. B2 tiene 12, B3 tiene 4 y B4 tiene 8. Suman 24.
2. Los dos: el 10 de B2 y el 7 de B4. Iván escribió después en las mismas celdas.
3. Cada quien cuenta unas cajas distintas y escribe solo en sus filas. O los dos cuentan todo, cada uno en su propia columna, y así pueden comparar.
