---
titulo: Búsquedas clásicas
orden: 10
busqueda: [lookup, cruzar tablas, buscar id]
ensena: busqueda-en-tabla
terminos: [búsqueda en tabla, clave de búsqueda, coincidencia exacta]
anticipa: [funcion-vlookup]
referencia: https://support.microsoft.com/es-es/excel/functions/vlookup-function
---

## Qué aprenderás

A buscar un dato en una lista usando un código que lo identifica.

## Para qué sirve

En la orden solo aparece P2. Para cobrar necesitas recuperar el precio sin volver a escribirlo en cada pedido.

## Idea intuitiva

Piensa en un menú numerado. Primero localizas el número del plato y después lees el precio en esa misma línea.

```datos
tablas:
  - nombre: productos
    columnas: [código, nombre, precio]
    filas: [[P1, ratón, '100'], [P2, monitor, '300'], [P3, cable, '50']]
    resaltar: {filas: [2]}
descripcion: La fila resaltada enlaza P2, el monitor y su precio de 300. Los precios del ratón y del cable corresponden a otros códigos.
```

## Definición precisa

Una tabla organiza datos en filas y columnas. Una **clave de búsqueda** es el dato que permite localizar otro en una tabla. Pedir una coincidencia exacta exige que se encuentre la clave buscada. VLOOKUP (BUSCARV) busca en la primera columna de un rango y devuelve el valor de otra posición de la misma fila.

## Ejemplo [1] · Buscar un precio a partir de un código

```datos
tablas:
  - nombre: Products
    fuente: excel-ventas@1/Products
    columnas: [product_id, product_name]
    filas: [[P1, Mouse], [P2, Monitor], [P3, Cable]]
    resaltar: {filas: [2]}
descripcion: Los códigos de producto (product_id) y los nombres (product_name) permiten reconocer Mouse, ratón, Monitor, pantalla, y Cable. P2 corresponde al monitor resaltado.
```

1. En Products, la hoja de productos, mira el rango A2:D4. Los dos puntos indican el rectángulo que va de A2, arriba a la izquierda, a D4, abajo a la derecha. A contiene códigos, B nombres, C categorías y D precios.

2. En la hoja de práctica Scratch, escribe en A871 la función con cuatro argumentos. El código P2 va entre comillas. Después van el rango, el 4 para la cuarta columna y FALSE para exigir coincidencia exacta. Pulsa Entrar y selecciona A871.

```excel probar
=VLOOKUP("P2",Products!A2:D4,4,FALSE)
```

### Resultado

```text
300
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=VLOOKUP("P2",Products!A2:D4,4,FALSE)'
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
    - ['300', '']
    - ['', '']
  desde: A871
  pestana: Scratch
  mostrar: A871:B872
  seleccionar: A871
descripcion: En Scratch, tras pulsar Entrar, A871 muestra 300. Con A871 seleccionada, la barra de fórmulas muestra =VLOOKUP("P2",Products!A2:D4,4,FALSE).
```

P2 está en la segunda fila del rango. Al leer la cuarta columna de esa fila obtienes 300. Se devuelve el precio y el código de la tabla se mantiene.

## Comprueba

Si buscas P3 sin tocar los demás argumentos, ¿qué valor esperas?

### Respuesta

Sale 50. Se cambia de fila y se sigue leyendo la columna del precio.

## Error frecuente

Si pides la columna 5 dentro de A2:D4 aparece `#REF!`, un error de referencia. Solo hay cuatro columnas en ese rango. Cuenta la columna del código como primera.

## Nota

La práctica web usa A1 de Scratch. Las celdas de los pasos están pensadas para conservar todos los ejemplos en tu libro.

## Para recordar

Localiza una fila por un dato que reconozcas y decide qué dato de esa fila quieres recuperar.

## Ejercicio

Para el producto P1, ¿cómo obtendrías el nombre que figura en la segunda columna? ¿Qué significa?

### Solución

`=VLOOKUP("P1",Products!A2:D4,2,FALSE)` devuelve Mouse, ratón. La clave elige la primera fila y el 2 indica el nombre.
