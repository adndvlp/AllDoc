---
titulo: HLOOKUP
orden: 30
busqueda: [BUSCARH, horizontal]
ensena: funcion-hlookup
terminos: [HLOOKUP, BUSCARH, búsqueda horizontal]
referencia: https://support.microsoft.com/es-es/excel/functions/hlookup-function
---

## Qué aprenderás

A buscar en la primera fila de una tabla y leer un dato que queda debajo.

## Para qué sirve

Los meses están escritos de izquierda a derecha y las metas aparecen debajo. Quieres consultar febrero usando su nombre abreviado.

## Idea intuitiva

Recorre los meses como los títulos de las columnas de un calendario. Cuando encuentres el correcto, baja hasta la fila que contiene la meta.

```datos
tablas:
  - nombre: metas
    columnas: [fila, enero, febrero]
    filas: [['1', Jan, Feb], ['2', '600', '650']]
    resaltar: {filas: [2]}
descripcion: Jan significa enero y Feb significa febrero. La segunda fila, resaltada, contiene las metas de 600 y 650. Debajo de Feb se lee 650.
```

## Definición precisa

HLOOKUP (BUSCARH) busca en la primera fila de un rango. El tercer argumento indica qué fila devolver contando desde arriba. El cuarto argumento FALSE exige coincidencia exacta.

## Ejemplo [1] · Recuperar una meta mensual

1. En A891 de Scratch escribe la fórmula. Los signos `{` y `}` se llaman llaves y encierran una pequeña tabla. En la práctica la coma separa columnas y el punto y coma inicia la segunda fila. Jan y Feb llevan comillas porque son texto.

2. Busca Feb en la primera fila, usa 2 para bajar a la fila de metas y termina con FALSE. Pulsa Entrar y selecciona A891.

```excel probar
=HLOOKUP("Feb",{"Jan","Feb";600,650},2,FALSE)
```

### Resultado

```text
650
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=HLOOKUP("Feb",{"Jan","Feb";600,650},2,FALSE)'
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
    - ['650', '']
    - ['', '']
  desde: A891
  pestana: Scratch
  mostrar: A891:B892
  seleccionar: A891
descripcion: En Scratch, tras pulsar Entrar, A891 muestra 650. Con A891 seleccionada, la barra de fórmulas muestra =HLOOKUP("Feb",{"Jan","Feb";600,650},2,FALSE).
```

Feb está en la segunda columna. En la fila 2 de esa misma columna hay 650. Las llaves permiten llevar todos los datos en una sola fórmula.

## Comprueba

Si cambias el número de fila a 1 y mantienes Feb, ¿qué obtienes?

### Respuesta

Feb. La posición 1 se refiere a la propia fila donde buscas.

## Error frecuente

Con un 3 como posición aparece `#REF!`, referencia inválida, porque la tabla tiene dos filas. Usa 2 para leer las metas.

## Nota

Si tu Excel usa la coma para decimales, evita cambiar signos dentro de las llaves. Puedes escribir Jan y Feb en A1 y B1 de una hoja vacía y 600 y 650 en A2 y B2. En D1, `=HLOOKUP("Feb",A1:B2,2,FALSE)` consulta el mismo contenido. Si usas nombres en español y punto y coma entre argumentos, escribe `=BUSCARH("Feb";A1:B2;2;FALSO)`.

## Para recordar

Cuando las claves se distribuyen a lo ancho, decide cuántas filas hacia abajo necesitas leer contando también la de las claves.

## Ejercicio

Usa la misma tabla para recuperar la meta de enero. ¿Qué debes cambiar y qué resultado da?

### Solución

`=HLOOKUP("Jan",{"Jan","Feb";600,650},2,FALSE)` devuelve 600. Cambia solo el texto buscado y conserva la segunda fila.
