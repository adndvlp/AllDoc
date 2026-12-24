---
titulo: XNPV
orden: 40
busqueda: [VNA.NO.PER, TIR.NO.PER, flujos irregulares, fechas, valor presente neto con fechas]
ensena: valor-presente-neto-con-fechas
terminos: [XNPV, VNA.NO.PER]
requiere: [analisis-de-datos/excel/funciones-financieras-y-presupuestos/npv-e-irr, analisis-de-datos/excel/fechas-y-horas/definicion, analisis-de-datos/excel/fechas-y-horas/days-y-datedif]
referencia: https://support.microsoft.com/es-es/excel/functions/xnpv-function
---

## Qué aprenderás

A valorar una compra cuando el dinero llega en fechas sueltas.

## Para qué sirve

Un hotel te encarga dos vajillas. Compras el horno por 1200 el 15 de enero de 2026. El hotel te pagará 500 el 20 de julio y 900 el 15 de enero de 2027. Entre el primer pago y el segundo no hay un año, sino seis meses. NPV no lo sabe: solo ve filas.

## Idea intuitiva

Alquilas un auto dos veces, a 20 por día. La primera vez lo tienes 3 días y la segunda, 30. Son dos alquileres, pero nadie te cobraría lo mismo por los dos.

```datos
tablas:
  - nombre: 'dos alquileres'
    columnas: ['alquiler', 'días', 'pagas']
    filas: [['1', '3', '60'], ['2', '30', '600']]
    resaltar: {columnas: [días]}
descripcion: Dos alquileres de auto a 20 por día. El primero dura 3 días y cuesta 60. El segundo dura 30 días y cuesta 600. Está resaltada la columna de los días.
```

NPV cuenta filas. Con fechas sueltas hay que contar días.

## Definición precisa

La función **XNPV** (VNA.NO.PER) calcula el valor presente neto de unos flujos con fecha. Necesita tres argumentos, en este orden:

- La tasa (rate): siempre **anual**.
- Los flujos (values): todos, también el primero.
- Las fechas (dates): una por flujo, en el mismo orden.

La primera fecha es el «hoy» del cálculo. Excel mira cuántos días hay desde ella hasta cada flujo y descuenta solo ese tiempo, con años de 365 días. El primer flujo está a cero días, así que cuenta entero. Por eso no hay que sumarlo aparte, como en NPV.

## Ejemplo [1] · Evaluar flujo fechado

1. En dinero.xlsx añade una hoja con el botón + (Nueva hoja) y llámala Fechas.
2. Escribe fecha en A1 y flujo en B1. En A2, A3 y A4 escribe `2026-01-15`, `2026-07-20` y `2027-01-15`: año, mes y día. Excel las mostrará como lo haga tu computadora, por ejemplo 15/01/2026.
3. En B2, B3 y B4 escribe -1200, 500 y 900.
4. En A6 escribe Tasa y en B6, 10%.
5. En A7 escribe XNPV. En B7 escribe `=XNPV(B6,B2:B4,A2:A4)` y pulsa Entrar: la tasa, los flujos y las fechas.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: dinero.xlsx - Excel
  barra-de-formulas: '=XNPV(B6,B2:B4,A2:A4)'
  pestanas: ['Flujos', 'Bici', 'Fechas']
hoja:
  datos:
    - ['fecha', 'flujo']
    - ['1/15/2026', '-1200']
    - ['7/20/2026', '500']
    - ['1/15/2027', '900']
    - ['', '']
    - ['Tasa', '10%']
    - ['XNPV', '94.4776113']
  desde: A1
  pestana: Fechas
  mostrar: A1:B7
  seleccionar: B7
descripcion: La hoja Fechas. 1/15/2026, -1200. 7/20/2026, 500. 1/15/2027, 900. Tasa, 10%. XNPV, 94.4776113. B7 está seleccionada y su fórmula es =XNPV(B6,B2:B4,A2:A4).
```

En la figura las fechas van con el mes delante: 7/20/2026 es el 20 de julio.

Sale 94.48, más de cero: con estos cobros, el horno te deja más que una cuenta al 10 %. XNPV no pone el signo de moneda ni redondea.

Los 500 de julio están a 186 días, que son 186/365 de año. Excel calcula `500/(1+10%)^(186/365)`, que da 476.30: detrás de ^ también puede ir una parte de año. Los 900 están a 365 días, un año justo, y valen 818.18. Suman 1294.48; quita los 1200.

Guarda el libro.

## Comprueba

El hotel avisa: los 900 llegarán un año más tarde, el 15 de enero de 2028. ¿Subirá o bajará el resultado? Escribe `2028-01-15` en A4 y míralo. Después devuelve la fecha a `2027-01-15` y guarda: usarás esta hoja en la ficha siguiente.

### Respuesta

Baja a 20.10. Los 900 están ahora a dos años y valen hoy menos. Sigue por encima de cero, así que el horno aún conviene, aunque por poco.

## Error frecuente

Sacar el primer flujo de la lista, como en NPV. `=XNPV(B6,B3:B4,A3:A4)+B2` da 158.90, y el horno parece mejor de lo que es.

La causa: la primera fecha de la lista es ahora el 20 de julio. Excel la toma como «hoy» y no descuenta los seis meses que tarda en llegar. Pasa siempre la lista entera.

## Nota

Si sale `#NUM!` (`#¡NUM!`), hay una fecha anterior a la primera o no hay tantas fechas como flujos. Si sale `#VALUE!` (`#¡VALOR!`), Excel guardó alguna fecha como texto: escríbela otra vez.

## Para recordar

Si el dinero llega cada mes o cada año, puntual, te basta NPV con la tasa de ese mes o de ese año. Si cada pago lleva su fecha, usa las fechas.

## Ejercicio

El 16 de marzo de 2026 pagas 300 por un curso de cerámica. Gracias a él cobras 120 el 15 de junio y 220 el 14 de diciembre. Tu dinero podría rendir el 12 % anual.

Imagina una hoja nueva con las fechas en A2:A4, los flujos en B2:B4 y la tasa en B6. Si quieres probarlo en Excel, crea esa hoja y no toques Fechas.

1. ¿Qué valor va en B2?
2. ¿Qué fórmula da el valor presente neto?
3. Sale 18.78. ¿Te convino pagar el curso?
4. Pones por error 2025 en la fecha de junio. ¿Qué verás?

### Solución

1. −300, porque es un pago.
2. `=XNPV(B6,B2:B4,A2:A4)`.
3. Sí: 18.78 es más de cero. Te deja más que el 12 %.
4. `#NUM!`. Junio de 2025 es anterior a la primera fecha.
