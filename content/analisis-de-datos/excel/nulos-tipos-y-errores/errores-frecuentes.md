---
titulo: Errores frecuentes
orden: 60
busqueda: ['#REF', '#VALUE', '#NAME', '#NUM']
ensena: diagnostico-de-formulas
terminos: [error de fórmula, errores de fórmula, error de referencia, '#REF!']
referencia: https://support.microsoft.com/es-es/excel/detect-formula-errors-in-excel
---

## Qué aprenderás

A usar el aviso de la celda para decidir qué corregir.

## Para qué sirve

Debes repartir cinco piezas por igual. El número de personas se registró como cero y la hoja muestra un aviso en lugar de una cantidad.

## Idea intuitiva

Como una señal en el camino, cada aviso te dirige a una comprobación distinta. Empieza por leerlo completo.

```datos
tablas:
  - nombre: avisos en inglés
    columnas: [aviso, qué revisar]
    filas: [['#DIV/0!', divisor cero o vacío], ['#VALUE!', tipo de dato], ['#REF!', referencia perdida], ['#NAME?', nombre desconocido], ['#NUM!', número no admitido], ['#N/A', dato no disponible]]
    resaltar: {filas: [1]}
descripcion: La primera señal, resaltada, apunta al divisor. Las demás orientan hacia el tipo, la referencia, el nombre, el número o un dato que falta.
```

## Definición precisa

Un **error de fórmula** indica que el cálculo no pudo obtener el valor pedido. El código de la tabla identifica el tipo de problema. Por ejemplo, `#REF!` es un error de referencia. Puede aparecer si se borra una columna que la fórmula necesitaba. Los rótulos pueden cambiar con el idioma de Excel.

```datos
tablas:
  - nombre: avisos equivalentes
    columnas: [práctica, español]
    filas: [['#DIV/0!', '#¡DIV/0!'], ['#VALUE!', '#¡VALOR!'], ['#REF!', '#¡REF!'], ['#NAME?', '#¿NOMBRE?'], ['#NUM!', '#¡NUM!'], ['#N/A', '#N/D']]
    resaltar: {filas: [1]}
descripcion: 'En español, los seis avisos de la práctica pueden aparecer como #¡DIV/0!, #¡VALOR!, #¡REF!, #¿NOMBRE?, #¡NUM! y #N/D, respectivamente. El primero, resaltado, sigue indicando una división entre cero.'
```

## Ejemplo [1] · Localizar la causa de una división fallida

1. En Scratch, escribe la fórmula en A351. La barra inclinada divide las cinco piezas entre el número que sigue.

2. Pulsa Entrar, selecciona A351 y compara el aviso con la primera fila de la tabla.

```excel probar
=5/0
```

### Resultado

```text
#DIV/0!
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=5/0'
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
    - ['#DIV/0!', '']
    - ['', '']
  desde: A351
  pestana: Scratch
  mostrar: A351:B352
  seleccionar: A351
descripcion: 'En Scratch, tras pulsar Entrar, A351 muestra #DIV/0!. Con A351 seleccionada, la barra de fórmulas muestra =5/0.'
```

El divisor es 0. Ninguna cantidad multiplicada por 0 devuelve 5. Excel muestra `#DIV/0!` y conserva la fórmula para revisarla.

## Comprueba

Si hay cinco personas, ¿qué parte debes corregir y cuánto corresponde a cada una?

### Respuesta

Cambia el segundo número. `=5/5` devuelve 1 porque cada persona recibe una pieza.

## Error frecuente

Sustituir la segunda cifra por una letra con `=5/"x"` cambia el aviso a `#VALUE!`. Se intentó dividir por texto que no representa un número. Escribe la cantidad real de personas.

## Para recordar

Lee el código y mira en la barra qué entrada produjo ese tipo de error.

## Ejercicio

Al calcular un precio final, `=12+"x"` falla. El envío cuesta 3. ¿Qué aviso esperas y qué cálculo lo resuelve?

### Solución

Aparece `#VALUE!` porque se suma una letra. Usa `=12+3` y obtendrás 15. La etiqueta del gasto puede quedar en otra celda.
