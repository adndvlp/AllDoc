---
titulo: Power Automate
orden: 30
busqueda: [power automate, scheduled flow, run script, ejecutar un script sin abrir Excel, flujo de nube, Excel Online, disparador]
ensena: flujo-de-power-automate
terminos: [Power Automate, desencadenador, desencadenadores, Ejecutar script, Excel Online (Empresa)]
requiere: [analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/codigo-de-un-script, analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/leer-y-escribir-matrices]
referencia: https://learn.microsoft.com/es-es/office/dev/scripts/tutorials/excel-power-automate-manual
---

## Qué aprenderás

A hacer que otro servicio ejecute tus scripts, sin abrir el libro.

## Para qué sirve

Cada vez que alguien te pide el informe, abres ventas-nube, buscas el panel de los scripts, ejecutas Preparar informe y luego Copiar clientes. Quieres pedirlo con un botón, aunque Excel esté cerrado.

## Idea intuitiva

Algo pone en marcha la alarma de una casa: se abre una ventana. Entonces la alarma hace varias cosas, siempre en el mismo orden: suena la sirena y te llega un mensaje. Nadie tiene que estar ahí.

```diagrama
tipo: flujo
nodos:
  - {id: ventana, rotulo: 'Se abre una ventana'}
  - {id: sirena, rotulo: 'Suena la sirena'}
  - {id: mensaje, rotulo: 'Te llega un mensaje'}
flechas:
  - [ventana, sirena, 'entonces']
  - [sirena, mensaje, 'después']
descripcion: Tres recuadros unidos por flechas. Se abre una ventana; entonces suena la sirena; después te llega un mensaje.
```

## Definición precisa

**Power Automate** es un servicio de Microsoft que hace tareas entre programas. Lo usas en el navegador, en make.powerautomate.com, con la misma cuenta que en Excel. Cada tarea que preparas se llama flujo (flow) y tiene dos partes:

- Un **desencadenador** (trigger): lo que pone en marcha el flujo. Hay uno solo y va primero.
- Una o más acciones (actions): lo que hace el flujo. Van en orden, y cada una espera a que termine la anterior.

El desencadenador da nombre a los tres tipos de flujo:

- **Instantáneo** (instant): empieza cuando pulsas un botón.
- **Automatizado** (automated): empieza cuando ocurre algo, como la llegada de un correo.
- **Programado** (scheduled): empieza a una hora fija. Lo verás en la ficha siguiente.

La acción que usa tus scripts se llama **Ejecutar script** (Run script) y está en el grupo **Excel Online (Empresa)**; en inglés, Excel Online (Business). El trabajo se hace en las computadoras de Microsoft, así que tu libro puede estar cerrado. Eso sí, debe estar en la nube del trabajo o de la escuela, por ejemplo en tu OneDrive.

## Ejemplo [1] · Ejecutar script de prueba

1. Abre ventas-nube. En la hoja Informe, selecciona A1:B7 y borra el contenido con la tecla de borrar (Suprimir, Delete). Haz clic en A1 y cierra el libro. Así verás que lo que aparezca después lo hizo el flujo.
2. En el navegador, entra en make.powerautomate.com. En el menú de la izquierda, pulsa Crear (Create) y elige el flujo instantáneo (Flujo de nube instantáneo, Instant cloud flow).
3. En Nombre de flujo (Flow name) escribe Informe con un botón. Debajo, elige Desencadenar manualmente un flujo (Manually trigger a flow) y pulsa Crear.

```interfaz
app: power-automate-crear-flujo
resaltar: desencadenadores
valores:
  nombre-de-flujo: 'Informe con un botón'
  desencadenadores: ['Desencadenar manualmente un flujo']
elegir: {desencadenadores: 'Desencadenar manualmente un flujo'}
descripcion: El cuadro Crear un flujo de nube instantáneo. El nombre de flujo es Informe con un botón. Debajo, resaltada, está elegida la opción Desencadenar manualmente un flujo. Abajo están los botones Crear y Cancelar.
```

4. Se abre una página con un recuadro, el desencadenador. Debajo, pulsa el signo más y Agregar una acción (Add an action). En la casilla de búsqueda escribe Ejecutar script y busca el grupo Excel Online (Empresa). Hay dos acciones parecidas: elige la del nombre corto. La otra es para scripts guardados en la carpeta de un equipo. Si te pide entrar con tu cuenta, hazlo.
5. Llena los cuatro campos como en la figura. En los dos primeros elige las opciones que dicen OneDrive. En Archivo (File), usa el botón de la carpeta para buscar ventas-nube.xlsx.

```interfaz
app: power-automate-ejecutar-script
resaltar: [archivo, script]
valores:
  archivo: '/ventas-nube.xlsx'
  script: 'Preparar informe'
descripcion: El panel de la acción Ejecutar script. La ubicación es OneDrive para la Empresa y la biblioteca de documentos, OneDrive. El archivo, resaltado, es ventas-nube.xlsx. El script, también resaltado, es Preparar informe.
```

6. Debajo de esa acción, agrega otra igual, con el mismo archivo y el script Copiar clientes.
7. Pulsa Guardar (Save) y luego Probar (Test). Elige la prueba manual (Manualmente, Manually) y sigue los botones hasta que el flujo empiece (Continuar, Ejecutar flujo y Listo; en inglés, Continue, Run flow y Done).

### Resultado

En unos segundos, cada paso queda marcado como correcto:

