---
titulo: Pegado especial
orden: 20
ensena: pegado-especial
terminos: [Pegado especial]
referencia: https://support.microsoft.com/es-es/office/pegar-opciones-8ea795b0-87cd-46af-9b59-ed4d8b1669ad
busqueda: [paste special, pegar valores, pegar formatos, pegar sin formato]
---

## Qué aprenderás

A pegar solo una parte de lo copiado: el valor o el formato.

## Para qué sirve

I2 de Sales se ve $200.00. Quieres solo el número, 200, para darle otro formato en Scratch. Pegar normal llevaría también el formato Moneda.

## Idea intuitiva

Una celda guarda dos cosas por separado: lo que vale y cómo se ve. Pegado especial te deja elegir cuál llevarte.

```datos
tablas:
  - nombre: I2 de Sales
    columnas: [valor, formato, se ve]
    filas: [['200', Moneda, $200.00]]
  - nombre: C1 de Scratch
    columnas: [valor, formato, se ve]
    filas: [['200', General, '200']]
    resaltar: {columnas: [formato]}
operacion: Pegado especial · Valores
descripcion: I2 guarda 200 con formato Moneda y se ve $200.00. C1 estaba vacía, con formato General. Tras pegar con Valores, guarda 200, conserva General, resaltado, y se ve 200.
```

## Definición precisa

Según la ayuda de Excel, **Pegado especial** (Paste Special) elige qué parte de lo copiado se pega. Valores (Values) pega solo el contenido, y la celda de destino conserva su formato. Formatos (Formats) pega solo el formato de celda.

## Ejemplo [1] · Pegar solo el valor

1. En Sales, haz clic en I2 y pulsa Ctrl+C.
2. En Scratch, haz clic en C1, una celda vacía.
3. En Inicio, pulsa la flecha ▾ de Pegar. En Excel, esa lista muestra iconos y su nombre aparece al pasar el ratón; la maqueta escribe los nombres. Elige el último, Pegado especial, que abre un cuadro con todas las opciones.

```interfaz
app: excel-menu
resaltar: [boton, lista]
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: Pegar ▾
  lista: [Pegar, Valores, Formatos, …, Pegado especial…]
elegir:
  cinta: Inicio
  lista: Pegado especial…
descripcion: La pestaña Inicio elegida. Debajo, el botón Pegar con su lista abierta, con el nombre de cada icono; al final, Pegado especial está elegido.
```

4. En la lista Pegar del cuadro, elige Valores y pulsa Aceptar.

```interfaz
app: excel-pegado-especial
resaltar: pegar
valores:
  pegar: [Todo, Fórmulas, Valores, Formatos, Comentarios y notas, Validación, …]
elegir:
  pegar: Valores
descripcion: El cuadro Pegado especial. La lista Pegar muestra Todo, Fórmulas, Valores, Formatos y más opciones; Valores está elegido. Debajo, una casilla sin marcar y los botones Aceptar y Cancelar.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '200'
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', '', '200', '']
    - ['', '', '', '']
  pestana: Scratch
  mostrar: C1:D2
  seleccionar: C1
descripcion: Excel en la hoja Scratch. C1, seleccionada, muestra 200 sin el signo $.
```

C1 muestra 200, sin $: llegó el valor y C1 conserva su formato General.

## Comprueba

Escribe 50 en D1 de Scratch. Copias I2 otra vez y la pegas en D1 con Formatos. ¿Qué se ve en D1?

### Respuesta

$50.00: llega el formato Moneda y D1 conserva su valor, 50.

## Error frecuente

Esperar que Valores conserve el aspecto. Valores no lleva el formato: en una celda vacía, un importe en Moneda llega sin $ y un 25% llega como 0.25.

## Para recordar

Pegado especial elige qué parte se pega.

Valores no lleva el formato; Formatos no lleva el valor.

## Ejercicio

En E1:E3 de Scratch escribes 10, 20 y 30, sin formato. Quieres que se vean en Moneda, como I2 de Sales, sin cambiar sus números. ¿Qué copias y cómo pegas?

### Solución

Copia I2, selecciona E1:E3 y elige Pegado especial > Formatos. Copiaste una sola celda, así que su formato llega a las tres: se ven $10.00, $20.00 y $30.00.
