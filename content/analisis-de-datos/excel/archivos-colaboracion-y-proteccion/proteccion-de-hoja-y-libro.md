---
titulo: Proteger una hoja
orden: 30
busqueda: [protect sheet, protect workbook, locked cells, bloquear celdas, desbloquear celdas, la celda está protegida]
ensena: proteger-hoja
terminos: [Proteger hoja, Desproteger hoja, celda bloqueada, celdas bloqueadas, celda desbloqueada, celdas desbloqueadas]
requiere: [analisis-de-datos/excel/archivos-colaboracion-y-proteccion/xlsx-xlsm-y-csv]
referencia: https://support.microsoft.com/es-es/office/proteger-una-hoja-de-c%C3%A1lculo-3179efdb-1285-4d49-a9c3-f4ca36276de6
---

## Qué aprenderás

A dejar que otras personas escriban en unas celdas de tu hoja y no puedan borrar las demás.

## Para qué sirve

Le dejas viaje.xlsx a Leo para que corrija sus gastos. Sin darse cuenta, escribe 300 encima del total. La fórmula desaparece, y desde entonces el total dice 300 aunque cambien los gastos.

## Idea intuitiva

Un mueble tiene varios cajones y una palanca. Cada cajón trae un gancho. Con la palanca arriba, los ganchos no hacen nada. Al bajarla, sujeta por el gancho todos los cajones que lo tengan. Si quieres seguir abriendo el de los lápices, le quitas antes el gancho.

```datos
tablas:
  - nombre: 'con la palanca arriba'
    columnas: ['cajón', 'gancho', 'se abre']
    filas: [['lápices', 'no', 'sí'], ['papeles', 'sí', 'sí']]
  - nombre: 'con la palanca abajo'
    columnas: ['cajón', 'gancho', 'se abre']
    filas: [['lápices', 'no', 'sí'], ['papeles', 'sí', 'no']]
    resaltar: {filas: [2]}
descripcion: El cajón de los lápices no tiene gancho y el de los papeles sí. Con la palanca arriba se abren los dos. Con la palanca abajo se abre el de los lápices, y el de los papeles, resaltado, no.
```

En una hoja, el gancho es una marca que lleva cada celda, y la palanca es un botón.

## Definición precisa

- Cada celda tiene una marca que se llama **Bloqueada** (Locked). Viene puesta en todas. Por sí sola no hace nada.
- **Proteger hoja** (Protect Sheet) activa las marcas. Desde ese momento, una **celda bloqueada** no se puede cambiar, y una **celda desbloqueada**, sí. Tampoco se puede poner ni quitar la marca.
- **Desproteger hoja** (Unprotect Sheet) deja todo como al principio: las marcas siguen, pero no hacen nada.

La contraseña es opcional. Sin ella, cualquiera puede desproteger la hoja. Y aun con ella, Microsoft advierte que esto no es una medida de seguridad: evita descuidos, pero no detiene a quien esté decidido a cambiar la hoja.

## Ejemplo [1] · Proteger fórmulas

Leo podrá escribir en la lista de gastos, pero no en las cuentas de abajo.

1. Abre viaje.xlsx, ve a la hoja Gastos y selecciona A2:C4.
2. Pulsa Ctrl+1 (en Mac, Cmd+1). Se abre el cuadro Formato de celdas (Format Cells). Elige la pestaña Proteger (Protection) y quita la marca de Bloqueada:

```interfaz
app: excel-formato-de-celdas
resaltar: opciones
valores:
  pestanas-del-cuadro: ['Número', 'Alineación', 'Fuente', 'Borde', 'Relleno', 'Proteger']
  opciones: ['☐ Bloqueada', '☐ Oculta']
elegir: {pestanas-del-cuadro: 'Proteger'}
descripcion: El cuadro Formato de celdas con la pestaña Proteger elegida. Las opciones, resaltadas, son Bloqueada y Oculta, las dos sin marcar.
```

Pulsa Aceptar. No se nota nada: solo quitaste los ganchos. La otra opción, Oculta (Hidden), sirve para que no se vea la fórmula; déjala como está.

3. Pulsa Proteger hoja, en la pestaña Revisar (Review) de la cinta:

```interfaz
app: excel-menu
resaltar: boton
valores:
  cinta: ['Archivo', 'Inicio', 'Fórmulas', 'Datos', 'Revisar', 'Vista']
  boton: 'Proteger hoja'
elegir: {cinta: 'Revisar'}
descripcion: La cinta de Excel con la pestaña Revisar elegida y el botón Proteger hoja, resaltado.
```

4. En el cuadro, deja vacía la contraseña y no toques la lista:

