---
titulo: Referencias
orden: 10
ensena: enlazar-celdas
terminos: [enlazar, enlaza]
referencia: https://support.microsoft.com/es-es/office/informaci%C3%B3n-general-sobre-f%C3%B3rmulas-en-excel-ecfdc708-9162-49e8-b993-c311f47ca173
busqueda: [referencia, A1, anclar]
---

## Qué aprenderás

A enlazar una celda con otra: la primera muestra siempre lo que guarda la segunda.

## Para qué sirve

En Scratch quieres tener a mano el importe del primer pedido. Si escribes el número, se queda viejo cuando Sales cambia; si lo enlazas, cambia solo.

## Idea intuitiva

Una referencia es como una ventana a otra celda: no guarda una copia, mira lo que hay al otro lado.

```diagrama
tipo: flujo
nodos:
  - {id: origen, rotulo: I2 de Sales · 200}
  - {id: ventana, rotulo: A21 de Scratch guarda =Sales!I2}
  - {id: vista, rotulo: A21 se ve 200}
flechas:
  - [origen, ventana, mira]
  - [ventana, vista, muestra]
descripcion: A21 de Scratch guarda la fórmula =Sales!I2, que mira I2 de Sales. Por eso A21 muestra 200, lo mismo que I2.
```

## Definición precisa

Según la ayuda de Excel, una referencia identifica una celda o un rango e indica a Excel dónde buscar los valores que usa una fórmula. Una fórmula que es solo una referencia, como `=Sales!I2`, **enlaza** dos celdas: si cambia I2, cambia también la celda de la fórmula.

## Ejemplo [1] · Leer un importe

1. En Scratch, ve a A21 con el cuadro de nombres. Las filas de arriba ya tienen tus pruebas.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=Sales!I2
```

### Resultado

```text
200
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=Sales!I2'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch]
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
    - ['200', '']
    - ['', '']
  pestana: Scratch
  mostrar: A21:B22
  seleccionar: A21
descripcion: Excel en la hoja Scratch después de pulsar Entrar. A21, seleccionada, muestra 200, y la barra de fórmulas, resaltada, muestra =Sales!I2.
```

A21 toma el 200 de I2. Si ves $200.00, el formato de número es el mismo que el de I2.

## Comprueba

Copias A21 y lo pegas en B21 con Pegado especial, eligiendo pegar solo los valores. Después escribes 250 en I2 de Sales. ¿Qué muestran A21 y B21?

### Respuesta

A21 muestra 250, porque está enlazada. B21 sigue en 200: se pegó solo el número. Pulsa Ctrl+Z para dejar I2 en 200.

## Error frecuente

Escribir el número a mano para ir más rápido. Si en A21 escribes 200 en lugar de `=Sales!I2`, nada avisa cuando Sales cambia: el dato de Scratch queda mal sin que lo notes.

## Para recordar

Una referencia mira la celda; no la copia.

Si el dato cambia, lo enlazado cambia con él.

## Ejercicio

En C21 de Scratch quieres el nombre del tercer cliente, que está en B4 de Customers. ¿Qué escribes y qué se ve?

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: customer_id
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch]
hoja: {datos: excel-ventas@1, pestana: Customers, mostrar: A1:B4, seleccionar: A1}
descripcion: Excel en la hoja Customers. La columna A guarda los códigos C1, C2 y C3, y la columna B los nombres Ana, Luis y Marta, en las filas 2 a 4.
```

### Solución

`=Customers!B4`: se ve Marta. Si corriges ese nombre en Customers, C21 cambia solo.
