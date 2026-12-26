---
titulo: IF
orden: 20
ensena: funcion-if
terminos: [IF]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno]
referencia: https://support.google.com/docs/answer/3093364?hl=es-419
busqueda: [IF, marcar pedido válido, SI, si entonces si no, condicional, elegir entre dos resultados]
---

## Qué aprenderás

A escribir una fórmula que elige entre dos resultados.

## Para qué sirve

En Ventas, el estado de cada pedido está en inglés: completed si se completó y cancelled si se canceló. Quieres una celda que diga, sin rodeos, si hubo venta o no.

## Idea intuitiva

Antes de salir miras por la ventana. Si llueve, llevas paraguas; si no llueve, lentes de sol. Siempre llevas una de las dos cosas, y nunca las dos.

```datos
tablas:
  - nombre: qué llevas al salir
    columnas: [¿llueve?, llevas]
    filas:
      - ['TRUE', paraguas]
      - ['FALSE', lentes de sol]
descripcion: Una pregunta y dos salidas. Si llueve es TRUE, llevas paraguas. Si es FALSE, llevas lentes de sol.
```

## Definición precisa

La función **IF** (SI en español) contesta una pregunta y devuelve uno de dos resultados. Recibe tres argumentos, en este orden:

1. la pregunta, que casi siempre es una comparación;
2. el resultado si la respuesta es TRUE;
3. el resultado si la respuesta es FALSE.

Cada resultado puede ser un texto entre comillas, un número, una celda o una cuenta.

## Ejemplo [1] · Marcar pedido válido

El estado del pedido 104 está en H5:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: H1:J5
  seleccionar: H5
descripcion: La hoja Ventas del archivo Tienda. Las filas 2, 3 y 4 dicen completed. H5, seleccionada, dice cancelled.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=IF(Ventas!H5="completed","Venta","No venta")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
No venta
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=IF(Ventas!H5="completed","Venta","No venta")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['No venta', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra No venta y la barra de fórmulas, la fórmula con IF.
```

La pregunta es si H5 dice completed. Dice cancelled, así que la respuesta es FALSE e IF devuelve el tercer argumento. Con H4, que sí dice completed, devolvería Venta.

## Comprueba

La tienda cobra 50 por el envío, y lo regala desde 500. El importe del pedido 103 está en J4 y vale 600. ¿Qué fórmula da lo que se cobra por enviarlo, y cuánto es?

### Respuesta

`=IF(Ventas!J4>=500,0,50)`, que da 0. Los números van sin comillas, para poder sumarlos después.

## Error frecuente

Escribir los dos resultados al revés. El pedido 104 se canceló, y A1 dice que hubo venta:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=IF(Ventas!H5="completed","No venta","Venta")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Venta', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con los dos textos cambiados de lugar. A1 muestra Venta, aunque el pedido de H5 dice cancelled.
```

No sale ningún error, porque la fórmula está bien escrita; lo que está mal es el orden. Léela en voz alta: «¿está completado? Entonces, Venta; si no, No venta». Así pones cada texto en su lugar.

## Nota

Si olvidas las comillas de un texto, la celda muestra un error (`#NAME?`). Google Sheets cree que es el nombre de algo, lo busca y no lo encuentra.

## Para recordar

La primera coma se lee «entonces»; la segunda, «si no».

## Ejercicio

En un club anotas cuántos meses debe cada socio. ¿Qué escribes en C2 para que diga «al día» si no debe nada y «debe» si debe alguno, y poder copiarlo hasta C4? ¿Y en D2 para el recargo, que es de 20 para quien debe 2 meses o más y de 0 para los demás? ¿Qué muestran las seis celdas?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Club
  pestanas: [Cuotas]
hoja:
  datos:
    - ['socio', 'meses', 'situación', 'recargo']
    - ['Nora', 0, '', '']
    - ['Iván', 2, '', '']
    - ['Sara', 1, '', '']
  pestana: Cuotas
  mostrar: A1:D4
  seleccionar: C2
descripcion: La hoja Cuotas del archivo Club. Nora debe 0 meses; Iván, 2, y Sara, 1. Las columnas C, situación, y D, recargo, están vacías.
```

### Solución

En C2, `=IF(B2=0,"al día","debe")`: al día, debe y debe. En D2, `=IF(B2>=2,20,0)`: 0, 20 y 0. En las dos fórmulas la referencia va sin $, para que cada fila mire sus propios meses.
