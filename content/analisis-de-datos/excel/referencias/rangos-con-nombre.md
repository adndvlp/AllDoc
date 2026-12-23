---
titulo: Rangos con nombre
orden: 70
ensena: rango-con-nombre
terminos: [rango con nombre, rangos con nombre]
referencia: https://support.microsoft.com/es-es/office/nombres-en-f%C3%B3rmulas-fc2935f9-115d-4bef-a370-3aa8bb4c91f1
busqueda: [named range, administrador nombres]
---

## Qué aprenderás

A poner un nombre a un rango para usarlo en las fórmulas en lugar de su dirección.

## Para qué sirve

`Sales!I2:I9` no dice qué hay dentro. Si lo llamas importes, la fórmula se lee sola: `=MAX(importes)`.

## Idea intuitiva

Un nombre es una etiqueta pegada a un rango, como poner «especias» a un cajón en lugar de «cajón 3».

```diagrama
tipo: flujo
nodos:
  - {id: rango, rotulo: Sales!I2:I9}
  - {id: nombre, rotulo: importes}
  - {id: formula, rotulo: =MAX(importes) da 600}
flechas:
  - [rango, nombre, se llama]
  - [nombre, formula, se usa en]
descripcion: El rango I2:I9 de Sales recibe el nombre importes, y la fórmula =MAX(importes) devuelve 600.
```

## Definición precisa

Un **rango con nombre** es un rango de celdas al que le das un nombre. Según la ayuda de Excel, el nombre empieza por una letra o un guion bajo, no lleva espacios, no puede parecer una celda, como Z100, y no distingue mayúsculas de minúsculas.

## Ejemplo [1] · Nombrar importes

1. En Sales, selecciona I2:I9.
2. Haz clic en el cuadro de nombres, escribe importes y pulsa Entrar:

```interfaz
app: excel
resaltar: cuadro-de-nombres
valores:
  barra-de-titulo: ventas.xlsx - Excel
  cuadro-de-nombres: importes
  barra-de-formulas: '200'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['', '', '', '', '', '', '', channel, amount]
    - ['', '', '', '', '', '', '', Online, '$200.00']
    - ['', '', '', '', '', '', '', Store, '300']
    - ['', '', '', '', '', '', '', Online, '600']
    - ['', '', '', '', '', '', '', Online, '300']
    - ['', '', '', '', '', '', '', Store, '100']
    - ['', '', '', '', '', '', '', Online, '200']
    - ['', '', '', '', '', '', '', Store, '300']
    - ['', '', '', '', '', '', '', Online, '100']
  pestana: Sales
  mostrar: H1:I9
  seleccionar: I2:I9
descripcion: Excel en la hoja Sales con I2:I9 seleccionadas; I2 se ve $200.00 por su formato Moneda. En el cuadro de nombres, resaltado, está escrito importes.
```

3. En Scratch, ve a A71 y escribe `=MAX(importes)`.

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=MAX(importes)'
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
    - ['600', '']
    - ['', '']
  pestana: Scratch
  mostrar: A71:B72
  seleccionar: A71
descripcion: Excel en la hoja Scratch después de pulsar Entrar. A71, seleccionada, muestra 600, y la barra de fórmulas, resaltada, muestra =MAX(importes).
```

El rango importes abarca `Sales!I2:I9`. El mayor importe es 600. Según el formato de número, puede verse como $600.00.

## Comprueba

¿Qué da `=MIN(importes)`?

### Respuesta

100: los pedidos 105 y 108 costaron 100.

## Error frecuente

Escribir un nombre con espacios, como importes de ventas. Excel no lo acepta; usa un guion bajo: importes_de_ventas.

## Para recordar

Un buen nombre dice qué guarda el rango.

Sin espacios y sin forma de celda.

## Ejercicio

Quieres llamar metas a B2:B3 de Targets y obtener la mayor. ¿Qué haces y qué da la fórmula?

### Solución

Selecciona B2:B3 en Targets, escribe metas en el cuadro de nombres y pulsa Entrar. La fórmula =MAX(metas) da 650.