```interfaz
app: excel-proteger-hoja
resaltar: contrasena
valores:
  contrasena: ''
  permisos: ['☑ Seleccionar celdas bloqueadas', '☑ Seleccionar celdas desbloqueadas', '☐ Formato de celdas', '☐ Formato de columnas']
descripcion: El cuadro Proteger hoja. Arriba está marcado Proteger hoja y contenido de celdas bloqueadas. La contraseña, resaltada, está vacía. En la lista de permisos están marcadas Seleccionar celdas bloqueadas y Seleccionar celdas desbloqueadas. Formato de celdas y Formato de columnas están sin marcar.
```

La figura muestra solo el principio de la lista. Dice qué más podrán hacer los demás, como dar formato o insertar filas. Pulsa Aceptar.

5. Haz de Leo. En C3 escribe 63 y pulsa Entrar. Te deja, y el total cambia. Después selecciona C5 y trata de escribir 300.

### Resultado

```interfaz
app: excel-aviso
resaltar: mensaje
valores:
  mensaje: 'La celda está en una hoja protegida. Para cambiarla, desproteja la hoja.'
  botones: ['Aceptar']
descripcion: Un aviso de Excel. Dice que la celda está en una hoja protegida y que, para cambiarla, hay que desproteger la hoja. Abajo está el botón Aceptar.
```

El texto exacto cambia según la versión de Excel. Pulsa Aceptar. La fórmula de C5 sigue en su sitio, y ya suma los 63 de Leo:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: viaje.xlsx - Excel
  barra-de-formulas: '=SUM(C2:C4)'
  pestanas: ['Gastos', 'Personas']
hoja:
  datos:
    - ['gasto', 'pagó', 'importe']
    - ['cabaña', 'Ana', '180']
    - ['gasolina', 'Leo', '63']
    - ['comida', 'Eva', '84']
    - ['total', '', '327']
    - ['personas', '', '3']
    - ['cada uno', '', '109']
  desde: A1
  pestana: Gastos
  mostrar: A1:C7
  seleccionar: C5
descripcion: La hoja Gastos con la gasolina en 63. El total es 327 y a cada uno le tocan 109. C5 está seleccionada y la barra de fórmulas, resaltada, conserva =SUM(C2:C4).
```

Para la ficha siguiente, vuelve a escribir 60 en C3, pulsa Revisar > Desproteger hoja y guarda el libro. El botón es el mismo de antes: cambia de nombre mientras la hoja está protegida.

## Comprueba

Imagina, sin tocar la hoja, que la proteges otra vez igual que hoy. Llega una cuarta persona al viaje y hay que escribir 4 en C6. ¿Excel te deja? Si no, ¿qué harías para que la próxima vez se pueda?

### Respuesta

No. C6 no está en A2:C4, así que conserva su marca de bloqueada.

Desprotege la hoja, quita la marca de Bloqueada en C6 y vuelve a protegerla. El orden importa, porque con la hoja protegida esa marca no se puede quitar.

## Error frecuente

Proteger la hoja sin desbloquear nada antes. Le mandas el libro a Leo, trata de escribir su gasolina en C3 y le sale el mismo aviso que a ti en C5.

Todas las celdas vienen bloqueadas, así que al proteger la hoja no se puede escribir en ninguna. Desprotege la hoja, desbloquea las celdas donde los demás deben escribir y protégela de nuevo.

## Para recordar

Primero decide dónde se puede escribir; la protección va al final.

## Ejercicio

Para correr en una carrera se pagan 3 por kilómetro. Los corredores se anotan en esta hoja, uno por fila, hasta la fila 21:

```datos
tablas:
  - nombre: 'carrera, desde A1'
    columnas: ['nombre', 'kilómetros', 'precio']
    filas: [['(vacío)', '(vacío)', '=B2*3'], ['(vacío)', '(vacío)', '=B3*3'], ['…', '…', '…']]
descripcion: 'Una hoja con los títulos nombre, kilómetros y precio en la fila 1. En las filas siguientes, nombre y kilómetros están vacíos y precio tiene una fórmula: =B2*3 en la fila 2 y =B3*3 en la fila 3. Sigue igual.'
```

1. ¿Qué rango desbloqueas para que puedan anotarse y no toquen los precios?
2. La proteges sin contraseña. A la semana, C8 tiene un 5 escrito. Tú desbloqueaste solo lo que debías. ¿Qué pudo pasar?
3. Arreglas C8 y vuelves a proteger la hoja, igual que antes. Un corredor selecciona B1, donde dice kilómetros, y escribe distancia. ¿Qué pasa?

### Solución

1. A2:B21, el nombre y los kilómetros de cada corredor.
2. Alguien desprotegió la hoja, cosa que sin contraseña puede hacer cualquiera, y escribió encima de la fórmula.
3. Sale el aviso, y B1 sigue diciendo kilómetros. No está en el rango que desbloqueaste, así que conserva su marca.
