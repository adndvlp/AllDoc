---
titulo: Tipos e identificadores
orden: 70
busqueda: [data type, leading zeros]
ensena: identificador
terminos: [identificador, identificadores]
referencia: https://support.microsoft.com/es-ES/Excel/format-numbers-as-text
---

## Qué aprenderás

A distinguir un código de una cantidad y a guardarlo sin perder sus ceros.

## Para qué sirve

El código de un cliente es 00123. Lo escribes en Excel y la celda muestra 123. Cuando buscas 00123, no aparece.

## Idea intuitiva

En un equipo, la camiseta 10 no vale el doble que la 5. El número no mide nada: solo dice quién es cada jugador.

```datos
tablas:
  - nombre: ¿cantidad o código?
    columnas: [dato, ¿se suma?, formato]
    filas: [[importe 300, sí, General], [pedido 101, 'no', General], [código 00123, 'no', Texto]]
    resaltar: {filas: [3]}
descripcion: Un importe de 300 se puede sumar y lleva el formato General. El pedido 101 no se suma, pero no pierde nada con el formato General. El código 00123, resaltado, no se suma y necesita el formato Texto por sus ceros.
```

## Definición precisa

Un **identificador** es un dato que nombra una cosa y la distingue de las demás, aunque solo lleve cifras. Guárdalo como texto si empieza por cero o tiene más de 15 cifras. Como número, Excel quita los ceros de delante y, según su ayuda, cambia por ceros las cifras que siguen a la 15. Uno corto, como el pedido 101, puede quedarse como número.

## Ejemplo [1] · Conservar ceros iniciales

1. Haz clic en A1581 de Scratch, que está vacía.
2. En la pestaña Inicio (Home) de la cinta, abre la lista de formatos de número, que ahora dice General, y elige Texto (Text). Está casi al final.

```interfaz
app: excel-menu
resaltar: [boton, lista]
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: General ▾
  lista: [General, Número, Moneda, …, Texto]
elegir:
  cinta: Inicio
  lista: Texto
descripcion: La cinta con la pestaña Inicio elegida. Debajo, el botón General con su lista abierta y Texto elegido.
```

3. Escribe 00123 y pulsa Entrar. Vuelve a hacer clic en A1581.

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '00123'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['00123', '']
    - ['', '']
  desde: A1581
  pestana: Scratch
  mostrar: A1581:B1582
  seleccionar: A1581
descripcion: Excel en la hoja Scratch con A1581 seleccionada. La celda y la barra de fórmulas, resaltadas, muestran 00123, con sus dos ceros delante.
```

La celda guarda los cinco caracteres. Excel puede ponerle un triángulo verde en la esquina para avisar de que hay un número guardado como texto. Aquí es justo lo que quieres, así que déjalo.

## Comprueba

En Sales están las columnas order_id, customer_id, quantity y amount. ¿Cuáles son identificadores?

### Respuesta

order_id y customer_id: uno nombra un pedido y el otro, un cliente. Los números de pedido, del 101 al 108, no pierden nada como números. quantity y amount son cantidades, unidades e importe, y sumarlas tiene sentido.

## Error frecuente

Elegir Texto cuando la celda ya muestra 123. Los dos ceros se perdieron al escribir y el formato no los devuelve. Con el formato Texto ya puesto, escribe otra vez 00123.

## Para recordar

Si sumar dos de ellos no dice nada, son nombres, no cantidades.

Primero el formato Texto; después, el código.

## Ejercicio

Vas a anotar tres datos de un socio: su teléfono, 0612345678; su descuento, 15 euros; y su número de socio, 1234567890123456. ¿Cuáles guardas como texto y qué pasaría si no lo hicieras?

### Solución

El teléfono y el número de socio. Como número, el teléfono perdería el 0 de delante. El número de socio tiene 16 cifras: la última pasaría de 6 a 0 y en la barra de fórmulas leerías 1234567890123450. El descuento es una cantidad y se queda como número.
