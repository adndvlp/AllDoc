---
titulo: Autorrelleno y series
orden: 40
ensena: controlador-de-relleno
terminos: [controlador de relleno, serie]
referencia: https://support.microsoft.com/es-es/office/rellenar-datos-autom%C3%A1ticamente-en-celdas-de-hoja-de-c%C3%A1lculo-74e31bdd-d993-45da-aa82-35a236c5b5db
busqueda: [fill handle, serie, autorrelleno, numerar filas]
---

## Qué aprenderás

A continuar una serie, como 1, 2, 3…, arrastrando el controlador de relleno.

## Para qué sirve

Quieres numerar cinco filas en Scratch. Escribir cada número es lento, y con cien filas sería un fastidio.

## Idea intuitiva

Le das a Excel el principio de una **serie** y él sigue el patrón. Es como contar de cinco en cinco después de oír 5 y 10.

```datos
tablas:
  - nombre: escribes
    columnas: [K]
    filas: [['1'], ['2']]
  - nombre: Excel sigue
    columnas: [K]
    filas: [['1'], ['2'], ['3'], ['4'], ['5']]
    resaltar: {filas: [3, 4, 5]}
operacion: arrastrar hasta K5
descripcion: Escribes 1 y 2. Al arrastrar hasta K5, Excel añade 3, 4 y 5, que van resaltados.
```

## Definición precisa

El **controlador de relleno** (Fill Handle) es el cuadrito de la esquina inferior derecha de la selección. Según la ayuda de Excel, si escribes 1 y 2, seleccionas las dos celdas y lo arrastras, Excel sigue la serie 1, 2, 3… Si escribes un solo número, lo repite.

## Ejemplo [1] · Numerar filas

1. En Scratch, escribe K1 en el cuadro de nombres (Name Box) y pulsa Entrar (Enter): Excel salta a K1 aunque estuviera fuera de la pantalla.
2. Escribe 1, pulsa Entrar y escribe 2 en K2.
3. Selecciona K1:K2. En la esquina inferior derecha de K2 aparece un cuadrito verde:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '1'
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', '', '', '', '', '', '', '', '', '', '1']
    - ['', '', '', '', '', '', '', '', '', '', '2']
    - ['', '', '', '', '', '', '', '', '', '', '']
    - ['', '', '', '', '', '', '', '', '', '', '']
    - ['', '', '', '', '', '', '', '', '', '', '']
  pestana: Scratch
  mostrar: K1:K5
  seleccionar: K1:K2
  relleno: true
descripcion: Excel en la hoja Scratch, tras llegar a K1 con el cuadro de nombres y Entrar. K1:K2, seleccionadas, muestran 1 y 2. En la esquina inferior derecha de K2 está el cuadrito verde del controlador de relleno.
```

4. Apunta con el ratón al cuadrito: el puntero se vuelve una cruz fina (+).
5. Mantén pulsado el botón izquierdo del ratón, baja hasta K5 y suelta. Junto a K5 aparece un botón pequeño de opciones: puedes ignorarlo.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '1'
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', '', '', '', '', '', '', '', '', '', '1']
    - ['', '', '', '', '', '', '', '', '', '', '2']
    - ['', '', '', '', '', '', '', '', '', '', '3']
    - ['', '', '', '', '', '', '', '', '', '', '4']
    - ['', '', '', '', '', '', '', '', '', '', '5']
  pestana: Scratch
  mostrar: K1:K5
  seleccionar: K1:K5
  relleno: true
descripcion: Excel en la hoja Scratch después de soltar. K1:K5, seleccionadas, muestran 1, 2, 3, 4 y 5.
```

K1:K5 muestra 1, 2, 3, 4, 5. Excel siguió el salto entre tus dos valores: de 1 en 1.

## Comprueba

Escribes 10 en L1 y 20 en L2, seleccionas las dos y arrastras hasta L4. ¿Qué aparece en L3 y L4?

### Respuesta

30 y 40: el salto es de 10.

## Error frecuente

Seleccionar una sola celda antes de arrastrar. Con solo el 1, Excel no ve ningún salto y escribe 1, 1, 1, 1, 1. Escribe dos valores y selecciona los dos.

## Para recordar

Dos valores marcan el salto de la serie.

El cuadrito de la esquina de la selección se arrastra.

## Ejercicio

Quieres los pares del 2 al 10 en M1:M5. ¿Qué escribes y hasta dónde arrastras?

### Solución

Escribe 2 en M1 y 4 en M2, selecciona M1:M2 y arrastra hasta M5. Aparecen 2, 4, 6, 8 y 10.
