---
titulo: CHAR CODE REPT T
orden: 120
ensena: funcion-rept
terminos: [REPT, REPETIR]
requiere: [analisis-de-datos/google-sheets/texto/concat-y-concatenate]
referencia: https://support.google.com/docs/answer/3094134?hl=es-419
busqueda: [CHAR CODE REPT T, crear una barra textual, REPT, REPETIR, repetir un carácter, calificación con estrellas]
---

## Qué aprenderás

A repetir un texto las veces que digas.

## Para qué sirve

Una calificación de 4 se entiende mejor como ★★★★. Escribir las estrellas a mano en cada fila es lento, y hay que volver a contarlas cuando la nota cambia.

## Idea intuitiva

Tienes un sello de goma con una estrella. Lo estampas una vez y otra, siempre junto al anterior. El número dice cuántas veces bajas la mano:

```datos
tablas:
  - nombre: el sello
    columnas: ['veces', 'papel']
    filas:
      - ['1', '★']
      - ['3', '★★★']
      - ['5', '★★★★★']
descripcion: Con 1 vez hay una estrella en el papel; con 3, tres estrellas juntas, y con 5, cinco.
```

## Definición precisa

La función **REPT** (REPETIR en español) recibe dos argumentos: el texto y cuántas veces se repite. Devuelve un solo texto, con las copias pegadas. Con 0 devuelve un texto vacío. El resultado no puede pasar de 32,000 caracteres.

## Ejemplo [1] · Crear una barra textual

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=REPT("#",5)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
#####
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=REPT("#",5)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['#####', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: 'La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra cinco signos # seguidos y la barra de fórmulas, la fórmula con REPT.'
```

Si cambias el 5 por la cantidad de una celda, cada fila tendrá una barra de su tamaño. Así comparas a simple vista.

## Comprueba

¿Qué muestra `=REPT("ja",3)`?

### Respuesta

Muestra jajaja. Se repite el texto entero, no solo su primera letra.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=REPT("ja",3)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['jajaja', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula escrita en A1. La celda muestra jajaja.
```

## Error frecuente

Escribir primero las veces:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=REPT(5,"★")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['#VALUE!', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: 'La hoja Practica con el 5 delante de la estrella. A1 muestra #VALUE!.'
```

En segundo lugar va un número, y una estrella no lo es. Dale la vuelta: `=REPT("★",5)`.

## Para recordar

La barra crece sola cuando cambia el número.

## Ejercicio

Un cineclub puntúa sus películas del 0 al 5. Quieres ver siempre cinco estrellas: llenas las ganadas y vacías las que faltan. ¿Qué escribes en C2 para poder copiarlo hasta C4? Las estrellas vacías son ☆.

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Cineclub
  pestanas: [Películas]
hoja:
  datos:
    - ['película', 'nota', 'estrellas']
    - ['Alba', 4, '']
    - ['Niebla', 2, '']
    - ['Marea', 5, '']
  pestana: Películas
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Películas del archivo Cineclub. Alba tiene un 4; Niebla, un 2, y Marea, un 5. La columna estrellas está vacía y C2, seleccionada.
```

### Solución

En C2, `=REPT("★",B2)&REPT("☆",5-B2)`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Cineclub
  barra-de-formulas: '=REPT("★",B2)&REPT("☆",5-B2)'
  pestanas: [Películas]
hoja:
  datos:
    - ['película', 'nota', 'estrellas']
    - ['Alba', 4, '★★★★☆']
    - ['Niebla', 2, '★★☆☆☆']
    - ['Marea', 5, '★★★★★']
  pestana: Películas
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Películas con la fórmula copiada hasta C4. Alba muestra cuatro estrellas llenas y una vacía; Niebla, dos llenas y tres vacías, y Marea, cinco llenas.
```

Las que faltan son cinco menos la nota. En Marea faltan 0, y REPT con 0 no añade nada.
