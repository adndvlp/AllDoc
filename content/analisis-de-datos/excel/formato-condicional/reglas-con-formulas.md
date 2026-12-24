---
titulo: Reglas con fórmulas
orden: 20
busqueda: [custom conditional formatting, fila completa]
ensena: regla-con-formula
terminos: [regla con fórmula, reglas con fórmulas]
requiere: [analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas, analisis-de-datos/excel/formato-condicional/definicion, analisis-de-datos/excel/referencias/mixtas]
referencia: https://support.microsoft.com/es-es/excel/use-conditional-formatting-to-highlight-information-in-excel
---

## Qué aprenderás

A pintar una fila entera según lo que dice una de sus celdas.

## Para qué sirve

Quieres localizar los pedidos cancelados y ver de una vez su cliente, su fecha y su importe. Una regla como «mayor que 300» pinta la misma celda que mira. Aquí las nueve celdas de la fila tienen que mirar una sola, la del estado.

## Idea intuitiva

En un restaurante, un cartel de «reservada» sobre una mesa vale para todas sus sillas. Aquí la mesa es la fila y las sillas, sus celdas. El cartel es el estado del pedido, que está en la columna G: por ejemplo, cancelled (cancelado).

```datos
tablas:
  - nombre: ¿el pedido está cancelado?
    columnas: [celda, mira, dice, se pinta]
    filas:
      - [A3, G3, completed, 'no']
      - [A4, G4, cancelled, sí]
      - [I4, G4, cancelled, sí]
    resaltar: {filas: [2, 3]}
descripcion: Tres celdas y el estado que mira cada una. A3 mira G3, que dice completed, y no se pinta. A4 e I4, resaltadas, miran G4, que dice cancelled, y se pintan.
```

## Definición precisa

Una **regla con fórmula** pinta las celdas en las que su fórmula da TRUE (VERDADERO). La fórmula empieza por = y se escribe para la primera celda que seleccionas. En las demás, Excel la adapta como cuando copias una fórmula. Los $ deciden qué parte se queda fija.

## Ejemplo [1] · Resaltar cancelados

1. Haz clic en la pestaña SalesCopy, la copia de Sales. Si no la tienes, copia la hoja Sales y ponle ese nombre. Haz clic en A2 y arrastra hasta I9. Empieza por A2, porque la fórmula se escribe para ella.
2. En la pestaña Inicio (Home) de la cinta, pulsa Formato condicional (Conditional Formatting) y elige Nueva regla (New Rule).
3. Arriba, en Seleccionar un tipo de regla (Select a Rule Type), elige la última opción, la de la fórmula (Use a formula to determine which cells to format).
4. En el campo que aparece debajo (Format values where this formula is true), escribe `=$G2="cancelled"`:

```interfaz
app: excel-nueva-regla-de-formato
resaltar: [tipos-de-regla, formula]
valores:
  tipos-de-regla:
    - Aplicar formato a todas las celdas según sus valores
    - Aplicar formato únicamente a las celdas que contengan
    - Aplicar formato únicamente a los valores con rango inferior o superior
    - Aplicar formato únicamente a los valores que estén por encima o por debajo del promedio
    - Aplicar formato únicamente a los valores únicos o duplicados
    - Utilice una fórmula que determine las celdas para aplicar formato
  formula: '=$G2="cancelled"'
  boton-formato: Formato…
  botones: [Aceptar, Cancelar]
elegir: {tipos-de-regla: Utilice una fórmula que determine las celdas para aplicar formato}
descripcion: El cuadro Nueva regla de formato. De los seis tipos de la lista, resaltada, está elegido el último, Utilice una fórmula que determine las celdas para aplicar formato. La fórmula, también resaltada, es =$G2="cancelled". Debajo están los botones Formato, Aceptar y Cancelar.
```

5. Pulsa Formato (Format). En la pestaña Relleno (Fill) del cuadro que se abre, elige un color claro y pulsa Aceptar (OK). En la figura del resultado es un rojo claro. Pulsa Aceptar otra vez para cerrar la regla y haz clic en G2.

La fórmula pregunta si el estado de la fila 2 es cancelled. El $ fija la columna G, así que toda la fila mira el estado. El 2 va sin $ y cambia en cada fila:

```datos
tablas:
  - nombre: la fórmula de cada celda
    columnas: [celda, fórmula]
    filas:
      - [A2, '=$G2="cancelled"']
      - [I2, '=$G2="cancelled"']
      - [A4, '=$G4="cancelled"']
      - [I4, '=$G4="cancelled"']
descripcion: La fórmula de cuatro celdas. A2 e I2, de la fila 2, miran $G2. A4 e I4, de la fila 4, miran $G4.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  barra-de-formulas: completed
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [status, channel, amount]
    - [completed, Online, '200']
    - [completed, Store, '300']
    - [cancelled, Online, '600']
    - [completed, Online, '300']
    - [completed, Store, '100']
    - [completed, Online, '200']
    - [pending, Store, '300']
    - [completed, Online, '100']
  desde: G1
  pestana: SalesCopy
  mostrar: G1:I9
  seleccionar: G2
  tabla: A1:I9
  formato: {rojo: [G4, H4, I4]}
descripcion: Las tres últimas columnas de la hoja SalesCopy. Toda la fila 4, la del pedido cancelado, tiene el relleno rojo claro. Las demás filas no.
```

La figura muestra las tres últimas columnas, pero en tu hoja el color va de A4 a I4. Es el pedido 103, el único cancelado.

Al acabar la ficha, con el ejercicio incluido, quita las reglas: Formato condicional, Borrar reglas (Clear Rules) y Borrar reglas de toda la hoja (Clear Rules from Entire Sheet).

## Comprueba

Con la misma selección, la fórmula es `=$H2="Store"`. La columna H es el canal de venta (channel) y Store es la tienda. ¿Qué filas se pintan? Mira la figura del resultado.

### Respuesta

Las filas 3, 6 y 8, porque H3, H6 y H8 dicen Store. Son los pedidos 102, 105 y 107.

## Error frecuente

Olvidar el $ y escribir `=G2="cancelled"`. Al pasar a la columna B, la fórmula mira H; en la C, mira I. En la fila 4, cada celda pregunta por una distinta:

```datos
tablas:
  - nombre: sin $, en la fila 4
    columnas: [celda, mira, dice, se pinta]
    filas:
      - [A4, G4, cancelled, sí]
      - [B4, H4, Online, 'no']
      - [C4, I4, '600', 'no']
    resaltar: {filas: [1]}
descripcion: La fila 4 con la fórmula sin $. A4, resaltada, mira G4, que dice cancelled, y se pinta. B4 mira H4, que dice Online, y C4 mira I4, que dice 600. Ninguna de las dos se pinta.
```

Solo se pinta A4, y no la fila.

## Nota

En el campo de la fórmula, las flechas del teclado no mueven el cursor: añaden celdas de la hoja. Para corregir una letra, haz clic justo donde está.

## Para recordar

¿Una fila pintada a medias? Mira primero los $ de la fórmula.

La celda que decide el color no tiene por qué ser la que se pinta.

## Ejercicio

En SalesCopy quieres pintar completas las filas con un importe de 100 o menos. Los importes están en la columna I. Son los de la figura del resultado. ¿Qué seleccionas, qué fórmula escribes y qué filas se pintan?

### Solución

Seleccionas A2:I9, empezando por A2, y escribes `=$I2<=100`. Se pintan las filas 6 y 9, las dos con importe 100. Son los pedidos 105 y 108. El signo <= incluye el propio 100; con `=$I2<100` no se pintaría ninguna.
