---
titulo: Seleccionar y editar
orden: 40
ensena: editar-una-celda
terminos: [editar, edita, editas]
referencia: https://support.google.com/docs/answer/46973?hl=es-419&co=GENIE.Platform%3DDesktop
busqueda: [Seleccionar y editar, examinar un cálculo, doble clic, Esc, deshacer]
---

## Qué aprenderás

A cambiar una parte de lo que guarda una celda sin perder el resto, y a mirarla sin cambiar nada.

## Para qué sirve

Quieres corregir una letra de un nombre largo o revisar la cuenta de un importe. Si haces un clic en la celda y escribes, lo que había desaparece.

## Idea intuitiva

Editar es corregir lo que ya está escrito, no empezar de nuevo. Un clic solo elige la celda; si entonces escribes, lo nuevo ocupa el lugar de todo lo anterior. Un doble clic entra en la celda y te deja tocar solo una parte.

```datos
tablas:
  - nombre: B4 de Productos
    columnas: [guarda]
    filas: [[Lampara]]
  - nombre: quieres Lámpara
    columnas: [empiezas con, escribes, queda]
    filas: [[un clic, á, á], [doble clic, á, Lámpara]]
    resaltar: {columnas: [queda]}
operacion: poner la tilde
descripcion: La celda B4 guarda Lampara, sin tilde. Si empiezas con un clic y escribes á, la celda queda solo con á. Si empiezas con un doble clic y cambias la primera a por á, queda Lámpara.
```

Con el doble clic borras una sola letra, la primera a, y escribes á en su lugar.

## Definición precisa

Seleccionar una celda es marcarla con un clic, o escribiendo su dirección en el cuadro de nombre. Para seleccionar varias, arrastra: pulsa el botón del mouse sobre la primera, no lo sueltes, llega hasta la última y suelta.

Editar una celda es cambiar su contenido desde dentro: haces doble clic en ella, corriges y pulsas Entrar. También puedes hacer un clic en la celda y corregir en la barra de fórmulas. Esc (Escape) sale sin cambiar nada.

## Ejemplo [1] · Examinar un cálculo

¿De dónde sale el importe del primer pedido? Está en J2 de Ventas.

1. Escribe J2 en el cuadro de nombre y pulsa Entrar. La celda muestra 200.
2. Haz doble clic en J2. En lugar de 200 ves la fórmula. A la izquierda, fuera de este dibujo, E2 y F2 se marcan con colores para que las encuentres:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=E2*F2'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['importe']
    - ['=E2*F2']
    - ['300']
    - ['600']
  pestana: Ventas
  mostrar: J1:J4
  seleccionar: J2
  desde: J1
descripcion: Google Sheets en la hoja Ventas durante el doble clic en J2. La celda muestra su fórmula, =E2*F2, en lugar de 200. Debajo siguen los importes 300 y 600.
```

3. Pulsa Esc.

### Resultado

J2 vuelve a mostrar 200 y sigue guardando `=E2*F2`. Miraste la cuenta, cantidad por precio, sin cambiarla.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: J1:J4
  seleccionar: J2
descripcion: Google Sheets en la hoja Ventas después de pulsar Esc. J2, seleccionada, muestra 200 y la barra de fórmulas muestra =E2*F2.
```

## Ejemplo [2] · Corregir una letra

En esta lista de compras, a la palabra de A3 le falta la tilde.

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Casa
  pestanas: [Compras]
hoja:
  datos:
    - ['producto', 'cantidad']
    - ['Escoba', 1]
    - ['Jabon de manos', 3]
  pestana: Compras
  mostrar: A1:B3
  seleccionar: A3
descripcion: Google Sheets en la hoja Compras del archivo Casa, antes de corregir. A3, seleccionada, contiene Jabon de manos, sin tilde.
```

1. Haz doble clic en A3. Aparece el cursor, una raya que parpadea donde vas a escribir.
2. Haz clic justo después de la o de Jabon. El cursor salta allí.
3. Pulsa la tecla que borra hacia la izquierda (Retroceso, Backspace) y escribe ó.
4. Pulsa Entrar.

### Resultado

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Casa
  pestanas: [Compras]
hoja:
  datos:
    - ['producto', 'cantidad']
    - ['Escoba', 1]
    - ['Jabón de manos', 3]
    - ['', '']
  pestana: Compras
  mostrar: A1:B4
  seleccionar: A4
descripcion: Google Sheets después de pulsar Entrar. A3 contiene Jabón de manos, con tilde, y la celda seleccionada es A4, la de abajo.
```

Tecleaste una sola letra y el resto del texto no se tocó. Al pulsar Entrar, la marca baja a A4.

## Comprueba

B2 de Productos dice Mouse y quieres que diga Mouse inalámbrico. Haces un clic en B2, escribes inalámbrico y pulsas Entrar. ¿Qué dice B2?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Productos
  mostrar: A1:C3
  seleccionar: B2
descripcion: Google Sheets muestra la hoja Productos con B2 seleccionada, antes de escribir y pulsar Entrar. B2 contiene Mouse y B3, Monitor.
```

### Respuesta

Solo inalámbrico. Con un clic no entras en la celda, así que Mouse desaparece. Tenías que hacer doble clic y escribir al final.

## Error frecuente

Escribir en una celda con fórmula después de un solo clic. Haces clic en J2, pulsas sin querer la tecla 5 y luego Entrar: J2 muestra 5 y la cuenta se perdió.

```interfaz
app: google-sheets
resaltar: [menu, barra-de-formulas]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '5'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['importe']
    - ['5']
    - ['300']
    - ['600']
  pestana: Ventas
  mostrar: J1:J4
  seleccionar: J2
  desde: J1
descripcion: Google Sheets en la hoja Ventas después del error. J2 muestra 5 y la barra de fórmulas también muestra 5, en lugar de =E2*F2. Arriba está el menú Editar, donde se encuentra Deshacer.
```

Abre enseguida el menú Editar (Edit) y elige Deshacer (Undo): vuelven la fórmula y el 200.

## Para recordar

Antes de teclear, decide si cambias todo o solo una parte.

¿Entraste solo a mirar? Sal con Esc.

## Ejercicio

Es una lista de entregas. El domicilio de Luz debe terminar en piso 8 y su día es viernes, no martes. ¿En qué celda te conviene un clic y en cuál un doble clic?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Reparto
  pestanas: [Entregas]
hoja:
  datos:
    - ['cliente', 'domicilio', 'día']
    - ['Luz', 'Calle Sur 9, piso 3', 'martes']
    - ['Iván', 'Avenida Mar 45', 'jueves']
  pestana: Entregas
  mostrar: A1:C3
  seleccionar: A1
descripcion: Google Sheets en la hoja Entregas. En la fila 2 están Luz, Calle Sur 9, piso 3 y martes. En la fila 3, Iván, Avenida Mar 45 y jueves.
```

### Solución

En C2, un clic: cambia la palabra entera, así que escribes viernes encima. En B2, un doble clic: solo borras el 3 y escribes 8, sin volver a escribir la calle.
