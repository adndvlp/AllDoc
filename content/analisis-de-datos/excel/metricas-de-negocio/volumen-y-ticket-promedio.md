---
titulo: Ticket promedio
orden: 20
busqueda: [average order value, AOV, pedidos, volumen, ticket medio]
ensena: ticket-promedio
terminos: [ticket promedio]
referencia: https://learn.microsoft.com/en-us/clarity/brand-agents/dashboard/agent-performance-metrics
---

## Qué aprenderás

A calcular cuánto vale, de media, cada pedido.

## Para qué sirve

En febrero vendiste más que en enero. Puede ser porque hubo más pedidos o porque cada pedido fue más grande. El total de ventas no te dice cuál de las dos cosas pasó.

## Idea intuitiva

En un puesto de fruta, tres personas pagan 10, 20 y 60. En total son 90. Si las tres hubieran pagado lo mismo, serían 30 cada una.

```datos
tablas:
  - nombre: lo que pagó cada una
    columnas: [persona, importe]
    filas: [[Rosa, 10], [Iván, 20], [Noa, 60], [total, 90]]
  - nombre: a partes iguales
    columnas: [persona, importe]
    filas: [[Rosa, 30], [Iván, 30], [Noa, 30], [total, 90]]
operacion: repartir 90 entre 3
descripcion: Rosa pagó 10, Iván 20 y Noa 60, en total 90. Repartido a partes iguales, son 30 por persona y el total sigue siendo 90.
```

## Definición precisa

El **ticket promedio** (average order value) es la suma de los importes dividida entre el número de pedidos. «Ticket» es el recibo de una compra.

Las dos partes de la división tienen que salir de las mismas filas. Si sumas solo los pedidos completados, cuenta solo los completados.

El número de pedidos también se llama volumen de pedidos.

## Ejemplo [1] · Ticket promedio de los pedidos completados

1. En la hoja de ventas (Sales), mira el estado (status) y el importe (amount). Los completados dicen completed:

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, status, amount]
    filas: [['101', completed, '200'], ['102', completed, '300'], ['103', cancelled, '600'], ['104', completed, '300'], ['105', completed, '100'], ['106', completed, '200'], ['107', pending, '300'], ['108', completed, '100']]
    resaltar: {filas: [1, 2, 4, 5, 6, 8]}
descripcion: Los ocho pedidos con su número (order_id), su estado y su importe. Están resaltados los seis completados, con importes 200, 300, 300, 100, 200 y 100.
```

2. En A2181 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar. Antes de la barra (/), SUMIFS (SUMAR.SI.CONJUNTO) suma los importes completados. Después, COUNTIFS (CONTAR.SI.CONJUNTO) cuenta esos mismos pedidos.

```excel probar
=SUMIFS(tSales[amount],tSales[status],"completed")/COUNTIFS(tSales[status],"completed")
```

### Resultado

```text
200
```

Vuelve a seleccionar A2181 para ver su fórmula en la barra:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SUMIFS(tSales[amount],tSales[status],"completed")/COUNTIFS(tSales[status],"completed")'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['200', '']
    - ['', '']
    - ['', '']
  desde: A2181
  pestana: Scratch
  mostrar: A2181:B2183
  seleccionar: A2181
descripcion: Excel en la hoja Scratch. A2181, seleccionada, muestra 200. La barra de fórmulas contiene la suma de los importes completados dividida entre el número de pedidos completados.
```

Los seis pedidos completados suman 1200, y 1200 ÷ 6 = 200. Es una media: hay pedidos de 100, de 200 y de 300.

Con los ocho pedidos de la hoja saldría 262.5. Por eso hay que decir cuáles entran.

## Comprueba

En enero hubo 2 pedidos completados, que suman 500. En febrero hubo 4, que suman 700. ¿Qué mes tiene el ticket promedio más alto? Entonces, ¿por qué se vendió más en febrero?

### Respuesta

Enero: 500 ÷ 2 = 250. En febrero es 700 ÷ 4 = 175. En febrero se vendió más porque hubo el doble de pedidos, aunque cada uno fue más pequeño.

## Error frecuente

Sumar unos pedidos y contar otros. Esta fórmula suma los completados, pero cuenta los ocho:

`=SUMIFS(tSales[amount],tSales[status],"completed")/COUNT(tSales[order_id])`

Da 150, porque reparte los 1200 entre dos pedidos de más, que no aportaron nada a la suma.

## Nota

En Sales cada pedido ocupa una fila. En otras hojas ocupa varias, una por producto. Ahí, contar filas da más pedidos de los que hubo: cuenta los números de pedido sin repetirlos.

## Para recordar

Cuando suban las ventas, mira dos números: cuántos pedidos hubo y cuánto vale cada uno.

## Ejercicio

Una cafetería hace 30 tickets el lunes y cobra 150. El martes hace 20 tickets y cobra 200. Calcula el ticket promedio de cada día y el de los dos días juntos. ¿El de los dos días es la mitad del camino entre los otros dos?

### Solución

El lunes es 150 ÷ 30 = 5 y el martes, 200 ÷ 20 = 10. Los dos días juntos son 350 ÷ 50 = 7.

No es la mitad del camino, que sería 7.5. Se queda más cerca del lunes, porque ese día hubo más tickets.
