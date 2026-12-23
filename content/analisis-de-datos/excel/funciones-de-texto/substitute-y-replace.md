---
titulo: SUBSTITUTE y REPLACE
orden: 60
busqueda: [SUSTITUIR, REEMPLAZAR]
ensena: sustituir-texto
terminos: [SUBSTITUTE, SUSTITUIR, REPLACE, REEMPLAZAR, prefijo]
referencia: https://support.microsoft.com/es-es/excel/functions/substitute-function
---

## Qué aprenderás

A cambiar una parte del texto por su contenido o por su posición.

## Para qué sirve

Un proveedor separa las letras y las cifras de sus códigos con un guion. Otro cambia las tres letras iniciales sin avisar cuáles pondrá. Necesitas atender ambos casos.

## Idea intuitiva

Al corregir una etiqueta puedes señalar un signo concreto o pedir que se cambien las tres primeras casillas.

```datos
tablas:
  - nombre: dos instrucciones
    columnas: [inicio, qué cambiar, final]
    filas: [[C-001, el guion, C001], [OLD001, lugares 1 a 3, NEW001]]
    resaltar: {filas: [1]}
descripcion: En la primera fila, resaltada, se quita el guion. En la segunda se cambia el prefijo OLD, antiguo, por NEW, nuevo, y se mantienen los ceros.
```

## Definición precisa

SUBSTITUTE (SUSTITUIR) recibe el texto, qué buscar y con qué sustituirlo. Si se omite el cuarto argumento, cambia todas las apariciones. Si se incluye, su número indica qué aparición cambiar. REPLACE (REEMPLAZAR) recibe el texto, la posición inicial, cuántos caracteres quitar y el texto nuevo.

## Ejemplo [1] · Eliminar un guion de un código

1. En A551 de Scratch escribe el código entre comillas, seguido del guion entre comillas. Para eliminar el guion usa texto vacío como tercer argumento.

2. Pulsa Entrar y selecciona A551 para revisar el código.

```excel probar
=SUBSTITUTE("C-001","-","")
```

### Resultado

```text
C001
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SUBSTITUTE("C-001","-","")'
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
    - [C001, '']
    - ['', '']
  desde: A551
  pestana: Scratch
  mostrar: A551:B552
  seleccionar: A551
descripcion: En Scratch, tras pulsar Entrar, A551 muestra C001. Con A551 seleccionada, la barra de fórmulas muestra =SUBSTITUTE("C-001","-","").
```

La única coincidencia es el guion. Al sustituirlo por texto vacío, la C queda unida a 001 y se conservan ambos ceros.

## Ejemplo [2] · Renovar un prefijo

1. En A555 de Scratch escribe REPLACE con OLD001 como texto inicial. OLD significa antiguo. El 1 marca el comienzo y el 3 indica cuántas letras se quitan.

2. Usa NEW, que significa nuevo, como sustituto. Pulsa Entrar y selecciona A555.

```excel probar
=REPLACE("OLD001",1,3,"NEW")
```

### Resultado

```text
NEW001
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=REPLACE("OLD001",1,3,"NEW")'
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
    - [NEW001, '']
    - ['', '']
  desde: A555
  pestana: Scratch
  mostrar: A555:B556
  seleccionar: A555
descripcion: En Scratch, tras pulsar Entrar, A555 muestra NEW001. Con A555 seleccionada, la barra de fórmulas muestra =REPLACE("OLD001",1,3,"NEW").
```

La función cambia los tres primeros lugares por NEW. Los últimos tres conservan el texto 001.

## Comprueba

Si se aplica la primera fórmula a C-00-1, ¿qué queda?

### Respuesta

C001. Al omitir el número de aparición se reemplazan los dos guiones.

## Error frecuente

`=REPLACE("OLD001",1,4,"NEW")` produce NEW01. Se ha borrado también el primer cero. Cambia solo las tres letras del prefijo, la parte inicial del código.

## Para recordar

Busca por contenido si el signo se mueve. Cuenta lugares si lo que se mantiene es la posición.

## Ejercicio

En el código A1A2A cambia únicamente la segunda A por X. ¿Cómo conservas las otras dos?

### Solución

`=SUBSTITUTE("A1A2A","A","X",2)` da A1X2A. El último argumento elige la segunda aparición de A, que está en la tercera posición del texto.
