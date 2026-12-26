---
titulo: LEFT RIGHT MID
orden: 20
ensena: funcion-mid
terminos: [MID, EXTRAE]
requiere: [analisis-de-datos/google-sheets/texto/left-y-right]
referencia: https://support.google.com/docs/answer/3094129?hl=es-419
busqueda: [LEFT RIGHT MID, extraer partes de un código, MID, EXTRAE, sacar el centro de un texto, separar las partes de un código]
---

## Qué aprenderás

A tomar caracteres que están en medio de un texto.

## Para qué sirve

Muchos códigos llevan varias partes seguidas: el país, el número, la talla. LEFT y RIGHT empiezan siempre por un extremo. La parte de en medio necesita otra función.

## Idea intuitiva

Para recortar un video dices en qué segundo empieza el trozo y cuántos segundos dura. Con un texto es igual. En MX-123-A, el número empieza en el carácter 4 y dura 3:

```datos
tablas:
  - nombre: MX-123-A
    columnas: ['1', '2', '3', '4', '5', '6', '7', '8']
    filas:
      - ['M', 'X', '-', '1', '2', '3', '-', 'A']
    resaltar: {celdas: [[1, '4'], [1, '5'], [1, '6']]}
descripcion: Los ocho caracteres de MX-123-A, numerados del 1 al 8. Los caracteres 4, 5 y 6, que forman 123, están resaltados.
```

## Definición precisa

La función **MID** (EXTRAE en español) recibe tres argumentos:

1. el texto;
2. en qué carácter empieza el trozo, contando desde 1;
3. cuántos caracteres toma.

Si el texto se acaba antes, da los que queden.

## Ejemplo [1] · Extraer partes de un código

El código MX-123-A guarda el país, el número y la talla. Cada función saca una parte.

En Practica, escribe la primera fórmula en A1, la segunda en A2 y la tercera en A3, y pulsa Entrar después de cada una. Luego vuelve a hacer clic en A2.

```excel probar
=LEFT("MX-123-A",2)
=MID("MX-123-A",4,3)
=RIGHT("MX-123-A",1)
```

### Resultado

```text
MX
123
A
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=MID("MX-123-A",4,3)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['MX', '']
    - ['123', '']
    - ['A', '']
  pestana: Practica
  mostrar: A1:B3
  seleccionar: A2
  texto: [A2]
descripcion: La hoja Practica después de pulsar Entrar en las tres celdas y volver a A2. A1 muestra MX; A2, 123, y A3, A.
```

MID salta los tres primeros caracteres, que son MX y el guion, y toma los tres siguientes.

## Comprueba

Un recibo trae la fecha como texto: 2026-08-01. ¿Qué fórmula da solo el mes, 08?

### Respuesta

`=MID("2026-08-01",6,2)`. El año y su guion ocupan cinco caracteres, así que el mes empieza en el 6.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=MID("2026-08-01",6,2)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['08', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula escrita en A1. La celda muestra 08.
```

## Error frecuente

Escribir al final dónde termina el trozo, en vez de cuántos caracteres tiene. Quieres 123, que va del carácter 4 al 6:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=MID("MX-123-A",4,6)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['123-A', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con =MID("MX-123-A",4,6). A1 muestra 123-A, dos caracteres de más.
```

MID leyó «empieza en el 4 y toma seis». Solo quedaban cinco, y los dio todos. Cambia el 6 por un 3.

## Para recordar

Primero dónde, después cuántos.

## Ejercicio

En una bodega, cada ubicación lleva la zona, el pasillo y el estante. ¿Qué escribes en B2 para ver solo el pasillo y copiarlo hasta B3? ¿Por qué muestra 04 y no 4?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Bodega
  pestanas: [Estantes]
hoja:
  datos:
    - ['ubicación', 'pasillo']
    - ['N-04-17', '']
    - ['S-12-03', '']
  pestana: Estantes
  mostrar: A1:B3
  seleccionar: B2
descripcion: La hoja Estantes del archivo Bodega. En A2 dice N-04-17 y en A3, S-12-03. La columna pasillo está vacía y B2, seleccionada.
```

### Solución

En B2, `=MID(A2,3,2)`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Bodega
  barra-de-formulas: '=MID(A2,3,2)'
  pestanas: [Estantes]
hoja:
  datos:
    - ['ubicación', 'pasillo']
    - ['N-04-17', '04']
    - ['S-12-03', '12']
  pestana: Estantes
  mostrar: A1:B3
  seleccionar: B2
  texto: [B3]
descripcion: La hoja Estantes con la fórmula copiada hasta B3. La columna pasillo muestra 04 y 12.
```

La zona y su guion ocupan dos caracteres, y el pasillo empieza en el tercero. Sale 04 porque es un texto, y un texto conserva sus ceros.
