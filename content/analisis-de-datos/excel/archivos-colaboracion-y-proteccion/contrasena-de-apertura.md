---
titulo: Contraseña para abrir un libro
orden: 37
busqueda: [encrypt with password, cifrar con contraseña, poner contraseña a un Excel, quitar contraseña de un Excel, olvidé la contraseña]
ensena: contrasena-de-apertura
terminos: [contraseña de apertura, Cifrar con contraseña, cifrar, cifrado]
requiere: [analisis-de-datos/excel/archivos-colaboracion-y-proteccion/proteger-la-estructura-del-libro]
referencia: https://support.microsoft.com/es-es/excel/get-started/protect-an-excel-file
---

## Qué aprenderás

A guardar un libro de modo que nadie pueda leerlo sin la contraseña.

## Para qué sirve

Ana va a mandar por correo los gastos del viaje, con lo que debe cada quien. Protegió la hoja para que nadie cambie nada. Pero cualquiera a quien le llegue ese archivo puede abrirlo y leerlo todo.

## Idea intuitiva

Una postal la lee cualquiera que la tenga en la mano. Una carta dentro de una caja con llave, no: antes hay que abrir la caja.

```datos
tablas:
  - nombre: 'viaja por correo'
    columnas: ['qué mandas', 'quién lo lee']
    filas: [['una postal', 'cualquiera'], ['caja con llave', 'quien tenga llave']]
    resaltar: {filas: [2]}
descripcion: Una postal la lee cualquiera. Lo que va en una caja con llave, resaltado, solo lo lee quien tenga la llave.
```

## Definición precisa

**Cifrar** (encrypt) un archivo es transformar lo que contiene en signos que nadie entiende. Solo vuelve a leerse con la contraseña. En Excel el botón se llama **Cifrar con contraseña** (Encrypt with Password), y la contraseña que eliges es la **contraseña de apertura**: Excel la pide antes de mostrar una sola celda.

No se parece a la de las dos fichas anteriores:

```datos
tablas:
  - nombre: 'sin saber la contraseña'
    columnas: ['tipo', 'leer', 'no puedes cambiar']
    filas: [['hoja', 'sí', 'celdas bloqueadas'], ['libro', 'sí', 'sus hojas'], ['apertura', 'no', 'nada']]
    resaltar: {filas: [3]}
descripcion: 'Sin saber la contraseña. Si es la de Proteger hoja, se puede leer, pero no cambiar las celdas bloqueadas. Si es la de Proteger libro, se puede leer, pero no cambiar sus hojas: ni borrarlas, ni moverlas, ni añadir otras. Si es la de apertura, resaltada, no se puede leer ni cambiar nada.'
```

Esas dos no cifran nada. Una hoja oculta tampoco es secreta: aunque no veas su pestaña, su contenido va en el archivo y se puede sacar de ahí.

## Ejemplo [1] · Cerrar una copia con llave

Trabaja en una copia. Así, si olvidas la contraseña, viaje.xlsx se puede seguir leyendo.

1. Abre viaje.xlsx, guarda una copia en la misma carpeta (Archivo > Guardar como) con el nombre viaje-secreto.
2. Pulsa Archivo > Información (Info). Haz clic en el botón Proteger libro (Protect Workbook) de esa página y elige Cifrar con contraseña:

```interfaz
app: excel-informacion
resaltar: lista
valores:
  menu-archivo: ['Inicio', 'Nuevo', 'Abrir', 'Información', 'Guardar', 'Cerrar']
  libro: 'viaje-secreto'
  boton: 'Proteger libro'
  lista: ['Abrir siempre como solo lectura', 'Cifrar con contraseña', 'Proteger hoja actual', 'Proteger estructura del libro']
elegir: {menu-archivo: 'Información', lista: 'Cifrar con contraseña'}
descripcion: 'La página Información del menú Archivo, con el libro viaje-secreto. El botón Proteger libro tiene la lista abierta: Abrir siempre como solo lectura, Cifrar con contraseña, Proteger hoja actual y Proteger estructura del libro. Está elegida Cifrar con contraseña, resaltada.'
```

