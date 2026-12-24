---
titulo: PMT
orden: 20
busqueda: [PAGO, cuota, amortización, préstamo, hipoteca, mensualidad]
ensena: cuota-de-prestamo
terminos: [PMT, PAGO]
requiere: [analisis-de-datos/excel/funciones-financieras-y-presupuestos/definicion, analisis-de-datos/excel/funciones-financieras-y-presupuestos/tasa-de-interes, analisis-de-datos/excel/funciones-financieras-y-presupuestos/valor-presente, analisis-de-datos/excel/formulas-y-operadores/argumentos-y-funciones]
referencia: https://support.microsoft.com/es-es/office/funci%C3%B3n-pago-0214da64-9a63-4996-bc20-214433fa6441
---

## Qué aprenderás

A calcular cuánto se paga cada mes por un préstamo.

## Para qué sirve

El banco te presta los 1200 del horno al 12 % anual, el 1 % cada mes. Quieres devolverlos en doce pagos iguales. Dividir 1200 entre 12 da 100, pero ahí falta el interés, y el interés cambia todos los meses.

## Idea intuitiva

Imagina que cada mes devuelves 100 más el interés de lo que aún debes. El primer mes debes 1200: pagas 100 + 12 = 112. El último mes solo debes 100: pagas 100 + 1 = 101. Son doce pagos distintos.

Con pagos iguales, los primeros bajan un poco y los últimos suben otro poco:

```grafica
tipo: lineas
titulo: Lo que pagas cada mes
categorias: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']
series: {pagos distintos: [112, 111, 110, 109, 108, 107, 106, 105, 104, 103, 102, 101], pagos iguales: [106.62, 106.62, 106.62, 106.62, 106.62, 106.62, 106.62, 106.62, 106.62, 106.62, 106.62, 106.62]}
minimo: 98
ejes: {horizontal: mes}
descripcion: Dos líneas sobre los doce meses. La de los pagos distintos baja en línea recta de 112 a 101. La de los pagos iguales es plana, a la altura de 106.62. Se cruzan a mitad de año.
```

El eje empieza en 98 para que se vea la diferencia. La línea plana es la que calcula Excel.

## Definición precisa

La función **PMT** (PAGO) calcula la **cuota** (payment): el pago igual, período tras período, que deja un préstamo en cero. Necesita tres argumentos, en este orden:

- La tasa (rate): la tasa de interés de un período.
- El número de pagos (nper): cuántas cuotas habrá en total.
- El valor presente (pv): lo que te prestan hoy.

Al escribirla, Excel muestra otros dos argumentos entre corchetes, [ ]. Los corchetes dicen que puedes dejarlos fuera.

La tasa y los pagos tienen que hablar del mismo período. Si pagas cada mes, tasa mensual y número de meses.

El resultado sale negativo porque es dinero que sale de tu bolsillo. La cuota incluye el interés y la parte de la deuda que devuelves. No incluye seguros ni comisiones.

## Ejemplo [1] · Calcular cuota

1. En ventas.xlsx, ve a A2501 de Scratch, la hoja de pruebas.
2. Escribe la fórmula y pulsa Entrar. `12%/12` es la tasa de un mes, 12 son los pagos y 1200, el préstamo.

```excel probar
=PMT(12%/12,12,1200)
```

### Resultado

```text
-$106.62
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=PMT(12%/12,12,1200)'
  pestanas: ['Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['-$106.62', '']
    - ['', '']
  desde: A2501
  pestana: Scratch
  mostrar: A2501:B2502
  seleccionar: A2501
descripcion: Excel en la hoja Scratch. A2501, seleccionada, muestra -$106.62. La barra de fórmulas contiene =PMT(12%/12,12,1200).
```

Pagarás 106.62 cada mes. PMT pone el signo de moneda ella sola. Tu Excel puede mostrar otra moneda, el número en rojo o entre paréntesis: también quiere decir negativo.

Por dentro, cada cuota tiene dos partes, y cada mes se reparten de otra manera:

```datos
tablas:
  - nombre: 'los tres primeros meses'
    columnas: ['mes', 'interés', 'devuelves', 'debes']
    filas: [['1', '12.00', '94.62', '1105.38'], ['2', '11.05', '95.56', '1009.82'], ['3', '10.10', '96.52', '913.30']]
descripcion: 'El reparto de las tres primeras cuotas de 106.62. Mes 1: 12.00 de interés, devuelves 94.62 y debes 1105.38. Mes 2: 11.05 de interés, devuelves 95.56 y debes 1009.82. Mes 3: 10.10 de interés, devuelves 96.52 y debes 913.30.'
```

Las cantidades están redondeadas, así que una suma puede variar en 0.01. Como cada mes debes menos, el interés baja y devuelves más. En total pagas 12 × 106.62, unos 1279. De ellos, 1200 son la deuda y 79, el interés.

## Comprueba

El banco te deja pagarlo en 24 meses en vez de 12, con la misma tasa. ¿Qué argumento cambia? ¿La cuota será justo la mitad, algo más de la mitad o algo menos?

### Respuesta

Cambia el segundo: `=PMT(12%/12,24,1200)`, y da −56.49. La mitad de 106.62 es 53.31, así que es algo más de la mitad. Tienes el dinero más tiempo y pagas más interés: 24 × 56.49 son unos 1356, es decir, 156 de interés.

## Error frecuente

Poner la tasa anual con pagos mensuales. `=PMT(12%,12,1200)` da −193.72. Son unos 2325 en total, casi el doble de lo que te prestaron.

La causa: Excel entiende que el banco cobra el 12 % cada mes. Divide la tasa entre 12, como en el ejemplo.

## Nota

Si prefieres ver la cuota en positivo, pon un signo menos delante de la función: `=-PMT(12%/12,12,1200)` da 106.62.

## Para recordar

Una cuota baja no significa un préstamo barato: a veces solo alarga los pagos. Pregunta siempre tres cosas: la tasa, el número de cuotas y el total.

## Ejercicio

Quieres una moto de 3000. La tienda te la financia al 18 % anual en 36 cuotas mensuales.

1. ¿Qué fórmula da la cuota?
2. La cuota sale 108.46. ¿Cuánto pagas en total y cuánto es interés?
3. Con 24 cuotas, cada una sería de 149.77. ¿Cuánto interés te ahorras?

### Solución

1. `=PMT(18%/12,36,3000)`. Sale negativo, −108.46.
2. 36 × 108.46 = 3904.56. Menos los 3000 de la moto, 904.56 de interés.
3. 24 × 149.77 = 3594.48, es decir, 594.48 de interés. Te ahorras 904.56 − 594.48 = 310.08.
