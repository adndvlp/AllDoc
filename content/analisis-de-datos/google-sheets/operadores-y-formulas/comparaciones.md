---
titulo: Comparaciones
orden: 30
ensena: comparacion
terminos: [comparación, comparaciones, 'TRUE', 'FALSE', VERDADERO, FALSO]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno]
referencia: https://support.google.com/docs/answer/3093975?hl=es-419
busqueda: [Comparaciones, comprobar un umbral, mayor que, menor que, mayor o igual, distinto, verdadero o falso]
---

## Qué aprenderás

A hacerle a la hoja una pregunta de sí o no, como «¿este importe llega a 500?».

## Para qué sirve

La tienda regala el envío a partir de 500. Ese número es el umbral: desde ahí cambia el trato. Revisar los pedidos uno por uno cansa y confunde; la hoja contesta sola.

## Idea intuitiva

Una comparación es una pregunta que solo admite dos respuestas, sí o no. Google Sheets contesta TRUE (verdadero) si es que sí y FALSE (falso) si es que no.

```datos
tablas:
  - nombre: seis preguntas
    columnas: [signo, pregunta si es, da TRUE]
    filas:
      - ['=', igual, '3=3']
      - ['<>', distinto, '3<>4']
      - ['>', mayor, '5>4']
      - ['<', menor, '4<5']
      - ['>=', mayor o igual, '5>=5']
      - ['<=', menor o igual, '4<=5']
descripcion: Seis signos y un caso en que cada uno contesta TRUE. Igual, 3=3. Distinto, 3<>4. Mayor, 5>4. Menor, 4<5. Mayor o igual, 5>=5. Menor o igual, 4<=5.
```

## Definición precisa

Un operador de **comparación** mira los valores que tiene a los lados y devuelve `TRUE` o `FALSE`. En un archivo en español quizá veas VERDADERO y FALSO.

Los signos de dos teclas se escriben juntos y en ese orden: `<>`, `>=` y `<=`. La comparación se hace al final, cuando ya están hechas las cuentas: en `=5>3+1` primero se suma 3 + 1 y después se compara 5 con 4.

## Ejemplo [1] · Comprobar un umbral

¿El pedido 103 tiene el envío gratis? Está en la fila 4 de Ventas, y su importe es J4:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: I1:K4
  seleccionar: J4
descripcion: La hoja Ventas del archivo Tienda. En la fila 4, la del pedido 103, el importe J4 es 600.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=Ventas!J4>=500
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
TRUE
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=Ventas!J4>=500'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['TRUE', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra TRUE y la barra de fórmulas, =Ventas!J4>=500.
```

600 pasa de 500, y la respuesta es TRUE: el envío es gratis. Con 500 exactos también lo sería, porque >= acepta el mayor y el igual.

## Comprueba

J2 vale 200 y J4 vale 600. ¿Qué contestan `=Ventas!J2>=500` y `=Ventas!J4>600`?

### Respuesta

Las dos, FALSE. 200 no llega a 500. Y 600 no es mayor que 600: es igual.

## Error frecuente

Escribir el igual delante: `=Ventas!J4=>500`. La celda muestra `#ERROR!`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=Ventas!J4=>500'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['#ERROR!', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: 'La hoja Practica con los signos al revés. A1 muestra #ERROR! y la barra de fórmulas, =Ventas!J4=>500.'
```

Google Sheets no conoce el signo =>. Se escribe como se dice, «mayor o igual»: primero > y después =.

## Para recordar

El primer = abre la fórmula; otro más adelante pregunta si dos valores son iguales.

Antes de elegir el signo, decide qué pasa justo en el límite.

## Ejercicio

En un juego de la feria sube quien mide 120 cm o más. ¿Qué escribes en C2 para copiarlo hasta C4? ¿Qué muestra cada celda? Si en vez de ese signo usas >, ¿quién se queda sin subir?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Feria
  pestanas: [Juego]
hoja:
  datos:
    - ['nombre', 'estatura', '¿sube?']
    - ['Inés', 118, '']
    - ['Bruno', 120, '']
    - ['Carla', 135, '']
  pestana: Juego
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Juego del archivo Feria. Inés mide 118 cm; Bruno, 120, y Carla, 135. La columna ¿sube? está vacía.
```

### Solución

`=B2>=120`. C2 muestra FALSE; C3 y C4, TRUE. Con `=B2>120`, Bruno se queda sin subir: mide justo 120, y 120 no es mayor que 120.
