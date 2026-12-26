---
titulo: TEXTJOIN y JOIN
orden: 90
ensena: funcion-textjoin
terminos: [TEXTJOIN, JOIN, UNIRCADENAS]
requiere: [analisis-de-datos/google-sheets/texto/concat-y-concatenate, analisis-de-datos/google-sheets/celdas-y-rangos/rango-contiguo]
referencia: https://support.google.com/docs/answer/7013992?hl=es-419
busqueda: [TEXTJOIN y JOIN, unir tres nombres, UNIRCADENAS, unir una columna en una sola celda, lista separada por comas]
---

## Qué aprenderás

A unir todas las celdas de un rango en un solo texto, con un separador entre ellas.

## Para qué sirve

Tienes los nombres en una columna y quieres pegarlos en un mensaje: Ana, Luis, Marta. Con CONCATENATE tendrías que escribir cada celda y cada coma.

## Idea intuitiva

En una brocheta pones un trozo de cebolla entre carne y carne. No lleva cebolla antes de la primera ni después de la última:

```diagrama
tipo: flujo
nodos:
  - {id: ana, rotulo: Ana}
  - {id: luis, rotulo: Luis}
  - {id: marta, rotulo: Marta}
flechas:
  - [ana, luis, coma]
  - [luis, marta, coma]
descripcion: Los nombres Ana, Luis y Marta en fila. Hay una coma entre Ana y Luis y otra entre Luis y Marta. No hay coma al principio ni al final.
```

## Definición precisa

La función **TEXTJOIN** (UNIRCADENAS en español) recibe:

1. el separador, que es lo que va entre dato y dato;
2. TRUE para saltarse las celdas vacías o FALSE para contarlas;
3. el rango.

La función **JOIN** es más corta: recibe solo el separador y el rango, y no se salta las celdas vacías.

## Ejemplo [1] · Unir tres nombres

Los nombres están de B2 a B4 en Clientes:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Clientes
  mostrar: A1:C6
  seleccionar: B2:B4
descripcion: La hoja Clientes del archivo Tienda, con el número (id), el nombre y el país de cada cliente. El 1 es Ana, de Mexico; el 2, Luis, de Mexico; el 3, Marta, de Spain; el 4, John, de USA, y el 5, Diego, sin país. El rango B2:B4 está seleccionado.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=TEXTJOIN(", ",TRUE,Clientes!B2:B4)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
Ana, Luis, Marta
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=TEXTJOIN(", ",TRUE,Clientes!B2:B4)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Ana, Luis, Marta', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra Ana, Luis, Marta y la barra de fórmulas, la fórmula con TEXTJOIN.
```

El separador es una coma y un espacio, juntos entre las mismas comillas.

## Comprueba

En C2:C6 de Clientes están los países: Mexico, Mexico, Spain, USA y una celda vacía. ¿Qué muestra `=TEXTJOIN(" / ",TRUE,Clientes!C2:C6)`?

### Respuesta

Muestra Mexico / Mexico / Spain / USA. TRUE se salta la celda vacía de Diego. Mexico sale dos veces, porque TEXTJOIN no quita repetidos.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=TEXTJOIN(" / ",TRUE,Clientes!C2:C6)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Mexico / Mexico / Spain / USA']
    - ['']
  pestana: Practica
  mostrar: A1:A2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula escrita en A1. La celda muestra Mexico / Mexico / Spain / USA.
```

## Error frecuente

Escribir FALSE cuando hay celdas vacías. Al final queda una coma suelta:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=TEXTJOIN(", ",FALSE,Clientes!C2:C6)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Mexico, Mexico, Spain, USA, ']
    - ['']
  pestana: Practica
  mostrar: A1:A2
  seleccionar: A1
descripcion: La hoja Practica con FALSE en el segundo argumento. A1 muestra Mexico, Mexico, Spain, USA y una coma más al final.
```

FALSE cuenta la celda vacía como un dato, y delante de ella va su coma. Cambia FALSE por TRUE.

## Para recordar

El separador va primero en la fórmula y solo por dentro en el resultado.

## Ejercicio

Quieres mandar por mensaje la lista de un picnic, así: Llevar: pan, queso, fruta. ¿Qué escribes en C2?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Picnic
  pestanas: [Cesta]
hoja:
  datos:
    - ['cosa', '', 'mensaje']
    - ['pan', '', '']
    - ['queso', '', '']
    - ['', '', '']
    - ['fruta', '', '']
  pestana: Cesta
  mostrar: A1:C5
  seleccionar: C2
descripcion: La hoja Cesta del archivo Picnic. En la columna cosa dice pan en A2, queso en A3 y fruta en A5. A4 está vacía. C2 está seleccionada y vacía.
```

### Solución

En C2, `="Llevar: "&TEXTJOIN(", ",TRUE,A2:A5)`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Picnic
  barra-de-formulas: '="Llevar: "&TEXTJOIN(", ",TRUE,A2:A5)'
  pestanas: [Cesta]
hoja:
  datos:
    - ['mensaje']
    - ['Llevar: pan, queso, fruta']
  pestana: Cesta
  mostrar: C1:C2
  seleccionar: C2
  desde: C1
descripcion: La columna C de la hoja Cesta. Debajo de mensaje, C2 dice Llevar con dos puntos y la lista pan, queso, fruta.
```

El signo & pone Llevar delante. Con TRUE, la celda A4 no deja una coma de más entre queso y fruta.
