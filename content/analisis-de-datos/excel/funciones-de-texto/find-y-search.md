---
titulo: FIND y SEARCH
orden: 70
busqueda: [ENCONTRAR, HALLAR]
ensena: posicion-texto
terminos: [FIND, ENCONTRAR, SEARCH, HALLAR, subcadena]
referencia: https://support.microsoft.com/es-es/excel/functions/search-function
---

## Qué aprenderás

A localizar la posición de un fragmento de texto con o sin distinguir mayúsculas.

## Para qué sirve

Necesitas separar la parte de una dirección de correo situada antes de la arroba. Su longitud cambia según quién la escribió.

## Idea intuitiva

Pon un número debajo de cada carácter. Si buscas un grupo de letras, anota dónde empieza la primera.

```datos
tablas:
  - nombre: principio del correo
    columnas: [letra, posición]
    filas: [[a, '1'], [n, '2'], [a, '3'], ['@', '4']]
    resaltar: {filas: [4]}
descripcion: En ana@example.com las letras ana empiezan en la posición 1 y la arroba resaltada ocupa la cuarta posición.
```

## Definición precisa

FIND (ENCONTRAR) y SEARCH (HALLAR) buscan un fragmento o subcadena en otro texto. Devuelven la posición inicial de la primera coincidencia contada desde 1. FIND distingue mayúsculas y minúsculas. SEARCH acepta ambas.

## Ejemplo [1] · Localizar una parte del correo

```datos
tablas:
  - nombre: Leads
    fuente: excel-ventas@1/Leads
    columnas: [lead_id, email]
    filas: [['1', ana@example.com], ['2', luis@example.com]]
    resaltar: {filas: [1]}
descripcion: En Leads, las direcciones de correo (email) de los dos primeros contactos (lead_id) son ana@example.com y luis@example.com. Se resalta la primera. La segunda empieza por luis en minúsculas, que para SEARCH equivale a LUIS.
```

1. En Leads, la hoja de contactos, lee ana@example.com en B2.

2. Escribe las fórmulas en A561 y A562 de Scratch. El primer argumento es lo que buscas, la arroba o las letras ANA. El segundo es la celda donde buscar. Pulsa Entrar después de cada línea y selecciona A562.

```excel probar
=FIND("@",Leads!B2)
=SEARCH("ANA",Leads!B2)
```

### Resultado

```text
4
1
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SEARCH("ANA",Leads!B2)'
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
    - ['1', '']
  desde: A561
  pestana: Scratch
  mostrar: A561:B562
  seleccionar: A562
descripcion: En Scratch, tras pulsar Entrar, A561 muestra 4 y A562 muestra 1. Con A562 seleccionada, la barra de fórmulas muestra =SEARCH("ANA",Leads!B2).
```

Hay tres letras antes de la arroba, por eso FIND da 4. SEARCH reconoce ANA al comienzo de ana@example.com y devuelve 1. La web muestra los resultados en A1 y A11.

## Comprueba

Si el primer caso devuelve 4, ¿cuántas letras le pides a LEFT para extraer únicamente el nombre?

### Respuesta

Tres. `=LEFT(Leads!B2,FIND("@",Leads!B2)-1)` resta una posición para dejar fuera la arroba y devuelve ana.

## Error frecuente

`=FIND("ANA",Leads!B2)` da `#VALUE!` porque el correo empieza en minúsculas. Usa SEARCH si te sirve cualquiera de las dos escrituras.

## Para recordar

La posición del primer carácter encontrado también te dice cuántos hay antes. Basta restar uno.

## Ejercicio

En B3 de Leads aparece luis@example.com. Localiza la arroba y después LUIS sin distinguir mayúsculas.

### Solución

`=FIND("@",Leads!B3)` da 5 por las cuatro letras previas. `=SEARCH("LUIS",Leads!B3)` da 1 porque el nombre empieza en el primer lugar.
