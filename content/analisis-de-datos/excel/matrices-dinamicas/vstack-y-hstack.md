---
titulo: VSTACK y HSTACK
orden: 100
busqueda: [apilarv, apilarh, unir matrices]
ensena: apilar-matrices
terminos: [VSTACK, APILARV, HSTACK, APILARH, apilar matrices]
referencia: https://support.microsoft.com/es-es/excel/functions/vstack-function
---

## Qué aprenderás

A unir dos rangos en una sola lista, uno debajo del otro o uno al lado del otro.

## Para qué sirve

Dos personas llevan por separado su lista de clientes. Para enviar una sola invitación necesitas todos los nombres en una columna, sin volver a copiarlos cada vez que alguien corrige uno.

## Idea intuitiva

Piensa en tiras de papel con nombres escritos. Si pegas la segunda debajo de la primera, la tira se alarga. Si pegas otra tira a la derecha, cada nombre queda junto a un dato más.

```datos
tablas:
  - nombre: tira 1
    columnas: [nombre]
    filas: [[Ana], [Luis]]
  - nombre: tira 2
    columnas: [nombre]
    filas: [[Marta], [Leo]]
  - nombre: tira unida
    columnas: [nombre]
    filas: [[Ana], [Luis], [Marta], [Leo]]
    resaltar: {filas: [3, 4]}
operacion: pegar debajo
descripcion: La primera tira contiene a Ana y a Luis. La segunda contiene a Marta y a Leo. Al pegarla debajo queda una tira de cuatro nombres. Las dos últimas filas, resaltadas, vienen de la segunda tira.
```

## Definición precisa

VSTACK (APILARV) apila matrices en vertical, en el orden en que las escribes. Cada matriz puede ser un rango o un texto entre comillas. El resultado tiene tantas filas como todas juntas y tantas columnas como la más ancha. HSTACK (APILARH) las une en horizontal. El resultado tiene tantas columnas como todas juntas y tantas filas como la más alta. Si una matriz se queda corta, las celdas que faltan muestran `#N/A`, aviso de dato no disponible.

## Ejemplo [1] · Reunir dos listas de nombres en una columna

```datos
tablas:
  - nombre: Customers
    fuente: excel-ventas@1/Customers
    columnas: [customer_id, name]
    filas: [[C1, Ana], [C2, Luis], [C3, Marta], [C4, Leo], [C5, Eva]]
    resaltar: {filas: [1, 2]}
descripcion: En Customers, los nombres resaltados, Ana y Luis, ocupan B2:B3 en la columna name. Marta y Leo ocupan B4:B5. Eva, en B6, queda fuera de los dos rangos. La columna customer_id contiene sus códigos.
```

1. En Customers, localiza en la columna name los rangos B2:B3 y B4:B5. Aquí están en la misma hoja para que los revises de un vistazo, pero cada uno podría venir de una hoja distinta.

2. En A1221 de Scratch escribe VSTACK con los dos rangos separados por una coma. `Customers!` indica de qué hoja sale cada uno. Deja libres las tres celdas de abajo, pulsa Entrar y vuelve a seleccionar A1221.

```excel probar
=VSTACK(Customers!B2:B3,Customers!B4:B5)
```

### Resultado

```text
Ana
Luis
Marta
Leo
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=VSTACK(Customers!B2:B3,Customers!B4:B5)'
  pestanas:
    - Sales
    - SalesCopy
    - Customers
    - Products
    - Targets
    - Leads
    - Scratch
    - Jan
    - Feb
hoja:
  datos:
    - [Ana, '']
    - [Luis, '']
    - [Marta, '']
    - [Leo, '']
  desde: A1221
  pestana: Scratch
  mostrar: A1221:B1224
  seleccionar: A1221
descripcion: En Scratch, tras pulsar Entrar, A1221 muestra Ana, A1222 muestra Luis, A1223 muestra Marta y A1224 muestra Leo. Con A1221 seleccionada, la barra de fórmulas muestra =VSTACK(Customers!B2:B3,Customers!B4:B5).
```

