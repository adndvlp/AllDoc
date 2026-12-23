---
titulo: TRIM y CLEAN
orden: 50
busqueda: [ESPACIOS, LIMPIAR]
ensena: limpiar-texto
terminos: [TRIM, ESPACIOS, CLEAN, LIMPIAR, tabulador, carácter de control]
referencia: https://support.microsoft.com/es-es/excel/functions/trim-function
---

## Qué aprenderás

A elegir cómo limpiar un hueco según lo que lo produce.

## Para qué sirve

Al copiar un nombre de una lista aparecen huecos al principio, al final y entre el nombre y el apellido. A veces un hueco grande procede de una sola pulsación de tecla.

## Idea intuitiva

Piensa en dos clases de separación. Unos huecos se hacen con la barra espaciadora. La tecla de tabulación permite saltar hasta la siguiente columna al escribir.

```datos
tablas:
  - nombre: separación entre Ana y Ruiz
    columnas: [origen, función, resultado]
    filas: [[3 espacios, TRIM, Ana Ruiz], [tabulador, CLEAN, AnaRuiz]]
    resaltar: {filas: [1]}
descripcion: TRIM deja un espacio entre las palabras de la primera fila resaltada. CLEAN quita el tabulador y deja las palabras juntas.
```

## Definición precisa

TRIM (ESPACIOS) quita los espacios ordinarios de los extremos y deja uno entre palabras. CLEAN (LIMPIAR) elimina ciertos caracteres de control, señales como un tabulador o un salto de línea. Hay otros espacios especiales que estas funciones pueden conservar.

## Ejemplo [1] · Quitar espacios sobrantes

1. En A541 de Scratch escribe TRIM con dos espacios antes de Ana, tres entre Ana y Ruiz y dos al final, todos dentro de las comillas.

2. Pulsa Entrar y selecciona A541. Compara el hueco entre las palabras con el de la fórmula.

```excel probar
=TRIM("  Ana   Ruiz  ")
```

### Resultado

```text
Ana Ruiz
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=TRIM("  Ana   Ruiz  ")'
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
    - [Ana Ruiz, '']
    - ['', '']
  desde: A541
  pestana: Scratch
  mostrar: A541:B542
  seleccionar: A541
descripcion: En Scratch, tras pulsar Entrar, A541 muestra Ana Ruiz. Con A541 seleccionada, la barra de fórmulas muestra =TRIM("  Ana   Ruiz  ").
```

Los espacios de los extremos desaparecen y de los tres interiores queda uno. Ana, el espacio y Ruiz ocupan ocho caracteres en total.

## Ejemplo [2] · Quitar una tabulación

```datos
tablas:
  - nombre: un nombre con tabulador
    columnas: [primera parte, unión, final]
    filas: [[Ana, CHAR(9), Ruiz]]
descripcion: CHAR, llamada CARACTER, crea con el número 9 el tabulador que separa las dos partes del nombre. CLEAN lo elimina.
```

1. En A545 de Scratch escribe la segunda fórmula. CHAR (CARACTER) devuelve un símbolo a partir de un número. `CHAR(9)` crea el tabulador. El signo `&` une Ana, el tabulador y Ruiz.

2. Rodea toda esa unión con CLEAN como se muestra. Pulsa Entrar y vuelve a A545.

```excel probar
=CLEAN("Ana"&CHAR(9)&"Ruiz")
```

### Resultado

```text
AnaRuiz
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=CLEAN("Ana"&CHAR(9)&"Ruiz")'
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
    - [AnaRuiz, '']
    - ['', '']
  desde: A545
  pestana: Scratch
  mostrar: A545:B546
  seleccionar: A545
descripcion: En Scratch, tras pulsar Entrar, A545 muestra AnaRuiz. Con A545 seleccionada, la barra de fórmulas muestra =CLEAN("Ana"&CHAR(9)&"Ruiz").
```

CLEAN elimina el tabulador. Como no había espacios ordinarios junto a él, quedan siete letras seguidas.

Si ya recibiste ese nombre en una celda, por ejemplo A2, prueba en otra celda `=MID(A2,4,1)=CHAR(9)`. Extrae el cuarto carácter, justo después de Ana, y devuelve TRUE si es un tabulador.

## Comprueba

¿Darán el mismo resultado TRIM y CLEAN al recibir dos espacios ordinarios entre Ana y Ruiz?

### Respuesta

No. TRIM deja uno y CLEAN conserva los dos porque son espacios ordinarios. Sus longitudes son 8 y 9.

## Error frecuente

Al quitar un tabulador entre nombre y apellido, CLEAN deja AnaRuiz. Si el hueco separaba dos palabras, vuelve a colocar un espacio donde corresponde antes de usar el nombre.

## Para recordar

Identifica qué separa las palabras y verifica si deben quedar unidas o separadas.

## Ejercicio

```datos
tablas:
  - nombre: espacios de un nombre
    columnas: [tramo, longitud]
    filas: [[espacios al inicio, '2'], [Luis, '4'], [espacios interiores, '3'], [Sol, '3'], [espacios al final, '2']]
descripcion: El nombre Luis y el apellido Sol se separan con tres espacios y llevan dos espacios más en cada extremo.
```

El texto `"  Luis   Sol  "` tiene espacios ordinarios. ¿Cómo compruebas cuántos caracteres quedarán al limpiarlo?

### Solución

`=LEN(TRIM("  Luis   Sol  "))` devuelve 8. Quedan cuatro letras, un espacio y tres letras.
