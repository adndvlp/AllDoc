---
titulo: MEDIAN
orden: 20
busqueda: [mediana, moda, MEDIANA]
ensena: funcion-median
terminos: [MEDIAN]
requiere: [analisis-de-datos/excel/agregaciones/average, analisis-de-datos/excel/graficos/caja-y-bigotes]
referencia: https://support.microsoft.com/es-es/excel/functions/median-function
---

## Qué aprenderás

A encontrar el número del medio con MEDIAN y a saber cuándo describe mejor que la media.

## Para qué sirve

Cinco amigos miran cuánto dinero llevan: 10, 20, 30, 40 y 1000. La media es 220. Pero nadie lleva algo parecido a 220: cuatro llevan 40 o menos, y uno acaba de cobrar. Necesitas un centro que no dependa de esa persona.

## Idea intuitiva

Pon a los amigos en fila, del que menos lleva al que más. El del medio lleva 30. Dos llevan menos que él y dos, más.

```datos
tablas:
  - nombre: amigos en fila
    columnas: [puesto, dinero]
    filas: [[1, 10], [2, 20], [3, 30], [4, 40], [5, 1000]]
    resaltar: {filas: [3]}
descripcion: Cinco amigos ordenados. Llevan 10, 20, 30, 40 y 1000. Está resaltado el puesto 3, el del medio, que lleva 30.
```

Si el último llevara 50 en lugar de 1000, el del medio seguiría llevando 30.

## Definición precisa

La mediana es el número que queda en medio al ordenar la lista. Ya la viste como la raya de una caja. MEDIAN (MEDIANA) la busca, y no hace falta que ordenes las celdas antes.

Si hay una cantidad par de números, en el medio quedan dos. MEDIAN da la media de esos dos.

La mediana solo mira qué número queda en medio. Le da igual que el último valga 50 o 1000. En la media cuenta lo que vale cada número, y uno muy grande tira de ella.

## Ejemplo [1] · Mediana de los importes

1. Estos son los importes (amount) de la hoja de ventas (Sales), ordenados. Son ocho, así que en el medio quedan dos:

```datos
tablas:
  - nombre: importes ordenados
    columnas: [puesto, importe]
    filas: [[1, 100], [2, 100], [3, 200], [4, 200], [5, 300], [6, 300], [7, 300], [8, 600]]
    resaltar: {filas: [4, 5]}
descripcion: Los ocho importes ordenados son 100, 100, 200, 200, 300, 300, 300 y 600. Están resaltados los puestos 4 y 5, con 200 y 300.
```

2. En A2291 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar.

```excel probar
=MEDIAN(tSales[amount])
```

### Resultado

```text
250
```

Vuelve a seleccionar A2291 para ver su fórmula en la barra:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=MEDIAN(tSales[amount])'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['250', '']
    - ['', '']
    - ['', '']
  desde: A2291
  pestana: Scratch
  mostrar: A2291:B2293
  seleccionar: A2291
descripcion: Excel en la hoja Scratch. A2291, seleccionada, muestra 250. La barra de fórmulas contiene =MEDIAN(tSales[amount]).
```

Es la media de los dos del medio: (200 + 300) ÷ 2 = 250. Ningún pedido vale 250, pero cuatro valen menos y cuatro, más.

La media de los ocho es 262.5. Sale un poco más alta porque el pedido de 600 tira de ella.

## Comprueba

Imagina, sin tocar la hoja, que alguien se equivocó y escribió 6000 en lugar de 600. ¿Cuánto valdría la mediana? ¿Y la media?

### Respuesta

La mediana seguiría en 250, porque en el medio seguirían estando 200 y 300.

La media subiría a 937.5: los ocho importes sumarían 7500, y 7500 ÷ 8 = 937.5.

## Error frecuente

Buscarla a mano sin ordenar. En la hoja de ventas, el cuarto pedido vale 300 y el quinto, 100. La media de esos dos es 200, y no es la mediana. MEDIAN ordena por dentro; si lo haces tú, ordena primero.

## Para recordar

Con sueldos, precios de casas o tiempos de espera, mira la mediana: suele haber unos pocos números muy altos.

## Ejercicio

Siete personas esperaron en una consulta 5, 75, 10, 15, 10, 20 y 5 minutos. ¿Cuánto valen la mediana y la media? ¿Cuál de las dos describe mejor a una persona corriente?

### Solución

En orden son 5, 5, 10, 10, 15, 20 y 75. La mediana es el cuarto, 10. La media es 140 ÷ 7 = 20.

La mediana describe mejor. Cinco de las siete esperaron menos que la media. La sube la persona que esperó 75.
