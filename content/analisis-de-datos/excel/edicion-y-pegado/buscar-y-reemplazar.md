---
titulo: Buscar y reemplazar
orden: 60
ensena: buscar-y-reemplazar
terminos: [Reemplazar con, Reemplazar todos]
requiere: [analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas]
referencia: https://support.microsoft.com/es-es/office/buscar-o-reemplazar-texto-y-n%C3%BAmeros-en-una-hoja-de-c%C3%A1lculo-0e304ca5-ecef-4808-b90f-fdb42f892e90
busqueda: [find, replace, buscar, reemplazar, sustituir texto]
---

## Qué aprenderás

A cambiar un texto por otro en muchas celdas a la vez.

## Para qué sirve

En la columna status de Sales, cancelled va con dos l. Quieres unificarlo con la grafía canceled, con una. Aquí hay ocho filas; con miles, buscar a ojo sería imposible.

## Idea intuitiva

Dices qué texto buscar y por cuál cambiarlo, y Excel recorre las celdas por ti.

```datos
tablas:
  - nombre: antes
    columnas: [status]
    filas: [[completed], [completed], [cancelled], [completed]]
  - nombre: después
    columnas: [status]
    filas: [[completed], [completed], [canceled], [completed]]
    resaltar: {filas: [3]}
operacion: cancelled → canceled
descripcion: Cuatro estados de pedido. Tras reemplazar cancelled por canceled, solo cambia la tercera fila, que va resaltada.
```

## Definición precisa

Según la ayuda de Excel, el cuadro **Buscar y reemplazar** (Find and Replace) cambia el texto de Buscar por el de **Reemplazar con** (Replace with). **Reemplazar todos** (Replace All) cambia todas las coincidencias de una vez.

## Ejemplo [1] · Uniformar estado

1. Trabaja en SalesCopy, la copia de Sales, para no tocar los datos originales.
2. Selecciona G2:G9, los estados. Así el cambio solo afecta a esas celdas.
3. En Inicio, pulsa Buscar y seleccionar (Find & Select) y elige Reemplazar.

```interfaz
app: excel-menu
resaltar: [boton, lista]
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: Buscar y seleccionar ▾
  lista: [Buscar…, Reemplazar…, …]
elegir:
  cinta: Inicio
  lista: Reemplazar…
descripcion: La pestaña Inicio elegida. Debajo, el botón Buscar y seleccionar con su lista abierta y Reemplazar elegido.
```

4. Escribe cancelled en Buscar y canceled en Reemplazar con. Pulsa Reemplazar todos.

```interfaz
app: excel-buscar-y-reemplazar
resaltar: [buscar, reemplazar-con]
valores:
  pestanas-del-cuadro: [Buscar, Reemplazar]
  buscar: cancelled
  reemplazar-con: canceled
  botones: [Reemplazar todos, Reemplazar, Buscar todos, Buscar siguiente, Cerrar]
elegir:
  pestanas-del-cuadro: Reemplazar
  botones: Reemplazar todos
descripcion: El cuadro Buscar y reemplazar en su pestaña Reemplazar. Buscar dice cancelled y Reemplazar con dice canceled. Debajo, el botón Opciones >>. Abajo, el botón Reemplazar todos está elegido.
```

5. Excel avisa cuántos reemplazos hizo. Pulsa Aceptar en el aviso y luego Cerrar.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: completed
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', '', '', '', '', '', status]
    - ['', '', '', '', '', '', completed]
    - ['', '', '', '', '', '', completed]
    - ['', '', '', '', '', '', canceled]
    - ['', '', '', '', '', '', completed]
  pestana: SalesCopy
  mostrar: G1:G5
  seleccionar: G2:G5
descripcion: Excel en la hoja SalesCopy, copia de Sales, tras pulsar Aceptar en el aviso y Cerrar. La columna status muestra completed, completed, canceled y completed; la parte visible de la selección va de G2 a G5.
```

Solo G4 cambia a canceled: era la única celda con cancelled.

## Comprueba

En SalesCopy reemplazas completed por done en G2:G9. ¿Cuántas celdas cambian?

### Respuesta

Seis: todas las de completed. G4 y G8 dicen canceled y pending, así que no cambian.

## Error frecuente

Reemplazar un texto que también va dentro de otros. Con una sola celda seleccionada, Excel busca en toda la hoja: cambiar ana por Ana en Scratch tocaría también los correos de la columna O. Pulsa Opciones >> y marca Coincidir con el contenido de toda la celda (Match entire cell contents):

```interfaz
app: excel-buscar-y-reemplazar
resaltar: opciones
valores:
  pestanas-del-cuadro: [Buscar, Reemplazar]
  buscar: ana
  reemplazar-con: Ana
  boton-opciones: Opciones <<
  opciones: [☐ Coincidir mayúsculas y minúsculas, ☑ Coincidir con el contenido de toda la celda]
elegir:
  pestanas-del-cuadro: Reemplazar
descripcion: El cuadro Buscar y reemplazar con ana en Buscar y Ana en Reemplazar con, después de pulsar Opciones >>. En las opciones, resaltadas, está marcada Coincidir con el contenido de toda la celda, así que ana@example.com ya no cambia.
```

## Para recordar

Reemplazar todos cambia cada coincidencia de una vez.

Seleccionar antes un rango limita dónde se cambia.

Un texto corto también aparece dentro de otros.

## Ejercicio

En SalesCopy, la columna channel, la H, dice Store en varias celdas y quieres que diga tienda. ¿Qué seleccionas, qué escribes y cuántas celdas cambian?

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: channel
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', '', '', '', '', '', '', channel]
    - ['', '', '', '', '', '', '', Online]
    - ['', '', '', '', '', '', '', Store]
    - ['', '', '', '', '', '', '', Online]
    - ['', '', '', '', '', '', '', Online]
  pestana: SalesCopy
  mostrar: H1:H5
  seleccionar: H1
descripcion: Excel en la hoja SalesCopy. La columna channel empieza con Online, Store, Online y Online; la maqueta muestra solo las cuatro primeras filas de pedidos.
```

### Solución

Selecciona H2:H9. Escribe Store en Buscar y tienda en Reemplazar con, y pulsa Reemplazar todos. Cambian tres celdas: las de los pedidos 102, 105 y 107.
