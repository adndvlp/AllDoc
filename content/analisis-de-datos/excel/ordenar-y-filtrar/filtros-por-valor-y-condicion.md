---
titulo: Filtros por valor y condición
orden: 40
ensena: filtro-por-condicion
terminos: [Autofiltro personalizado, Filtros de número]
referencia: https://support.microsoft.com/es-es/excel/quick-start-filter-data-by-using-an-autofilter
busqueda: [autofilter, number filters, date filters]
---

## Qué aprenderás

A filtrar una columna con una condición, como «200 o más», y a combinar los filtros de dos columnas.

## Para qué sirve

Buscas los pedidos completados de 200 o más. El estado se elige con una casilla. Pero marcar uno por uno los importes que llegan a 200 sería lento si hubiera cientos.

## Idea intuitiva

Piensa en dos coladores, uno debajo del otro. Al final solo queda lo que pasa por los dos.

```diagrama
tipo: flujo
nodos:
  - {id: todos, rotulo: 8 pedidos}
  - {id: completados, rotulo: 6 pedidos}
  - {id: grandes, rotulo: 4 pedidos}
flechas:
  - [todos, completados, status es completed]
  - [completados, grandes, amount es 200 o más]
descripcion: De los 8 pedidos, 6 pasan el primer filtro, status es completed. De esos 6, 4 pasan también el segundo, amount es 200 o más.
```

## Definición precisa

El menú de una columna filtra de dos maneras. **Por valor**: marcas en la lista lo que quieres ver. **Por condición**: pides algo que el valor debe cumplir, como «200 o más». El menú ofrece unas condiciones u otras según el dato de la columna: Filtros de número (Number Filters), Filtros de texto (Text Filters) o Filtros de fecha (Date Filters).

```datos
tablas:
  - nombre: una condición de cada menú
    columnas: [menú, condición, deja ver]
    filas:
      - [número, Mayor que, más de 200]
      - [texto, Contiene, con «Cable»]
      - [fecha, Este mes, del mes actual]
descripcion: Un ejemplo de condición por cada menú. En los filtros de número, Mayor que deja ver, por ejemplo, los importes de más de 200. En los de texto, Contiene deja ver los nombres con «Cable». En los de fecha, Este mes deja ver los pedidos del mes actual.
```

Para una misma columna puedes pedir dos condiciones. Según la ayuda de Excel, Y (And) exige las dos y O (Or) se conforma con una. Si filtras varias columnas, solo se ven las filas que cumplen todos los filtros.

## Ejemplo [1] · Filtrar importes

1. En Sales, pulsa el botón ▾ de G1, status. Deja marcada solo completed y pulsa Aceptar. Se ven seis pedidos.
2. Pulsa el botón ▾ de I1, amount. Elige Filtros de número y, en la lista que se abre, Mayor o igual que (Greater Than Or Equal To).

```interfaz
app: excel-filtro
resaltar: [condiciones, submenu]
valores:
  orden: [Ordenar de menor a mayor, Ordenar de mayor a menor]
  condiciones: Filtros de número ▸
  submenu: [Es igual a…, No es igual a…, Mayor que…, Mayor o igual que…, Menor que…, Menor o igual que…, Entre…, …]
  valores: ['☑ (Seleccionar todo)', …]
elegir: {submenu: Mayor o igual que…}
descripcion: El menú del encabezado amount. Filtros de número está abierto y muestra su lista de condiciones, resaltada. Mayor o igual que está elegida.
```

3. Se abre el cuadro Autofiltro personalizado (Custom AutoFilter), con la condición «es mayor o igual a» ya puesta. Escribe 200 a su derecha.

```interfaz
app: excel-autofiltro-personalizado
resaltar: primera-condicion
valores:
  columna: amount
  primera-condicion: [es mayor o igual a, '200']
  botones: [Aceptar, Cancelar]
elegir: {botones: Aceptar}
descripcion: El cuadro Autofiltro personalizado para la columna amount. La primera condición, resaltada, dice es mayor o igual a 200. Debajo están Y, marcada, y O. El botón Aceptar está elegido.
```

