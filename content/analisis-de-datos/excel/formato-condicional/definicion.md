---
titulo: Formato condicional
orden: 10
busqueda: [conditional formatting, alertas]
ensena: formato-condicional
anticipa: [barras-escalas-e-iconos, administrar-reglas]
terminos: [formato condicional, Formato condicional]
requiere: [analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas]
referencia: https://support.microsoft.com/es-es/excel/use-conditional-formatting-to-highlight-information-in-excel
---

## Qué aprenderás

A hacer que Excel pinte solo las celdas que cumplen una condición.

## Para qué sirve

Cada mañana repasas los importes para encontrar los pedidos de más de 300. Con ocho pedidos se ven enseguida; con ochocientos, alguno se te escapa. Y si los pintas a mano, tienes que repetirlo cada vez que cambia un número.

## Idea intuitiva

En un coche, la luz de la gasolina se enciende cuando queda poca. Nadie la pulsa: depende del nivel. Aquí el color de una celda depende de su valor.

```datos
tablas:
  - nombre: la regla es «mayor que 300»
    columnas: [importe, la cumple, se pinta]
    filas:
      - ['200', 'no', 'no']
      - ['300', 'no', 'no']
      - ['600', sí, sí]
    resaltar: {filas: [3]}
descripcion: Tres importes y la regla mayor que 300. Ni 200 ni 300 la cumplen y no se pintan. 600, resaltado, la cumple y se pinta.
```

## Definición precisa

El **formato condicional** (Conditional Formatting) es una regla que cambia el aspecto de las celdas que cumplen una condición, por ejemplo su color de fondo, que Excel llama relleno (Fill). Si el valor cambia, Excel vuelve a mirar la condición. La regla no toca el valor, solo cómo se ve.

## Ejemplo [1] · Resaltar importes altos

1. Haz clic en la pestaña SalesCopy, la copia de Sales. Si no la tienes, copia la hoja Sales y ponle ese nombre. Selecciona I2:I9, los ocho importes (amount).
2. En la pestaña Inicio (Home) de la cinta, pulsa Formato condicional y elige Reglas para resaltar celdas (Highlight Cells Rules):

```interfaz
app: excel-menu
resaltar: [boton, lista]
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: Formato condicional ▾
  lista: [Reglas para resaltar celdas, Reglas superiores e inferiores, Barras de datos, Escalas de color, Conjuntos de iconos, Nueva regla…, Borrar reglas, Administrar reglas…]
elegir: {cinta: Inicio, lista: Reglas para resaltar celdas}
descripcion: La pestaña Inicio elegida. Debajo, el botón Formato condicional con su lista abierta. Reglas para resaltar celdas, la primera opción, está elegida.
```

3. Se abre otra lista al lado. Elige Es mayor que (Greater Than).
4. Aparece un cuadro con un número que propone Excel. Bórralo y escribe 300. Deja el formato que ya trae, Relleno rojo claro con texto rojo oscuro (Light Red Fill with Dark Red Text):

```interfaz
app: excel-regla-para-resaltar
resaltar: [valor, formato]
valores:
  barra-de-titulo: Es mayor que
  instruccion: 'Aplicar formato a las celdas que son MAYORES QUE:'
  valor: '300'
  formato: Relleno rojo claro con texto rojo oscuro
  botones: [Aceptar, Cancelar]
elegir: {botones: Aceptar}
descripcion: El cuadro Es mayor que. El valor, resaltado, es 300. El formato, también resaltado, es Relleno rojo claro con texto rojo oscuro. El botón Aceptar está elegido.
```

5. Pulsa Aceptar (OK) y haz clic en otra celda, como G2, para ver bien los colores.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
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
  formato: {rojo: [I4]}
descripcion: Las tres últimas columnas de la hoja SalesCopy. En la columna I, los importes, solo I4, que dice 600, tiene el relleno rojo claro.
```

Solo se pinta I4, el importe del pedido 103. Los tres pedidos de 300 no se pintan: la regla pide más de 300, y 300 no es mayor que 300. Ningún número ha cambiado. Los dos tonos que alternan las filas son de la tabla, no de la regla.

Déjalo así para la pregunta siguiente. Al acabar la ficha, con el ejercicio incluido, quita las reglas: en Inicio, Formato condicional, Borrar reglas (Clear Rules) y Borrar reglas de toda la hoja (Clear Rules from Entire Sheet).

## Comprueba

En I2 cambias 200 por 500. ¿Qué pasa con I2? ¿Y con I4? Si lo pruebas, pulsa Ctrl+Z (Deshacer) antes de seguir.

### Respuesta

I2 se pinta sola, porque 500 es mayor que 300. I4 sigue pintada: su valor no cambió y aún cumple la condición. Al deshacer el cambio, I2 vuelve a 200 y pierde el color.

## Error frecuente

Querer quitar el color como si lo hubieras puesto a mano, con el bote de pintura de Inicio (Fill Color). Según la ayuda de Excel, si la condición se cumple, el formato de la regla se ve por encima del que pones a mano. Para quitarlo, borra la regla.

## Para recordar

Antes de elegir un color, decide qué pregunta debe contestar.

Si casi todo queda pintado, la condición es demasiado amplia.

## Ejercicio

Quieres ver los pedidos de una sola unidad. En SalesCopy, las cantidades (quantity) están en E2:E9 y son, por orden, 2, 1, 2, 3, 2, 4, 1 y 2. En Reglas para resaltar celdas, junto a Es mayor que, está Es menor que (Less Than). ¿Qué número escribes en el cuadro? ¿Qué celdas se pintan?

### Solución

Escribes 2. Se pintan E3 y E8, las cantidades de los pedidos 102 y 107:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: P1
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [product_id, quantity]
    - [P1, '2']
    - [P2, '1']
    - [P2, '2']
    - [P1, '3']
    - [P3, '2']
    - [P3, '4']
    - [P2, '1']
    - [P3, '2']
  desde: D1
  pestana: SalesCopy
  mostrar: D1:E9
  seleccionar: D2
  tabla: A1:I9
  formato: {rojo: [E3, E8]}
descripcion: Las columnas product_id y quantity de la hoja SalesCopy. En la columna E, solo E3 y E8, que dicen 1, tienen el relleno rojo claro.
```

Con un 1 en el cuadro no se pintaría ninguna, porque ninguna cantidad es menor que 1.
