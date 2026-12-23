---
titulo: Nulos, tipos y errores
orden: 10
busqueda: [blanks, 'null', errores Excel]
ensena: dato-ausente
terminos: [dato ausente, datos ausentes, nulo, nulos]
anticipa: [funcion-isblank]
referencia: https://support.microsoft.com/es-es/excel/functions/is-functions
---

## Qué aprenderás

A distinguir un dato que falta de un valor registrado.

## Para qué sirve

Tienes que pedir el país a los clientes que dejaron esa casilla sin llenar. Un cero escrito por accidente requiere otra corrección.

## Idea intuitiva

En una encuesta, dejar en blanco el número de visitas significa «sin respuesta». Escribir 0 significa que no hubo visitas.

```datos
tablas:
  - nombre: encuesta
    columnas: [casilla, contenido]
    filas: [[sin llenar, falta el dato], ['0', ninguna visita], ['4', cuatro visitas]]
    resaltar: {filas: [1]}
descripcion: Solo falta el dato de la primera fila, resaltada. Cero y cuatro son respuestas.
```

## Definición precisa

Un **dato ausente** o nulo expresa que desconoces el valor. En este libro dejamos la celda vacía para representarlo. La función ISBLANK (ESBLANCO) devuelve TRUE para una referencia a una celda sin contenido y FALSE si hay algo escrito.

## Ejemplo [1] · Detectar un país sin registrar

```datos
tablas:
  - nombre: clientes
    columnas: [fila, nombre, país]
    filas: [['4', Marta, Spain], ['5', Leo, '']]
    resaltar: {filas: [2]}
descripcion: En Customers la fila 4 muestra a Marta con país Spain. En la fila 5 resaltada, a la derecha de Leo, C5 está vacía.
```

1. En Customers, la hoja de clientes, busca a Leo en B5. Mira la celda de país en C5, bajo el encabezado country.

2. En A301 de Scratch escribe la fórmula. El signo de admiración separa la hoja de la dirección. Pulsa Entrar y selecciona A301.

```excel probar
=ISBLANK(Customers!C5)
```

### Resultado

```text
TRUE
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=ISBLANK(Customers!C5)'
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
    - ['TRUE', '']
    - ['', '']
  desde: A301
  pestana: Scratch
  mostrar: A301:B302
  seleccionar: A301
descripcion: En Scratch, tras pulsar Entrar, A301 muestra TRUE. Con A301 seleccionada, la barra de fórmulas muestra =ISBLANK(Customers!C5).
```

La celda de Leo no tiene contenido. ISBLANK devuelve TRUE, es decir, falta registrar el país.

## Comprueba

¿Qué respondería la misma prueba si alguien escribiera 0 en C5? ¿Sería válido ese país?

### Respuesta

Daría FALSE. El cero ocupa la celda, aunque sea un país inválido. La prueba solo detecta la ausencia de contenido.

## Error frecuente

Un espacio parece un hueco, pero `=ISBLANK(" ")` da FALSE. Si confirmas que ese espacio sobra, selecciona la celda y borra su contenido.

## Nota

La práctica web coloca esta fórmula en A1 de Scratch. Si un ejemplo tiene una segunda o tercera fórmula, aparecen en A11 y A21. Las direcciones de los pasos dejan espacio en tu libro de Excel.

## Para recordar

Primero pregunta si hay un dato. Después comprueba si tiene sentido.

## Ejercicio

En la fila 4 de Customers, Marta tiene Spain (España) en C4. ¿Cómo compruebas si le falta el país?

### Solución

`=ISBLANK(Customers!C4)` da FALSE. El nombre del país ocupa la celda.