4. Pulsa Aceptar. La segunda condición se queda vacía, así que da igual cuál esté marcada, Y u O.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: amount
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [status, channel, amount]
    - [completed, Online, '$200.00']
    - [completed, Store, '300']
    - [cancelled, Online, '600']
    - [completed, Online, '300']
    - [completed, Store, '100']
    - [completed, Online, '200']
    - [pending, Store, '300']
    - [completed, Online, '100']
  desde: G1
  pestana: Sales
  mostrar: G1:I9
  seleccionar: I1
  tabla: A1:I9
  ocultas: [4, 6, 8, 9]
  filtro: [G1, I1]
descripcion: Excel en la hoja Sales con dos filtros. Los botones de status y de amount muestran un embudo. Solo se ven las filas 2, 3, 5 y 7, todas completed, con importes de 200, 300, 300 y 200.
```

Se ven las filas 2, 3, 5 y 7: los pedidos 101, 102, 104 y 106. El 103 y el 107 pasan de 200, pero uno está cancelado y el otro, pendiente. El 105 y el 108 están completados, pero valen 100. Cada uno falla en un filtro, y con eso basta para ocultarlo.

**Quita ahora los dos filtros.** En la pestaña Datos (Data) de la cinta, pulsa Borrar (Clear). Quita todos los filtros de la tabla de una vez.

## Comprueba

Sin otros filtros, eliges en amount Filtros de número y Entre (Between), y completas el cuadro así:

```interfaz
app: excel-autofiltro-personalizado
resaltar: [primera-condicion, union, segunda-condicion]
valores:
  columna: amount
  primera-condicion: [es mayor o igual a, '200']
  segunda-condicion: [es menor o igual a, '300']
descripcion: El cuadro Autofiltro personalizado para amount con dos condiciones. La primera dice es mayor o igual a 200; la segunda, es menor o igual a 300. Entre ellas está marcada Y.
```

Estos son los ocho importes. ¿Cuántos pedidos se ven?

```datos
tablas:
  - nombre: importes de Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, amount]
    filas: [['101', '200'], ['102', '300'], ['103', '600'], ['104', '300'], ['105', '100'], ['106', '200'], ['107', '300'], ['108', '100']]
descripcion: Los importes de los ocho pedidos. El 101 y el 106 valen 200; el 102, el 104 y el 107, 300; el 103, 600; el 105 y el 108, 100.
```

### Respuesta

Se ven cinco: 101 y 106, de 200, y 102, 104 y 107, de 300. Las dos condiciones incluyen su propia cifra, 200 y 300.

## Error frecuente

Querer los importes de 100 y los de 300, escribir «es igual a 100» y «es igual a 300», y dejar marcada Y. No se ve ningún pedido, porque un importe no puede valer 100 y 300 a la vez. Marca O: basta con que valga una de las dos cifras.

## Para recordar

Si puedes señalar los valores, usa casillas; si los describes con una cifra, usa una condición.

Cada filtro que añades en otra columna deja las mismas filas o menos, nunca más.

## Ejercicio

En Sales, sin otros filtros, quieres los pedidos hechos en tienda, Store en la columna channel, que valgan menos de 300. ¿Qué filtros pones y qué pedidos se ven?

```datos
tablas:
  - nombre: los pedidos de Store
    fuente: excel-ventas@1/Sales
    columnas: [order_id, channel, amount]
    filas: [['102', Store, '300'], ['105', Store, '100'], ['107', Store, '300']]
descripcion: Los tres pedidos de Store. El 102 vale 300, el 105 vale 100 y el 107 vale 300.
```

### Solución

En channel, deja marcada solo Store. En amount, elige Filtros de número y Menor que (Less Than), y escribe 300. Solo se ve el 105. El 102 y el 107 valen justo 300, y Menor que no incluye esa cifra.
