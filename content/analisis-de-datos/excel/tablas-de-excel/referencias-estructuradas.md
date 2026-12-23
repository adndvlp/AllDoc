---
titulo: Referencias estructuradas
orden: 20
ensena: referencia-estructurada
terminos: [referencia estructurada, referencias estructuradas]
referencia: https://support.microsoft.com/es-es/office/usar-referencias-estructuradas-con-tablas-de-excel-f5ed2452-2337-4f71-bed3-c8ae6d2b276e
busqueda: [structured reference, tSales, columna]
---

## Qué aprenderás

A usar en una fórmula una columna de una tabla de Excel por su nombre.

## Para qué sirve

En Referencias creaste a mano un rango con nombre, importes, para `Sales!I2:I9`. Una tabla ya trae un nombre para cada columna, y crece con los datos.

## Idea intuitiva

Para nombrar una columna dices de qué tabla es y cómo se llama.

```diagrama
tipo: flujo
nodos:
  - {id: tabla, rotulo: tSales · la tabla}
  - {id: columna, rotulo: '[amount] · la columna'}
  - {id: celdas, rotulo: I2:I9 · sin el encabezado}
flechas:
  - [tabla, columna, dentro de ella]
  - [columna, celdas, son]
descripcion: tSales[amount] se lee así. tSales es la tabla, [amount] es su columna, y juntas son las celdas I2:I9 de Sales, sin el encabezado de I1.
```

## Definición precisa

Según la ayuda de Excel, una **referencia estructurada** combina el nombre de la tabla y el de una columna, como `tSales[amount]`. Toma los datos de la columna, sin su encabezado. Si mientras escribes una fórmula haces clic en celdas de la tabla, Excel escribe la referencia por ti.

## Ejemplo [1] · El mayor importe

1. En Scratch, ve a A81 y escribe:

```excel probar
=MAX(tSales[amount])
```

2. Pulsa Entrar.

### Resultado

```text
600
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=MAX(tSales[amount])'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['600', '']
    - ['', '']
  pestana: Scratch
  mostrar: A81:B82
  seleccionar: A81
descripcion: Excel en la hoja Scratch después de pulsar Entrar. A81, seleccionada, muestra 600, y la barra de fórmulas, resaltada, muestra =MAX(tSales[amount]).
```

El mayor importe es 600, igual que con `=MAX(Sales!I2:I9)`. Si en A81 ves $600.00, es el mismo valor con el formato de número de I2.

## Comprueba

¿Qué celdas toma `tSales[quantity]`?

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: quantity
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja: {datos: excel-ventas@1, pestana: Sales, mostrar: E1:F3, seleccionar: E1, tabla: A1:I9}
descripcion: Excel en la hoja Sales, con la tabla tSales. La fila 1 muestra los encabezados quantity, en la columna E, y unit_price, en la F.
```

### Respuesta

E2:E9 de Sales: la columna quantity, sin su encabezado de E1.

## Error frecuente

Seguir escribiendo `Sales!I2:I9` por costumbre. Ese rango no crece: cuando la tabla gane filas, la fórmula no verá los pedidos nuevos.

## Para recordar

Tabla y columna, con la columna entre corchetes.

El encabezado no entra en la referencia.

## Ejercicio

¿Qué fórmula da el precio unitario más bajo de tSales, y qué muestra?

### Solución

`=MIN(tSales[unit_price])`, que muestra 50.
