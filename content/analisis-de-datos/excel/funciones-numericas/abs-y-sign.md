---
titulo: ABS y SIGN
orden: 40
busqueda: [valor absoluto, signo]
ensena: distancia-y-signo
terminos: [ABS, SIGN, SIGNO, valor absoluto]
referencia: https://support.microsoft.com/es-es/excel/functions/abs-function
---

## Qué aprenderás

A separar el tamaño de una diferencia de la dirección del cambio.

## Para qué sirve

Las ventas se desviaron de la meta. Quieres responder cuánto faltó y si algún mes se vendió más de lo previsto.

## Idea intuitiva

Piensa en una línea con el cero en el centro. Dos puntos a cien pasos del centro pueden estar en lados opuestos.

```datos
tablas:
  - nombre: diferencias
    columnas: [cambio, distancia, signo]
    filas: [[−100, '100', −1], ['0', '0', '0'], ['100', '100', '1']]
    resaltar: {filas: [1]}
descripcion: La fila resaltada muestra un cambio de menos 100. Las dos diferencias de cien unidades tienen la misma distancia al cero, pero signos opuestos.
```

## Definición precisa

ABS devuelve el valor absoluto, la distancia al cero. SIGN (SIGNO) devuelve -1 si el valor es negativo, 0 si es cero y 1 si es positivo. Para interpretar el signo decide primero qué cantidad restas de cuál.

## Ejemplo [1] · Medir la distancia a la meta

1. En Targets, la hoja de metas, B2 contiene la meta de enero, 600, y C2 lo logrado, 500. Calcula lo logrado menos la meta.

2. En A641 y A642 de Scratch usa la misma resta como único argumento de las funciones ABS y SIGN. Escribe una fórmula por celda. Pulsa Entrar después de cada una y selecciona A642.

```excel probar
=ABS(Targets!C2-Targets!B2)
=SIGN(Targets!C2-Targets!B2)
```

### Resultado

```text
100
-1
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SIGN(Targets!C2-Targets!B2)'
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
    - ['100', '']
    - ['-1', '']
  desde: A641
  pestana: Scratch
  mostrar: A641:B642
  seleccionar: A642
descripcion: En Scratch, tras pulsar Entrar, A641 muestra 100 y A642 muestra -1. Con A642 seleccionada, la barra de fórmulas muestra =SIGN(Targets!C2-Targets!B2).
```

500 menos 600 da -100. La distancia es 100 y el signo es -1, por lo que faltaron 100. En la práctica se leen en A1 y A11.

## Comprueba

Si las ventas fueran justo 600, ¿qué dos resultados obtendrías?

### Respuesta

Cero y cero. La resta es 0 y el punto no queda a ningún lado del centro.

## Error frecuente

Si escribes `=SIGN(Targets!B2-Targets!C2)` da 1. La resta invertida haría parecer que superaste la meta. Coloca primero lo logrado y después del signo menos, la meta.

## Para recordar

La distancia responde cuánto. El signo responde de qué lado.

## Ejercicio

En febrero B3 contiene una meta de 650 y C3 registra 700. Calcula la distancia y la dirección.

### Solución

`=ABS(Targets!C3-Targets!B3)` da 50 y `=SIGN(Targets!C3-Targets!B3)` da 1. La resta positiva indica que se vendieron 50 más de lo previsto.