Este botón se llama igual que el de la cinta, pero abre una lista. Proteger hoja actual y Proteger estructura del libro son las que ya conoces. Tu lista puede tener más opciones. En Mac, la contraseña de apertura se pone en otro sitio: el comando de contraseñas (Passwords) del menú Archivo.

3. En el cuadro, escribe Lago-7 y pulsa Aceptar. Excel la pide otra vez, para comprobar que no te equivocaste. Escríbela igual.
4. Guarda el libro y ciérralo. La contraseña queda puesta al guardar.
5. Abre viaje-secreto.xlsx.

### Resultado

```interfaz
app: excel-contrasena
resaltar: contrasena
valores:
  barra-de-titulo: 'Contraseña'
  mensaje: '‘viaje-secreto.xlsx’ está protegido.'
  contrasena: ''
descripcion: El cuadro Contraseña que sale al abrir el libro. Dice que viaje-secreto.xlsx está protegido y tiene un campo de contraseña vacío, resaltado, y los botones Aceptar y Cancelar.
```

Todavía no se ve ningún gasto. Escribe lago-7, con minúscula: Excel la rechaza, porque distingue las mayúsculas. Abre otra vez el archivo y escribe Lago-7. Ahora sí aparecen las dos hojas, igual que siempre.

Cierra el libro sin cambiar nada. Si algún día quieres quitarle la contraseña, ábrelo, repite el paso 2, borra lo que hay en el cuadro, pulsa Aceptar y guarda.

## Comprueba

Ana manda viaje-secreto.xlsx por correo y escribe la contraseña en el mismo mensaje. ¿De quién protege el libro? ¿Qué harías en su lugar?

### Respuesta

De casi nadie: quien lea ese correo tiene la caja y la llave.

Hay que mandar la contraseña por otro camino, por ejemplo en una llamada.

## Error frecuente

Olvidar la contraseña. Pasa un año, abres el libro y ninguna de las que pruebas funciona. Excel no tiene un botón de «olvidé mi contraseña», y Microsoft avisa de que no puede recuperarla. Los datos siguen en el archivo, pero ya no se pueden leer.

No tiene arreglo después; se evita antes. Anota la contraseña en un lugar seguro, lejos del archivo, el mismo día que la pones.

## Para recordar

Proteger no es esconder. ¿Nadie más debe leerlo? Entonces hay que cifrarlo.

## Ejercicio

Una tienda tiene tres libros. Un empleado nuevo recibe los tres archivos y ninguna contraseña.

```datos
tablas:
  - nombre: 'los libros de la tienda'
    columnas: ['libro', 'cómo está guardado']
    filas: [['precios', 'hoja protegida'], ['sueldos', 'contraseña de apertura'], ['turnos', 'estructura protegida']]
descripcion: Tres libros. precios tiene la hoja protegida. sueldos tiene contraseña de apertura. turnos tiene la estructura protegida. Todas las protecciones llevan contraseña.
```

Las tres protecciones llevan contraseña. En la hoja de precios, todas las celdas están bloqueadas.

1. ¿Qué libros puede leer?
2. ¿En cuál puede escribir en una celda?
3. En el libro turnos, la dueña ocultó una hoja con los precios de compra. ¿Puede estar segura de que el empleado no los verá? Si no, ¿qué debió hacer?

### Solución

1. precios y turnos. sueldos no se abre.
2. En turnos. Su protección cuida las hojas, no lo que se escribe en ellas.
3. No. Con la estructura protegida no puede mostrar la hoja, pero los precios van dentro del archivo que recibió, sin cifrar. Antes de entregarlo, debió pasar esos precios a otro libro, con contraseña de apertura, y mandar turnos sin esa hoja.
