---
titulo: Referencias 3D
orden: 60
ensena: referencia-3d
terminos: [referencia 3D, referencias 3D]
referencia: https://support.microsoft.com/es-es/office/informaci%C3%B3n-general-sobre-f%C3%B3rmulas-en-excel-ecfdc708-9162-49e8-b993-c311f47ca173
busqueda: [3D reference, consolidar hojas]
---

## Qué aprenderás

A usar la misma celda de varias hojas seguidas en una sola fórmula.

## Para qué sirve

Tienes una hoja por mes, con el total de ventas en A1. Quieres el mejor mes sin escribir cada hoja en la fórmula.

## Idea intuitiva

Las hojas son como páginas apiladas. Una **referencia 3D** atraviesa el montón y toma la misma celda de cada página.

```datos
tablas:
  - nombre: A1 de cada hoja
    columnas: [hoja, A1]
    filas: [[Jan, '500'], [Feb, '700']]
  - nombre: Scratch
    columnas: [fórmula, resultado]
    filas: [['=MAX(Jan:Feb!A1)', '700']]
operacion: el mayor de A1 en Jan y Feb
descripcion: Jan guarda 500 en A1 y Feb, 700. La fórmula =MAX(Jan:Feb!A1) de Scratch toma A1 de las dos hojas y devuelve el mayor, 700.
```

## Definición precisa

Según la ayuda de Excel, una referencia 3D como `Hoja2:Hoja13!B5` toma B5 de todas las hojas entre la primera y la última, ambas incluidas. Si insertas una hoja entre las dos, entra en el cálculo; si la sacas de en medio, sale.

## Ejemplo [1] · El mejor mes

1. Pulsa el botón + para crear una hoja. Haz doble clic en su pestaña, escribe Jan y pulsa Entrar.
2. Haz lo mismo para crear Feb, justo a la derecha de Jan.
3. Escribe 500 en A1 de Jan y 700 en A1 de Feb.
4. En Scratch, ve a A61, escribe `=MAX(Jan:Feb!A1)` y pulsa Entrar.

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=MAX(Jan:Feb!A1)'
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
    - ['700', '']
    - ['', '']
  pestana: Scratch
  mostrar: A61:B62
  seleccionar: A61
descripcion: Excel en la hoja Scratch después de pulsar Entrar. Las pestañas terminan en Jan y Feb. A61, seleccionada, muestra 700, y la barra de fórmulas, resaltada, muestra =MAX(Jan:Feb!A1).
```

Febrero, con 700, fue el mejor mes.

## Comprueba

Insertas una hoja nueva entre Jan y Feb, con 900 en A1. ¿Qué muestra ahora A61?

### Respuesta

900: la hoja nueva quedó entre los extremos y entra en el cálculo.

## Error frecuente

Mover una hoja de en medio a otro sitio. Si la hoja con 900 pasa a después de Feb, sale del cálculo sin avisar y A61 vuelve a 700.

## Para recordar

Dos puntos entre dos hojas abarcan todas las de en medio.

El orden de las pestañas decide qué entra.

## Ejercicio

Con Jan activa, pulsa + para crear una hoja entre Jan y Feb y escribe 100 en su A1. ¿Qué da `=MIN(Jan:Feb!A1)`?

### Solución

100: la hoja nueva queda entre Jan y Feb, así que entra en el cálculo, y su 100 es el menor.
