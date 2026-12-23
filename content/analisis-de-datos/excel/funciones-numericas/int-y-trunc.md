---
titulo: INT y TRUNC
orden: 30
busqueda: [ENTERO, TRUNCAR]
ensena: enteros-sin-decimales
terminos: [INT, ENTERO, TRUNC, TRUNCAR, truncar]
referencia: https://support.microsoft.com/es-es/excel/functions/trunc-function
---

## Qué aprenderás

A elegir si necesitas el entero inferior o solo quitar la parte decimal.

## Para qué sirve

Un termómetro registra -2.7 grados. Quieres identificar la franja de un grado que empieza en un entero y contiene esa temperatura.

## Idea intuitiva

Imagina una regla de temperaturas. De izquierda a derecha aparecen -3, luego -2.7 y luego -2. Bajar hasta el entero de la izquierda y borrar la parte decimal te llevan a dos puntos distintos.

```datos
tablas:
  - nombre: temperatura
    columnas: [lectura, inferior, sin decimales]
    filas: [[−2.7, −3, −2], ['2.7', '2', '2']]
    resaltar: {filas: [1]}
descripcion: La fila resaltada sitúa −2.7 entre −3 y −2. Hacia abajo se llega a −3 y hacia el cero se llega a −2. Para 2.7 se llega a 2 en ambos casos.
```

## Definición precisa

INT (ENTERO) devuelve el mayor entero que no supera al número. TRUNC (TRUNCAR), sin segundo argumento, quita los decimales y se acerca a cero. Puedes indicar cuántas cifras decimales conservar en un segundo argumento.

## Ejemplo [1] · Comparar dos formas de quitar decimales

1. En A631 y A632 de Scratch escribe una fórmula por celda. Incluye el signo menos en las dos para representar la misma temperatura.

2. Pulsa Entrar tras cada fórmula y selecciona A632 para ver qué hizo TRUNC.

```excel probar
=INT(-2.7)
=TRUNC(-2.7)
```

### Resultado

```text
-3
-2
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=TRUNC(-2.7)'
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
    - ['-3', '']
    - ['-2', '']
  desde: A631
  pestana: Scratch
  mostrar: A631:B632
  seleccionar: A632
descripcion: En Scratch, tras pulsar Entrar, A631 muestra -3 y A632 muestra -2. Con A632 seleccionada, la barra de fórmulas muestra =TRUNC(-2.7).
```

INT da -3 porque -2 ya supera a -2.7. La franja empieza en -3 y llega hasta antes de -2. TRUNC conserva el signo y el 2 al quitar la parte decimal. En la web se usan A1 y A11.

## Comprueba

Si la temperatura sube a 2.7 grados, ¿seguirán siendo diferentes los resultados?

### Respuesta

No. Las dos funciones dan 2. Para este número positivo, quitar los decimales también lleva al entero inferior.

## Error frecuente

`=TRUNC(-0.4)` devuelve 0. Con eso asignarías una temperatura bajo cero a la franja que empieza en cero. Usa `=INT(-0.4)` para obtener -1.

## Para recordar

Cuando hay números negativos, distingue bajar un escalón de acercarte al cero.

## Ejercicio

Un sensor marca -4.98. ¿Cómo conservas solo una cifra decimal sin redondear y qué entero inicia su franja?

### Solución

`=TRUNC(-4.98,1)` deja -4.9 porque corta después del 9. `=INT(-4.98)` da -5, el entero inmediatamente inferior.
