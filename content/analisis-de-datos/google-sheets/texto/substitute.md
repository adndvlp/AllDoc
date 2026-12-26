---
titulo: SUBSTITUTE
orden: 65
ensena: funcion-substitute
terminos: [SUBSTITUTE, SUSTITUIR]
requiere: [analisis-de-datos/google-sheets/texto/definicion, analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/texto-vacio]
referencia: https://support.google.com/docs/answer/3094215?hl=es-419
busqueda: [SUBSTITUTE, SUSTITUIR, cambiar una palabra por otra, quitar los espacios de un teléfono, quitar guiones]
---

## Qué aprenderás

A cambiar un trozo de un texto por otro cada vez que aparece.

## Para qué sirve

Unos teléfonos llegaron con espacios, otros con guiones y otros con todo junto. Para compararlos tienen que estar escritos igual.

## Idea intuitiva

Hiciste una torre con bloques de juguete y ya no quieres los rojos. Sacas cada bloque rojo y pones uno azul en su lugar, esté donde esté. Aquí los bloques rojos son los guiones:

```datos
tablas:
  - nombre: la torre
    columnas: ['momento', 'texto']
    filas:
      - ['antes', '1-2-3']
      - ['después', '1/2/3']
descripcion: 'Antes, el texto es 1-2-3. Después es 1/2/3: cada guion se cambió por una barra.'
```

## Definición precisa

La función **SUBSTITUTE** (SUSTITUIR en español) recibe:

1. el texto;
2. lo que quieres quitar;
3. lo que pones en su lugar;
4. si quieres, cuál de las veces cambiar: 1 para la primera, 2 para la segunda.

Sin el cuarto argumento las cambia todas. Distingue mayúsculas de minúsculas.

## Ejemplo [telefono-sin-espacios] · Quitar los espacios de un teléfono

Un cliente escribió su teléfono así: 55 1234 5678. Lo quieres sin espacios.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=SUBSTITUTE("55 1234 5678"," ","")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
5512345678
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=SUBSTITUTE("55 1234 5678"," ","")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['5512345678', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
  texto: [A1]
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 5512345678 y la barra de fórmulas, la fórmula con SUBSTITUTE.
```

El segundo argumento, `" "`, es un espacio: lo que se quita. El tercero, `""`, está vacío, así que no queda nada en su lugar.

## Comprueba

¿Qué muestra `=SUBSTITUTE("1-2-3","-","/",2)`?

### Respuesta

Muestra 1-2/3. El 2 del final pide cambiar solo el segundo guion.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=SUBSTITUTE("1-2-3","-","/",2)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['1-2/3', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula escrita en A1. La celda muestra 1-2/3.
```

## Error frecuente

Cambiar un texto que también forma parte de otro. El producto P1 pasa a llamarse P9, y P10 no debía cambiar:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=SUBSTITUTE("P1, P10","P1","P9")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['P9, P90', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con =SUBSTITUTE("P1, P10","P1","P9"). A1 muestra P9, P90.
```

P10 empieza por P1, y SUBSTITUTE cambia ese trozo también. Busca algo que solo tenga el primero, como P1 con su coma: `=SUBSTITUTE("P1, P10","P1,","P9,")` muestra P9, P10.

## Para recordar

No mira palabras enteras, mira trozos.

## Ejercicio

En una academia, los salones del piso 2 se mudan al piso 3 con el mismo número. ¿Qué escribes en B2 para cambiar solo el piso y poder copiarlo hasta B3? ¿Qué saldría en B2 si cambias "2" por "3"?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Academia
  pestanas: [Salones]
hoja:
  datos:
    - ['antes', 'ahora']
    - ['Salón 2, piso 2', '']
    - ['Salón 5, piso 2', '']
  pestana: Salones
  mostrar: A1:B3
  seleccionar: B2
descripcion: La hoja Salones del archivo Academia. En A2 dice Salón 2, piso 2, y en A3, Salón 5, piso 2. La columna ahora está vacía y B2, seleccionada.
```

### Solución

En B2, `=SUBSTITUTE(A2,"piso 2","piso 3")`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Academia
  barra-de-formulas: '=SUBSTITUTE(A2,"piso 2","piso 3")'
  pestanas: [Salones]
hoja:
  datos:
    - ['antes', 'ahora']
    - ['Salón 2, piso 2', 'Salón 2, piso 3']
    - ['Salón 5, piso 2', 'Salón 5, piso 3']
  pestana: Salones
  mostrar: A1:B3
  seleccionar: B2
descripcion: La hoja Salones con la fórmula copiada hasta B3. B2 dice Salón 2, piso 3, y B3, Salón 5, piso 3.
```

Si cambias "2" por "3", B2 diría Salón 3, piso 3: cambia también el número del salón.
