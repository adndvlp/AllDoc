---
titulo: Office Scripts y automatización de flujos
orden: 10
busqueda: [office scripts, typescript, automate, grabar acciones, pestaña Automatizar, macros en Excel para la web]
ensena: office-script
terminos: [Office Scripts, script, scripts]
anticipa: [flujo-de-power-automate]
requiere: [analisis-de-datos/excel/archivos-colaboracion-y-proteccion/definicion, analisis-de-datos/excel/archivos-colaboracion-y-proteccion/historial-de-versiones, analisis-de-datos/excel/macros-y-vba/definicion]
referencia: https://learn.microsoft.com/es-es/office/dev/scripts/overview/excel
---

## Qué aprenderás

A grabar unos clics de manera que Excel los repita también en el navegador.

## Para qué sirve

La macro que grabaste para dar formato al título funciona en tu computadora. En el trabajo te dan otra, sin Excel instalado: ahí lo usas en el navegador. El libro se abre, pero la macro no se puede ejecutar. Necesitas unos pasos que funcionen en el navegador y que no dependan de un solo libro.

## Idea intuitiva

Si pegas la receta del pan en tu refrigerador, solo sirve en tu cocina. Si la guardas en tu celular, puedes hacer ese pan en cualquier cocina donde entres. La receta no está en la cocina: va contigo.

```diagrama
tipo: arbol
nodos:
  - {id: receta, rotulo: 'La receta, en tu celular'}
  - {id: casa, rotulo: 'La cocina de tu casa', dentro: receta}
  - {id: leo, rotulo: 'La cocina de Leo', dentro: receta}
  - {id: escuela, rotulo: 'La cocina de la escuela', dentro: receta}
descripcion: 'Un árbol. Arriba está la receta, en tu celular. De ella salen tres cocinas donde puedes usarla: la de tu casa, la de Leo y la de la escuela.'
```

## Definición precisa

Un **script** es una lista de instrucciones para Excel, guardada con un nombre en tu OneDrive. **Office Scripts** es la parte de Excel que graba, guarda y ejecuta los scripts. Está en la pestaña Automatizar (Automate) de la cinta.

Se parece a una macro: grabas unos clics y Excel los repite. Se diferencian en esto:

- **Dónde está.** La macro va dentro de un libro. El script está en tu OneDrive y sirve en cualquier libro que abras con tu cuenta.
- **Dónde funciona.** La macro necesita Excel instalado en la computadora. El script funciona ahí y también en Excel para la web, siempre con internet.
- **Cómo empieza.** Una macro puede empezar sola, por ejemplo cuando cambias una celda. Un script espera a que lo ejecutes tú o a que lo haga un flujo, sin abrir Excel. Los flujos son la otra mitad del título: los verás en «Power Automate».
- **Hasta dónde llega.** Una macro puede tocar otros archivos de la computadora. Un script trabaja en un solo libro.

Dos cuidados:

- Lo que hace un script no se deshace con Ctrl+Z. Para volver atrás, restaura una versión anterior con el historial de versiones.
- El script que vas a grabar trabaja en la hoja que tengas delante al ejecutarlo.

Office Scripts necesita una cuenta de Microsoft 365, la suscripción de Office, que sea del trabajo o de la escuela. En las cuentas personales todavía está en prueba. Si no te aparece, sigue el grupo con las figuras.

## Ejemplo [1] · Escribir etiqueta

1. Abre ventas.xlsx y guárdalo con otro nombre en la nube: Archivo > Guardar como (File > Save As). Elige el OneDrive de tu trabajo o tu escuela, escribe el nombre ventas-nube y pulsa Guardar (Save). Usarás ventas-nube en todo este grupo.

```interfaz
app: excel-guardar-como
resaltar: [carpeta, nombre-de-archivo]
valores:
  carpeta: 'OneDrive'
  nombre-de-archivo: 'ventas-nube'
  tipo: 'Libro de Excel'
  botones: ['Guardar', 'Cancelar']
descripcion: El cuadro Guardar como. La carpeta, resaltada, es OneDrive. El nombre de archivo, también resaltado, es ventas-nube y el tipo es Libro de Excel. Abajo están los botones Guardar y Cancelar.
```

2. Haz clic en la pestaña Sales. Con el signo más que está junto a las pestañas, añade una hoja. Haz doble clic en su pestaña, escribe Informe y pulsa Entrar. Después haz clic en C5, para empezar lejos del título.
3. En la pestaña Automatizar de la cinta, pulsa Crear nuevo script (New Script) y elige A partir de grabación (Create from Recording).

```interfaz
app: excel-menu
resaltar: lista
valores:
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Automatizar']
  boton: 'Crear nuevo script'
  lista: ['A partir de grabación', 'En el Editor de código']
elegir: {cinta: 'Automatizar', lista: 'A partir de grabación'}
descripcion: 'En la cinta está elegida la pestaña Automatizar. El botón Crear nuevo script tiene su lista abierta: A partir de grabación, que está elegida, y En el Editor de código.'
```

