---
titulo: Criterios, operadores y comodines
orden: 80
busqueda: ['>=', '*', '?', tilde, criterio variable]
ensena: patrones-de-criterio
terminos: [comodín, comodines, criterio variable, carácter, caracteres]
referencia: https://support.microsoft.com/es-es/excel/get-started/use-the-countif-function-in-microsoft-excel
---

## Qué aprenderás

A escribir criterios que expresan un límite o una parte del texto.

## Para qué sirve

A veces buscas importes desde una cifra y otras veces solo conoces el inicio de una dirección de correo. ¿Cómo escribes esas dos pistas?

## Idea intuitiva

Un criterio puede funcionar como una barrera de altura o como una palabra a la que le faltan letras.

```datos
tablas:
  - nombre: pistas
    columnas: [criterio, acepta, descarta]
    filas: [['>=300', '300', '299'], [ana*, ana1, eva], [an?, ana, ana1]]
    resaltar: {filas: [1]}
descripcion: El límite resaltado admite el 300. El asterisco acepta cualquier continuación y el signo de interrogación exige un solo carácter.
```

## Definición precisa

En el criterio de COUNTIF, escribe el signo de comparación entre comillas. El operador `&` une el signo y un número o referencia. Cada letra, cifra, espacio o signo es un carácter. Un **comodín** ocupa el lugar de caracteres. `*` admite cero o más y `?` admite uno. Para buscar el propio asterisco escribe `~*` y para buscar el signo de interrogación escribe `~?`.

## Ejemplo [1] · Contar importes de 300 o más

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, amount]
    filas: [['101', '200'], ['102', '300'], ['103', '600'], ['104', '300'], ['105', '100'], ['106', '200'], ['107', '300'], ['108', '100']]
    resaltar: {filas: [2, 3, 4, 7]}
descripcion: Se resaltan los pedidos 102, 103, 104 y 107. Sus importes son 300, 600, 300 y 300.
```

1. En la hoja Sales, la referencia estructurada `tSales[amount]` indica la columna de importes de la tabla tSales. Busca los que lleguen a 300.

2. En A471 de Scratch escribe COUNTIF y une `">="` con 300 mediante `&`. Pulsa Entrar y selecciona A471.

```excel probar
=COUNTIF(tSales[amount],">="&300)
```

### Resultado

```text
4
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=COUNTIF(tSales[amount],">="&300)'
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
    - ['4', '']
    - ['', '']
  desde: A471
  pestana: Scratch
  mostrar: A471:B472
  seleccionar: A471
descripcion: En Scratch, tras pulsar Entrar, A471 muestra 4. Con A471 seleccionada, la barra de fórmulas muestra =COUNTIF(tSales[amount],">="&300).
```

Tres pedidos de 300 y uno de 600 alcanzan el mínimo. Se cuentan cuatro filas.

## Ejemplo [2] · Contar correos que empiezan por ana

```datos
tablas:
  - nombre: Leads
    fuente: excel-ventas@1/Leads
    columnas: [lead_id, email]
    filas: [['1', ana@example.com], ['2', luis@example.com], ['3', ana@example.com], ['4', eva@example.com], ['5', ana@example.com]]
    resaltar: {filas: [1, 3, 5]}
descripcion: Los números de contacto (lead_id) 1, 3 y 5 tienen correos que comienzan por ana. Los de luis y eva comienzan por otras letras.
```

1. En la hoja Leads, la tabla tLeads guarda contactos. Su columna email contiene los correos. Busca las primeras tres letras ana.

2. En A475 de Scratch escribe el criterio entre comillas con un asterisco a la derecha. Pulsa Entrar y selecciona A475.

```excel probar
=COUNTIF(tLeads[email],"ana*")
```

### Resultado

```text
3
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=COUNTIF(tLeads[email],"ana*")'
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
    - ['3', '']
    - ['', '']
  desde: A475
  pestana: Scratch
  mostrar: A475:B476
  seleccionar: A475
descripcion: En Scratch, tras pulsar Entrar, A475 muestra 3. Con A475 seleccionada, la barra de fórmulas muestra =COUNTIF(tLeads[email],"ana*").
```

Hay tres filas que empiezan por ana. Aunque la misma dirección se repite, COUNTIF cuenta cada celda que coincide.

## Comprueba

Si sustituyes 300 por la referencia `Sales!I2`, cuyo valor es 200, ¿cuántas filas aceptas?

### Respuesta

Seis. A las cuatro anteriores se suman las dos de 200. El criterio cambiará si cambia I2.

## Error frecuente

`=COUNTIF(tSales[amount],">300")` da 1 porque excluye los tres importes iguales a 300. Usa `">=300"` para incluir el límite.

## Para recordar

Lee el criterio ya unido y comprueba si acepta un caso justo en el borde.

## Ejercicio

En la tabla de correos cuenta las filas con direcciones que tienen exactamente tres caracteres antes del signo @. ¿Qué criterio necesitas?

### Solución

`=COUNTIF(tLeads[email],"???@*")` devuelve 4. Los tres signos piden tres caracteres, después viene @ y el asterisco admite el resto. Entran las tres filas de ana y la de eva. El nombre luis tiene cuatro letras.
