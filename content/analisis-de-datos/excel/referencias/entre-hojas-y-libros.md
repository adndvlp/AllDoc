---
titulo: Entre hojas y libros
orden: 50
ensena: vinculo-de-libro
terminos: [vínculo de libro, vínculos de libro]
referencia: https://support.microsoft.com/es-es/office/crear-una-referencia-externa-v%C3%ADnculo-a-un-rango-de-celdas-de-otro-libro-c98d1803-dd75-4668-ac6a-d7cca2a9b95f
busqueda: [sheet reference, vínculo externo]
---

## Qué aprenderás

A usar en una fórmula la celda de otro archivo de Excel.

## Para qué sirve

Los datos de clientes podrían estar en otro archivo, clientes.xlsx, que mantiene otra persona. Copiarlos a mano cada semana es lento y se desactualiza.

## Idea intuitiva

Ya sabes leer otra hoja con `Customers!B2`. Un vínculo a otro libro añade delante el nombre del archivo.

```diagrama
tipo: flujo
nodos:
  - {id: otro, rotulo: clientes.xlsx · Hoja1 · B2 = Ana}
  - {id: formula, rotulo: '=[clientes.xlsx]Hoja1!$B$2'}
  - {id: vista, rotulo: ventas.xlsx muestra Ana}
flechas:
  - [otro, formula, lee]
  - [formula, vista, muestra]
descripcion: La fórmula =[clientes.xlsx]Hoja1!$B$2, escrita en ventas.xlsx, lee B2 de la hoja Hoja1 del archivo clientes.xlsx. ventas.xlsx muestra Ana.
```

## Definición precisa

Según la ayuda de Excel, un **vínculo de libro** lleva el nombre del archivo entre corchetes, la hoja, un signo de exclamación y la celda. Si el archivo está cerrado, Excel añade la carpeta, y la carpeta, el archivo y la hoja van juntos entre apóstrofos:

```excel
='C:\Datos\[clientes.xlsx]Hoja1'!$B$2
```

Un nombre de hoja con espacios también va entre apóstrofos.

## Ejemplo [1] · Leer un nombre

1. Empieza por otra hoja, que ya conoces. En Scratch, ve a A51 y escribe:

```excel probar
=Customers!B2
```

2. Crea un libro nuevo: haz clic en Archivo y elige un libro en blanco (Nuevo > Libro en blanco). En B2 de su hoja, Hoja1, escribe Ana y guárdalo como clientes.xlsx.
3. Vuelve a ventas.xlsx, ve a A52 de Scratch y escribe =. Pasa a la ventana de clientes.xlsx (Alt+Tab en Windows; menú Ventana en Mac), haz clic en B2 y pulsa Entrar.

### Resultado

```text
Ana
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=[clientes.xlsx]Hoja1!$B$2'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - [Ana, '']
    - [Ana, '']
  pestana: Scratch
  mostrar: A51:B52
  seleccionar: A52
descripcion: Excel en la hoja Scratch después de pulsar Entrar. A51 y A52 muestran Ana. A52 está seleccionada y la barra de fórmulas, resaltada, muestra =[clientes.xlsx]Hoja1!$B$2.
```

Las dos fórmulas leen B2, pero en archivos distintos. Al hacer clic en otro libro, Excel escribe la referencia con $.

## Comprueba

Con resumen.xlsx abierto, ¿cómo escribes una referencia a A1 de su hoja ventas enero?

### Respuesta

```excel
='[resumen.xlsx]ventas enero'!A1
```

La hoja lleva un espacio, así que el archivo y la hoja van juntos entre apóstrofos.

## Error frecuente

Abrir el libro y no habilitar los vínculos. Excel los considera un riesgo: actívalos tú con el botón de habilitar contenido, en la barra de mensajes de arriba de la hoja. Si no lo pulsas, Excel conserva los últimos valores y no los actualiza.

## Para recordar

El archivo va entre corchetes, antes de la hoja.

Con espacios o con el libro cerrado, apóstrofos.

## Ejercicio

Con productos.xlsx abierto, quieres la categoría de la celda C3 de su hoja Products. ¿Qué fórmula escribes?

### Solución

```excel
=[productos.xlsx]Products!C3
```

En el libro de práctica, `=Products!C3` muestra la categoría de ese producto.
