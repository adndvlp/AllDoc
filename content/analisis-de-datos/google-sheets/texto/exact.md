---
titulo: EXACT
orden: 110
ensena: funcion-exact
terminos: [EXACT, IGUAL]
requiere: [analisis-de-datos/google-sheets/texto/definicion, analisis-de-datos/google-sheets/operadores-y-formulas/comparaciones, analisis-de-datos/google-sheets/funciones-logicas/if]
referencia: https://support.google.com/docs/answer/3094073?hl=es-419
busqueda: [EXACT, comparar códigos, IGUAL, distinguir mayúsculas de minúsculas, comparar dos textos letra por letra]
---

## Qué aprenderás

A comprobar si dos textos son idénticos, también en sus mayúsculas.

## Para qué sirve

Para el signo =, abc y ABC son lo mismo. Casi siempre conviene. Pero hay códigos en los que una mayúscula cambia todo, y ahí necesitas una comparación más estricta.

## Idea intuitiva

En el juego de las diferencias comparas dos dibujos. Si falta un solo botón de la camisa, ya no son iguales. EXACT juega así con los textos. El signo = perdona las mayúsculas:

```datos
tablas:
  - nombre: comparar
    columnas: ['textos', 'con =', 'EXACT']
    filas:
      - ['abc y abc', 'TRUE', 'TRUE']
      - ['abc y ABC', 'TRUE', 'FALSE']
      - ['abc y abd', 'FALSE', 'FALSE']
descripcion: Con abc y abc, los dos dicen TRUE. Con abc y ABC, el signo igual dice TRUE y EXACT, FALSE. Con abc y abd, los dos dicen FALSE.
```

## Definición precisa

La función **EXACT** (IGUAL en español) recibe dos textos. Devuelve TRUE si son iguales carácter por carácter, y FALSE si algo cambia: una mayúscula, un acento o un espacio.

## Ejemplo [1] · Comparar códigos

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=EXACT("abc","ABC")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
FALSE
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=EXACT("abc","ABC")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['FALSE', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra FALSE y la barra de fórmulas, =EXACT("abc","ABC").
```

Son las mismas letras, pero unas están en minúscula y las otras, en mayúscula. En la misma celda, `="abc"="ABC"` mostraría TRUE.

## Comprueba

¿Qué muestra `=EXACT("Ana","Ana ")`?

### Respuesta

Muestra FALSE. El segundo texto lleva un espacio después de la última letra, y ese espacio es un carácter más.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=EXACT("Ana","Ana ")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['FALSE', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula escrita en A1. La celda muestra FALSE.
```

## Error frecuente

Comparar con el signo = cuando las mayúsculas importan. El cupón es Feria26, y esta tienda solo acepta el que está escrito igual:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Cupones
  barra-de-formulas: '=A2=B2'
  pestanas: [Caja]
hoja:
  datos:
    - ['cupón', 'recibido', '¿vale?']
    - ['Feria26', 'FERIA26', 'TRUE']
    - ['Feria26', 'Feria26', 'TRUE']
  pestana: Caja
  mostrar: A1:C3
  seleccionar: C2
descripcion: La hoja Caja del archivo Cupones. En la fila 2, el cupón es Feria26 y el recibido, FERIA26. En la 3, los dos son Feria26. La columna vale dice TRUE en las dos filas.
```

C2 dice TRUE aunque FERIA26 no está escrito igual. Cambia la fórmula por `=EXACT(A2,B2)`: C2 pasa a FALSE y C3 sigue en TRUE.

## Para recordar

Usa = para nombres y EXACT para claves.

## Ejercicio

En un banco de semillas, b7k y B7K son lotes distintos. ¿Qué escribes en C2 para que diga bien o revisar, y poder copiarlo hasta C4? ¿Qué fila se escaparía si usas el signo =?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Semillas
  pestanas: [Lotes]
hoja:
  datos:
    - ['pedido', 'llegó', 'aviso']
    - ['b7k', 'b7k', '']
    - ['c2M', 'C2M', '']
    - ['d4p', 'd5p', '']
  pestana: Lotes
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Lotes del archivo Semillas. En la fila 2, el lote pedido es b7k y llegó b7k. En la 3, se pidió c2M y llegó C2M. En la 4, se pidió d4p y llegó d5p. La columna aviso está vacía.
```

### Solución

En C2, `=IF(EXACT(A2,B2),"bien","revisar")`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Semillas
  barra-de-formulas: '=IF(EXACT(A2,B2),"bien","revisar")'
  pestanas: [Lotes]
hoja:
  datos:
    - ['pedido', 'llegó', 'aviso']
    - ['b7k', 'b7k', 'bien']
    - ['c2M', 'C2M', 'revisar']
    - ['d4p', 'd5p', 'revisar']
  pestana: Lotes
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Lotes con la fórmula copiada hasta C4. La columna aviso dice bien, revisar y revisar.
```

Con el signo = se escaparía la fila 3, porque c2M y C2M solo se diferencian en una mayúscula. La fila 4 cambia una cifra, y eso lo ven las dos comparaciones.
