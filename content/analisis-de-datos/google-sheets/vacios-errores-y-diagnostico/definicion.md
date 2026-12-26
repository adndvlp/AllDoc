---
titulo: Vacíos, errores y diagnóstico
orden: 10
ensena: dato-faltante
terminos: [dato faltante, datos faltantes]
anticipa: [funcion-isblank]
referencia: https://support.google.com/docs/answer/3093290?hl=es-419
busqueda: ["Vacíos, errores y diagnóstico", detectar email faltante, dato faltante, celda sin dato, qué está mal en mi hoja]
---

## Qué aprenderás

A detectar con una fórmula si falta un dato, y a no confundir un hueco con una respuesta.

## Para qué sirve

La tienda va a mandar los recibos por correo. A Diego no le llegará el suyo, porque en su fila no hay dirección. Entre cinco clientes se ve a simple vista; entre cinco mil, no.

## Idea intuitiva

En un formulario de papel, alguien dejó en blanco el renglón del correo. Quizá no tiene. Quizá se le olvidó. El hueco no te dice cuál de las dos.

```datos
tablas:
  - nombre: el renglón del correo
    columnas: ['dice', 'tú sabes']
    filas:
      - ['ana@example.com', 'cuál es']
      - ['no tengo', 'que no hay']
      - ['(en blanco)', 'nada todavía']
descripcion: Tres formularios. Si el renglón tiene una dirección, sabes cuál es. Si dice no tengo, sabes que no hay. Si está en blanco, todavía no sabes nada.
```

## Definición precisa

Un **dato faltante** es una celda vacía donde debería haber un dato.

Es uno de los tres problemas que verás en este grupo. Los otros dos son un dato del tipo equivocado, como un número guardado como texto, y una fórmula que muestra un error. **Diagnosticar** es averiguar cuál de los tres tienes antes de cambiar nada.

Para los huecos se usa ISBLANK, que mira una celda y contesta TRUE si está vacía. Tiene su propia ficha más adelante; aquí basta con ver qué contesta.

## Ejemplo [1] · Detectar email faltante

La columna E de Clientes guarda los correos (email). La fila 6 es la de Diego:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Clientes
  mostrar: D1:E6
  seleccionar: E6
descripcion: La hoja Clientes del archivo Tienda. De E2 a E5 hay cuatro direcciones de correo; la última es la de John. E6, la de Diego, está seleccionada y vacía.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=ISBLANK(Clientes!E6)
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
  barra-de-formulas: '=ISBLANK(Clientes!E6)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['TRUE', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra TRUE y la barra de fórmulas, =ISBLANK(Clientes!E6).
```

E6 está vacía, y la respuesta es TRUE. Ya sabes que falta el correo. Lo que no sabes es por qué, y eso solo te lo puede decir Diego.

## Comprueba

E5 es el correo de John. ¿Qué contesta `=ISBLANK(Clientes!E5)`? ¿Quiere decir eso que la dirección es correcta?

### Respuesta

FALSE, porque la celda tiene algo escrito. Pero ISBLANK no lee lo que dice: una dirección mal escrita también daría FALSE.

## Error frecuente

Escribir «no tiene» sin haber preguntado. La hoja queda sin huecos, y Diego desaparece de la lista de pendientes:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Socios
  barra-de-formulas: "=ISBLANK(B3)"
  pestanas: [Correos]
hoja:
  datos:
    - ['socio', 'correo', '¿falta?']
    - ['Eva', 'eva@example.com', 'FALSE']
    - ['Diego', 'no tiene', 'FALSE']
  pestana: Correos
  mostrar: A1:C3
  seleccionar: C3
descripcion: La hoja Correos del archivo Socios. Eva tiene una dirección. En el correo de Diego dice no tiene, y la columna que pregunta si falta muestra FALSE en las dos filas.
```

Nadie volverá a preguntarle, aunque quizá sí tenga correo. Mientras no lo sepas, deja la celda vacía.

## Para recordar

Un hueco es una pregunta pendiente. Averigua la respuesta; no la inventes.

## Ejercicio

En un edificio anotas cuántos autos tiene cada familia. En C2 escribes `=ISBLANK(B2)` y la copias hasta C4. ¿Qué muestran las tres celdas? ¿A quién tienes que preguntar: a los Vega, a los Luna o a las dos familias?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Garaje
  pestanas: [Autos]
hoja:
  datos:
    - ['familia', 'autos', '¿falta?']
    - ['Rojas', 2, '']
    - ['Vega', '', '']
    - ['Luna', 0, '']
  pestana: Autos
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Autos del archivo Garaje. La familia Rojas tiene 2 autos. La celda de la familia Vega está vacía. La familia Luna tiene 0. La columna C está vacía.
```

### Solución

FALSE, TRUE y FALSE. Hay que preguntar solo a los Vega. Los Luna ya contestaron: su 0 dice que no tienen ninguno.
