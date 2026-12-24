---
titulo: Proteger la estructura del libro
orden: 35
busqueda: [protect workbook structure, proteger estructura y ventanas, que no borren una hoja, bloquear pestañas]
ensena: proteger-libro
terminos: [Proteger libro, estructura del libro]
requiere: [analisis-de-datos/excel/archivos-colaboracion-y-proteccion/proteccion-de-hoja-y-libro, analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas]
referencia: https://support.microsoft.com/es-es/office/proteger-un-libro-7e365a4d-3e89-4616-84ca-1931257c1517
---

## Qué aprenderás

A impedir que alguien borre, añada o cambie de nombre las hojas de tu libro.

## Para qué sirve

La hoja Personas de viaje.xlsx lee sus números de la hoja Gastos. Eva cree que Gastos sobra y la elimina. Todas las cuentas de Personas pasan a decir `#REF!`, y borrar una hoja no se puede deshacer.

## Idea intuitiva

Un cuaderno de argollas guarda hojas de papel. Si les pones un candado a las argollas, nadie puede sacar una hoja, meter otra ni cambiarlas de orden. Pero el cuaderno se abre, y se puede escribir en cada página.

```datos
tablas:
  - nombre: 'argollas con candado'
    columnas: ['quieres', 'se puede']
    filas: [['escribir en una página', 'sí'], ['sacar una página', 'no'], ['meter otra página', 'no'], ['cambiarlas de orden', 'no']]
    resaltar: {filas: [1]}
descripcion: Con el candado en las argollas se puede escribir en una página, resaltado. No se puede sacar una página, meter otra ni cambiarlas de orden.
```

## Definición precisa

La **estructura del libro** es el conjunto de sus hojas: cuáles hay, cómo se llaman y en qué orden están.

**Proteger libro** (Protect Workbook) impide cambiarla. Con la estructura protegida no se puede añadir, eliminar, renombrar, mover ni copiar una hoja. Tampoco ocultarla, que es quitar su pestaña de la vista sin borrarla, ni volver a mostrarla. Dentro de cada hoja se puede escribir como siempre. La contraseña es opcional, igual que en la ficha anterior.

## Ejemplo [1] · Cuidar las hojas del viaje

1. Abre viaje.xlsx. Pulsa Proteger libro, en la pestaña Revisar (Review) de la cinta, al lado de Proteger hoja:

```interfaz
app: excel-menu
resaltar: boton
valores:
  cinta: ['Archivo', 'Inicio', 'Fórmulas', 'Datos', 'Revisar', 'Vista']
  boton: 'Proteger libro'
elegir: {cinta: 'Revisar'}
descripcion: La cinta de Excel con la pestaña Revisar elegida y el botón Proteger libro, resaltado.
```

2. En el cuadro, comprueba que Estructura (Structure) está marcada. La otra opción, Ventanas (Windows), solo servía en versiones viejas: déjala sin marcar. Deja vacía la contraseña y pulsa Aceptar:

```interfaz
app: excel-proteger-estructura
resaltar: opciones
valores:
  contrasena: ''
  opciones: ['☑ Estructura', '☐ Ventanas']
  botones: ['Aceptar', 'Cancelar']
descripcion: 'El cuadro Proteger estructura y ventanas. La contraseña, opcional, está vacía. Debajo, resaltadas, están las opciones: Estructura, marcada, y Ventanas, sin marcar. Abajo están los botones Aceptar y Cancelar.'
```

El botón Proteger libro se queda resaltado. Es la señal de que la estructura está protegida.

3. Haz clic derecho en la pestaña Gastos.

### Resultado

```interfaz
app: excel-menu-contextual
resaltar: menu
valores:
  elemento: 'la pestaña Gastos'
  menu: ['Insertar…', 'Eliminar', 'Cambiar nombre', 'Mover o copiar…', 'Ocultar', 'Mostrar…', 'Seleccionar todas las hojas']
apagar: {menu: ['Insertar…', 'Eliminar', 'Cambiar nombre', 'Mover o copiar…', 'Ocultar', 'Mostrar…']}
descripcion: Parte del menú que se abre con el clic derecho en la pestaña Gastos. Insertar, Eliminar, Cambiar nombre, Mover o copiar, Ocultar y Mostrar están en gris. Seleccionar todas las hojas no está en gris.
```

La figura muestra solo una parte del menú. Las opciones en gris no hacen nada al pulsarlas: nadie puede borrar Gastos por descuido.

Dentro de la hoja todo sigue igual. Escribe 63 en C3: Excel te deja, y el total pasa a 327. Vuelve a escribir 60.

Para quitar la protección, pulsa otra vez Proteger libro. Hazlo ahora y guarda el libro.

## Comprueba

Imagina, sin tocar el libro, que su estructura está protegida. Leo quiere hacer tres cambios. ¿Cuáles puede?

```datos
tablas:
  - nombre: 'lo que quiere Leo'
    columnas: ['cambio', 'dónde']
    filas: [['escribir 65', 'Gastos, C3'], ['otra hoja', 'al final'], ['llamarla Amigos', 'hoja Personas']]
descripcion: Leo quiere escribir 65 en C3 de Gastos, añadir otra hoja al final y llamar Amigos a la hoja Personas.
```

### Respuesta

Solo el primero, porque ocurre dentro de una hoja. Los otros dos cambian la estructura: uno añade una hoja y el otro cambia un nombre.

## Error frecuente

Proteger el libro y creer que las fórmulas están a salvo. Leo escribe 300 en C5, encima del total. Excel no le avisa, la fórmula desaparece y el total se queda en 300.

El candado está en las argollas, no en las páginas. Para cuidar las celdas hace falta Proteger hoja, y se hace en cada hoja. Las dos protecciones se pueden usar a la vez.

## Para recordar

¿El peligro está dentro de una hoja o en sus pestañas? De eso depende el botón.

## Ejercicio

Una maestra lleva las notas en un libro con 10 hojas, una por mes de clase. En cada hoja, la columna del promedio tiene fórmulas. Le pasaron tres cosas:

1. Alguien eliminó la hoja de marzo.
2. Alguien escribió un 9 encima de un promedio.
3. Alguien puso junio delante de enero.

Di qué botón evita cada una. ¿Cuántas veces tiene que proteger la maestra para evitar las tres en todo el libro?

### Solución

1. Proteger libro. Eliminar una hoja cambia la estructura.
2. Proteger hoja. Es un cambio dentro de una hoja.
3. Proteger libro. El orden de las hojas también es parte de la estructura.

Tiene que hacerlo 11 veces: Proteger libro, una sola vez, porque vale para todas las hojas, y Proteger hoja, 10 veces, una en cada mes. Antes de cada una debe desbloquear las celdas donde se escriben las notas.
