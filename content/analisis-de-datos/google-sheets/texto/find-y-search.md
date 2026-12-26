---
titulo: FIND y SEARCH
orden: 60
ensena: funcion-find
terminos: [FIND, SEARCH, ENCONTRAR, HALLAR]
requiere: [analisis-de-datos/google-sheets/texto/left-y-right, analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/errores-de-formula]
referencia: https://support.google.com/docs/answer/3094126?hl=es-419
busqueda: [FIND y SEARCH, localizar arroba, ENCONTRAR, HALLAR, en qué carácter está, dónde empieza una palabra dentro de un texto]
---

## Qué aprenderás

A averiguar en qué carácter de un texto empieza lo que buscas.

## Para qué sirve

En un correo, el nombre acaba justo antes de la arroba. En ana@example.com son tres letras y en marta@example.com, cinco. Para que LEFT corte bien en los dos, necesitas saber dónde está la arroba en cada uno.

## Idea intuitiva

Pasas el dedo por el texto, carácter por carácter, y te detienes en la primera arroba. El lugar donde quedó el dedo es la respuesta:

```datos
tablas:
  - nombre: ana@exa…
    columnas: ['1', '2', '3', '4', '5', '6', '7']
    filas:
      - ['a', 'n', 'a', '@', 'e', 'x', 'a']
    resaltar: {celdas: [[1, '4']]}
descripcion: El principio de ana@example.com, con sus caracteres numerados del 1 al 7. La arroba, resaltada, está en el 4.
```

## Definición precisa

Las dos funciones reciben, en este orden:

1. lo que buscas;
2. el texto donde lo buscas;
3. si quieres, desde qué carácter empezar.

Devuelven un número: en qué carácter empieza lo que buscas, la primera vez que aparece. **FIND** (ENCONTRAR en español) distingue mayúsculas de minúsculas. **SEARCH** (HALLAR) no. Si no está, las dos muestran un error (`#VALUE!`).

## Ejemplo [1] · Localizar arroba

Los correos están en la columna E de Clientes:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Clientes
  mostrar: C1:E3
  seleccionar: E2
descripcion: Las tres primeras filas de las columnas C, D y E de la hoja Clientes del archivo Tienda, con el país, la fecha de alta y el correo. La fila 2 dice Mexico y ana@example.com, y la 3, Mexico y luis@example.com. E2 está seleccionada.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=FIND("@",Clientes!E2)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
4
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=FIND("@",Clientes!E2)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [4, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 4 y la barra de fórmulas, la fórmula con FIND.
```

Delante de la arroba hay tres letras, y ella es el cuarto carácter.

## Comprueba

¿Qué muestran `=FIND("A","casa Azul")` y `=SEARCH("A","casa Azul")`?

### Respuesta

La primera muestra 6: busca una A mayúscula. La segunda muestra 2: le sirve la primera a, sea mayúscula o minúscula.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=SEARCH("A","casa Azul")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [6, '']
    - [2, '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica con la fórmula de FIND en A1 y la de SEARCH en A2. A1 muestra 6 y A2, 2.
```

## Error frecuente

Escribir los dos textos al revés:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=FIND(Clientes!E2,"@")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['#VALUE!', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: 'La hoja Practica con =FIND(Clientes!E2,"@"). A1 muestra #VALUE!.'
```

Así pides buscar el correo entero dentro de una arroba, y no cabe. Lo que buscas va primero: `=FIND("@",Clientes!E2)`.

## Para recordar

Da un número, y ese número le sirve a otra función.

## Ejercicio

En esta lista de fotos quieres el nombre sin la extensión: playa en lugar de playa.jpg. ¿Qué escribes en B2, con LEFT y FIND, para poder copiarlo hasta B3?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Recuerdos
  pestanas: [Fotos]
hoja:
  datos:
    - ['foto', 'nombre']
    - ['playa.jpg', '']
    - ['cumple.png', '']
  pestana: Fotos
  mostrar: A1:B3
  seleccionar: B2
descripcion: La hoja Fotos del archivo Recuerdos. En A2 dice playa.jpg y en A3, cumple.png. La columna nombre está vacía y B2, seleccionada.
```

### Solución

En B2, `=LEFT(A2,FIND(".",A2)-1)`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Recuerdos
  barra-de-formulas: '=LEFT(A2,FIND(".",A2)-1)'
  pestanas: [Fotos]
hoja:
  datos:
    - ['foto', 'nombre']
    - ['playa.jpg', 'playa']
    - ['cumple.png', 'cumple']
  pestana: Fotos
  mostrar: A1:B3
  seleccionar: B2
descripcion: La hoja Fotos con la fórmula copiada hasta B3. La columna nombre muestra playa y cumple.
```

FIND dice dónde está el punto: en el 6 y en el 7. Se resta 1 porque el punto no debe salir. LEFT toma entonces cinco letras y seis.
