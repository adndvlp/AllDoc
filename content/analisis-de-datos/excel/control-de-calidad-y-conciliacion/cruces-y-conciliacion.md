---
titulo: Conciliación
orden: 50
busqueda: [reconcile, comparar archivos, cuadre, cuadrar, conciliar, cruces]
ensena: conciliacion
terminos: [conciliación, conciliar]
requiere: [analisis-de-datos/excel/agregaciones-condicionales/sumif, analisis-de-datos/excel/control-de-calidad-y-conciliacion/definicion]
referencia: https://learn.microsoft.com/es-es/dynamics365/business-central/bank-how-reconcile-bank-accounts-separately
---

## Qué aprenderás

A comparar la misma cifra en dos fuentes y a explicar la diferencia.

## Para qué sirve

El reporte de tu jefa dice que en enero y febrero se vendieron 1200. Tu tabla de pedidos suma 2100. ¿Quién se equivoca? Quizá nadie: puede que no estén contando lo mismo.

## Idea intuitiva

Ana y Leo viajan juntos y cada uno apunta lo que gastan entre los dos. Al volver comparan sus libretas:

```datos
tablas:
  - nombre: 'libreta de Ana'
    columnas: ['gasto', 'dinero']
    filas: [['tren', '60'], ['hotel', '150'], ['cena', '30']]
  - nombre: 'libreta de Leo'
    columnas: ['gasto', 'dinero']
    filas: [['tren', '60'], ['hotel', '150'], ['cena', '45']]
    resaltar: {filas: [3]}
descripcion: La libreta de Ana. Tren 60, hotel 150 y cena 30. La libreta de Leo. Tren 60, hotel 150 y cena 45. Está resaltada la cena de Leo.
```

A Ana le salen 240 y a Leo, 255. Miran línea por línea: la cena. Leo apuntó 15 de propina y Ana no. Ya saben de dónde salen los 15, y Ana los añade.

## Definición precisa

**Conciliar** (reconcile) es comparar la misma cifra en dos fuentes independientes y explicar cada parte de la diferencia. Independientes quiere decir que ninguna es copia de la otra. La **conciliación** es ese trabajo y su resultado.

Se hace en este orden:

- **Qué se cuenta:** las dos cifras tienen que hablar de lo mismo. Ventas completadas con ventas completadas.
- **Cuándo:** las dos tienen que ser de los mismos días.
- **Cuánto:** se restan.
- **Por qué:** se busca la causa de la diferencia.

Termina cuando sabes de dónde sale toda la diferencia. Si es 0, los totales coinciden. Aun así, dos fallos pueden taparse uno a otro: eso lo verás más adelante, en este mismo grupo.

## Ejemplo [1] · Conciliar reporte

```datos
tablas:
  - nombre: 'Targets'
    columnas: ['month', 'target', 'actual']
    filas: [['2026-01-01', '600', '500'], ['2026-02-01', '650', '700']]
    resaltar: {columnas: [actual]}
descripcion: La hoja Targets. 2026-01-01, que es enero, target 600 y actual 500. 2026-02-01, que es febrero, target 650 y actual 700. Está resaltada la columna actual.
```

La hoja Targets es el reporte. La primera fila es enero y la segunda, febrero. En la columna actual están las ventas de cada mes, y tu jefa te confirma que son solo las completadas. La otra fuente es tSales, con los pedidos uno por uno. Todos son de esos dos meses.

1. En ventas.xlsx, abre Scratch y ve a A2541 con el cuadro de nombres.
2. Escribe esta fórmula y pulsa Entrar. Después vuelve a seleccionar A2541.

```excel probar
=SUM(Targets!C2:C3)-SUMIF(tSales[status],"completed",tSales[amount])
```

- **SUM** suma los dos meses del reporte: 500 + 700.
- **SUMIF** (SUMAR.SI) busca completed (completado) en la columna status, el estado del pedido, y suma el importe de esos pedidos.

### Resultado

```text
0
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SUM(Targets!C2:C3)-SUMIF(tSales[status],"completed",tSales[amount])'
  pestanas: ['Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['0', '']
    - ['', '']
    - ['', '']
  desde: A2541
  pestana: Scratch
  mostrar: A2541:B2543
  seleccionar: A2541
descripcion: Excel en la hoja Scratch. A2541, seleccionada, muestra 0. La barra de fórmulas contiene =SUM(Targets!C2:C3)-SUMIF(tSales[status],"completed",tSales[amount]).
```

El reporte y los pedidos dan 1200. Las dos cifras coinciden y no queda ninguna diferencia que explicar.

## Comprueba

Otra persona te pasa un reporte de los mismos dos meses que dice 1500. En tSales, los pedidos completados suman 1200; los pendientes, 300, y los cancelados, 600. ¿Cuál es la diferencia y de dónde puede salir? ¿Está mal su reporte?

### Respuesta

La diferencia es 300, justo lo que suman los pendientes. Lo más probable es que haya contado completados y pendientes. Pregúntaselo.

Si es así, su suma está bien, pero cuenta otra cosa. Decidan juntos qué quieren contar.

## Error frecuente

Restar cifras que no cuentan lo mismo. `=SUM(Targets!C2:C3)-SUM(tSales[amount])` da −900, y parece que falta mucho dinero en el reporte.

La causa: SUM no mira el estado. Los 900 son 600 de un pedido cancelado y 300 de uno pendiente. No se perdió nada. Antes de restar, haz que las dos partes cuenten lo mismo.

## Para recordar

No cambies un número solo para que la resta dé 0. Cambia el que esté mal, cuando sepas por qué.

## Ejercicio

Una tienda apuntó 420 de ventas con tarjeta. El banco recibió 395 ese día. Al revisar los recibos descubren dos cosas:

- Una venta de 40 apuntada como tarjeta se pagó en efectivo.
- Una venta de 15 con tarjeta no se apuntó.

1. ¿Cuál es la diferencia entre la tienda y el banco?
2. ¿Explican las dos cosas toda la diferencia?
3. ¿Qué fuente hay que corregir y cuánto queda?

### Solución

1. 420 − 395 = 25.
2. Sí. La tienda contó 40 de más y 15 de menos: 40 − 15 = 25.
3. La de la tienda: 420 − 40 + 15 = 395. Ahora coincide con el banco.
