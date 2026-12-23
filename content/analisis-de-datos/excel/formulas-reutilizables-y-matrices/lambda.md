---
titulo: LAMBDA
orden: 30
busqueda: [LAMBDA, función propia]
ensena: funcion-lambda
terminos: [LAMBDA, parámetro, parámetros]
referencia: https://support.microsoft.com/es-es/excel/functions/lambda-function
---

## Qué aprenderás

A crear tu propia función y darle los datos con los que debe calcular.

## Para qué sirve

Calculas el impuesto de muchos importes. Cada vez copias la cuenta y cambias a mano el importe y el porcentaje. Si olvidas cambiar uno, mezclas los datos de dos pedidos.

## Idea intuitiva

Piensa en un impreso con dos huecos que dice «multiplica ___ por ___». La cuenta ya está impresa. Tú solo rellenas los huecos.

```diagrama
tipo: flujo
nodos:
  - id: p0
    rotulo: 200 y 16%
  - id: p1
    rotulo: base y tasa
  - id: p2
    rotulo: '32'
flechas:
  - - p0
    - p1
    - rellenan
  - - p1
    - p2
    - se multiplican
descripcion: Los datos 200 y 16 % rellenan los huecos base y tasa. La función los multiplica y devuelve 32.
```

## Definición precisa

LAMBDA crea una función a medida. Sus primeros argumentos son los **parámetros**, los nombres de los datos que recibirá. El último es la cuenta que los usa. Admite hasta 253 parámetros.

Para obtener un resultado hay que llamar a la función. Detrás del paréntesis que la cierra se abre otro con los datos, uno por parámetro y en el mismo orden.

## Ejemplo [1] · Crear una función que calcule un impuesto

1. Los datos son un importe de 200 sin impuesto y una tasa del 16 %. La tasa es el porcentaje que se paga de impuesto.

2. En A1281 de Scratch escribe `=LAMBDA(base,tasa,base*tasa)`. Los parámetros son `base` y `tasa`. La cuenta los multiplica. Todavía no pulses Entrar.

3. Sin dejar espacio, añade `(200,16%)`. Pulsa Entrar y selecciona A1281.

```excel probar
=LAMBDA(base,tasa,base*tasa)(200,16%)
```

### Resultado

```text
32
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=LAMBDA(base,tasa,base*tasa)(200,16%)'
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
    - ['32', '']
    - ['', '']
  desde: A1281
  pestana: Scratch
  mostrar: A1281:B1282
  seleccionar: A1281
descripcion: En Scratch, tras pulsar Entrar, A1281 muestra 32. Con A1281 seleccionada, la barra de fórmulas muestra =LAMBDA(base,tasa,base*tasa)(200,16%).
```

El parámetro base recibe 200 y tasa recibe 16 %, que es 0.16. Su producto es 32. La cuenta solo pide el impuesto, así que no lo suma al importe. De momento la función vive en esta celda y así compruebas que está bien. El paso siguiente es ponerle un nombre, como explica la nota, para usarla con todos los importes sin copiar la cuenta.

## Comprueba

Necesitas el 10 % de 500 con la misma función. ¿Qué parte de la fórmula cambias y qué da?

### Respuesta

Solo los datos del final, que pasan a ser `(500,10%)`. Da 50. La parte de LAMBDA queda igual.

## Error frecuente

`=LAMBDA(base,tasa,base*tasa)` sin nada detrás muestra `#CALC!`, error de cálculo. La función está bien escrita, pero no ha recibido datos. Añade el segundo paréntesis con los dos. Si pones uno solo, como en `(200)`, el aviso es `#VALUE!`, error de valor.

## Nota

Para usar tu función en todo el libro, ponle un nombre. En Excel para Windows abre la pestaña Fórmulas (Formulas) y elige el administrador de nombres (Name Manager). Pulsa el botón para añadir uno (Nuevo, New) y rellena el cuadro que se abre. Si una casilla ya trae algo escrito, bórralo antes. La función es `=LAMBDA(base,tasa,base*tasa)`, sin los datos.

```datos
tablas:
  - nombre: cuadro Nombre nuevo
    columnas: [casilla, qué escribes]
    filas: [[Nombre, IMPUESTO], [Se refiere a, la función]]
descripcion: En la casilla Nombre (Name) se escribe IMPUESTO. En la casilla Se refiere a (Refers to) se escribe la función sin el paréntesis de los datos.
```

Confirma el cuadro (Aceptar, OK) y cierra el administrador. Desde entonces, `=IMPUESTO(200,16%)` da 32 en cualquier hoja de ese libro.

LAMBDA está en Microsoft 365 y Excel 2024. En versiones anteriores escribe el importe y la tasa en dos celdas y multiplícalas.

## Para recordar

El primer paréntesis explica la cuenta. El segundo trae los datos.

## Ejercicio

Una pantalla cuesta 300 y tiene un descuento del 20 %. ¿Cómo escribes una función con los parámetros precio y descuento que devuelva lo que pagas?

### Solución

`=LAMBDA(precio,descuento,precio-precio*descuento)(300,20%)` da 240. El 20 % de 300 es 60, y 300 menos 60 son 240.

```datos
tablas:
  - nombre: huecos rellenos
    columnas: [parámetro, dato]
    filas: [[precio, '300'], [descuento, 20%]]
descripcion: El parámetro precio recibe 300 y descuento recibe 20%, en el mismo orden en que están escritos.
```
