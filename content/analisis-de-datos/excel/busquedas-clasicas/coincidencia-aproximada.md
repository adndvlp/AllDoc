---
titulo: Coincidencia aproximada
orden: 40
busqueda: [VLOOKUP TRUE, bandas, tramos]
ensena: busqueda-por-tramo
terminos: [coincidencia aproximada, tramos de comisión]
referencia: https://support.microsoft.com/es-es/excel/functions/vlookup-function
---

## Qué aprenderás

A elegir una tarifa por el mínimo que alcanza una venta.

## Para qué sirve

La comisión es la parte de cada venta que recibe quien la hizo. Por debajo de 100 pesos no se paga comisión. Desde 100 se paga un 5 % y desde 500 un 10 %. ¿Qué porcentaje le toca a una venta de 300?

## Idea intuitiva

Imagina una escalera de precios. Avanza mientras la venta alcance el siguiente escalón y detente en el último que alcanzaste.

```datos
tablas:
  - nombre: comisiones
    columnas: [desde, hasta antes de, porcentaje]
    filas: [['0', '100', 0 %], ['100', '500', 5 %], ['500', sin límite, 10 %]]
    resaltar: {filas: [2]}
descripcion: La fila resaltada empieza en 100 y termina justo antes de 500. Una venta de 300 cae en esa fila y recibe el 5 %.
```

## Definición precisa

En una coincidencia aproximada con VLOOKUP (BUSCARV) y TRUE, la primera columna se ordena de menor a mayor. Si no hay igualdad, se toma el mayor límite que no supera el valor buscado. Cada límite marca el comienzo de un tramo.

## Ejemplo [1] · Asignar una comisión por tramo

1. En A901 de Scratch escribe la fórmula. Entre llaves hay una tabla. La coma separa el límite y su porcentaje decimal. El punto y coma pasa a otra fila. El valor 0.05 equivale a 5 de cada 100.

2. Busca 300, toma la columna 2 y usa TRUE. Pulsa Entrar y selecciona A901.

```excel probar
=VLOOKUP(300,{0,0;100,0.05;500,0.1},2,TRUE)
```

### Resultado

```text
0.05
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=VLOOKUP(300,{0,0;100,0.05;500,0.1},2,TRUE)'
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
    - ['0.05', '']
    - ['', '']
  desde: A901
  pestana: Scratch
  mostrar: A901:B902
  seleccionar: A901
descripcion: En Scratch, tras pulsar Entrar, A901 muestra 0.05. Con A901 seleccionada, la barra de fórmulas muestra =VLOOKUP(300,{0,0;100,0.05;500,0.1},2,TRUE).
```

Se alcanzan 0 y 100, pero todavía no 500. La segunda fila aporta 0.05, el 5 %. Multiplicar 300 por 0.05 daría una comisión de 15 pesos.

## Comprueba

¿Qué cambia si la venta llega justo a 500?

### Respuesta

El resultado pasa a 0.1, el 10 %. La igualdad con el límite ya permite entrar al tramo superior.

## Error frecuente

Si usas FALSE para 300 aparece `#N/A` porque falta una fila con esa cifra exacta. Usa TRUE y comprueba que los límites estén ordenados.

## Nota

Si tu Excel usa la coma para decimales, utiliza celdas en lugar de las llaves. En una hoja vacía puedes poner 0, 100 y 500 en A1:A3 y 0 %, 5 % y 10 % en B1:B3. En D1 aplica `=VLOOKUP(300,A1:B3,2,TRUE)`. Con nombres en español y punto y coma entre argumentos, usa `=BUSCARV(300;A1:B3;2;VERDADERO)`. El formato de porcentaje mostrará el 5 %.

## Para recordar

Busca el escalón que ya alcanzaste, aunque el de arriba esté más cerca.

## Ejercicio

¿Qué comisión se asigna a una venta de 95 y cuánto se paga?

### Solución

`=VLOOKUP(95,{0,0;100,0.05;500,0.1},2,TRUE)` da 0. Falta llegar a 100, así que la comisión es cero pesos.
