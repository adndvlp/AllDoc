---
titulo: Acumulado
orden: 80
busqueda: [running total, delta, acumulado, total acumulado, suma acumulada]
ensena: total-acumulado
terminos: [total acumulado, totales acumulados]
requiere: [analisis-de-datos/excel/referencias/absolutas]
referencia: https://support.microsoft.com/es-es/office/calcular-un-total-acumulado-en-excel-1359bf89-180b-4771-b5b4-c6f6558549c5
---

## Qué aprenderás

A sumar cada mes con todos los anteriores, para ver cuánto llevas.

## Para qué sirve

Quieres vender 3000 en el primer semestre. Tienes las ventas de cada mes, pero mirándolas una a una no se ve cuándo llegaste a 3000. Necesitas saber cuánto llevabas al final de cada mes.

## Idea intuitiva

Un coche nuevo tiene un contador de kilómetros. No dice cuántos hiciste hoy: dice todos los que llevas.

```datos
tablas:
  - nombre: el coche nuevo
    columnas: [día, hace, contador]
    filas: [[lunes, 5, 5], [martes, 3, 8], [miércoles, 4, 12]]
descripcion: El lunes hace 5 kilómetros y el contador marca 5. El martes hace 3 y marca 8. El miércoles hace 4 y marca 12.
```

## Definición precisa

Un **total acumulado** (running total) es la suma de un dato y de todos los que están antes. El de la última fila es la suma de toda la lista.

En Excel se hace con SUM (SUMA) y un rango que crece. El principio se fija con $ para que no se mueva. El final no lleva $, así que baja una fila en cada copia:

```datos
tablas:
  - nombre: la misma fórmula, copiada
    columnas: [celda, fórmula, suma]
    filas: [[C2, '=SUM($B$2:B2)', 1 mes], [C3, '=SUM($B$2:B3)', 2 meses], [C4, '=SUM($B$2:B4)', 3 meses]]
descripcion: En C2 el rango va de B2 a B2. En C3 va de B2 a B3. En C4 va de B2 a B4. El principio es siempre B2.
```

Las filas tienen que ir en orden, de la fecha más antigua a la más nueva.

## Ejemplo [1] · Cuánto llevas cada mes

1. Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva escribe esta tabla. Las ventas de enero y febrero son las de la hoja de metas (Targets); las otras cuatro son inventadas.

```hoja
datos: [[mes, ventas, acumulado], [enero, 500, ''], [febrero, 700, ''], [marzo, 650, ''], [abril, 800, ''], [mayo, 900, ''], [junio, 1100, '']]
pestana: Hoja1
mostrar: A1:C7
seleccionar: C2
descripcion: Una hoja con tres columnas desde A1, mes, ventas y acumulado. Las ventas de enero a junio son 500, 700, 650, 800, 900 y 1100. La columna acumulado está vacía y C2 está seleccionada.
```

2. En C2 escribe `=SUM($B$2:B2)` y pulsa Entrar. Sale 500, porque todavía hay un solo mes.
3. Vuelve a seleccionar C2. Arrastra el controlador de relleno, el cuadrito de su esquina, hasta C7:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SUM($B$2:B2)'
  pestanas: [Sales, Targets, Scratch, Hoja1]
hoja:
  datos: [[mes, ventas, acumulado], [enero, 500, 500], [febrero, 700, ''], [marzo, 650, ''], [abril, 800, ''], [mayo, 900, ''], [junio, 1100, '']]
  pestana: Hoja1
  mostrar: A1:C7
  seleccionar: C2
  relleno: true
descripcion: C2, seleccionada, muestra 500, y la barra de fórmulas contiene =SUM($B$2:B2). En la esquina inferior derecha de C2 está el cuadrito del controlador de relleno.
```

### Resultado

```hoja
datos: [[mes, ventas, acumulado], [enero, 500, 500], [febrero, 700, 1200], [marzo, 650, 1850], [abril, 800, 2650], [mayo, 900, 3550], [junio, 1100, 4650]]
pestana: Hoja1
mostrar: A1:C7
seleccionar: C2:C7
descripcion: La columna acumulado, desde C2, muestra 500, 1200, 1850, 2650, 3550 y 4650.
```

- En abril llevabas 2650 y en mayo, 3550. Pasaste de 3000 en mayo.
- Junio muestra 4650, la suma de los seis meses.

## Comprueba

Te mandan una foto de la hoja en la que solo se ve el acumulado de enero a junio: 500, 1200, 1850, 2650, 3550 y 4650. ¿Cuánto se vendió en mayo?

### Respuesta

900: 3550 − 2650. Lo que llevabas en mayo menos lo que llevabas en abril es lo que vendiste en mayo.

## Error frecuente

Olvidar los $. Con `=SUM(B2:B2)`, la copia de C3 es `=SUM(B3:B3)`: el principio también bajó. Cada fila muestra solo su mes, 500, 700, 650… Si la columna sale igual que la de ventas, faltan los $.

## Nota

Puede salir un triángulo verde en la esquina de algunas celdas. Excel avisa de que la fórmula no usa todos los números de al lado. Aquí es lo que buscas, así que no hagas caso.

## Para recordar

Un acumulado solo baja si algún dato es negativo.

## Ejercicio

En la misma hoja, desde E1, escribe los movimientos de una cuenta que empieza en 0: entran 100, salen 30, entran 20 y salen 50. Lo que sale se escribe en negativo. Pon de títulos movimiento y saldo.

¿Qué fórmula escribes en F2, junto al primer movimiento? ¿Qué sale en las cuatro filas y qué significa la última?

Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma.

### Solución

En F2, `=SUM($E$2:E2)`, y la copias hasta F5:

```hoja
datos: [[movimiento, saldo], [100, 100], [-30, 70], [20, 90], [-50, 40]]
desde: E1
pestana: Hoja1
mostrar: E1:F5
seleccionar: F2:F5
descripcion: La tabla desde E1. Los movimientos son 100, −30, 20 y −50. El saldo muestra 100, 70, 90 y 40.
```

El último saldo, 40, es el dinero que queda en la cuenta.
