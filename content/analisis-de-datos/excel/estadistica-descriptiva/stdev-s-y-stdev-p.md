---
titulo: Desviación estándar
orden: 30
busqueda: [desviación estándar, sample population, STDEV.P, DESVEST.P, desviación típica, standard deviation]
ensena: desviacion-estandar
terminos: [desviación estándar, al cuadrado, raíz cuadrada, STDEV.P, DESVEST.P]
requiere: [analisis-de-datos/excel/agregaciones/average]
referencia: https://support.microsoft.com/es-es/excel/functions/stdev-p-function
---

## Qué aprenderás

A medir cuánto se apartan unos números de su media.

## Para qué sirve

Dos autobuses tardan 20 minutos de media. Con el azul llegas casi siempre a tu hora. Con el rojo, un día te sobran diez minutos y al siguiente llegas tarde. La media no los distingue.

## Idea intuitiva

Mira cuatro viajes de cada uno. El azul se aparta siempre 2 minutos de los 20. El rojo se aparta 10.

```datos
tablas:
  - nombre: minutos por viaje
    columnas: [viaje, azul, rojo]
    filas: [[1, 18, 10], [2, 22, 30], [3, 18, 10], [4, 22, 30]]
descripcion: El azul tarda 18, 22, 18 y 22 minutos. El rojo tarda 10, 30, 10 y 30. Los dos tienen una media de 20.
```

Esos dos números, 2 y 10, dicen lo que la media calla.

## Definición precisa

La **desviación estándar** (standard deviation) dice con una sola cifra cuánto se apartan los números de su media. Se mide en lo mismo que ellos: aquí, en minutos. Si es 0, todos son iguales.

Casi nunca se apartan todos lo mismo. Con estos cuatro viajes, 13, 19, 21 y 27, también con media 20, se calcula así:

1. Resta la media a cada número. Por ejemplo, 13 − 20 = −7.
2. Multiplica cada resultado por sí mismo: −7 × −7 = 49. Eso se llama elevar al cuadrado, y así ninguno queda negativo.
3. Haz la media de esos resultados: (49 + 1 + 1 + 49) ÷ 4 = 100 ÷ 4 = 25.
4. Busca el número que, multiplicado por sí mismo, da 25. Es el 5, porque 5 × 5 = 25. Se llama raíz cuadrada de 25, y es la desviación estándar.

Estos son los pasos 1 y 2, viaje por viaje:

```datos
tablas:
  - nombre: los pasos 1 y 2
    columnas: [minutos, menos 20, al cuadrado]
    filas: [[13, −7, 49], [19, −1, 1], [21, 1, 1], [27, 7, 49]]
descripcion: 13 menos 20 es −7, que al cuadrado da 49. 19 menos 20 es −1 y da 1. 21 menos 20 es 1 y da 1. 27 menos 20 es 7 y da 49.
```

Las distancias son 7, 1, 1 y 7, y su media es 4. La desviación sale mayor, 5, porque al elevar al cuadrado los que más se apartan pesan más.

STDEV.P (DESVEST.P) hace los cuatro pasos.

## Ejemplo [1] · Cuánto varían los importes

1. En la hoja de ventas (Sales), los ocho importes (amount) son 200, 300, 600, 300, 100, 200, 300 y 100. Su media es 262.5.
2. En A2311 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar.

```excel probar
=STDEV.P(tSales[amount])
```

### Resultado

```text
149.478259289
```

Vuelve a seleccionar A2311. La celda muestra los decimales que caben:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=STDEV.P(tSales[amount])'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['149.478259', '']
    - ['', '']
    - ['', '']
  desde: A2311
  pestana: Scratch
  mostrar: A2311:B2313
  seleccionar: A2311
descripcion: Excel en la hoja Scratch. A2311, seleccionada, muestra 149.478259, con menos decimales porque no caben más. La barra de fórmulas contiene =STDEV.P(tSales[amount]).
```

Los importes se apartan unos 149 de su media, 262.5. Varios se apartan menos, y el de 600, mucho más. Como 149 es más de la mitad de la media, los pedidos se parecen poco entre sí.

## Comprueba

Una máquina llena ocho botes y todos pesan 250 gramos. ¿Cuánto vale la desviación estándar? Al día siguiente todos pesan 255. ¿Cambia?

### Respuesta

Vale 0 los dos días. Ningún bote se aparta de la media de su día. La desviación no dice si pesan mucho o poco, solo si son distintos entre sí.

## Error frecuente

Leerla como un límite. Si la restas y la sumas a la media, vas de unos 113 a unos 412. Ahí no están todos los pedidos: quedan fuera los dos de 100 y el de 600. No es lo máximo que se aparta un número.

## Nota

STDEV.P sirve cuando la lista tiene todos los datos que te interesan. En la ficha siguiente verás qué hacer si solo tienes una parte.

## Para recordar

Cuanto más pequeña es, más puedes fiarte de la media para hacer planes.

## Ejercicio

Tres panaderos cortan barras que deberían pesar 250 gramos. Las del primero pesan 247, 253, 247 y 253. Las del segundo, 240, 260, 240 y 260. Las del tercero, 236, 248, 252 y 264. Los tres tienen una media de 250. Calcula a mano la desviación estándar de cada uno. ¿A quién le salen las barras más parecidas?

### Solución

- El primero: todas se apartan 3, así que la desviación es 3.
- El segundo: todas se apartan 10, así que es 10.
- El tercero: se apartan 14, 2, 2 y 14. Al cuadrado son 196, 4, 4 y 196, que suman 400. 400 ÷ 4 = 100, y 10 × 10 = 100. La desviación es 10, como la del segundo.

Al primero le salen más parecidas.
