---
titulo: LEN
orden: 30
ensena: funcion-len
terminos: [LEN, LARGO]
requiere: [analisis-de-datos/google-sheets/texto/definicion, analisis-de-datos/google-sheets/operadores-y-formulas/concatenacion-con]
referencia: https://support.google.com/docs/answer/3094081?hl=es-419
busqueda: [LEN, medir código, LARGO, contar letras, cuántos caracteres tiene, revisar números de teléfono]
---

## Qué aprenderás

A contar los caracteres de un texto.

## Para qué sirve

En una lista de teléfonos de diez cifras, uno tiene nueve. A simple vista no se nota. Si cuentas los caracteres de cada uno, el que está mal aparece enseguida.

## Idea intuitiva

En un crucigrama, cada letra ocupa un cuadro. Para saber lo larga que es una palabra, cuentas cuadros. Aquí también ocupan cuadro los guiones, las cifras y los espacios:

```datos
tablas:
  - nombre: MX-123
    columnas: ['1', '2', '3', '4', '5', '6']
    filas:
      - ['M', 'X', '-', '1', '2', '3']
descripcion: Los caracteres de MX-123, uno en cada cuadro. Los cuadros van numerados del 1 al 6.
```

## Definición precisa

La función **LEN** (LARGO en español) recibe un texto y devuelve cuántos caracteres tiene. Cuenta también los espacios, aunque estén al final y no se vean. De una celda vacía da 0.

## Ejemplo [1] · Medir código

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=LEN("MX-123")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
6
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=LEN("MX-123")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [6, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 6 y la barra de fórmulas, =LEN("MX-123").
```

Son dos letras, un guion y tres cifras. Las comillas no cuentan: solo dicen dónde empieza y dónde acaba el texto.

## Comprueba

Marta está en B4 de Clientes. ¿Qué muestra `=LEN(Clientes!B4&" Ruiz")`?

### Respuesta

Muestra 10. El signo & une los dos textos y queda Marta Ruiz: cinco letras, un espacio y cuatro letras.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=LEN(Clientes!B4&" Ruiz")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [10, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula escrita en A1. Une Marta, de la hoja Clientes, con Ruiz. La celda muestra 10.
```

## Error frecuente

Pensar que LEN se equivoca. En esta lista copiada de un correo, las dos claves parecen tener tres caracteres, pero B3 dice 4:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Casilleros
  barra-de-formulas: '=LEN(A3)'
  pestanas: [Claves]
hoja:
  datos:
    - ['clave', 'caracteres']
    - ['K12', 3]
    - ['K15 ', 4]
  pestana: Claves
  mostrar: A1:B3
  seleccionar: B3
descripcion: La hoja Claves del archivo Casilleros. En A2 dice K12 y en A3, K15. La columna caracteres muestra 3 y 4. En A3 hay un espacio después del 5.
```

Después de K15 hay un espacio. Haz doble clic en A3, pon el cursor al final, bórralo con la tecla de borrar (Retroceso, Backspace) y pulsa Entrar. B3 pasa a 3.

## Para recordar

Si el número no te cuadra, busca un espacio.

## Ejercicio

Los teléfonos de esta agenda deben tener diez cifras. ¿Qué escribes en B2 para que diga bien o revisar, y poder copiarlo hasta B4? ¿Cuál hay que revisar?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Agenda
  pestanas: [Teléfonos]
hoja:
  datos:
    - ['teléfono', 'aviso']
    - [5512345678, '']
    - [551234567, '']
    - [5587654321, '']
  pestana: Teléfonos
  mostrar: A1:B4
  seleccionar: B2
descripcion: La hoja Teléfonos del archivo Agenda. En A2 dice 5512345678; en A3, 551234567, y en A4, 5587654321. La columna aviso está vacía y B2, seleccionada.
```

### Solución

En B2, `=IF(LEN(A2)=10,"bien","revisar")`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Agenda
  barra-de-formulas: '=IF(LEN(A2)=10,"bien","revisar")'
  pestanas: [Teléfonos]
hoja:
  datos:
    - ['teléfono', 'aviso']
    - [5512345678, 'bien']
    - [551234567, 'revisar']
    - [5587654321, 'bien']
  pestana: Teléfonos
  mostrar: A1:B4
  seleccionar: B2
descripcion: La hoja Teléfonos con la fórmula copiada hasta B4. La columna aviso dice bien, revisar y bien.
```

LEN cuenta 10, 9 y 10 cifras. Al de A3 le falta una. LEN no sabe cuál: hay que preguntar el número.
