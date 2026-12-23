---
titulo: CONCAT y TEXTJOIN
orden: 80
busqueda: [CONCAT, UNIRCADENAS, concatenar]
ensena: union-texto
terminos: [CONCAT, TEXTJOIN, UNIRCADENAS, delimitador]
referencia: https://support.microsoft.com/es-es/excel/functions/textjoin-function
---

## Qué aprenderás

A reunir varios textos con un separador fijo o con signos elegidos uno a uno.

## Para qué sirve

Imprime una etiqueta que contenga el código y el nombre de Ana. Después redacta la lista de invitados con una coma y un espacio entre dos nombres.

## Idea intuitiva

Imagina que ordenas tarjetas. Puedes insertar un guion entre dos tarjetas o acordar una misma separación para toda la lista.

```datos
tablas:
  - nombre: Customers
    fuente: excel-ventas@1/Customers
    columnas: [customer_id, name, country]
    filas: [[C1, Ana, Mexico], [C2, Luis, Mexico], [C3, Marta, Spain], [C4, Leo, '']]
    resaltar: {filas: [1]}
descripcion: Las columnas de código (customer_id) y nombre (name) contienen C1 y Ana en la primera fila resaltada. Siguen Luis, Marta y Leo. En país (country), Marta tiene Spain, España, y Leo tiene la celda vacía.
```

## Definición precisa

CONCAT une sus argumentos en orden. TEXTJOIN (UNIRCADENAS) comienza por el delimitador, el texto que intercala entre valores. Su segundo argumento es TRUE para omitir las celdas vacías o FALSE para conservar sus lugares. Después se indican los textos o rangos.

## Ejemplo [1] · Preparar una etiqueta y una lista de clientes

1. En Customers busca el código «C1» en la celda A2 y el nombre Ana en B2. En B3 y B4 están Luis y Marta.

2. En A571 y A572 de Scratch escribe una fórmula por celda. Con CONCAT coloca un guion entre las referencias. Con TEXTJOIN escribe una coma y un espacio entre comillas, luego TRUE y el rango de nombres. Pulsa Entrar tras cada línea y selecciona A572.

```excel probar
=CONCAT(Customers!A2,"-",Customers!B2)
=TEXTJOIN(", ",TRUE,Customers!B2:B4)
```

### Resultado

```text
C1-Ana
Ana, Luis, Marta
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=TEXTJOIN(", ",TRUE,Customers!B2:B4)'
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
    - [C1-Ana, '']
    - ['Ana, Luis, Marta', '']
  desde: A571
  pestana: Scratch
  mostrar: A571:B572
  seleccionar: A572
descripcion: En Scratch, tras pulsar Entrar, A571 muestra C1-Ana y A572 muestra Ana, Luis, Marta. Con A572 seleccionada, la barra de fórmulas muestra =TEXTJOIN(", ",TRUE,Customers!B2:B4).
```

La primera etiqueta incluye el guion pedido entre C1 y Ana. La lista de tres nombres tiene dos separaciones, una después de Ana y otra después de Luis. La web usa A1 y A11.

## Comprueba

En Customers, C4 contiene Spain (España) y C5 está vacía. ¿Qué cambiaría al pasar de TRUE a FALSE en `=TEXTJOIN("-",TRUE,Customers!C4:C5)`?

### Respuesta

Con TRUE se ve Spain. Con FALSE se ve Spain- porque el segundo lugar vacío conserva su separador.

## Error frecuente

`=CONCAT(Customers!A2,Customers!B2)` devuelve C1Ana. Si hace falta un guion, inclúyelo entre los dos argumentos como texto entre comillas.

## Para recordar

Usa un delimitador común para listas. Especifica cada signo cuando las separaciones son distintas.

## Ejercicio

Crea una lista con Luis, Marta y Leo, en B3:B5 de Customers. Usa una coma y un espacio entre los nombres y omite celdas vacías.

### Solución

`=TEXTJOIN(", ",TRUE,Customers!B3:B5)` devuelve Luis, Marta, Leo. Las tres celdas están llenas, así que aparecen los tres nombres.
