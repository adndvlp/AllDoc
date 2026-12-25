---
titulo: Fechas y horas
orden: 40
ensena: fraccion-de-dia
terminos: [fracción de día, fracción de un día, fracción del día]
referencia: https://developers.google.com/workspace/sheets/api/guides/formats?hl=es-419
busqueda: [Fechas y horas, medir un día, hora, fracción de un día, horas trabajadas, turno]
requiere: [analisis-de-datos/google-sheets/tipos-y-formatos/formato-de-numero, analisis-de-datos/google-sheets/tipos-y-formatos/fecha-como-numero]
---

## Qué aprenderás

A saber qué número guarda una hora, para calcular con ella sin sorpresas.

## Para qué sirve

Eva entra a las 12:00, sale a las 18:00 y cobra 40 por hora. Son 240. Pero si multiplicas en la hoja la resta de las dos horas por 40, el resultado es 10.

## Idea intuitiva

Si un día entero vale 1, medio día vale 0.5 y un cuarto de día, 0.25. Las horas son porciones de ese 1, como las de una pizza.

```datos
tablas:
  - nombre: qué parte del día ha pasado
    columnas: [hora, número]
    filas: [['6:00', '0.25'], ['12:00', '0.5'], ['18:00', '0.75']]
descripcion: A las 6:00 ha pasado un cuarto del día, 0.25. A las 12:00, la mitad, 0.5. A las 18:00, tres cuartos, 0.75.
```

## Definición precisa

Google Sheets guarda una fecha con su hora en un solo número. La parte entera, a la izquierda del punto, cuenta los días. Los decimales son la hora, como **fracción de un día**: la parte del día que ya pasó. El 1 de enero de 1900 al mediodía es 2.5: dos días desde la fecha de inicio y medio día más.

## Ejemplo [1] · Medir una parte del día

¿Qué número guarda Google Sheets para las 12:00? A esa hora han pasado 12 de las 24 horas. Pruébalo en la hoja Practica de Tienda:

```excel probar
=12/24
```

### Resultado

```text
0.5
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: "=12/24"
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['0.5', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica del archivo Tienda. A1 contiene =12/24 y muestra 0.5.
```

La barra (/) divide: 12 entre 24 es 0.5. Las 12:00 son medio día. Una hora sola es 1 ÷ 24, un número muy chico.

## Ejemplo [2] · Ver el número de una hora

1. En Papelería, agrega una hoja y llámala Turnos. Escribe los títulos persona, entrada y salida en la fila 1.
2. En la fila 2 escribe Eva, 12:00 y 18:00.
3. Selecciona B2:C2 y elige Formato > Número > Número (Number):

```interfaz
app: google-sheets-menu
resaltar: lista
valores:
  menu: [Archivo, Editar, Ver, Insertar, Formato, Datos, …]
  opcion: [Número ▸]
  lista: [Automático, …, Número, Porcentaje, …, Moneda, …, Fecha, Hora, …]
elegir:
  menu: Formato
  lista: Número
descripcion: El menú Formato de Google Sheets está abierto en la opción Número. En su lista está elegida la opción que también se llama Número. Más abajo están Fecha y Hora.
```

### Resultado

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: […, Turnos]
hoja:
  datos:
    - ['persona', 'entrada', 'salida']
    - ['Eva', '0.50', '0.75']
    - ['', '', '']
  pestana: Turnos
  mostrar: A1:C3
  seleccionar: B2:C2
descripcion: La hoja Turnos con B2:C2 seleccionado. Con el formato Número, la entrada de Eva se ve como 0.50 y la salida, como 0.75.
```

La entrada es 0.5, como calculaste, y la salida, 18 ÷ 24 = 0.75. Para volver a verlas como horas, elige la opción Hora (Time) de la misma lista.

## Comprueba

¿Qué número guarda una celda en la que escribes 3:00?

### Respuesta

0.125, porque 3 ÷ 24 = 0.125. Con el formato Número verías 0.13, por los dos decimales.

## Error frecuente

Multiplicar horas por un precio como si fueran cantidades. En D2 de Turnos, `=(C2-B2)*40` vale 10 y no 240: la resta da 0.25, un cuarto de día, y no 6 horas. Los paréntesis hacen que la resta vaya primero.

Pasa los días a horas multiplicando también por 24: `=(C2-B2)*24*40` vale 240. Si D2 se ve como una hora, elige Formato > Número > Número.

## Para recordar

Si una cuenta con horas da un número demasiado chico, seguramente está en días.

Medianoche es 0 y mediodía, 0.5.

## Ejercicio

Un auto entró al estacionamiento a las 8:00 y salió a las 20:00. Cada hora cuesta 15. ¿Qué número da `=C2-B2`? ¿Cuántas horas son? ¿Qué escribes en D2 para saber cuánto paga, y cuánto es?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Estacionamiento
  pestanas: [Entradas]
hoja:
  datos:
    - ['auto', 'entrada', 'salida', 'a pagar']
    - ['ABC-12', '8:00', '20:00', '']
  pestana: Entradas
  mostrar: A1:D2
  seleccionar: D2
descripcion: La hoja Entradas del archivo Estacionamiento. El auto ABC-12 entró a las 8:00 y salió a las 20:00. La celda a pagar, D2, está vacía.
```

### Solución

Da 0.5, medio día: son 12 horas. En D2 va `=(C2-B2)*24*15`, y paga 180.
