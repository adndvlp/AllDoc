---
titulo: Fórmulas matriciales clásicas
orden: 60
busqueda: [CSE, array formula clásica]
ensena: formula-matricial-clasica
terminos: [fórmula matricial clásica, fórmulas matriciales clásicas, fórmula CSE, fórmulas CSE, Ctrl + Mayús + Entrar]
referencia: https://support.microsoft.com/es-es/office/crear-una-f%C3%B3rmula-de-matriz-e43e12e0-afc6-4a12-bc7f-48361075954d
---

## Qué aprenderás

A reconocer una fórmula matricial clásica y confirmarla bien en un Excel antiguo.

## Para qué sirve

Recibes un libro hecho hace años. En la barra de fórmulas, una de ellas aparece entre llaves, los signos `{` y `}`. La corriges en Excel 2016, pulsas Entrar y, en lugar del total, puede salir `#VALUE!`, error de valor.

## Idea intuitiva

Para saber cuánto cuestan dos pedidos, calculas cada línea y después sumas. Esta fórmula hace las dos cosas en una sola celda. Las llaves son la señal de que un Excel antiguo entendió el encargo.

```interfaz
app: excel
resaltar:
  - barra-de-formulas
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '{=SUM(Sales!E2:E3*Sales!F2:F3)}'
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
    - ['500', '']
    - ['', '']
  desde: A1311
  pestana: Scratch
  mostrar: A1311:B1312
  seleccionar: A1311
descripcion: En un Excel antiguo, A1311 de Scratch está seleccionada y muestra 500. La barra de fórmulas, resaltada, muestra la fórmula =SUM(Sales!E2:E3*Sales!F2:F3) entre una llave de apertura y otra de cierre.
```

## Definición precisa

Una **fórmula matricial clásica** hace una cuenta en cada fila de sus rangos, aquí cantidad por precio, y después junta los resultados. En las versiones antiguas de Excel se confirma con tres teclas a la vez, Ctrl + Mayús + Entrar. Mayús (Shift) es la tecla ancha que suele estar encima de Ctrl. No es la que deja fijas las mayúsculas ni una de las cuatro teclas de dirección. También se llama **fórmula CSE** por las iniciales de los nombres de esas teclas en inglés (Ctrl, Shift y Enter).

Al confirmarla así, Excel la muestra entre llaves. Una suma normal, como `=SUM(Sales!I2:I4)`, no necesita esas teclas porque no hace ninguna cuenta fila por fila. Desde Excel 2021, y también en Microsoft 365, basta con pulsar Entrar y no aparecen llaves.

## Ejemplo [1] · Multiplicar y sumar rangos

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, quantity, unit_price]
    filas: [['101', '2', '100'], ['102', '1', '300']]
descripcion: La columna quantity contiene la cantidad y unit_price el precio por unidad. El pedido 101 tiene 2 unidades a 100. El 102 tiene 1 unidad a 300.
```

1. En Sales, E2:E3 contiene las cantidades de los dos primeros pedidos y F2:F3 sus precios. El asterisco multiplica cada cantidad por el precio de su misma fila. SUM suma los dos productos.

2. En A1311 de Scratch escribe la fórmula. En la web, en Microsoft 365 y desde Excel 2021, pulsa Entrar. En Excel 2019 o anterior, mantén pulsadas Ctrl y Mayús y pulsa Entrar.

3. Selecciona A1311 y mira la barra de fórmulas.

```excel probar
=SUM(Sales!E2:E3*Sales!F2:F3)
```

### Resultado

```text
500
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SUM(Sales!E2:E3*Sales!F2:F3)'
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
    - ['500', '']
    - ['', '']
  desde: A1311
  pestana: Scratch
  mostrar: A1311:B1312
  seleccionar: A1311
descripcion: En Scratch, tras pulsar Entrar, A1311 muestra 500. Con A1311 seleccionada, la barra de fórmulas muestra =SUM(Sales!E2:E3*Sales!F2:F3).
```

2 por 100 da 200 y 1 por 300 da 300. Juntos suman 500. Las dos multiplicaciones se hacen dentro de la fórmula y no ocupan celdas. La imagen de este resultado es de un Excel actual, por eso la barra no muestra llaves.

## Comprueba

En Excel 2016 cambias un rango dentro de una fórmula con llaves. ¿Qué pulsas al terminar y qué debes ver en la barra?

### Respuesta

Ctrl + Mayús + Entrar. La barra debe mostrar otra vez la fórmula entre llaves. Si no aparecen, vuelve a entrar en la fórmula y pulsa las tres teclas.

## Error frecuente

Si escribes tú las llaves, Excel toma `{=SUM(Sales!E2:E3*Sales!F2:F3)}` como un texto. La celda muestra la fórmula escrita en lugar de 500. Empieza por el signo igual y deja las llaves al programa.

## Para recordar

Las llaves son una respuesta de Excel, no algo que se teclea. En un libro antiguo, míralas antes y después de corregir.

## Ejercicio

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, quantity, unit_price]
    filas: [['101', '2', '100'], ['102', '1', '300'], ['103', '2', '300']]
descripcion: La columna quantity contiene la cantidad y unit_price el precio por unidad. Los pedidos 101, 102 y 103 tienen 2 unidades a 100, 1 a 300 y 2 a 300.
```

En Excel 2016 quieres el importe total de los tres primeros pedidos, en las filas 2 a 4 de la hoja Sales. ¿Qué fórmula CSE escribes y cómo la confirmas? ¿Y cómo lo harías con SUMPRODUCT (SUMAPRODUCTO)?

### Solución

Escribe `=SUM(Sales!E2:E4*Sales!F2:F4)` y pulsa Ctrl + Mayús + Entrar. `=SUMPRODUCT(Sales!E2:E4,Sales!F2:F4)` hace la misma cuenta y se confirma con Entrar. Las dos dan 1100, porque los productos son 200, 300 y 600.
