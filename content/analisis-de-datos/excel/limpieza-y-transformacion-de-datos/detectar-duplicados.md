---
titulo: Detectar duplicados
orden: 20
busqueda: [duplicate, COUNTIF, clave repetida]
ensena: fila-duplicada
terminos: [fila duplicada, filas duplicadas]
requiere: [analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas, analisis-de-datos/excel/tablas-de-excel/expansion-y-redimensionamiento, analisis-de-datos/excel/tablas-de-excel/columna-calculada-y]
referencia: https://support.microsoft.com/es-es/Excel/get-started/filter-for-unique-values-or-remove-duplicate-values
---

## Qué aprenderás

A señalar las filas cuyo correo aparece más de una vez, sin borrar ninguna.

## Para qué sirve

Vas a escribir a las personas de Leads, la hoja de posibles clientes. Alguna dejó su correo varias veces y recibiría el mismo mensaje repetido. Antes de quitar filas, quieres ver cuáles son.

## Idea intuitiva

Alguien lee en voz alta los nombres de unas papeletas y tú haces una marca junto a cada nombre. Si uno acaba con más de una marca, está repetido.

```datos
tablas:
  - nombre: los contactos de Leads
    columnas: [lead_id, email, veces]
    filas:
      - ['1', ana@example.com, '3']
      - ['2', luis@example.com, '1']
      - ['3', ana@example.com, '3']
      - ['4', eva@example.com, '1']
      - ['5', ana@example.com, '3']
    resaltar: {filas: [1, 3, 5]}
descripcion: Cinco contactos con su número (lead_id), su correo (email) y las veces que sale ese correo. El de Ana sale tres veces, en los contactos 1, 3 y 5, resaltados. Los de Luis y Eva salen una vez.
```

## Definición precisa

La clave es la columna, o el grupo de columnas, que debería distinguir cada fila. Una **fila duplicada** tiene la misma clave que otra. Por eso hay que decidir antes qué es cada fila. Si es una persona, su correo sirve de clave. Si es un pedido, sirve su número.

## Ejemplo [1] · Marcar correos repetidos

1. Copia la hoja Leads, como hiciste con Sales: haz clic con el botón derecho en su pestaña y elige Mover o copiar. En la lista de hojas elige Scratch, para que la copia quede delante de ella. Marca Crear una copia y pulsa Entrar. Haz doble clic en la pestaña nueva, escribe LeadsCopy y pulsa Entrar.
2. En D1, justo a la derecha del último encabezado, escribe repetido y pulsa Entrar. La tabla crece hasta la columna D.
3. En D2 escribe la fórmula y pulsa Entrar. Excel la copia hasta D6. Vuelve a hacer clic en D2.

```excel
=COUNTIF($B$2:$B$6,B2)>1
```

COUNTIF (CONTAR.SI) cuenta cuántas veces está el correo de B2 en la lista de correos, B2:B6. Los signos `$` fijan esa lista, así que todas las filas miran los mismos cinco correos. B2 va sin ellos para que en la fila siguiente sea B3. Al final, `>1` pregunta si hay más de uno.

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=COUNTIF($B$2:$B$6,B2)>1'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, LeadsCopy, Scratch, Jan, Feb]
hoja:
  datos:
    - [lead_id, email, source, repetido]
    - ['1', ana@example.com, Ads, 'TRUE']
    - ['2', luis@example.com, Organic, 'FALSE']
    - ['3', ana@example.com, Referral, 'TRUE']
    - ['4', eva@example.com, Ads, 'FALSE']
    - ['5', ana@example.com, Ads, 'TRUE']
  pestana: LeadsCopy
  mostrar: C1:D6
  seleccionar: D2
  tabla: A1:D6
descripcion: Las columnas C y D de la hoja LeadsCopy. La C, source, dice de dónde llegó cada contacto. La D, nueva, se llama repetido y muestra TRUE en las filas 2, 4 y 6 y FALSE en las filas 3 y 5. Con D2 seleccionada, la barra de fórmulas muestra =COUNTIF($B$2:$B$6,B2)>1.
```

La columna C, source (origen), no interviene. Lo que se compara es el correo, así que lee cada respuesta junto al suyo:

```datos
tablas:
  - nombre: LeadsCopy, columnas B y D
    columnas: [fila, email, repetido]
    filas:
      - ['2', ana@example.com, 'TRUE']
      - ['3', luis@example.com, 'FALSE']
      - ['4', ana@example.com, 'TRUE']
      - ['5', eva@example.com, 'FALSE']
      - ['6', ana@example.com, 'TRUE']
    resaltar: {filas: [1, 3, 5]}
descripcion: El correo y la respuesta de cada fila de LeadsCopy. Las filas 2, 4 y 6, resaltadas, tienen ana@example.com y TRUE. La fila 3, de Luis, y la 5, de Eva, tienen FALSE.
```

Los tres TRUE son los contactos 1, 3 y 5, todos con el correo de Ana. También está marcado el primero, que es el que querrás conservar. La fórmula solo señala: las cinco filas siguen ahí.

Deja LeadsCopy como estaba: pulsa Ctrl+Z (Deshacer) varias veces, hasta que desaparezca la columna repetido.

## Comprueba

En Sales, el cliente C1 está en los pedidos 101, 103 y 106. ¿Son filas duplicadas?

### Respuesta

No. En Sales cada fila es un pedido y su clave es order_id, que no se repite. Un mismo cliente puede comprar varias veces.

## Error frecuente

Escribir la fórmula sin los `$`: `=COUNTIF(B2:B6,B2)>1`. En la fila 6 pasa a ser `=COUNTIF(B6:B10,B6)>1`, que ya no mira los correos de arriba, y da FALSE. El último correo de Ana parecería único.

## Para recordar

Antes de contar, completa la frase «cada fila es…».

Si casi todo sale TRUE, quizá elegiste mal la clave.

## Ejercicio

Tienes cuatro facturas en una hoja nueva y sospechas que una se anotó dos veces.

```datos
tablas:
  - nombre: facturas
    columnas: [celda, factura]
    filas: [[A2, F-10], [A3, F-11], [A4, F-10], [A5, F-12]]
descripcion: Cuatro celdas con números de factura. A2 y A4 guardan F-10, A3 guarda F-11 y A5 guarda F-12.
```

¿Qué fórmula escribes en B2 para copiarla hasta B5 y qué da en cada fila?

### Solución

`=COUNTIF($A$2:$A$5,A2)>1`. Da TRUE en B2 y B4, las dos veces que está F-10, y FALSE en B3 y B5.
