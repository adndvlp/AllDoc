---
titulo: Prueba de hipótesis
orden: 60
busqueda: [T.TEST, significancia, prueba t, pruebas de hipótesis, hypothesis test, valor p, p-value]
ensena: prueba-de-hipotesis
terminos: [prueba de hipótesis, pruebas de hipótesis, valor p, hipótesis nula]
requiere: [analisis-de-datos/excel/formulas-y-operadores/operadores-aritmeticos]
referencia: https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm
---

## Qué aprenderás

A decidir, con un número, si la casualidad basta para explicar lo que has visto.

## Para qué sirve

Una amiga dice que distingue dos refrescos con los ojos cerrados. Preparas ocho vasos y en cada uno echas el refresco que salga al tirar una moneda. Los prueba uno a uno y acierta los ocho. ¿Los distingue de verdad o ha tenido suerte? «A mí me convence» no es una respuesta. Quieres un número.

## Idea intuitiva

Imagina que tu amiga no distingue nada y contesta al azar. En cada vaso acierta la mitad de las veces. Dos aciertos seguidos ya cuestan más: la mitad de la mitad. Y cada vaso nuevo vuelve a partir por dos.

```grafica
tipo: columnas
titulo: De cada 1000 que adivinan, cuántos siguen sin fallar
categorias: ['1 vaso', '2', '3', '4', '5']
series: {personas: [500, 250, 125, 63, 31]}
etiquetas: true
descripcion: Cinco columnas que se reducen a la mitad. De 1000 personas que contestan al azar, 500 aciertan 1 vaso, 250 aciertan 2 seguidos, 125 aciertan 3, unas 63 aciertan 4 y unas 31 aciertan 5.
```

Acertar un vaso por suerte es fácil. Acertar muchos seguidos es muy raro. Cuanto más raro, más cuesta creer que fue suerte.

## Definición precisa

Una **prueba de hipótesis** (hypothesis test) pone a prueba la explicación más sencilla: que fue casualidad. Se hace en tres pasos:

1. Supón que no pasa nada especial. Aquí, que tu amiga contesta al azar. Esa suposición se llama **hipótesis nula** (null hypothesis).
2. Calcula qué parte de las veces saldría un resultado como el tuyo, o todavía más raro, si la suposición fuera cierta. Es el **valor p** (p-value), un número de 0 a 1.
3. Compáralo con un límite elegido antes de empezar. El más habitual es 0.05, que son 5 de cada 100 veces.

Si el valor p es menor que el límite, la casualidad se queda corta y descartas la hipótesis nula. Si no, no puedes descartarla, pero eso no demuestra que sea cierta: quizá faltan datos.

## Ejemplo [1] · Los ocho vasos

1. Antes de darle el primer vaso, elige el límite: 0.05.
2. La mitad es 0.5. Ocho aciertos seguidos son 0.5 multiplicado por sí mismo ocho veces, y eso se escribe con el signo `^`. En A2421 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar.

```excel probar
=0.5^8
```

### Resultado

```text
0.00390625
```

Vuelve a seleccionar A2421. La celda muestra los decimales que caben:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=0.5^8'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['0.0039063', '']
    - ['', '']
    - ['', '']
  desde: A2421
  pestana: Scratch
  mostrar: A2421:B2423
  seleccionar: A2421
descripcion: Excel en la hoja Scratch. A2421, seleccionada, muestra 0.0039063, con menos decimales porque no caben más. La barra de fórmulas contiene =0.5^8.
```

El valor p es 0.0039: unas 4 de cada 1000 veces. No hay nada más raro que acertarlos todos, así que no hay que sumar nada. Si hubiera fallado alguno, esta cuenta ya no serviría.

Es menor que 0.05. Descartas que tu amiga contestara al azar.

## Comprueba

Repites la prueba con tu hermano, pero solo quedan cuatro vasos. Acierta los cuatro. Con el mismo límite, ¿qué decides?

### Respuesta

El valor p es `=0.5^4`, 0.0625: unas 6 de cada 100 veces. No es menor que 0.05, así que no puedes descartar la suerte.

Eso no demuestra que conteste al azar. Con cuatro vasos no hay forma de saberlo: ni acertándolos todos se baja de 0.05.

## Error frecuente

Leer el 0.0039 como «hay un 0.4 % de posibilidades de que lo hiciera al azar». El valor p no mide eso. Parte de que contesta al azar y dice cuántas veces saldría algo así.

La diferencia importa. Si 1000 personas que no distinguen nada hacen la prueba, unas 4 acertarán los ocho vasos. Si solo te presentan a esas 4, te parecerán expertas.

## Para recordar

Decide el límite y el número de vasos antes de empezar. Si sigues dando vasos hasta que el número te guste, al final te gustará.

## Ejercicio

Un mago dice que adivina si una carta es roja o negra sin verla. En la baraja hay la mitad de cada color, y tras cada carta la devuelves y vuelves a mezclar. Acierta cinco de cinco.

¿Cuál es el valor p? ¿Qué decides con el límite 0.05? ¿Y si hubieras elegido 0.01? Con ese límite, ¿cuántos aciertos seguidos harían falta?

### Solución

El valor p es `=0.5^5`, 0.03125.

- Con 0.05: es menor, y descartas la suerte.
- Con 0.01: no es menor, y no puedes descartarla.

Para bajar de 0.01 hacen falta siete aciertos seguidos: seis dan 0.015625 y siete, 0.0078125.
