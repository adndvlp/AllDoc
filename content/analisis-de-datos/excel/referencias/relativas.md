---
titulo: Relativas
orden: 20
ensena: referencia-relativa
terminos: [referencia relativa, referencias relativas]
referencia: https://support.microsoft.com/es-es/office/cambiar-entre-referencias-relativas-absolutas-y-mixtas-dfec08cd-ae65-4f56-839e-5f0d8d0baca9
busqueda: [relativa, arrastrar]
---

## Qué aprenderás

A copiar una fórmula a otras filas y saber qué celdas usa en cada una.

## Para qué sirve

En SalesCopy quieres el importe de los ocho pedidos: cantidad por precio. Escribir ocho fórmulas casi iguales es lento; basta con escribir una y copiarla.

## Idea intuitiva

Una **referencia relativa** no recuerda una dirección fija, sino un camino: «la celda de la columna E en mi misma fila». Si la fórmula baja una fila, el camino lleva a la fila de abajo.

```datos
tablas:
  - nombre: fórmulas de la columna J
    columnas: [celda, fórmula, resultado]
    filas:
      - [J2, '=E2*F2', '200']
      - [J3, '=E3*F3', '300']
      - [J4, '=E4*F4', '600']
    resaltar: {filas: [2, 3]}
descripcion: J2 guarda =E2*F2 y da 200. Al copiarla hacia abajo, J3 guarda =E3*F3 y da 300, y J4 guarda =E4*F4 y da 600. Las dos copias van resaltadas.
```

## Definición precisa

Según la ayuda de Excel, si copias o rellenas una fórmula en filas o columnas, una referencia relativa se ajusta sola. Copiada una fila más abajo, `=E2*F2` pasa a `=E3*F3`. Es la forma normal de escribir una referencia.

## Ejemplo [1] · Calcular importes por fila

1. En SalesCopy, haz clic en J2, la primera celda vacía junto a amount.
2. Escribe `=E2*F2` y pulsa Entrar.
3. Vuelve a seleccionar J2 y arrastra su controlador de relleno hasta J9.
4. Haz clic en J3 y mira la barra de fórmulas.

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=E3*F3'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', '', '', '', '', '', '', '', amount, '']
    - ['', '', '', '', '', '', '', '', '$200.00', '200']
    - ['', '', '', '', '', '', '', '', '300', '300']
    - ['', '', '', '', '', '', '', '', '600', '600']
    - ['', '', '', '', '', '', '', '', '300', '300']
  pestana: SalesCopy
  mostrar: I1:J5
  seleccionar: J3
descripcion: Excel en la hoja SalesCopy después de pulsar Entrar y rellenar. Las columnas I y J muestran los mismos importes, 200, 300, 600 y 300, en las filas 2 a 5; I2 se ve $200.00 por su formato Moneda. J3 está seleccionada y la barra de fórmulas, resaltada, muestra =E3*F3.
```

Cada fila usa su propia cantidad y su propio precio. J coincide con amount, así que las fórmulas están bien. J2 no lleva el formato Moneda de I2.

## Comprueba

¿Qué fórmula guarda J5 y qué valor muestra?

### Respuesta

`=E5*F5`, que da 300: tres unidades a 100.

## Error frecuente

Arrastrar más allá de los datos. Si rellenas hasta J10, esa celda guarda `=E10*F10`, multiplica dos celdas vacías y muestra 0, que parece un pedido real.

## Para recordar

Al copiar, la referencia se mueve lo mismo que la fórmula.

Una fórmula escrita una vez sirve para toda la columna.

## Ejercicio

En K2 de SalesCopy escribes `=J2/E2` y la copias hasta K9. ¿Qué fórmula queda en K4 y qué muestra?

### Solución

`=J4/E4`, que da 300: el importe 600 entre 2 unidades, el precio de F4.
