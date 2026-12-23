---
titulo: AVERAGE
orden: 30
ensena: funcion-average
terminos: [AVERAGE, PROMEDIO]
referencia: https://support.microsoft.com/es-es/excel/functions/average-function
busqueda: [PROMEDIO, media]
---

## Qué aprenderás

A calcular la media de un rango con AVERAGE.

## Para qué sirve

Dos tiendas pueden sumar el mismo importe con cantidades distintas de pedidos. Para comparar el importe por pedido, necesitas la media.

## Idea intuitiva

La media reparte el total a partes iguales: es lo que tocaría a cada pedido si todos costaran lo mismo.

```diagrama
tipo: flujo
nodos:
  - {id: total, rotulo: total 2100}
  - {id: reparto, rotulo: entre 8 pedidos}
  - {id: media, rotulo: 262.5 cada uno}
flechas:
  - [total, reparto, se reparte]
  - [reparto, media, da]
descripcion: El total de 2100 se reparte entre los 8 pedidos y toca a 262.5 cada uno. Esa es la media.
```

## Definición precisa

La función AVERAGE devuelve la media aritmética. Suma los números y divide entre la cantidad de números que ha sumado. En un rango ignora el texto y las celdas vacías. Los ceros sí cuentan. En español se llama PROMEDIO.

## Ejemplo [1] · Importe medio por pedido

1. En Scratch, selecciona A121. Escribe esta fórmula para tomar con una referencia estructurada los ocho importes de amount.

```excel probar
=AVERAGE(tSales[amount])
```

2. Pulsa Entrar y selecciona otra vez A121.

### Resultado

```text
262.5
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=AVERAGE(tSales[amount])'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['262.5', '']
    - ['', '']
  desde: A121
  pestana: Scratch
  mostrar: A121:B122
  seleccionar: A121
descripcion: Excel en la hoja Scratch después de pulsar Entrar. A121, seleccionada de nuevo, muestra 262.5 con el formato General, y la barra de fórmulas, resaltada, muestra =AVERAGE(tSales[amount]).
```

2100 entre 8 da 262.5. Con el formato de número de I2 puedes ver $262.50. Ningún pedido de la lista tiene ese importe exacto.

## Comprueba

Sin cambiar I9 de Sales, imagina que el pedido 108 costara 0 en lugar de 100. ¿Qué media obtendrías?

### Respuesta

Obtendrías 250. El total bajaría a 2000 y seguirías dividiendo entre 8 porque el 0 cuenta.

## Error frecuente

Confundir una celda vacía con un cero. Sin tocar I9, piensa qué pasaría si estuviera vacía. AVERAGE dividiría 2000 entre 7 y daría aproximadamente 285.71.

## Para recordar

Antes de calcular la media, distingue un importe de cero de un importe que falta. De eso depende entre cuántos divides.

## Ejercicio

La columna unit_price recoge el precio unitario de cada pedido. ¿Qué fórmula da la media de esos ocho precios y cuánto vale?

```hoja
datos: excel-ventas@1
pestana: Sales
mostrar: E1:F9
seleccionar: F2:F9
descripcion: En Sales se ven quantity y unit_price. Los precios seleccionados en F2:F9 son 100, 300, 300, 100, 50, 50, 300 y 50.
```

### Solución

`=AVERAGE(tSales[unit_price])` da 156.25. Los ocho precios suman 1250 y cada fila aporta un precio, sin importar cuántas unidades se pidieron.
