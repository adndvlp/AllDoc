---
titulo: SWITCH
orden: 60
busqueda: [CAMBIAR, SWITCH, etiquetas]
ensena: funcion-switch
terminos: [SWITCH, CAMBIAR]
referencia: https://support.microsoft.com/es-es/excel/functions/switch-function
---

## Qué aprenderás

A cambiar un código por una etiqueta y prever qué mostrar si falta el código.

## Para qué sirve

Los estados de Sales están en inglés. Necesitas presentar en español los pedidos cerrados y cancelados sin modificar los datos originales.

## Idea intuitiva

Imagina un pequeño diccionario. Buscas una palabra y lees lo escrito a su lado. Puedes reservar una respuesta para lo que falte.

```datos
tablas:
  - nombre: estados
    columnas: [texto de G, etiqueta]
    filas: [[completed, Cerrado], [cancelled, Cancelado], [otro estado, Otro]]
    resaltar: {filas: [3]}
descripcion: Completed se presenta como Cerrado y cancelled como Cancelado. La fila resaltada recoge cualquier otro estado.
```

## Definición precisa

SWITCH, llamada CAMBIAR en español, compara un valor con una lista de alternativas. Cada alternativa va seguida del resultado para esa coincidencia. Un argumento final sin pareja da el resultado por defecto.

## Ejemplo [1] · Traducir el estado de un pedido

1. Mira G2 en Sales. Contiene completed, que significa «completado».

2. En A251 de Scratch escribe primero la referencia dentro de SWITCH. A continuación empareja cada estado con su etiqueta. Deja «Otro» al final para los demás casos. Pulsa Entrar y vuelve a A251.

```excel probar
=SWITCH(Sales!G2,"completed","Cerrado","cancelled","Cancelado","Otro")
```

### Resultado

```text
Cerrado
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SWITCH(Sales!G2,"completed","Cerrado","cancelled","Cancelado","Otro")'
  pestanas:
    - Sales
    - SalesCopy
    - Customers
    - Products
    - Targets
    - Leads
    - Scratch
    - Jan
    - Feb
hoja:
  datos:
    - [Cerrado, '']
    - ['', '']
  desde: A251
  pestana: Scratch
  mostrar: A251:B252
  seleccionar: A251
descripcion: En Scratch, tras pulsar Entrar, A251 muestra Cerrado. Con A251 seleccionada, la barra de fórmulas muestra =SWITCH(Sales!G2,"completed","Cerrado","cancelled","Cancelado","Otro").
```

El contenido de G2 coincide con el primer texto de la lista. El resultado es Cerrado y la celda G2 sigue diciendo completed.

## Comprueba

¿Qué etiqueta recibe G8, donde se lee pending, es decir, «pendiente»?

### Respuesta

Otro. El texto pending no coincide con ninguna de las dos alternativas escritas.

## Error frecuente

Si omites «Otro» y buscas pending, Excel muestra `#N/A` porque no encuentra coincidencia. Añade una respuesta final cuando la lista no cubra todos los casos.

## Para recordar

Usa SWITCH para comparar un mismo dato con opciones concretas. Las franjas de importes se expresan mejor con comparaciones en IFS.

## Ejercicio

```datos
tablas:
  - nombre: canales de Sales
    columnas: [celda, canal, traducción]
    filas: [[H2, Online, Internet], [H3, Store, Tienda]]
descripcion: La columna de canal (channel) de Sales indica una venta por Internet en H2 y una en Tienda en H3.
```

En H3, Store significa tienda. Online indica venta por internet. ¿Cómo traducirías ambos canales y qué etiqueta aparecería al usar H3 como entrada?

### Solución

En Scratch, `=SWITCH(Sales!H3,"Store","Tienda","Online","Internet","Otro")` devuelve Tienda. La primera pareja reconoce Store y H3 conserva el texto original.
