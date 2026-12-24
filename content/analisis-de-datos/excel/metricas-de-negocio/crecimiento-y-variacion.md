---
titulo: Crecimiento y variación
orden: 40
busqueda: [MoM, crecimiento, variación, growth]
ensena: variacion
terminos: [variación absoluta, variación porcentual, crecimiento]
referencia: https://support.microsoft.com/es-es/excel/calculate-percentages
---

## Qué aprenderás

A medir cuánto cambió un número, en cantidad y en porcentaje.

## Para qué sirve

Un producto pasó de 100 a 200 ventas. Otro pasó de 10000 a 10100. Los dos venden 100 más. Pero el primero vende el doble y el segundo, casi lo mismo que antes. Decir «100 más» no basta.

## Idea intuitiva

Dos plantas crecen 5 centímetros. La pequeña medía 10: ha crecido la mitad de su altura. La grande medía 100, y casi no se nota.

```grafica
tipo: columnas
titulo: Altura en centímetros
categorias: [planta pequeña, planta grande]
series: {antes: [10, 100], ahora: [15, 105]}
etiquetas: true
descripcion: Dos parejas de columnas. La planta pequeña pasa de 10 a 15. La grande pasa de 100 a 105, y sus dos columnas se ven casi iguales.
```

## Definición precisa

Hay dos formas de contar un cambio:

- La **variación absoluta** es el número nuevo menos el anterior. Se mide en lo mismo que ellos: dinero, pedidos, centímetros.
- La **variación porcentual** es ese cambio dividido entre el número anterior. Dice cuánto cambió por cada 100 que había.

Si el resultado es positivo se llama **crecimiento** (growth). Si es negativo, es una caída.

La variación porcentual tiene una forma más corta: nuevo ÷ anterior − 1. Con la planta pequeña, 15 ÷ 10 = 1.5. El 1 es toda la altura que ya tenía, los 10 centímetros. El 0.5 es lo que creció: media altura más, el 50 %.

## Ejemplo [1] · Crecimiento de febrero

1. Abre la hoja de metas (Targets). La columna month es el mes, target es la meta y actual, que en inglés significa «real», es lo que se vendió. Enero está en C2 y febrero, en C3:

```hoja
datos: excel-ventas@1
pestana: Targets
mostrar: A1:C3
seleccionar: C2:C3
descripcion: La hoja Targets. En la columna C, C2 guarda 500, las ventas de enero, y C3 guarda 700, las de febrero.
```

2. En Scratch, la hoja de pruebas, escribe la primera fórmula en A2201 y la segunda en A2202. Pulsa Entrar después de cada una. La primera resta. La segunda es la forma corta del porcentaje.

```excel probar
=Targets!C3-Targets!C2
=Targets!C3/Targets!C2-1
```

### Resultado

```text
200
0.4
```

Selecciona A2202 y pulsa el botón % de la cinta (pestaña Inicio, Home) para leer el 0.4 como porcentaje:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=Targets!C3/Targets!C2-1'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['200', '']
    - ['40%', '']
    - ['', '']
  desde: A2201
  pestana: Scratch
  mostrar: A2201:B2203
  seleccionar: A2202
descripcion: Excel en la hoja Scratch. A2201 muestra 200 y A2202, seleccionada, muestra 40%. La barra de fórmulas contiene =Targets!C3/Targets!C2-1.
```

Febrero vendió 200 más que enero. Es un crecimiento del 40 %: 700 ÷ 500 = 1.4, y al quitar el 1 queda 0.4.

## Comprueba

Las ventas bajan de 700 a 350. Al mes siguiente vuelven a 700. ¿Qué variación porcentual hay en cada paso?

### Respuesta

Primero, −50 %: 350 ÷ 700 − 1 = −0.5. Después, +100 %: 700 ÷ 350 − 1 = 1.

El cambio es de 350 las dos veces, pero se divide entre un número distinto.

## Error frecuente

Olvidar los paréntesis al restar primero. `=Targets!C3-Targets!C2/Targets!C2` da 699: Excel divide antes de restar, así que calcula 700 − 1. Con paréntesis, `=(Targets!C3-Targets!C2)/Targets!C2` da 0.4, igual que la forma corta.

## Nota

Si el número anterior es 0, no hay variación porcentual y la fórmula da un error (`#DIV/0!`). En ese caso cuenta el cambio en cantidad, como «de 0 a 30 pedidos».

## Para recordar

El porcentaje mira hacia atrás: compara con lo que había, no con lo que hay.

## Ejercicio

Un gimnasio tiene 80 socios en enero, 100 en febrero y 90 en marzo. ¿Qué variación porcentual hay de enero a febrero, de febrero a marzo y de enero a marzo? ¿La tercera es la suma de las otras dos?

### Solución

- De enero a febrero: 100 ÷ 80 − 1 = 0.25, +25 %.
- De febrero a marzo: 90 ÷ 100 − 1 = −0.1, −10 %.
- De enero a marzo: 90 ÷ 80 − 1 = 0.125, +12.5 %.

No es la suma, que sería 15 %. El 25 % se calculó sobre 80 socios y el 10 %, sobre 100.
