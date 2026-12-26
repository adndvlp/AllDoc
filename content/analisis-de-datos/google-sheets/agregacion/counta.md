---
titulo: COUNTA
orden: 50
ensena: funcion-counta
terminos: [COUNTA, CONTARA]
referencia: https://support.google.com/docs/answer/3093991?hl=es-419
busqueda: [COUNTA, contar nombres registrados, CONTARA, contar textos, celdas con datos]
---

## Qué aprenderás

A contar cuántas celdas de un rango tienen algo escrito, sea lo que sea.

## Para qué sirve

Quieres saber cuántos clientes hay en Clientes. Sus nombres son textos, así que COUNT contesta 0.

## Idea intuitiva

COUNTA cuenta las sillas ocupadas, sin mirar quién está sentado. En la columna C de Clientes hay cuatro sillas ocupadas y una libre, la de Diego:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Clientes
  mostrar: B1:C6
  seleccionar: C2:C6
descripcion: La hoja Clientes del archivo Tienda, con los países seleccionados, de C2 a C6. Ana y Luis tienen Mexico; Marta, Spain, y John, USA. La celda de Diego, C6, está vacía.
```

## Definición precisa

La función **COUNTA** (CONTARA en español) dice cuántas celdas de un rango no están vacías. Da igual si guardan un número, un texto o una fecha.

Un valor repetido cuenta cada vez que aparece.

## Ejemplo [1] · Contar nombres registrados

Los nombres están en la columna B de Clientes, de B2 a B6.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=COUNTA(Clientes!B2:B6)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
5
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=COUNTA(Clientes!B2:B6)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['5', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 5 y la barra de fórmulas, =COUNTA(Clientes!B2:B6).
```

Las cinco celdas tienen un nombre: hay cinco clientes. El rango empieza en B2 a propósito, porque el título de B1 también contaría.

## Comprueba

¿Qué da `=COUNTA(Clientes!C2:C6)`, con los países del primer dibujo?

### Respuesta

Da 4. Mexico cuenta dos veces, una por Ana y otra por Luis. La celda de Diego no cuenta.

## Error frecuente

Creer que una celda está vacía porque no se ve nada. Raúl no ha confirmado, pero COUNTA dice que son 3:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Reunión
  barra-de-formulas: "=COUNTA(B2:B4)"
  pestanas: [Lista]
hoja:
  datos:
    - ['persona', 'confirma']
    - ['Eva', 'sí']
    - ['Raúl', ' ']
    - ['Nora', 'sí']
    - ['confirmados', 3]
  pestana: Lista
  mostrar: A1:B5
  seleccionar: B5
descripcion: La hoja Lista del archivo Reunión. Eva y Nora confirman con un sí. La celda de Raúl, B3, no muestra nada, pero contiene un espacio. B5 contiene =COUNTA(B2:B4) y muestra 3.
```

B3 contiene un espacio, y un espacio es un texto. Puede llegar así con una lista copiada de otro programa. Haz clic en B3, pulsa la tecla que borra hacia la izquierda (Retroceso, Backspace) y B5 mostrará 2.

## Para recordar

La A del final te puede recordar «algo»: cuenta toda celda que tenga algo.

Contar no es revisar. Un dato mal escrito también ocupa su silla.

## Ejercicio

Cada persona anota qué traerá a la comida. ¿Qué escribes en B7, solo con COUNTA y un signo, para saber cuántas no han decidido? ¿Cuántas son?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Comida
  pestanas: [Reparto]
hoja:
  datos:
    - ['persona', 'trae']
    - ['Eva', 'pan']
    - ['Raúl', '']
    - ['Nora', 'ensalada']
    - ['Iván', 'postre']
    - ['Sara', '']
    - ['sin decidir', '']
  pestana: Reparto
  mostrar: A1:B7
  seleccionar: B7
descripcion: La hoja Reparto del archivo Comida. Eva trae pan; Nora, ensalada, e Iván, postre. Las celdas de Raúl y Sara están vacías, y B7, la de cuántas personas no han decidido, también.
```

### Solución

`=COUNTA(A2:A6)-COUNTA(B2:B6)`, que da 2. Hay 5 personas y 3 ya escribieron algo: faltan Raúl y Sara.
