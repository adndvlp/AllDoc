---
titulo: Quitar duplicados
orden: 30
busqueda: [remove duplicates, deduplicar]
ensena: quitar-duplicados
terminos: [Quitar duplicados]
requiere: [analisis-de-datos/excel/limpieza-y-transformacion-de-datos/detectar-duplicados]
referencia: https://support.microsoft.com/es-es/Excel/get-started/filter-for-unique-values-or-remove-duplicate-values
---

## Qué aprenderás

A eliminar las filas que repiten un dato y a saber cuál se queda.

## Para qué sirve

Quieres enviar un solo mensaje a cada persona de Leads, y ana@example.com está tres veces. Necesitas una lista con una fila por correo.

## Idea intuitiva

Repasas un montón de tarjetas de arriba abajo. La primera de cada correo se queda. Si ese correo vuelve a salir, tiras la tarjeta entera, con todo lo que lleva escrito.

```datos
tablas:
  - nombre: antes
    columnas: [lead_id, email]
    filas: [['1', ana@example.com], ['2', luis@example.com], ['3', ana@example.com], ['4', eva@example.com], ['5', ana@example.com]]
    resaltar: {filas: [3, 5]}
  - nombre: después
    columnas: [lead_id, email]
    filas: [['1', ana@example.com], ['2', luis@example.com], ['4', eva@example.com]]
operacion: quitar los correos repetidos
descripcion: Antes hay cinco contactos y el correo de Ana está en el 1, el 3 y el 5. Se quitan el 3 y el 5, resaltados, porque repiten un correo que ya salió. Quedan el 1, el 2 y el 4.
```

## Definición precisa

**Quitar duplicados** (Remove Duplicates) elimina filas repetidas de una tabla o de un rango. Tú marcas qué columnas se comparan. Según la ayuda de Excel, conserva la primera aparición y elimina las demás filas de la tabla, con todas sus columnas, también las que no marcaste. Lo que haya fuera de la tabla no se mueve.

## Ejemplo [1] · Dejar un contacto por correo

1. Abre LeadsCopy, la copia de Leads que hiciste para marcar los correos repetidos. Si no la tienes, copia la hoja Leads y ponle ese nombre. Haz clic en A2, una celda de la tabla.
2. En la pestaña Datos (Data) de la cinta, pulsa Quitar duplicados.
3. Se abre un cuadro con todas las columnas marcadas. Haz clic en las casillas de lead_id y source (origen) para desmarcarlas, y deja marcada email, la que se compara. Deja marcada también Mis datos tienen encabezados (My data has headers): así la primera fila no cuenta como un contacto.

```interfaz
app: excel-quitar-duplicados
resaltar: columnas
valores:
  columnas: [☐ lead_id, ☑ email, ☐ source]
  botones: [Aceptar, Cancelar]
elegir:
  botones: Aceptar
descripcion: El cuadro Quitar duplicados. En la lista de columnas, resaltada, solo email está marcada. La casilla Mis datos tienen encabezados está marcada y el botón Aceptar, elegido.
```

4. Pulsa Aceptar (OK). Un aviso dice cuántas filas quitó y cuántas quedan. Ciérralo con Aceptar.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '1'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, LeadsCopy, Scratch, Jan, Feb]
hoja:
  datos:
    - [lead_id, email, source]
    - ['1', ana@example.com, Ads]
    - ['2', luis@example.com, Organic]
    - ['4', eva@example.com, Ads]
  pestana: LeadsCopy
  mostrar: A1:B4
  seleccionar: A2
  tabla: A1:C4
descripcion: Las columnas A y B de la hoja LeadsCopy después de quitar los repetidos. Quedan tres contactos, el 1 de Ana, el 2 de Luis y el 4 de Eva, en las filas 2 a 4.
```

Quitó dos filas y quedan tres: los contactos 1, 2 y 4. Del correo de Ana se conserva el contacto 1, que está más arriba. En la columna C, source, el 1 dice Ads (anuncios). El 3 decía Referral (recomendación), y ese dato se fue con su fila.

Deja LeadsCopy como estaba: pulsa Ctrl+Z (Deshacer) y vuelven los cinco contactos.

## Comprueba

Repites los pasos, pero marcas email y source. ¿Qué contactos quedan?

```datos
tablas:
  - nombre: los cinco contactos
    columnas: [lead_id, correo de, source]
    filas:
      - ['1', Ana, Ads]
      - ['2', Luis, Organic]
      - ['3', Ana, Referral]
      - ['4', Eva, Ads]
      - ['5', Ana, Ads]
descripcion: Los cinco contactos, con el nombre de la persona en lugar de su correo. El correo de Ana está en el 1 y el 5, con Ads, y en el 3, con Referral. El de Luis está en el 2, con Organic, y el de Eva en el 4, con Ads.
```

### Respuesta

Quedan el 1, el 2, el 3 y el 4. Solo el 5 repite a la vez un correo y un origen que ya salieron, los del 1.

## Error frecuente

Dejar marcadas las tres columnas. Cada fila tiene su propio lead_id, así que no hay dos iguales y Excel no quita ninguna. Marca solo las columnas que hacen que dos filas sean la misma cosa.

## Nota

Según la ayuda de Excel, se compara lo que se ve en la celda. La misma fecha con dos formatos distintos cuenta como dos valores diferentes.

## Para recordar

Marcas poco y se va mucho: revisa qué pierdes en las otras columnas.

Si prefieres conservar otra fila, ordena antes la tabla para que quede arriba.

## Ejercicio

En SalesCopy los pedidos están del más antiguo al más reciente. Quieres quedarte con el primer pedido de cada cliente.

```datos
tablas:
  - nombre: pedidos de Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, customer_id]
    filas: [['101', C1], ['102', C2], ['103', C1], ['104', C3], ['105', C2], ['106', C1], ['107', C4], ['108', C3]]
descripcion: Los ocho pedidos con su cliente. C1 está en el 101, el 103 y el 106; C2, en el 102 y el 105; C3, en el 104 y el 108; y C4, en el 107.
```

¿Qué columna dejas marcada y qué pedidos quedan?

### Solución

Solo customer_id. Quedan el 101 de C1, el 102 de C2, el 104 de C3 y el 107 de C4. Los otros cuatro son compras posteriores de los mismos clientes.
