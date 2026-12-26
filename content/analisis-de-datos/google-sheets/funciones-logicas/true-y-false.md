---
titulo: TRUE y FALSE
orden: 60
ensena: valor-logico
terminos: [valor lógico, valores lógicos, booleano, booleanos]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno, analisis-de-datos/google-sheets/funciones-logicas/if, analisis-de-datos/google-sheets/funciones-logicas/not]
referencia: https://support.google.com/docs/answer/3093307?hl=es-419
busqueda: [TRUE y FALSE, invertir un booleano, booleano, valor lógico, VERDADERO, FALSO, guardar un sí o un no]
---

## Qué aprenderás

A guardar un sí o un no en una celda y usarlo sin compararlo con nada.

## Para qué sirve

Llevas una lista de tareas y anotas cuáles están hechas. Un día escribes «sí», otro «hecho» y otro «lista». Tú lo entiendes, pero ninguna fórmula sabe que las tres palabras dicen lo mismo.

## Idea intuitiva

En un examen de verdadero o falso no escribes una frase ni haces una cuenta: marcas una de dos opciones. TRUE y FALSE son esas dos marcas. Para la hoja no son ni un texto ni un número.

```datos
tablas:
  - nombre: tres celdas, tres tipos
    columnas: [escribes, la hoja guarda]
    filas:
      - ['200', un número]
      - [papel, un texto]
      - ['TRUE', una respuesta]
descripcion: Tres celdas. Si escribes 200, la hoja guarda un número. Si escribes papel, un texto. Si escribes TRUE, una respuesta.
```

## Definición precisa

TRUE y FALSE son un tipo de dato aparte: los **valores lógicos**, también llamados **booleanos**. Hay tres maneras de obtenerlos:

- escribirlos en una celda, sin comillas;
- hacer una pregunta, como `=5>4`;
- usar las funciones `TRUE()` y `FALSE()`, con los paréntesis vacíos porque no necesitan argumentos.

Las tres dan lo mismo. La última se usa poco, pero la verás en hojas de otras personas.

## Ejemplo [1] · Invertir un booleano

Compruébalo con NOT, que cambia un valor lógico por el contrario:

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=NOT(TRUE())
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
  barra-de-formulas: '=NOT(TRUE())'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['FALSE', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra FALSE y la barra de fórmulas, =NOT(TRUE()).
```

`TRUE()` entrega un TRUE, y NOT devuelve FALSE. Con `=NOT(TRUE)`, sin los paréntesis vacíos, sale lo mismo.

## Ejemplo [tareas] · Usar un TRUE guardado en una celda

Hazlo en Papelería, el archivo que creaste en «Autorrelleno».

1. Agrega una hoja y llámala Tareas. Escribe esta tabla empezando en A1:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: [Tareas]
hoja:
  datos:
    - ['tarea', 'hecha', 'estado']
    - ['contar lápices', 'TRUE', '']
    - ['pedir papel', 'FALSE', '']
    - ['barrer', 'TRUE', '']
  pestana: Tareas
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Tareas del archivo Papelería. Contar lápices y barrer tienen TRUE en la columna hecha; pedir papel tiene FALSE. La columna C, estado, está vacía y C2 está seleccionada.
```

2. En C2 escribe esta fórmula y pulsa Entrar:

```excel
=IF(B2,"lista","falta")
```

3. Vuelve a hacer clic en C2 y arrastra la marca azul de su esquina hasta C4.

### Resultado

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=IF(B2,\"lista\",\"falta\")"
  pestanas: [Tareas]
hoja:
  datos:
    - ['tarea', 'hecha', 'estado']
    - ['contar lápices', 'TRUE', 'lista']
    - ['pedir papel', 'FALSE', 'falta']
    - ['barrer', 'TRUE', 'lista']
  pestana: Tareas
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Tareas después de arrastrar la fórmula hasta C4. Contar lápices dice lista; pedir papel, falta, y barrer, lista. La barra de fórmulas muestra la fórmula de C2.
```

En el lugar de la pregunta está solo B2. No falta nada: B2 ya guarda la respuesta. Escribir `B2=TRUE` daría lo mismo, con más teclas.

## Comprueba

Imagina, sin tocar la hoja, que en C3 está `=IF(NOT(B3),"falta","lista")`. ¿Qué mostraría?

### Respuesta

Lo mismo que ahora: falta. B3 guarda FALSE, NOT lo cambia a TRUE, e IF toma el primer texto. Los dos textos también cambiaron de lugar, y un cambio deshace el otro.

## Error frecuente

Poner comillas a TRUE. Las tres tareas dicen falta, también las que están hechas:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=IF(B2=\"TRUE\",\"lista\",\"falta\")"
  pestanas: [Tareas]
hoja:
  datos:
    - ['tarea', 'hecha', 'estado']
    - ['contar lápices', 'TRUE', 'falta']
    - ['pedir papel', 'FALSE', 'falta']
    - ['barrer', 'TRUE', 'falta']
  pestana: Tareas
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Tareas con TRUE entre comillas en la fórmula. Las tres celdas de la columna C dicen falta.
```

`"TRUE"` es una palabra de cuatro letras. B2 guarda un valor lógico, y para la hoja una palabra y un valor lógico nunca son iguales. Quita la comparación y deja solo B2.

## Para recordar

Si la celda ya contesta, no le preguntes otra vez.

## Ejercicio

Los vecinos de un edificio dicen si irán a la asamblea. ¿Qué escribes en B7 para contar los que irán? ¿Y en C2 para que diga «llamar» en los que no irán y «ok» en los demás, y copiarlo hasta C5? ¿Qué muestran?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Asamblea
  pestanas: [Vecinos]
hoja:
  datos:
    - ['vecino', 'irá', '¿ok o llamar?']
    - ['Eva', 'TRUE', '']
    - ['Raúl', 'FALSE', '']
    - ['Nora', 'TRUE', '']
    - ['Iván', 'TRUE', '']
    - ['', '', '']
    - ['irán', '', '']
  pestana: Vecinos
  mostrar: A1:C7
  seleccionar: B7
descripcion: La hoja Vecinos del archivo Asamblea. Eva, Nora e Iván tienen TRUE en la columna irá. Raúl tiene FALSE. La columna C, cuyo título pregunta si ok o llamar, y B7, junto a irán, están vacías.
```

### Solución

En B7, `=COUNTIF(B2:B5,TRUE)`, que da 3. TRUE va sin comillas, porque es un valor lógico. En C2, `=IF(B2,"ok","llamar")`: ok, llamar, ok y ok.
