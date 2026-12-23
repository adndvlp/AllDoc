---
titulo: IFNA, ISNA e ISERROR
orden: 50
busqueda: [SI.ND, ESNOD, ESERROR]
ensena: error-no-disponible
terminos: [IFNA, SI.ND, ISNA, ESNOD, ISERROR, ESERROR, función NA, NOD]
referencia: https://support.microsoft.com/es-es/excel/functions/ifna-function
---

## Qué aprenderás

A distinguir un dato no disponible de otro error de cálculo.

## Para qué sirve

Cuando falta un precio quieres mostrar «No encontrado». Si la fórmula divide entre cero necesitas ver el fallo para poder repararlo.

## Idea intuitiva

Imagina una ventanilla de objetos perdidos. «No encontrado» describe la falta de un objeto. Un fallo en la propia ventanilla requiere otro aviso.

```datos
tablas:
  - nombre: clases de fallo
    columnas: [causa, ISNA, ISERROR]
    filas: [[sin dato (#N/A), 'TRUE', 'TRUE'], [dividir por 0, 'FALSE', 'TRUE']]
    resaltar: {filas: [1]}
descripcion: 'La primera fila, resaltada, representa un precio no disponible. ISNA reconoce ese caso, que podríamos rotular Sin precio. ISERROR detecta tanto ese caso como la división entre cero, #DIV/0!.'
```

## Definición precisa

`#N/A` significa «no disponible». La función NA (NOD) genera ese error sin recibir argumentos. ISNA (ESNOD) comprueba si un valor es ese error, ISERROR (ESERROR) reconoce cualquier error e IFNA (SI.ND) sustituye solo `#N/A`.

## Ejemplo [1] · Tratar solo un dato no disponible

1. En Scratch escribe en A341 y A342 una fórmula por celda. En la primera, `NA()` simula un precio ausente. IFNA lleva el mensaje entre comillas después de la coma.

2. En la segunda, ISERROR comprueba el resultado de dividir 1 entre 0. Pulsa Entrar después de cada fórmula y selecciona A342.

```excel probar
=IFNA(NA(),"No encontrado")
=ISERROR(1/0)
```

### Resultado

```text
No encontrado
TRUE
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=ISERROR(1/0)'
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
    - [No encontrado, '']
    - ['TRUE', '']
  desde: A341
  pestana: Scratch
  mostrar: A341:B342
  seleccionar: A342
descripcion: En Scratch, tras pulsar Entrar, A341 muestra No encontrado y A342 muestra TRUE. Con A342 seleccionada, la barra de fórmulas muestra =ISERROR(1/0).
```

El primer caso produce el error que IFNA sabe sustituir. El segundo da TRUE porque `#DIV/0!` también es un error. La práctica usa A1 y A11.

## Comprueba

¿Qué responderá `=ISNA(1/0)`? ¿Por qué difiere de la segunda fórmula?

### Respuesta

FALSE. Hay un error, pero dividir entre cero produce `#DIV/0!` y la prueba busca solo `#N/A`.

## Error frecuente

`=IFNA(1/0,"Sin dato")` deja visible `#DIV/0!`. Corrige el divisor. Si has previsto varios errores y quieres un mismo aviso para todos, utiliza IFERROR.

## Para recordar

Averigua si te interesa cualquier fallo o solo la falta de un valor.

## Ejercicio

Simula con NA un precio ausente. ¿Qué dos pruebas devuelven TRUE y cómo muestras «Sin precio» solo en ese caso?

### Solución

`=ISNA(NA())` e `=ISERROR(NA())` dan TRUE. `=IFNA(NA(),"Sin precio")` muestra el aviso porque el error es justo el que se esperaba.
