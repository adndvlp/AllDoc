---
titulo: Texto
orden: 10
ensena: funcion-de-texto
terminos: [función de texto, funciones de texto, carácter, caracteres]
anticipa: [funcion-upper]
requiere: [analisis-de-datos/google-sheets/tipos-y-formatos/numeros-y-texto, analisis-de-datos/google-sheets/operadores-y-formulas/funciones-y-argumentos]
referencia: https://support.google.com/docs/answer/3094219?hl=es-419
busqueda: [Texto, normalizar nombre, funciones de texto, qué es un carácter, corregir nombres con una fórmula]
---

## Qué aprenderás

Qué hace una función de texto y qué es un carácter.

## Para qué sirve

Muchos datos no son números: nombres, códigos, correos, direcciones. Cada persona los escribe a su manera, y arreglarlos a mano uno por uno cansa. Una fórmula arregla la lista entera.

## Idea intuitiva

Pones una hoja en una fotocopiadora y eliges ampliar. Sale una copia con las letras más grandes, y tu hoja sigue como estaba. Una función de texto trabaja igual: recibe un texto y entrega otro.

```diagrama
tipo: flujo
nodos:
  - {id: entra, rotulo: ana}
  - {id: funcion, rotulo: función de texto}
  - {id: sale, rotulo: ANA}
flechas:
  - [entra, funcion, el texto de la celda]
  - [funcion, sale, el texto cambiado]
descripcion: El texto ana, en minúsculas, entra en una función de texto. Sale ANA, en mayúsculas. El texto que entró no cambia.
```

## Definición precisa

Una **función de texto** recibe un texto y devuelve otro, o un número que dice algo de él. El texto puede estar en una celda o escrito entre comillas en la fórmula. La celda de origen no cambia.

Un **carácter** es cada signo que forma un texto: una letra, una cifra, un punto, un guion o un espacio. P1 tiene dos caracteres.

## Ejemplo [1] · Normalizar nombre

En una etiqueta quieres el nombre de Ana en mayúsculas. Está en B2 de Clientes:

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
  seleccionar: B2
descripcion: La hoja Clientes del archivo Tienda, con el número (id), el nombre y el país de cada cliente. El 1 es Ana, de Mexico; el 2, Luis, de Mexico; el 3, Marta, de Spain; el 4, John, de USA, y el 5, Diego, sin país. B2, Ana, está seleccionada.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=UPPER(Clientes!B2)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
ANA
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=UPPER(Clientes!B2)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['ANA', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra ANA y la barra de fórmulas, =UPPER(Clientes!B2).
```

UPPER (MAYUSC en español) recibió Ana y devolvió ANA. En Clientes, B2 sigue diciendo Ana.

## Comprueba

¿Cuántos caracteres tiene el texto Mesa 12?

### Respuesta

Tiene siete: cuatro letras, un espacio y dos cifras.

```datos
tablas:
  - nombre: Mesa 12
    columnas: ['1', '2', '3', '4', '5', '6', '7']
    filas:
      - ['M', 'e', 's', 'a', ' ', '1', '2']
    resaltar: {celdas: [[1, '5']]}
descripcion: Los siete caracteres de Mesa 12, numerados del 1 al 7. El quinto, resaltado, es el espacio.
```

## Error frecuente

Borrar la columna original al ver que la nueva ya está bien. Los nombres corregidos desaparecen también:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Coro
  barra-de-formulas: '=UPPER(A2)'
  pestanas: [Voces]
hoja:
  datos:
    - ['nombre', 'etiqueta']
    - ['', '']
    - ['', '']
  pestana: Voces
  mostrar: A1:B3
  seleccionar: B2
descripcion: La hoja Voces del archivo Coro. La columna nombre está vacía. En B2 sigue la fórmula =UPPER(A2), pero la celda se ve vacía, igual que B3.
```

B2 no guarda ANA: guarda una fórmula que lee A2. Si A2 se queda vacía, no hay nada que pasar a mayúsculas. Abre el menú Editar (Edit), deshaz el borrado (Deshacer, Undo) y conserva las dos columnas.

## Para recordar

La lista original y la corregida viven en columnas distintas.

## Ejercicio

Un guardia anotó en minúsculas las placas de los autos que entran. El registro oficial las lleva en mayúsculas. ¿Qué escribes en B2 para poder copiarlo hasta B3? ¿Qué pasa con las cifras?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Portería
  pestanas: [Placas]
hoja:
  datos:
    - ['placa', 'registro']
    - ['kbd42', '']
    - ['lmp07', '']
  pestana: Placas
  mostrar: A1:B3
  seleccionar: B2
descripcion: La hoja Placas del archivo Portería. En A2 dice kbd42 y en A3, lmp07. La columna registro está vacía y B2, seleccionada.
```

### Solución

En B2, `=UPPER(A2)`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Portería
  barra-de-formulas: '=UPPER(A2)'
  pestanas: [Placas]
hoja:
  datos:
    - ['placa', 'registro']
    - ['kbd42', 'KBD42']
    - ['lmp07', 'LMP07']
  pestana: Placas
  mostrar: A1:B3
  seleccionar: B2
descripcion: La hoja Placas con la fórmula copiada hasta B3. La columna registro muestra KBD42 y LMP07.
```

Las cifras salen iguales, porque un número no tiene mayúscula ni minúscula. También se conserva el 0 de LMP07.
