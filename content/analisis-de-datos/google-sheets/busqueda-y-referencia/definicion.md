---
titulo: Búsqueda y referencia
orden: 10
ensena: busqueda-en-tabla
terminos: [clave de búsqueda, claves de búsqueda, búsqueda en una tabla]
anticipa: [funcion-xlookup]
requiere: [analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/isnumber-e-istext]
referencia: https://support.google.com/docs/answer/12405947?hl=es-419
busqueda: [Búsqueda y referencia, buscar nombre por id, traer un dato de otra tabla, cruzar dos tablas, clave de búsqueda]
---

## Qué aprenderás

A traer un dato de otra tabla a partir de un código.

## Para qué sirve

El pedido 102 lo hizo el cliente 2. La hoja Ventas no dice cómo se llama; su nombre está en la hoja Clientes. Con ocho pedidos puedes ir a mirarlo. Con ocho mil, no.

## Idea intuitiva

En el guardarropa de un teatro dejas tu abrigo y te dan una ficha con un número. Al salir muestras la ficha, buscan ese número y te traen lo que cuelga de ahí.

```datos
tablas:
  - nombre: el guardarropa
    columnas: ['ficha', 'abrigo']
    filas:
      - ['1', 'azul']
      - ['2', 'gris']
      - ['3', 'negro']
    resaltar: {filas: [2]}
descripcion: Tres fichas del guardarropa. La 1 guarda un abrigo azul; la 2, resaltada, uno gris, y la 3, uno negro.
```

## Definición precisa

Una **búsqueda en una tabla** encuentra una fila y lee otro dato de esa misma fila.

La **clave de búsqueda** es el dato con el que encuentras la fila: aquí, el número del cliente. Una buena clave no se repite. Si dos clientes tuvieran el número 2, no habría forma de saber cuál de los dos es.

En esta ficha la búsqueda la hace la función XLOOKUP. Las siguientes enseñan otras y dicen cuándo te conviene cada una.

## Ejemplo [1] · Buscar nombre por ID

En la hoja Clientes, la columna A guarda el número de cada cliente (id) y la B, su nombre:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Clientes
  mostrar: A1:C6
  seleccionar: A3
descripcion: La hoja Clientes del archivo Tienda, con el número (id), el nombre y el país de cada cliente. El 1 es Ana, de Mexico; el 2, Luis, de Mexico; el 3, Marta, de Spain; el 4, John, de USA, y el 5, Diego, sin país. A3, el cliente 2, está seleccionada.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=XLOOKUP(2,Clientes!A2:A6,Clientes!B2:B6,"No existe")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
Luis
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=XLOOKUP(2,Clientes!A2:A6,Clientes!B2:B6,"No existe")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Luis', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra Luis y la barra de fórmulas, la fórmula con XLOOKUP.
```

Léela por partes:

- `2` es la clave.
- `Clientes!A2:A6` es donde se busca.
- `Clientes!B2:B6` es de donde sale la respuesta.
- `"No existe"` es lo que se muestra si la clave no aparece.

## Comprueba

Ahora quieres el país del cliente 4. ¿Qué dos partes de la fórmula cambias, y qué muestra?

### Respuesta

La clave, que pasa a ser `4`, y el lugar de la respuesta, que pasa a ser `Clientes!C2:C6`. Muestra USA.

## Error frecuente

Escribir entre comillas una clave que en la tabla es un número. El cliente 2 existe, y aun así A1 dice que no:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=XLOOKUP("2",Clientes!A2:A6,Clientes!B2:B6,"No existe")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['No existe', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la clave 2 escrita entre comillas. A1 muestra No existe.
```

Entre comillas, el 2 es un texto, y en la columna A hay números. Para la búsqueda son distintos. Quita las comillas. Si la clave está en una celda, averigua con ISNUMBER si es un número o un texto.

## Para recordar

La clave encuentra la fila; tú eliges qué leer de ella.

## Ejercicio

A una veterinaria llega un perro perdido. Su chip dice 58. ¿Qué escribes en E2 para saber quién es su dueño, y qué muestra? ¿Por qué el nombre del perro no sería una buena clave?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Veterinaria
  pestanas: [Mascotas]
hoja:
  datos:
    - ['chip', 'mascota', 'dueño', '', 'avisar a']
    - [41, 'Luna', 'Eva', '', '']
    - [58, 'Toby', 'Raúl', '', '']
    - [63, 'Nala', 'Nora', '', '']
  pestana: Mascotas
  mostrar: A1:E4
  seleccionar: E2
descripcion: La hoja Mascotas del archivo Veterinaria. El chip 41 es de Luna, cuya dueña es Eva; el 58, de Toby, y su dueño es Raúl; el 63, de Nala, y su dueña es Nora. E2 está seleccionada y vacía.
```

### Solución

En E2, `=XLOOKUP(58,A2:A4,C2:C4,"No existe")` muestra Raúl.

El nombre se puede repetir: dos perros pueden llamarse Toby. Cada chip tiene un número distinto.