Cada rango aporta dos filas, así que la lista ocupa cuatro. El orden es el de los argumentos, primero Ana y Luis y después Marta y Leo. Si corriges un nombre en Customers, también cambia aquí.

## Ejemplo [2] · Poner cada código junto a su nombre

```datos
tablas:
  - nombre: Customers
    fuente: excel-ventas@1/Customers
    columnas: [customer_id, name]
    filas: [[C1, Ana], [C2, Luis], [C3, Marta], [C4, Leo], [C5, Eva]]
    resaltar: {filas: [1, 2]}
descripcion: Las filas resaltadas relacionan el código C1 con Ana y el C2 con Luis. El código está en la columna customer_id y el nombre en la columna name.
```

1. En Customers, A2:A3 contiene los códigos C1 y C2. B2:B3 contiene los nombres de esas mismas filas.

2. En A1228 de Scratch escribe HSTACK con los dos rangos en ese orden. Deja libre un bloque de dos filas por dos columnas desde esa celda. Pulsa Entrar y selecciona A1228.

```excel probar
=HSTACK(Customers!A2:A3,Customers!B2:B3)
```

### Resultado

```text
C1	Ana
C2	Luis
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=HSTACK(Customers!A2:A3,Customers!B2:B3)'
  pestanas:
    - Sales
    - SalesCopy
    - Customers
    - Products
    - Targets
    - Leads
    - Scratch
    - Jan
    - Feb
hoja:
  datos:
    - [C1, Ana]
    - [C2, Luis]
  desde: A1228
  pestana: Scratch
  mostrar: A1228:B1229
  seleccionar: A1228
descripcion: En Scratch, tras pulsar Entrar, A1228 muestra C1, B1228 muestra Ana, A1229 muestra C2 y B1229 muestra Luis. Con A1228 seleccionada, la barra de fórmulas muestra =HSTACK(Customers!A2:A3,Customers!B2:B3).
```

Cada rango aporta una columna, así que el resultado tiene dos. Los dos empiezan en la fila 2 y por eso cada código queda junto a su nombre.

## Comprueba

Si el primer rango fuera B2:B4 y el segundo siguiera siendo B4:B5, ¿cuántas filas verías y qué nombre se repetiría?

### Respuesta

Cinco filas. Marta está en B4, que pertenece a los dos rangos, y aparece dos veces. VSTACK copia cada rango entero sin quitar repeticiones.

## Error frecuente

`=HSTACK(Customers!A2:A3,Customers!B2:B4)` muestra `#N/A` a la izquierda de Marta. El rango de códigos tiene dos filas y el de nombres, tres. Escribe A2:A4 para que los dos tengan la misma altura.

## Nota

VSTACK y HSTACK están en Microsoft 365 y Excel 2024. En versiones anteriores copia y pega los dos rangos en una zona libre. Esa copia no cambiará cuando corrijas los datos originales.

## Para recordar

Decide primero hacia dónde crece la lista. Hacia abajo, las partes deben tener el mismo número de columnas. Hacia la derecha, el mismo número de filas.

## Ejercicio

```datos
tablas:
  - nombre: Products
    fuente: excel-ventas@1/Products
    columnas: [product_name, price]
    filas: [[Mouse, '100'], [Monitor, '300'], [Cable, '50']]
descripcion: En Products, los nombres de los artículos (product_name) están en B2:B4 y sus precios (price) en D2:D4. Mouse es un ratón y Monitor, una pantalla.
```

¿Cómo obtienes una lista con el nombre a la izquierda y el precio a la derecha? ¿Y otra lista de una sola columna con los tres nombres y, al final, el texto Teclado?

### Solución

`=HSTACK(Products!B2:B4,Products!D2:D4)` devuelve Mouse con 100, Monitor con 300 y Cable con 50. `=VSTACK(Products!B2:B4,"Teclado")` devuelve los tres nombres y, debajo, Teclado. El texto entre comillas cuenta como una matriz de una sola celda.
