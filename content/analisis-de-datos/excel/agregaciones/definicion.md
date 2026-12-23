---
titulo: Agregaciones
orden: 10
ensena: agregacion
terminos: [agregación, agregaciones]
referencia: https://support.microsoft.com/es-es/excel/learn-more-about-sum
busqueda: [agregación, sumar, promedio, contar, barra de estado, recuento]
---

## Qué aprenderás

A resumir muchos valores en un solo número con la barra de estado de Excel.

## Para qué sirve

En Sales hay ocho pedidos. ¿Cuántas unidades se pidieron en total y cuántas por pedido, en promedio?

## Idea intuitiva

Al pesar una bolsa de fruta lees un solo peso para todas las piezas. Con los pedidos también puedes obtener un resumen de toda la lista.

```diagrama
tipo: flujo
nodos:
  - {id: muchos, rotulo: '2, 1, 2, 3, 2, 4, 1, 2'}
  - {id: resumen, rotulo: suma · media · cuántos}
  - {id: uno, rotulo: 17 · 2.125 · 8}
flechas:
  - [muchos, resumen, se resumen]
  - [resumen, uno, dan]
descripcion: Las ocho cantidades de quantity se resumen de tres maneras. La suma da 17, la media 2.125 y el recuento 8.
```

## Definición precisa

Una **agregación** resume varios valores en uno. La suma da el total, la media reparte el total a partes iguales y el recuento dice cuántas celdas tienen datos. MAX y MIN también son agregaciones.

## Ejemplo [1] · Cantidades de un vistazo

1. En la tabla de Excel tSales de la hoja Sales, arrastra desde E2 hasta E9 para seleccionar las cantidades de la columna quantity.
2. Mira la barra de estado, debajo de las pestañas de las hojas. Si falta algún cálculo, haz clic derecho en la barra y márcalo en la lista.

### Resultado

```interfaz
app: excel
resaltar: barra-de-estado
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '2'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
  barra-de-estado: 'Promedio: 2.125   Recuento: 8   Suma: 17'
hoja:
  datos: excel-ventas@1
  pestana: Sales
  mostrar: E1:F9
  seleccionar: E2:E9
  tabla: A1:I9
descripcion: En Sales se ven las columnas E y F de la tabla A1:I9. La selección abarca E2:E9. E2 es la celda activa y la barra de fórmulas muestra 2. La barra de estado resaltada muestra Promedio 2.125, Recuento 8 y Suma 17.
```

Los 8 pedidos suman 17 unidades. Al dividir 17 entre 8 obtienes el promedio de 2.125 unidades por pedido. Aquí entran todos los pedidos, incluso el cancelado y el pendiente.

## Comprueba

En Sales seleccionas los tres importes de I3 a I5. ¿Qué suma muestra la barra de estado?

### Respuesta

Muestra 1200 porque suma 300, 600 y 300.

## Error frecuente

Buscar el total en la hoja tras cambiar de selección. La barra refleja la selección actual. Para que el total quede en una celda y se actualice con los datos, escribe una fórmula.

## Para recordar

Para saber cuánto hay en total, mira la suma. Para saber cuánto toca a cada uno, mira la media.

## Ejercicio

En Products, selecciona B2:B4. Cada producto tiene escrito su nombre. ¿Qué dato de la barra te dice cuántos productos hay y cuánto marca?

### Solución

El recuento marca 3. Cada nombre ocupa una celda y la selección deja fuera el encabezado de B1.
