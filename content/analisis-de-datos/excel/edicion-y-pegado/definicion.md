---
titulo: Edición y pegado
orden: 10
ensena: copiar-y-pegar
terminos: [Pegar, Esc]
referencia: https://support.microsoft.com/es-es/office/mover-o-copiar-celdas-y-contenido-de-celdas-803d65eb-6a3e-4534-8c6f-ff12d1c4139e
busqueda: [editar, copiar, pegar, Ctrl+C, Ctrl+V]
---

## Qué aprenderás

A copiar una celda y pegarla en otro sitio.

## Para qué sirve

Quieres el número del primer pedido en Scratch, tu hoja de pruebas. Escribirlo a mano es lento y puedes equivocarte. Copiar lo lleva tal cual.

## Idea intuitiva

Copiar es como calcar: el original se queda donde está y te llevas un duplicado. Pegar es dejar ese duplicado donde eliges.

```diagrama
tipo: flujo
nodos:
  - {id: origen, rotulo: A2 de Sales · 101}
  - {id: marcada, rotulo: A2 con borde punteado}
  - {id: destino, rotulo: A1 de Scratch · 101}
flechas:
  - [origen, marcada, Copiar · Ctrl+C]
  - [marcada, destino, Pegar · Ctrl+V]
descripcion: Copias A2 de Sales, que guarda 101, y queda rodeada por un borde punteado. Pegas en A1 de Scratch y aparece 101.
```

## Definición precisa

Según la ayuda de Excel, **Copiar** (Copy) marca las celdas elegidas con un borde punteado que se mueve. **Pegar** (Paste) escribe la copia con su contenido y su formato. Un rango se pega con su esquina de arriba a la izquierda en la celda seleccionada. Una sola celda copiada se pega en cada celda del rango que selecciones.

## Ejemplo [1] · Copiar un valor

1. En Sales, haz clic en A2, que guarda 101.
2. Pulsa el atajo Ctrl+C.
3. Haz clic en la pestaña Scratch, luego en A1, y pulsa Ctrl+V.

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '101'
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['101', '']
    - ['', '']
  pestana: Scratch
  mostrar: A1:B2
  seleccionar: A1
descripcion: Excel en la hoja Scratch después de pegar. A1, seleccionada, muestra 101.
```

### Resultado

A1 de Scratch muestra 101 y A2 de Sales sigue igual. El borde punteado sigue en Sales: puedes pegar otra vez. Pulsa la tecla Esc para quitarlo.

## Comprueba

I2 de Sales se ve $200.00 por su formato de número. La copias y la pegas en B1 de Scratch. ¿Qué se ve en B1 y qué muestra la barra de fórmulas al hacer clic en B1?

### Respuesta

B1 se ve $200.00 y la barra de fórmulas muestra 200: llegaron el valor y el formato, y el formato solo cambia cómo se ve.

## Error frecuente

Pegar sobre celdas con datos. Pegar no pregunta: escribe encima y lo que había desaparece. Si te pasa, pulsa Ctrl+Z (Deshacer, Undo) en seguida.

## Para recordar

Ctrl+C copia; Ctrl+V pega a partir de la celda seleccionada.

Lo pegado llega con su valor y su formato.

Pegar escribe encima sin avisar.

## Ejercicio

Quieres en Scratch los nombres de los tres primeros clientes, que están en B2:B4 de Customers. ¿Copias y pegas tres veces?

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: Ana
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', name]
    - ['', Ana]
    - ['', Luis]
    - ['', Marta]
  pestana: Customers
  mostrar: B1:B4
  seleccionar: B2:B4
descripcion: Excel en la hoja Customers. La columna name muestra Ana, Luis y Marta en B2:B4, seleccionadas; la barra de fórmulas muestra Ana, la primera.
```

### Solución

No. Selecciona B2:B4: arrastra de B2 a B4 con el botón izquierdo del ratón pulsado, o escribe B2:B4 en el cuadro de nombres. Pulsa Ctrl+C, haz clic en A3 de Scratch y pulsa Ctrl+V. Los tres nombres quedan en A3:A5.
