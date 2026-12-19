---
titulo: Absolutas
orden: 30
ensena: referencia-absoluta
terminos: [referencia absoluta, referencias absolutas]
referencia: https://support.microsoft.com/es-es/office/cambiar-entre-referencias-relativas-absolutas-y-mixtas-dfec08cd-ae65-4f56-839e-5f0d8d0baca9
busqueda: [absoluta, fijar, dólar]
---

## Qué aprenderás

A fijar una referencia con el signo $ para que no se mueva al copiar la fórmula.

## Para qué sirve

En Scratch, A31 guarda un descuento del 10% y B32:B33, dos importes. Quieres el descuento de cada importe. Si copias la fórmula, la referencia al 10% se mueve y deja de apuntar a A31.

## Idea intuitiva

El $ es un clavo: sujeta lo que va justo detrás. $A fija la columna A, y $31, la fila 31.

```datos
tablas:
  - nombre: copiada sin $
    columnas: [celda, fórmula, resultado]
    filas:
      - [C32, '=B32*A31', '20']
      - [C33, '=B33*A32', '0']
  - nombre: copiada con $
    columnas: [celda, fórmula, resultado]
    filas:
      - [C32, '=B32*$A$31', '20']
      - [C33, '=B33*$A$31', '30']
    resaltar: {filas: [2]}
descripcion: Sin $, la copia de C33 apunta a A32, que está vacía, y da 0. Con $A$31, la copia sigue en A31 y da 30, que va resaltado.
```

## Definición precisa

Según la ayuda de Excel, una **referencia absoluta**, como `$A$1`, no se ajusta al copiar la fórmula. Para escribirla, pon $ delante de la columna y de la fila, o selecciona la referencia en la barra de fórmulas y pulsa F4. En muchos portátiles, F4 se pulsa junto con otra tecla (Fn).

## Ejemplo [1] · Aplicar un descuento fijo

1. En Scratch, escribe 10% en A31, 200 en B32 y 300 en B33.
2. En C32, escribe `=B32*$A$31` y pulsa Entrar.
3. Copia C32 y pégala en C33.

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=B33*$A$31'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['', '', '']
    - [10%, '', '']
    - ['', '200', '20']
    - ['', '300', '30']
  pestana: Scratch
  mostrar: A31:C33
  seleccionar: C33
descripcion: Excel en la hoja Scratch después de pulsar Entrar y pegar. A31 muestra 10%, B32 y B33 muestran 200 y 300, y C32 y C33 muestran 20 y 30. C33 está seleccionada y la barra de fórmulas, resaltada, muestra =B33*$A$31.
```

B32 pasó a B33, pero $A$31 no se movió: las dos filas usan el mismo 10%.

## Comprueba

Copias C32 en D32, una columna a la derecha. ¿Qué fórmula queda y qué muestra?

### Respuesta

`=C32*$A$31`, que da 2: la parte relativa se movió de B a C y el 10% siguió fijo.

## Error frecuente

Poner $ en todas las referencias por si acaso. Con `=$B$32*$A$31`, la copia de C33 vuelve a usar B32 y muestra 20 en lugar de 30.

## Para recordar

Fija con $ solo lo que debe quedarse quieto.

F4 pone los $ por ti.

## Ejercicio

En E31 escribes 1.5, un tipo de cambio. Quieres en F32 y F33 cada importe de B multiplicado por E31. ¿Qué escribes en F32 antes de copiarla a F33, y qué valores salen?

### Solución

`=B32*$E$31`. Al copiarla a F33 queda `=B33*$E$31`: salen 300 y 450.
