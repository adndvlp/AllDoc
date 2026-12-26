---
titulo: REPLACE y SUBSTITUTE
orden: 70
ensena: funcion-replace
terminos: [REPLACE, REEMPLAZAR]
requiere: [analisis-de-datos/google-sheets/texto/substitute, analisis-de-datos/google-sheets/texto/left-right-mid]
referencia: https://support.google.com/docs/answer/3098247?hl=es-419
busqueda: [REPLACE y SUBSTITUTE, normalizar un separador, REEMPLAZAR, cambiar caracteres por su posición, ocultar parte de un teléfono]
---

## Qué aprenderás

A cambiar la parte de un texto que está en un lugar fijo.

## Para qué sirve

Vas a publicar los teléfonos de los ganadores de un sorteo y quieres tapar las primeras cifras. SUBSTITUTE necesita saber qué cifras son, y en cada teléfono son otras. Lo único que no cambia es el lugar.

## Idea intuitiva

Coses un parche en la rodilla de un pantalón. No importa el color de la tela que tapa: importa dónde va y cuánto mide. Aquí el parche tapa los caracteres 1 y 2:

```datos
tablas:
  - nombre: MX-123
    columnas: ['texto', '1', '2', '3', '4', '5', '6']
    filas:
      - ['antes', 'M', 'X', '-', '1', '2', '3']
      - ['luego', 'P', 'E', '-', '1', '2', '3']
    resaltar: {celdas: [[1, '1'], [1, '2'], [2, '1'], [2, '2']]}
descripcion: Antes, el texto es MX-123. Luego es PE-123. Los caracteres 1 y 2, que están resaltados, pasaron de MX a PE.
```

## Definición precisa

La función **REPLACE** (REEMPLAZAR en español) recibe cuatro argumentos:

1. el texto;
2. en qué carácter empieza el cambio, contando desde 1;
3. cuántos caracteres quita;
4. lo que pone en su lugar, que puede ser más largo o más corto.

SUBSTITUTE busca un texto. REPLACE va a un lugar.

## Ejemplo [1] · Normalizar un separador

El código MX-123 debe llevar un guion bajo en vez del guion. Puedes pedirlo de las dos maneras.

En Practica, escribe la primera fórmula en A1 y la segunda en A2, y pulsa Entrar después de cada una. Luego vuelve a hacer clic en A2.

```excel probar
=SUBSTITUTE("MX-123","-","_")
=REPLACE("MX-123",3,1,"_")
```

### Resultado

```text
MX_123
MX_123
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=REPLACE("MX-123",3,1,"_")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['MX_123', '']
    - ['MX_123', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica después de pulsar Entrar en las dos celdas y volver a A2. A1 y A2 muestran MX_123.
```

La primera cambia el guion, esté donde esté. La segunda cambia el tercer carácter, sea cual sea. Aquí coinciden, porque el tercero es el guion.

## Comprueba

¿Qué muestra `=REPLACE("MX123",3,0,"-")`?

### Respuesta

Muestra MX-123. El 0 dice que no quite ningún carácter, así que solo añade el guion en el tercer lugar.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=REPLACE("MX123",3,0,"-")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['MX-123', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula escrita en A1. La celda muestra MX-123.
```

## Error frecuente

Usar REPLACE con códigos de distinto largo. Copias la fórmula hacia abajo y el segundo código se estropea:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Aduana
  barra-de-formulas: '=REPLACE(A3,3,1,"_")'
  pestanas: [Bultos]
hoja:
  datos:
    - ['código', 'nuevo']
    - ['MX-123', 'MX_123']
    - ['PER-45', 'PE_-45']
  pestana: Bultos
  mostrar: A1:B3
  seleccionar: B3
descripcion: 'La hoja Bultos del archivo Aduana. MX-123 pasa a MX_123. PER-45 pasa a PE_-45: perdió la R y conserva el guion.'
```

En PER-45 el tercer carácter es la R. El guion es el cuarto. Cuando el lugar cambia de una fila a otra, usa `=SUBSTITUTE(A3,"-","_")`, que muestra PER_45.

## Para recordar

¿Sabes qué o sabes dónde? Eso decide la función.

## Ejercicio

En la lista de ganadores quieres ver seis asteriscos y solo las cuatro últimas cifras de cada teléfono. ¿Qué escribes en B2 para poder copiarlo hasta B3?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Sorteo
  pestanas: [Ganadores]
hoja:
  datos:
    - ['teléfono', 'publicar']
    - [5512345678, '']
    - [5587654321, '']
  pestana: Ganadores
  mostrar: A1:B3
  seleccionar: B2
descripcion: La hoja Ganadores del archivo Sorteo. En A2 dice 5512345678 y en A3, 5587654321. La columna publicar está vacía y B2, seleccionada.
```

### Solución

En B2, `=REPLACE(A2,1,6,"******")`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Sorteo
  barra-de-formulas: '=REPLACE(A2,1,6,"******")'
  pestanas: [Ganadores]
hoja:
  datos:
    - ['teléfono', 'publicar']
    - [5512345678, '******5678']
    - [5587654321, '******4321']
  pestana: Ganadores
  mostrar: A1:B3
  seleccionar: B2
descripcion: La hoja Ganadores con la fórmula copiada hasta B3. La columna publicar muestra seis asteriscos y 5678, y seis asteriscos y 4321.
```

El cambio empieza en el primer carácter y quita seis. Publica solo la columna B: la A sigue teniendo los números completos.