4. A la derecha se abre un panel. Excel ya está anotando. Haz clic en A1, escribe Ventas y pulsa Entrar. Haz clic otra vez en A1 y, en la pestaña Inicio (Home), pulsa el botón de la negrita, que tiene una N (una B en inglés). El panel va anotando lo que cambias. En tu pantalla, las palabras pueden ser otras:

```interfaz
app: excel-grabar-acciones
resaltar: acciones
valores:
  acciones: ['Escribir en A1', 'Negrita en A1']
descripcion: 'El panel Grabar acciones. La lista, resaltada, tiene dos acciones: Escribir en A1 y Negrita en A1. Debajo está el botón Detener.'
```

5. Pulsa Detener (Stop). Excel guarda el script en tu OneDrive y le da un nombre como Script 1. Cámbialo (Cambiar nombre, Rename) por Preparar informe.
6. Comprueba que el script sabe hacerlo solo. Con A1 seleccionada, pulsa el botón de la negrita para quitarla y borra el texto con la tecla de borrar (Suprimir, Delete). En el panel del script, pulsa Ejecutar (Run).

```interfaz
app: excel-script
resaltar: botones
valores:
  nombre: 'Preparar informe'
descripcion: El panel Detalles del script. El nombre es Preparar informe. Debajo están los botones Ejecutar y Editar, resaltados.
```

Si cerraste el panel, ábrelo desde la cinta (Automatizar > Ver scripts; en inglés, View Scripts) y haz clic en el nombre del script.

### Resultado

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
    - ['', '']
  pestana: Informe
  mostrar: A1:B3
  seleccionar: A1
  letra: {negrita: [A1]}
descripcion: La hoja Informe del libro ventas-nube.xlsx. En A1 dice Ventas, en negrita. Las demás celdas están vacías. A1 está seleccionada.
```

A1 vuelve a decir Ventas, en negrita. El libro quedó guardado con ese cambio. El script, en cambio, no está en el libro: si mandas ventas-nube por correo, llega sin él.

## Comprueba

En la biblioteca de la escuela entras en Excel para la web con tu cuenta y abres otro libro, inscripciones.xlsx. Imagina que miras ahí la lista de tus scripts. ¿Está Preparar informe? Y si lo ejecutas, ¿qué cambia?

### Respuesta

Sí está, porque se guarda en tu OneDrive y entraste con tu cuenta. Si lo ejecutas, escribe Ventas, en negrita, en A1 de la hoja de inscripciones.xlsx que tengas delante. Si A1 decía otra cosa, esa palabra se pierde.

## Error frecuente

Ejecutar un script con otra hoja delante. Tenías abierta Sales, pulsaste Ejecutar y el encabezado order_id desapareció:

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
descripcion: La hoja Sales de ventas-nube.xlsx. En A1, donde estaba order_id, ahora dice Ventas. Los otros encabezados, order_date y customer_id, y las filas 101 y 102 siguen igual.
```

Pulsas Ctrl+Z y no vuelve. El script dice «A1», pero no de qué hoja, y Excel no deshace lo que hizo un script.

Aquí basta con escribir order_id otra vez en A1. Cuando no recuerdes qué había, abre el historial de versiones. En la ficha siguiente vas a cambiar el script para que siempre busque la hoja Informe.

## Nota

Si no ves la pestaña Automatizar, busca una flecha al final de la cinta: ahí quedan las pestañas que no caben. Si tampoco está, puede ser por tu cuenta, porque tu Excel instalado es antiguo o porque quien administra las cuentas de tu trabajo la apagó. Los ejercicios de este grupo se hacen en papel, así que puedes seguir sin ella.

## Para recordar

Ponle a cada script un nombre que diga qué hace. «Script 7» no te dirá nada dentro de un mes.

## Ejercicio

Cuatro personas quieren dejar de repetir clics. ¿Les conviene una macro o un script? Di por qué.

1. Iris usa cada día una computadora distinta de la universidad, donde Excel solo se abre en el navegador.
2. Bruno lleva el inventario de un barco. Tiene Excel instalado y pasa semanas sin internet.
3. Nora quiere que su libro escriba la fecha cada vez que alguien lo abre, sin pulsar nada.
4. Omar recibe cada semana un libro nuevo y siempre le da el mismo formato, a veces en casa y a veces en la oficina.

### Solución

1. Un script. En el navegador, una macro no se puede ejecutar.
2. Una macro. Un script necesita internet.
3. Una macro que empiece al abrir el libro. Un script no se entera de que alguien abrió el libro.
4. Un script. Está en su OneDrive, así que lo tiene en los dos sitios y con cada libro nuevo. Una macro tendría que copiarla en cada libro.
