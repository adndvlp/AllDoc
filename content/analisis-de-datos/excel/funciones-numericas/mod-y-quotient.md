---
titulo: MOD y QUOTIENT
orden: 60
busqueda: [RESIDUO, COCIENTE]
ensena: reparto-con-resto
terminos: [MOD, RESIDUO, QUOTIENT, COCIENTE, cociente entero, residuo de una división]
referencia: https://support.microsoft.com/es-es/excel/functions/mod-function
---

## Qué aprenderás

A contar cuántas cajas completas puedes llenar y cuántas unidades sobran.

## Para qué sirve

Tienes 17 piezas y cajas con espacio para cinco. Quieres enviar solo cajas llenas y reservar las piezas sueltas.

## Idea intuitiva

Quita un grupo de cinco cada vez hasta que queden menos de cinco piezas. Cuenta cuántos grupos formaste y qué quedó en la mesa.

```datos
tablas:
  - nombre: cajas de cinco
    columnas: [cajas llenas, guardadas, sueltas]
    filas: [['1', '5', '12'], ['2', '10', '7'], ['3', '15', '2']]
    resaltar: {filas: [3]}
descripcion: Después de llenar tres cajas quedan dos piezas, la fila resaltada. Con dos piezas no se llena una cuarta caja.
```

## Definición precisa

Con enteros positivos, QUOTIENT (COCIENTE) devuelve el cociente entero, la cantidad de grupos completos. MOD (RESIDUO) devuelve el resto, las unidades que quedan fuera de esos grupos. Las dos funciones reciben dos argumentos separados por una coma. Primero va el total y después el tamaño del grupo.

## Ejemplo [1] · Distribuir unidades en cajas

1. En A661 y A662 de Scratch escribe una fórmula por celda. Usa 17 como total y 5 como capacidad en las dos.

2. Pulsa Entrar tras cada fórmula y selecciona A662. Lee las cajas en la primera celda y las piezas sueltas en la segunda.

```excel probar
=QUOTIENT(17,5)
=MOD(17,5)
```

### Resultado

```text
3
2
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=MOD(17,5)'
  pestanas:
    - Sales
    - SalesCopy
    - Customers
    - Products
    - Targets
    - Leads
    - Scratch
    - Jan
    - Feb
hoja:
  datos:
    - ['3', '']
    - ['2', '']
  desde: A661
  pestana: Scratch
  mostrar: A661:B662
  seleccionar: A662
descripcion: En Scratch, tras pulsar Entrar, A661 muestra 3 y A662 muestra 2. Con A662 seleccionada, la barra de fórmulas muestra =MOD(17,5).
```

Tres cajas por cinco piezas suman 15. Las otras dos completan las 17 iniciales. La práctica web presenta 3 en A1 y 2 en A11.

## Comprueba

Si apartas las dos piezas sueltas, ¿qué resultados dan las fórmulas con 15 piezas?

### Respuesta

Tres cajas y cero piezas sueltas porque 15 es exactamente tres veces cinco.

## Error frecuente

`=MOD(17,0)` muestra `#DIV/0!` (división entre cero). Una caja de capacidad cero no sirve para repartir.

```datos
tablas:
  - nombre: capacidad de la caja
    columnas: [piezas, capacidad, resultado]
    filas: [['17', '5', 2 sueltas], ['17', '0', '#DIV/0!']]
    resaltar: {filas: [2]}
descripcion: 'Con una capacidad de cinco quedan dos piezas sueltas. Una capacidad de cero, resaltada, provoca el aviso #DIV/0! en lugar de un recuento. Comprueba la capacidad antes de dividir.'
```

## Para recordar

Para comprobar el reparto, multiplica las cajas llenas por su capacidad y añade las piezas sueltas.

## Ejercicio

Con 23 piezas y cajas de seis, calcula cuántas se llenan y cuántas piezas quedan.

### Solución

`=QUOTIENT(23,6)` da 3 y `=MOD(23,6)` da 5. Al juntar 18 piezas en cajas y 5 sueltas recuperas 23.
