---
titulo: Absolutas
orden: 30
ensena: referencia-absoluta
terminos: [referencia absoluta, referencias absolutas]
referencia: https://support.google.com/docs/answer/181110?hl=es-419&co=GENIE.Platform%3DDesktop
busqueda: [Absolutas, mantener un multiplicador fijo, signo de dólar, fijar una celda, F4, tipo de cambio]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno, analisis-de-datos/google-sheets/referencias/relativas]
---

## Qué aprenderás

A fijar una celda con el signo $ para que todas las copias de la fórmula lean esa misma.

## Para qué sirve

Vas a armar 20 paquetes iguales y quieres saber cuántas reglas, lápices y gomas comprar. El 20 está en una sola celda, B1. Si arrastras la fórmula, la referencia a B1 baja con ella y deja de leer el 20.

## Idea intuitiva

El signo $ es un candado para lo que va justo después. En `$B$1`, el primero cierra la letra B y el segundo, el número 1. Con los dos cerrados, la copia no puede mover la referencia.

En la tabla de los paquetes, B1 tiene el 20 y B2 está vacía. Cada paquete lleva 1 regla, en B4, y 3 lápices, en B5:

```datos
tablas:
  - nombre: sin candado
    columnas: [celda, guarda, muestra]
    filas:
      - [C4, '=B4*B1', '20']
      - [C5, '=B5*B2', '0']
  - nombre: con candado
    columnas: [celda, guarda, muestra]
    filas:
      - [C4, '=B4*$B$1', '20']
      - [C5, '=B5*$B$1', '60']
    resaltar: {filas: [2]}
descripcion: Sin el signo $, la copia de C5 lee B2, que está vacía, y muestra 0. Con $B$1, la copia de C5 sigue leyendo el 20 de B1 y muestra 60, que va resaltado.
```

## Definición precisa

En Google Sheets, una **referencia absoluta** lleva un $ delante de la letra y otro delante del número, como `$B$1`. No cambia al copiar la fórmula. El $ no indica dinero ni altera la cuenta: `$B$1` y B1 leen el mismo valor.

Puedes escribir los $ con el teclado. O, mientras escribes la fórmula, haz clic sobre la referencia, dentro de la fórmula, y pulsa F4, en la fila de arriba del teclado (en Mac y en algunas laptops, Fn + F4).

## Ejemplo [1] · Multiplicar varias filas por la misma celda

1. En Papelería, agrega una hoja y llámala Paquetes. Escribe la tabla empezando en A1 y deja vacías la fila 2 y las celdas C4 a C6:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: [Compra, Precios 2026, Semana, Paquetes]
hoja:
  datos:
    - ['paquetes', 20, '']
    - ['', '', '']
    - ['producto', 'en cada uno', 'en total']
    - ['Regla', 1, '']
    - ['Lápiz', 3, '']
    - ['Goma', 2, '']
  pestana: Paquetes
  mostrar: A1:C6
  seleccionar: C4
descripcion: Google Sheets en la hoja Paquetes antes de escribir la fórmula. B1 contiene 20, el número de paquetes, y la fila 2 está vacía. La fila 3 tiene los títulos producto, en cada uno y en total. Cada paquete lleva 1 regla, 3 lápices y 2 gomas, en las filas 4 a 6. C4 está seleccionada y vacía.
```

2. En C4 escribe `=B4*$B$1` y pulsa Entrar.
3. Vuelve a hacer clic en C4 y arrastra su marca azul hasta C6.
4. Haz clic en C6 y mira la barra de fórmulas.

### Resultado

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=B6*$B$1"
  pestanas: [Compra, Precios 2026, Semana, Paquetes]
hoja:
  datos:
    - ['paquetes', 20, '']
    - ['', '', '']
    - ['producto', 'en cada uno', 'en total']
    - ['Regla', 1, 20]
    - ['Lápiz', 3, 60]
    - ['Goma', 2, 40]
  pestana: Paquetes
  mostrar: A1:C6
  seleccionar: C6
descripcion: Google Sheets en la hoja Paquetes después de pulsar Entrar en C4 y arrastrar hasta C6. La columna en total muestra 20 reglas, 60 lápices y 40 gomas. C6 está seleccionada y la barra de fórmulas muestra =B6*$B$1.
```

Tienes que comprar 20 reglas, 60 lápices y 40 gomas. En C6, B4 pasó a B6 porque no lleva candado, y `$B$1` se quedó donde estaba.

## Comprueba

Imagina, sin tocar la hoja, que te piden 25 paquetes en vez de 20. ¿Cuántas celdas tendrías que cambiar? ¿Qué mostraría C6?

### Respuesta

Una sola, B1. C6 mostraría 50: 2 gomas por 25 paquetes. Las otras dos filas también se actualizarían.

## Error frecuente

Poner candado a todo. Con `=$B$4*$B$1`, C4 muestra 20, que es correcto. Pero C5 y C6 también muestran 20: ninguna puede bajar a leer los lápices ni las gomas. Quita los $ de B4, la referencia que debe cambiar en cada fila, y arrastra de nuevo.

## Para recordar

Pregúntate de cada referencia: ¿la copia debe moverse o quedarse?

Un dato que usan todas las filas se escribe una vez y se fija.

## Ejercicio

Pagaste estos gastos en euros. Cada euro vale 18 pesos, y ese valor está en E1. Quieres los pesos en la columna C. ¿Qué escribes en C2 para arrastrarla hasta C4? ¿Qué muestran las tres celdas? Si olvidaras los $, ¿qué mostraría C3?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Vacaciones
  pestanas: [Gastos]
hoja:
  datos:
    - ['gasto', 'euros', 'pesos', 'euro', 18]
    - ['Hotel', 50, '', '', '']
    - ['Comida', 12, '', '', '']
    - ['Museo', 10, '', '', '']
  pestana: Gastos
  mostrar: A1:E4
  seleccionar: C2
descripcion: Google Sheets en la hoja Gastos. Las columnas son gasto, euros y pesos. El Hotel costó 50, la Comida 12 y el Museo 10. A la derecha, D1 dice euro y E1 contiene 18. La columna pesos está vacía y C2 está seleccionada.
```

### Solución

`=B2*$E$1`. Aparecen 900, 216 y 180. Los euros cambian en cada fila; lo que vale un euro, no. Sin los $, C3 guardaría `=B3*E2` y mostraría 0, porque E2 está vacía.
