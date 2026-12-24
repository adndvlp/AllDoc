---
titulo: Listas desde rangos
orden: 20
busqueda: [dropdown dinámico, lista catálogo]
ensena: lista-desde-un-rango
terminos: [lista desde un rango, listas desde rangos]
requiere: [analisis-de-datos/excel/validacion-de-datos/definicion, analisis-de-datos/excel/referencias/rangos-con-nombre]
referencia: https://support.microsoft.com/es-es/excel/get-started/create-a-drop-down-list
---

## Qué aprenderás

A tomar las opciones de una lista de unas celdas, en lugar de escribirlas dentro de la regla.

## Para qué sirve

Hoy vendes tres productos y el mes que viene serán más. Si escribes sus códigos dentro de la regla, tendrás que abrirla y corregirla cada vez. Si la regla los lee de la hoja Products, basta con tener esa hoja al día.

## Idea intuitiva

En un restaurante, los camareros leen el menú del día en una pizarra. Cuando cambia un plato, se corrige la pizarra y no hay que avisar a cada camarero. Aquí la pizarra son unas celdas.

```diagrama
tipo: flujo
nodos:
  - {id: celdas, rotulo: Products!A2:A4}
  - {id: nombre, rotulo: ProductosID}
  - {id: lista, rotulo: 'P1, P2 y P3'}
flechas:
  - [celdas, nombre, se llaman]
  - [nombre, lista, da las opciones]
descripcion: Las celdas A2:A4 de la hoja Products reciben el nombre ProductosID, y ese nombre da las opciones de la lista, P1, P2 y P3.
```

## Definición precisa

Una **lista desde un rango** es una validación que lee sus opciones de unas celdas. En Origen (Source) escribes el signo = y después el rango, como `=Products!$A$2:$A$4`, o su nombre, que es más corto. Según la ayuda de Excel, si esas celdas forman parte de una tabla, como tProducts, las opciones se actualizan solas cuando agregas o quitas elementos.

## Ejemplo [1] · Elegir producto

1. En Products, selecciona A2:A4, los códigos de los tres productos (product_id), sin el encabezado.
2. Haz clic en el cuadro de nombres, a la izquierda de la barra de fórmulas. Escribe ProductosID y pulsa Entrar:

```interfaz
app: excel
resaltar: cuadro-de-nombres
valores:
  barra-de-titulo: ventas.xlsx - Excel
  cuadro-de-nombres: ProductosID
  barra-de-formulas: P1
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [product_id, product_name]
    - [P1, Mouse]
    - [P2, Monitor]
    - [P3, Cable]
  pestana: Products
  mostrar: A1:B4
  seleccionar: A2:A4
  tabla: A1:D4
descripcion: Excel en la hoja Products con A2:A4 seleccionadas, los códigos P1, P2 y P3. En el cuadro de nombres, resaltado, está escrito ProductosID.
```

3. En Scratch, haz clic en A1661. En la pestaña Datos (Data) de la cinta, pulsa Validación de datos (Data Validation).
4. En Permitir (Allow) elige Lista (List). En Origen escribe `=ProductosID`:

```interfaz
app: excel-validacion-de-datos
resaltar: origen
valores:
  pestanas: [Configuración, Mensaje de entrada, Mensaje de error]
  permitir: Lista
  casillas: [☑ Omitir blancos, ☑ Celda con lista desplegable]
  origen: =ProductosID
  botones: [Borrar todos, Aceptar, Cancelar]
elegir: {pestanas: Configuración, botones: Aceptar}
descripcion: El cuadro Validación de datos en la pestaña Configuración. Permitir dice Lista y Origen, resaltado, dice =ProductosID. El botón Aceptar está elegido.
```

El signo = le dice a Excel que busque ese nombre. Sin él, la lista tendría una sola opción, la palabra ProductosID.

5. Pulsa Aceptar (OK) y después el botón ▾ de A1661.

### Resultado

```interfaz
app: excel-lista-en-celda
resaltar: lista
valores:
  celda: ▾
  lista: [P1, P2, P3]
elegir: {lista: P2}
descripcion: La celda A1661 está vacía. Debajo está abierta su lista, resaltada, con las opciones P1, P2 y P3. El puntero señala P2, lista para elegirla.
```

La lista ofrece P1, P2 y P3, los valores de A2:A4. Elige P2 y quedará escrito en A1661.

El mes que viene, cuando escribas un producto nuevo justo debajo de P3, la tabla tProducts crecerá y la lista lo ofrecerá también.

Déjalo así para la pregunta siguiente. Cuando acabes, borra lo escrito en A1661 (con la tecla Supr), abre otra vez Validación de datos y pulsa Borrar todos (Clear All) y Aceptar. El nombre ProductosID puede quedarse.

## Comprueba

En Products cambias A4, que dice P3, por P9 (después lo desharás con Ctrl+Z). No tocas la regla. ¿Qué ofrece ahora la lista de A1661?

### Respuesta

Ofrece P1, P2 y P9. La regla no guarda los códigos, solo de qué celdas leerlos.

## Error frecuente

Incluir el encabezado. Si ProductosID abarca A1:A4, product_id sale como una opción más y cualquiera puede elegirlo. Empieza en la primera fila de datos.

## Nota

Cambiar las celdas de origen no corrige lo que ya se eligió. Si A1661 dijera P3 y el código pasara a P9, la celda seguiría con P3, y Excel no avisa.

## Para recordar

Guarda las opciones en un solo sitio y corrígelas ahí.

Si con el tiempo van a ser más, ponlas en una tabla.

## Ejercicio

En A1665 de Scratch quieres elegir un cliente por su código. Los códigos están en la hoja Customers:

```datos
tablas:
  - nombre: columna A de Customers
    columnas: [celda, valor]
    filas: [[A1, customer_id], [A2, C1], [A3, C2], [A4, C3], [A5, C4], [A6, C5]]
descripcion: La columna A de la hoja Customers. A1 tiene el encabezado customer_id, y de A2 a A6 están los códigos C1, C2, C3, C4 y C5.
```

Ponle tú un nombre al rango. ¿Qué celdas seleccionas, qué escribes en Origen y cuántas opciones salen?

### Solución

Seleccionas A2:A6 de Customers y les pones un nombre, por ejemplo ClientesID. Con A1665 seleccionada, completas así el cuadro:

```interfaz
app: excel-validacion-de-datos
resaltar: origen
valores:
  pestanas: [Configuración, Mensaje de entrada, Mensaje de error]
  permitir: Lista
  casillas: [☑ Omitir blancos, ☑ Celda con lista desplegable]
  origen: =ClientesID
  botones: [Borrar todos, Aceptar, Cancelar]
elegir: {pestanas: Configuración, botones: Aceptar}
descripcion: El cuadro Validación de datos. Permitir dice Lista y Origen, resaltado, dice =ClientesID. El botón Aceptar está elegido.
```

Salen cinco opciones, de C1 a C5. El encabezado quedó fuera.