```interfaz
app: power-automate-flujo
resaltar: estado
valores:
  nombre-de-flujo: 'Informe con un botón'
  botones: ['Guardar', 'Probar']
  desencadenador: '✓ Desencadenar manualmente un flujo'
  acciones: ['✓ Ejecutar script: Preparar informe', '✓ Ejecutar script: Copiar clientes']
  estado: 'El flujo se ejecutó correctamente.'
descripcion: 'El flujo Informe con un botón. Arriba, el desencadenador: Desencadenar manualmente un flujo. Debajo, dos acciones: Ejecutar script, con Preparar informe, y Ejecutar script, con Copiar clientes. Los tres tienen una marca de correcto. El aviso, resaltado, dice que el flujo se ejecutó correctamente.'
```

Abre ventas-nube y ve a Informe:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas-nube.xlsx - Excel
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Automatizar']
  barra-de-formulas: 'Ventas'
  pestanas: ['Sales', 'Informe', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Ventas', '']
    - ['', '']
    - ['C1', 'Ana']
    - ['C2', 'Luis']
    - ['C3', 'Marta']
    - ['C4', 'Leo']
    - ['C5', 'Eva']
  pestana: Informe
  mostrar: A1:B7
  seleccionar: A1
  letra: {negrita: [A1]}
descripcion: 'La hoja Informe de ventas-nube.xlsx. En A1 dice Ventas, en negrita. La fila 2 está vacía. De la fila 3 a la 7 están los clientes: C1 Ana, C2 Luis, C3 Marta, C4 Leo y C5 Eva. A1 está seleccionada.'
```

Está todo, y nadie abrió Excel. Para la próxima vez, búscalo en la lista de tus flujos (Mis flujos, My flows) y ejecútalo desde ahí.

## Comprueba

Diriges un club. Quieres que, cuando alguien llene el formulario de inscripción, sus datos se añadan a una lista y después reciba un correo de bienvenida. ¿Cuál es el desencadenador? ¿Qué acciones hay? ¿Qué tipo de flujo es?

### Respuesta

El desencadenador es que alguien llene el formulario. Hay dos acciones, en este orden: añadir los datos a la lista y mandar el correo. Como empieza cuando ocurre algo, y no con un botón ni a una hora, es automatizado.

## Error frecuente

Usar en un flujo un script que trabaja en la hoja activa. Ana grabó un script que escribe Ventas en A1 y no le cambió nada. En Excel lo probó con Informe delante, y funcionó. El flujo también termina bien, pero Informe sigue vacía y en Sales pasó esto:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas-nube.xlsx - Excel
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Automatizar']
  barra-de-formulas: 'Ventas'
  pestanas: ['Sales', 'Informe', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Ventas', 'order_date', 'customer_id']
    - ['101', '2026-01-05', 'C1']
    - ['102', '2026-01-10', 'C2']
  pestana: Sales
  mostrar: A1:C3
  seleccionar: A1
  tabla: A1:C3
descripcion: La hoja Sales de ventas-nube.xlsx. En A1, donde estaba order_id, ahora dice Ventas. Los otros encabezados y las filas 101 y 102 siguen igual.
```

En Power Automate nadie tiene una hoja delante. Ahí, `getActiveWorksheet()` entrega la primera del libro, que es Sales. No sale ningún aviso, porque para el flujo todo fue bien.

Antes de poner un script en un flujo, busca esa parte en su código y cámbiala por `getWorksheet( )` con el nombre de la hoja. Por eso Preparar informe no falla.

## Nota

Para usar scripts en Power Automate hace falta una cuenta del trabajo o de la escuela. Con una personal no podrás usar la acción Ejecutar script.

En diciembre de 2026, Microsoft marca esa acción como en desuso (deprecated) en su documentación, sin decir cuál la reemplaza. Si en tu pantalla tiene otro nombre, busca la palabra script: necesitas la acción que te pida un libro y uno de tus scripts.

## Para recordar

Que un flujo termine sin errores no prueba que haya hecho lo que querías. La primera vez, abre el libro y míralo.

## Ejercicio

Una panadería anota los pedidos de cada mañana en la hoja Entrada. Tres scripts preparan otra hoja del mismo libro, Pedidos, que lleva los títulos en la fila 1:

```datos
tablas:
  - nombre: 'los scripts de la hoja Pedidos'
    columnas: ['script', 'qué hace']
    filas: [['Vaciar hoja', 'borra A2:B100 y D1'], ['Copiar pedidos', 'los trae a A2:B100'], ['Contar', 'los cuenta en D1']]
descripcion: Tres scripts de la hoja Pedidos. Vaciar hoja borra A2:B100 y D1. Copiar pedidos los trae de Entrada a A2:B100. Contar escribe en D1 cuántos hay.
```

Esta mañana hay tres pedidos en Entrada. Alguien armó un flujo instantáneo con las acciones en este orden: Copiar pedidos, Contar, Vaciar hoja.

1. ¿Qué queda en A2:B100 y en D1 de Pedidos cuando el flujo termina?
2. ¿En qué orden deben ir? ¿Qué queda entonces en D1?
3. La panadera quiere que empiece solo en cuanto su ayudante marque como terminada, en la lista de tareas, la de anotar los pedidos. ¿Qué parte del flujo hay que cambiar, y de qué tipo será?

### Solución

1. Nada: esas celdas quedan vacías. Los pedidos se copian y se cuentan, pero la última acción borra las dos cosas. Y el flujo termina sin errores.
2. Vaciar hoja, Copiar pedidos y Contar. En D1 queda 3. Contar va al final, porque necesita los pedidos ya escritos.
3. El desencadenador: en lugar del botón, que esa tarea quede terminada. Las acciones se quedan igual. Será un flujo automatizado.
