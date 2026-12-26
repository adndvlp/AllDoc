---
titulo: LEFT y RIGHT
orden: 15
ensena: funcion-left
terminos: [LEFT, RIGHT, IZQUIERDA, DERECHA]
requiere: [analisis-de-datos/google-sheets/texto/definicion]
referencia: https://support.google.com/docs/answer/3094079?hl=es-419
busqueda: [LEFT, RIGHT, IZQUIERDA, DERECHA, primeras letras, últimas cifras, sacar el principio o el final de un texto]
---

## Qué aprenderás

A tomar los primeros o los últimos caracteres de un texto.

## Para qué sirve

El banco te enseña solo las cuatro últimas cifras de tu tarjeta. A veces basta un extremo: las tres primeras letras de un mes o el final de un código.

## Idea intuitiva

En una tira de papel dice MX-123. Tapas una parte con la mano y lees lo que asoma. La tira sigue entera:

```datos
tablas:
  - nombre: MX-123
    columnas: ['tapas', 'lees']
    filas:
      - ['el final', 'MX']
      - ['el principio', '123']
descripcion: La tira dice MX-123. Si tapas el final, lees MX. Si tapas el principio, lees 123.
```

## Definición precisa

Las dos funciones reciben el texto y cuántos caracteres quieres:

- **LEFT** (IZQUIERDA en español) da los primeros;
- **RIGHT** (DERECHA) da los últimos, en su orden normal.

Si no dices cuántos, dan uno. Lo que sale es siempre un texto, aunque solo tenga cifras.

## Ejemplo [pais-y-final] · Abreviar el país y leer el final del correo

Los países están en la columna C de Clientes y los correos, en la E:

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
  seleccionar: C2
descripcion: Las tres primeras filas de las columnas C, D y E de la hoja Clientes del archivo Tienda, con el país, la fecha de alta y el correo. La fila 2 dice Mexico y ana@example.com, y la 3, Mexico y luis@example.com. C2 está seleccionada.
```

En Practica, escribe la primera fórmula en A1 y la segunda en A2, y pulsa Entrar después de cada una. Luego vuelve a hacer clic en A2.

```excel probar
=LEFT(Clientes!C2,3)
=RIGHT(Clientes!E2,4)
```

### Resultado

```text
Mex
.com
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=RIGHT(Clientes!E2,4)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Mex', '']
    - ['.com', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica después de pulsar Entrar en las dos celdas y volver a A2. A1 muestra Mex y A2, .com.
```

De Mexico salen las tres primeras letras. De ana@example.com salen los cuatro últimos caracteres: el punto y las tres letras.

## Comprueba

En un boleto dice Asiento 14C. ¿Qué fórmula da solo 14C?

### Respuesta

`=RIGHT("Asiento 14C",3)`. Son los tres últimos caracteres.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=RIGHT("Asiento 14C",3)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['14C', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula escrita en A1. La celda muestra 14C.
```

## Error frecuente

Sumar las cifras que salen de RIGHT. Cada caja lleva sus kilos al final del código, y el total da 0:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Cosecha
  barra-de-formulas: '=SUM(B2:B3)'
  pestanas: [Kilos]
hoja:
  datos:
    - ['caja', 'kilos']
    - ['A-12', '12']
    - ['B-30', '30']
    - ['total', 0]
  pestana: Kilos
  mostrar: A1:B4
  seleccionar: B4
  texto: [B2, B3]
descripcion: La hoja Kilos del archivo Cosecha. Las cajas son A-12 y B-30. En la columna kilos, RIGHT sacó 12 y 30, que están a la izquierda de su celda. El total, en B4, muestra 0.
```

El 12 y el 30 son textos, y SUM no los cuenta. En B2 escribe `=RIGHT(A2,2)*1` y cópiala a B3. Multiplicar por 1 no cambia la cantidad, pero la convierte en número. El total pasa a 42.

## Para recordar

Se cuenta siempre desde una orilla.

## Ejercicio

En las entradas de un estadio, la letra es la puerta y lo demás es el asiento. ¿Qué escribes en B2 para ver solo la puerta y copiarlo hasta B4? ¿Por qué `=RIGHT(A2,2)` no sirve para sacar todos los asientos?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Estadio
  pestanas: [Entradas]
hoja:
  datos:
    - ['entrada', 'puerta']
    - ['B12', '']
    - ['B7', '']
    - ['C31', '']
  pestana: Entradas
  mostrar: A1:B4
  seleccionar: B2
descripcion: La hoja Entradas del archivo Estadio. Las entradas son B12, B7 y C31. La columna puerta está vacía y B2, seleccionada.
```

### Solución

En B2, `=LEFT(A2,1)`. También vale `=LEFT(A2)`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Estadio
  barra-de-formulas: '=LEFT(A2,1)'
  pestanas: [Entradas]
hoja:
  datos:
    - ['entrada', 'puerta']
    - ['B12', 'B']
    - ['B7', 'B']
    - ['C31', 'C']
  pestana: Entradas
  mostrar: A1:B4
  seleccionar: B2
descripcion: La hoja Entradas con la fórmula copiada hasta B4. La columna puerta muestra B, B y C.
```

El asiento no siempre tiene dos cifras. En la entrada B7, los dos últimos caracteres son B7, con la puerta incluida.
