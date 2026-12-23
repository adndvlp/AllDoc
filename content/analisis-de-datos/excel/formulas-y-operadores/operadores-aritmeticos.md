---
titulo: Operadores aritméticos
orden: 20
ensena: operador-aritmetico
terminos: [operador aritmético, operadores aritméticos]
referencia: https://support.microsoft.com/es-es/office/operadores-de-c%C3%A1lculo-y-prioridad-en-excel-48be406d-4975-4d31-b2b8-7af9e0e2878a
busqueda: [sumar, restar, multiplicar, dividir]
---

## Qué aprenderás

A sumar, restar, multiplicar, dividir y sacar porcentajes en una fórmula.

## Para qué sirve

Quieres el importe del pedido 101 con un descuento del 10%, o cuánto faltó para la meta de enero. Son cuentas de calculadora, pero con los datos de la hoja.

## Idea intuitiva

Los operadores son los botones de una calculadora escritos con el teclado.

```datos
tablas:
  - nombre: operadores
    columnas: [tecla, hace, ejemplo]
    filas:
      - ['+', suma, '=3+3 → 6']
      - ['-', resta, '=3-1 → 2']
      - ['*', multiplica, '=3*3 → 9']
      - ['/', divide, '=6/3 → 2']
      - ['^', eleva, '=2^3 → 8']
      - ['%', entre 100, '=200*10% → 20']
descripcion: Seis operadores con un ejemplo cada uno. Más suma, 3 más 3 da 6. Menos resta, 3 menos 1 da 2. Asterisco multiplica, 3 por 3 da 9. Barra divide, 6 entre 3 da 2. Acento circunflejo eleva, 2 elevado a 3 da 8. Porcentaje divide entre 100, el 10% de 200 da 20.
```

## Definición precisa

Según la ayuda de Excel, los **operadores aritméticos** hacen las operaciones básicas: + suma, - resta, * multiplica, / divide y ^ eleva a una potencia. El signo % convierte un número en porcentaje: 90% vale 0.9.

## Ejemplo [1] · Aplicar descuento

Con un 10% de descuento, pagas el 90% del importe.

1. En Scratch, ve a V1 con el cuadro de nombres.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=Sales!I2*90%
```

### Resultado

```text
180
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=Sales!I2*90%'
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '180', '']
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']
  pestana: Scratch
  mostrar: V1:W2
  seleccionar: V1
descripcion: Excel en la hoja Scratch después de pulsar Entrar. V1, seleccionada, muestra 180, y la barra de fórmulas, resaltada, muestra =Sales!I2*90%.
```

El 90% de 200 es 180. Según el formato de número de V1, puedes ver 180 o $180.00.

## Comprueba

Targets guarda la meta de cada mes en la columna B (target) y lo logrado en la C (actual). En enero, fila 2, la meta es 600 y lo logrado, 500. ¿Qué fórmula da cuánto faltó, y qué resultado?

### Respuesta

`=Targets!B2-Targets!C2`, que da 100.

## Error frecuente

Olvidar el signo %. `=Sales!I2*90` multiplica por 90, no por 0.9, y da 18000 en lugar de 180.

## Para recordar

En el teclado, * es por y / es entre.

El % divide entre 100 el número que lo lleva.

## Ejercicio

El pedido 106, en la fila 7 de Sales, costó 200 (I7) por 4 unidades (E7). ¿Qué fórmula da el precio de cada unidad?

### Solución

`=Sales!I7/Sales!E7`, que da 50: el mismo valor que F7, el precio por unidad.
