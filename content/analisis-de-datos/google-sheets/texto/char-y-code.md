---
titulo: CHAR y CODE
orden: 36
ensena: numero-de-caracter
terminos: [CHAR, CODE, CARACTER, CODIGO, salto de línea, saltos de línea]
requiere: [analisis-de-datos/google-sheets/texto/definicion, analisis-de-datos/google-sheets/operadores-y-formulas/concatenacion-con]
referencia: https://support.google.com/docs/answer/3094120?hl=es-419
busqueda: [CHAR, CODE, CARACTER, CODIGO, salto de línea dentro de una celda, escribir en dos líneas, número de un carácter]
---

## Qué aprenderás

A pedir un carácter por su número, también el que pasa a la línea siguiente.

## Para qué sirve

Quieres una etiqueta con el nombre arriba y el país abajo, en una sola celda. Dentro de las comillas no puedes escribir «baja a la otra línea». Con el número de ese carácter, sí.

## Idea intuitiva

En una máquina de golosinas no pides por el nombre. Marcas un número y cae lo que hay en ese lugar. Los caracteres también están numerados:

```datos
tablas:
  - nombre: algunos números
    columnas: ['número', 'carácter']
    filas:
      - ['64', '@']
      - ['65', 'A']
      - ['66', 'B']
      - ['97', 'a']
descripcion: El 64 es la arroba; el 65, la A mayúscula; el 66, la B mayúscula, y el 97, la a minúscula.
```

## Definición precisa

Cada carácter tiene un número fijo, el mismo en todas las computadoras.

- **CHAR** (CARACTER en español) recibe el número y devuelve el carácter.
- **CODE** (CODIGO) recibe un texto y devuelve el número de su primer carácter.

El número 10 es el **salto de línea**: lo que viene después empieza en la línea siguiente.

## Ejemplo [letra-y-numero] · Ir de la letra al número y al revés

En Practica, escribe la primera fórmula en A1 y la segunda en A2, y pulsa Entrar después de cada una. Luego vuelve a hacer clic en A2.

```excel probar
=CODE("A")
=CHAR(66)
```

### Resultado

```text
65
B
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=CHAR(66)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [65, '']
    - ['B', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica después de pulsar Entrar en las dos celdas y volver a A2. A1 muestra 65 y A2, B.
```

CODE da el número de la A. CHAR hace el camino contrario con el 66, que es la B.

## Ejemplo [en-dos-lineas] · Escribir en dos líneas

En B2 de Clientes está Ana y en C2, Mexico. Quieres los dos en una celda, uno debajo del otro.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula en lugar de lo que haya y pulsa Entrar:

```excel probar
=Clientes!B2&CHAR(10)&Clientes!C2
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
Ana
Mexico
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=Clientes!B2&CHAR(10)&Clientes!C2'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ["Ana\nMexico", '']
    - ['B', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda tiene dos líneas, Ana arriba y Mexico abajo. En A2 sigue la B del ejemplo anterior.
```

El signo & une tres piezas: el nombre, el salto de línea y el país. El salto no se ve, pero cuenta como un carácter.

## Comprueba

¿Qué muestra `=CODE("Abel")`?

### Respuesta

Muestra 65, el número de la A. CODE solo mira el primer carácter.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=CODE("Abel")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [65, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula escrita en A1. La celda muestra 65.
```

## Error frecuente

Meter CHAR dentro de las comillas:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '="Ana CHAR(10) Mexico"'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Ana CHAR(10) Mexico', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con ="Ana CHAR(10) Mexico". A1 muestra ese mismo texto, en una sola línea.
```

Entre comillas, CHAR(10) son letras y signos, no una función. Cierra las comillas antes y une las piezas con &: `="Ana"&CHAR(10)&"Mexico"`.

## Para recordar

Las mayúsculas y las minúsculas llevan números distintos.

## Ejercicio

Para una boda preparas tarjetas con el nombre arriba y la mesa abajo, como Mesa 4. ¿Qué escribes en C2 para poder copiarlo hasta C3?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Boda
  pestanas: [Tarjetas]
hoja:
  datos:
    - ['nombre', 'mesa', 'tarjeta']
    - ['Eva', 4, '']
    - ['Raúl', 9, '']
  pestana: Tarjetas
  mostrar: A1:C3
  seleccionar: C2
descripcion: La hoja Tarjetas del archivo Boda. Eva va en la mesa 4 y Raúl, en la 9. La columna tarjeta está vacía y C2, seleccionada.
```

### Solución

En C2, `=A2&CHAR(10)&"Mesa "&B2`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Boda
  barra-de-formulas: '=A2&CHAR(10)&"Mesa "&B2'
  pestanas: [Tarjetas]
hoja:
  datos:
    - ['nombre', 'mesa', 'tarjeta']
    - ['Eva', 4, "Eva\nMesa 4"]
    - ['Raúl', 9, "Raúl\nMesa 9"]
  pestana: Tarjetas
  mostrar: A1:C3
  seleccionar: C2
descripcion: La hoja Tarjetas con la fórmula copiada hasta C3. C2 tiene Eva arriba y Mesa 4 abajo. C3 tiene Raúl arriba y Mesa 9 abajo.
```

La palabra Mesa lleva un espacio antes de cerrar las comillas. Sin él se leería Mesa4.
