---
titulo: Funciones lógicas
orden: 10
busqueda: [IF, booleanos, condición]
ensena: condicion
terminos: [condición, condiciones, función lógica, funciones lógicas, booleano, booleanos]
anticipa: [funcion-if]
referencia: https://support.microsoft.com/es-es/excel/functions/if-function
---

## Qué aprenderás

A decidir qué mensaje mostrar según la respuesta a una pregunta.

## Para qué sirve

Una tienda se propone vender 600 en enero. Quieres que el informe indique si alcanzó la meta aunque luego se corrija el importe.

## Idea intuitiva

Piensa en una puerta que se abre al alcanzar una cantidad. La pregunta «¿llegué al mínimo?» tiene dos respuestas posibles.

```datos
tablas:
  - nombre: meta de 600
    columnas: [logrado, ¿alcanza?]
    filas: [['599', no], ['600', sí], ['620', sí]]
    resaltar: {filas: [2]}
descripcion: Con 599 falta una unidad. La fila resaltada llega justo a 600 y con 620 también se cumple la meta.
```

## Definición precisa

Una **condición** es una prueba que da un valor lógico, también llamado booleano. La comparación devuelve TRUE si se cumple y FALSE si falla. Las funciones lógicas usan esas respuestas para tomar decisiones o combinar pruebas.

## Ejemplo [1] · Etiquetar la meta de enero

```datos
tablas:
  - nombre: Targets
    columnas: [mes, meta, logrado]
    filas: [[enero, '600', '500'], [febrero, '650', '700']]
    resaltar: {filas: [1]}
descripcion: En la fila 2 de Targets se ven la meta de enero, 600, y lo logrado, 500. La fila 3 corresponde a febrero.
```

1. En Targets, localiza la meta de enero en B2 y lo logrado en C2. La comparación `C2>=B2` pregunta si se alcanzó o superó el objetivo.

2. En Scratch, escribe en A201 la fórmula completa. La función IF (SI en español) recibe tres argumentos separados por comas. Primero va la comparación y después los mensajes entre comillas. Elige el primero si la condición se cumple y el segundo si falla. Pulsa Entrar y vuelve a seleccionar A201.

```excel probar
=IF(Targets!C2>=Targets!B2,"Cumple","No cumple")
```

### Resultado

```text
No cumple
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=IF(Targets!C2>=Targets!B2,"Cumple","No cumple")'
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
    - [No cumple, '']
    - ['', '']
  desde: A201
  pestana: Scratch
  mostrar: A201:B202
  seleccionar: A201
descripcion: En Scratch, tras pulsar Entrar, A201 muestra No cumple. Con A201 seleccionada, la barra de fórmulas muestra =IF(Targets!C2>=Targets!B2,"Cumple","No cumple").
```

Los 500 logrados quedan por debajo de 600. La comparación da FALSE e IF elige el segundo mensaje.

## Comprueba

¿Qué diría el informe si se hubieran logrado exactamente 600?

### Respuesta

Diría «Cumple». El signo >= admite también la igualdad.

## Error frecuente

Probar `B2>=C2` en Targets da TRUE en enero. Así preguntas si la meta supera o iguala lo vendido. Coloca primero lo logrado para comprobar si fue suficiente.

## Nota

El botón de práctica de la web coloca la primera fórmula en A1 de Scratch y la segunda, si la hay, en A11. Las direcciones de los pasos reservan espacio en tu libro de Excel.

## Para recordar

Antes de elegir un mensaje, prueba la pregunta con una cantidad justo en el límite.

## Ejercicio

En febrero la meta fue 650 y se lograron 700. ¿Qué fórmula usa la fila 3 y qué mensaje aparece?

### Solución

`=IF(Targets!C3>=Targets!B3,"Cumple","No cumple")` devuelve «Cumple» porque 700 supera 650.
