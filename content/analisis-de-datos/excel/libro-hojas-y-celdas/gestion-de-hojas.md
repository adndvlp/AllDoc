---
titulo: Mover y copiar hojas
orden: 60
ensena: mover-o-copiar-hoja
terminos: [Mover o copiar, Crear una copia]
referencia: https://support.microsoft.com/es-es/excel/get-started/move-or-copy-worksheets-or-worksheet-data
busqueda: [duplicar hoja, mover pestaña, copiar hoja, cambiar nombre de hoja]
---

## Qué aprenderás

A copiar una hoja dentro del mismo libro y a cambiarla de lugar.

## Para qué sirve

Quieres probar cambios en Sales con una copia, para no perder los datos originales si te equivocas.

## Idea intuitiva

Copiar una hoja es como fotocopiar una página del cuaderno: tienes dos iguales y puedes rayar una sin tocar la otra. Mover es cambiar la página de sitio.

```diagrama
tipo: flujo
nodos:
  - {id: antes, rotulo: Sales}
  - {id: despues, rotulo: Sales y SalesCopy}
flechas:
  - [antes, despues, Mover o copiar con Crear una copia]
descripcion: Con Mover o copiar y la casilla Crear una copia, la hoja Sales queda igual y aparece una segunda hoja con los mismos datos.
```

## Definición precisa

Según la ayuda de Excel, Mover o copiar cambia una hoja de lugar dentro del libro. Si se marca Crear una copia, la duplica.

## Ejemplo [1] · Crear copia de trabajo

1. Haz clic con el botón derecho del ratón en la pestaña Sales y elige Mover o copiar (Move or Copy).
2. En el cuadro que se abre, elige Customers en la lista Antes de la hoja (Before sheet) y marca Crear una copia (Create a copy). Pulsa Aceptar (OK).

```interfaz
app: excel-mover-o-copiar
resaltar: [antes-de-la-hoja, crear-una-copia]
valores:
  antes-de-la-hoja: [Sales, Customers, Products, Targets, Leads, Scratch, (mover al final)]
  crear-una-copia: ☑ Crear una copia
elegir:
  antes-de-la-hoja: Customers
descripcion: El cuadro Mover o copiar. En la lista Antes de la hoja están las seis hojas y (mover al final), con Customers elegida; la casilla Crear una copia está marcada. Abajo, los botones Aceptar y Cancelar.
```

3. La copia aparece antes de Customers con un nombre provisional. Haz doble clic en su pestaña, escribe SalesCopy (copia de Sales) y pulsa Entrar.

```interfaz
app: excel
resaltar: pestanas
valores:
  barra-de-titulo: ventas.xlsx - Excel
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - [order_id]
    - [101]
    - [102]
    - [103]
  pestana: SalesCopy
  mostrar: A1:A4
  seleccionar: A1
descripcion: Excel con siete pestañas tras pulsar Entrar. SalesCopy está entre Sales y Customers, es la hoja visible y muestra los mismos pedidos que Sales.
```

### Resultado

SalesCopy aparece antes de Customers con los mismos 8 pedidos. Puedes cambiarla sin tocar Sales.

## Ejemplo [2] · Mover una pestaña

Arrastra la pestaña Scratch: mantén pulsado el botón del ratón mientras la mueves y suéltala antes de Sales.

```interfaz
app: excel
resaltar: pestanas
valores:
  barra-de-titulo: ventas.xlsx - Excel
  pestanas: [Scratch, Sales, SalesCopy, Customers, Products, Targets, Leads]
hoja:
  datos:
    - [""]
  pestana: Scratch
  mostrar: A1:A1
  seleccionar: A1
descripcion: Excel con Scratch como primera pestaña, antes de Sales. Siguen siendo siete hojas.
```

### Resultado

Scratch queda la primera. Moverla no la copia: siguen siendo siete hojas.

## Comprueba

En el libro original, de seis hojas, copias Customers con Crear una copia y después arrastras la copia al final. ¿Cuántas hojas quedan?

### Respuesta

Siete: la copia suma una hoja y moverla no suma ninguna.

## Error frecuente

Olvidar marcar Crear una copia. Sin esa marca, Mover o copiar solo cambia la hoja de lugar: no tienes copia y tus cambios caen sobre los datos originales.

## Para recordar

Con Crear una copia marcada, Excel duplica; sin la marca, solo cambia el orden.

Arrastrar una pestaña la cambia de sitio.

## Ejercicio

Este libro tiene tres hojas. Quieres empezar la de abril como copia de Marzo, al final. ¿Qué haces?

```interfaz
app: excel
resaltar: pestanas
valores:
  barra-de-titulo: meses.xlsx - Excel
  pestanas: [Enero, Febrero, Marzo]
descripcion: Excel con tres pestañas de hoja, Enero, Febrero y Marzo, y el botón más para añadir hojas.
```

### Solución

Clic con el botón derecho en Marzo y Mover o copiar. Elige (mover al final), marca Crear una copia y pulsa Aceptar. Después haz doble clic en la pestaña nueva, escribe Abril y pulsa Entrar.

```interfaz
app: excel
resaltar: pestanas
valores:
  barra-de-titulo: meses.xlsx - Excel
  pestanas: [Enero, Febrero, Marzo, Abril]
descripcion: Excel con cuatro pestañas de hoja, Enero, Febrero, Marzo y Abril. Abril es la última y es una copia de Marzo con otro nombre.
```
