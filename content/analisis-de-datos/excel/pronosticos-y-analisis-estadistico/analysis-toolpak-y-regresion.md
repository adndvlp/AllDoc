---
titulo: Herramientas para análisis
orden: 50
busqueda: [Analysis ToolPak, herramientas análisis, regression, toolpak, complemento, Análisis de datos]
ensena: herramientas-para-analisis
terminos: [Herramientas para análisis, Analysis ToolPak]
anticipa: [solver, vba]
requiere: [analisis-de-datos/excel/pronosticos-y-analisis-estadistico/regresion]
referencia: https://support.microsoft.com/es-es/office/cargar-las-herramientas-para-an%C3%A1lisis-en-excel-6a63e598-cd6d-42e3-9317-6b40ba1a66b4
---

## Qué aprenderás

A sacar un informe estadístico completo rellenando un cuadro, sin escribir fórmulas.

## Para qué sirve

La pizzería quiere la pendiente, la intersección y el R² de sus pedidos. Con funciones son tres fórmulas. Si tu jefa pide después otras diez cifras, son diez más. Excel tiene una herramienta que las calcula todas de una vez, pero viene apagada.

## Idea intuitiva

Compras un taladro y en la caja hay una bolsa con más puntas. La bolsa es tuya desde el primer día. Solo tienes que abrirla una vez; después, cada trabajo consiste en elegir la punta y usarla.

```diagrama
tipo: flujo
nodos:
  - {id: activar, rotulo: Activar el complemento}
  - {id: elegir, rotulo: Elegir la herramienta}
  - {id: rangos, rotulo: Decir dónde están los datos}
  - {id: informe, rotulo: Leer el informe}
flechas:
  - [activar, elegir, una sola vez]
  - [elegir, rangos, Aceptar]
  - [rangos, informe, Aceptar]
descripcion: Cuatro pasos unidos por flechas. Activar el complemento, una sola vez. Elegir la herramienta. Decir dónde están los datos. Leer el informe.
```

## Definición precisa

Un complemento (add-in) es una pieza que añade comandos a Excel. **Herramientas para análisis** (Analysis ToolPak) es un complemento que ya viene con Excel para computadora. Trae 19 herramientas de estadística, entre ellas Regresión, Histograma y Media móvil, que es el promedio móvil.

Eliges una, dices en un cuadro dónde están los datos y Excel escribe un informe. El de Regresión contiene números, no fórmulas. Si cambias un dato, el informe no cambia: hay que volver a pedirlo.

## Ejemplo [1] · El informe de los pedidos

1. Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva escribe los cinco pedidos de la pizzería:

```hoja
datos: [[km, minutos], [1, 13], [2, 17], [3, 17], [4, 23], [5, 25]]
pestana: Hoja1
mostrar: A1:B6
seleccionar: A1
descripcion: Una hoja con dos columnas desde A1, km y minutos. 1 y 13, 2 y 17, 3 y 17, 4 y 23, 5 y 25.
```

2. Activa el complemento. Solo hace falta la primera vez. Sigue este camino, que empieza en la cinta. En Administrar elige Complementos de Excel (Excel Add-ins); suele venir puesto.

```datos
tablas:
  - nombre: qué pulsar, en orden
    columnas: [en español, en inglés, dónde]
    filas: [[Archivo, File, arriba], [Opciones, Options, abajo], [Complementos, Add-ins, izquierda], [Administrar, Manage, abajo], [Ir, Go, abajo]]
descripcion: Cinco pasos en orden. Archivo, File, arriba. Opciones, Options, abajo. Complementos, Add-ins, a la izquierda. Administrar, Manage, abajo. Ir, Go, abajo.
```

3. Se abre este cuadro. Marca el cuadrito de Herramientas para análisis y pulsa Aceptar (OK):

```interfaz
app: excel-complementos
resaltar: complementos
valores:
  complementos: [☑ Herramientas para análisis, ☐ Herramientas para análisis - VBA, ☐ Solver]
  botones: [Aceptar, Cancelar]
elegir: {botones: Aceptar}
descripcion: El cuadro Complementos, con la lista recortada. Está marcado Herramientas para análisis. Abajo está elegido Aceptar.
```

4. En la pestaña Datos (Data) de la cinta, pulsa Análisis de datos (Data Analysis). Elige Regresión (Regression) y pulsa Aceptar:

```interfaz
app: excel-analisis-de-datos
resaltar: funciones
valores:
  funciones: [Histograma, Media móvil, Regresión, Muestra]
  botones: [Aceptar, Cancelar]
elegir: {funciones: Regresión, botones: Aceptar}
descripcion: El cuadro Análisis de datos, con la lista recortada. Está elegida Regresión. Abajo está elegido Aceptar.
```

5. Rellena el cuadro:
   - En Rango Y de entrada (Input Y) escribe B1:B6. Son los minutos con su título, lo que quieres explicar.
   - En Rango X de entrada (Input X) escribe A1:A6. Son los kilómetros, aquello de lo que depende.
   - Marca Rótulos (Labels), porque la fila 1 lleva los títulos.
   - En las opciones de salida, deja elegida En una hoja nueva.

```interfaz
app: excel-regresion
resaltar: [rotulos, salida]
valores:
  rango-y: B1:B6
  rango-x: A1:A6
  rotulos: ☑ Rótulos
  salida: [○ Rango de salida, ◉ En una hoja nueva, ○ En un libro nuevo]
  botones: [Aceptar, Cancelar]
elegir: {botones: Aceptar}
descripcion: El cuadro Regresión, recortado. El rango Y de entrada es B1:B6 y el rango X, A1:A6. Está marcado Rótulos. En las opciones de salida está elegida En una hoja nueva. Abajo está elegido Aceptar.
```

6. Pulsa Aceptar.

### Resultado

Excel añade una hoja con el informe. Tiene muchas cifras. Busca estas cuatro. Las dos primeras están arriba y las otras dos, en la última tabla:

```datos
tablas:
  - nombre: Estadísticas de la regresión
    columnas: [dato, número]
    filas: [['…determinación R^2', 0.9375], [Observaciones, 5]]
  - nombre: última tabla
    columnas: [línea, Coeficientes]
    filas: [[Intercepción, 10], [km, 3]]
descripcion: Dos trozos del informe, con un nombre recortado. En Estadísticas de la regresión, el Coeficiente de determinación R^2 es 0.9375 y las Observaciones, 5. En la última tabla, la columna Coeficientes muestra 10 en Intercepción y 3 en km.
```

- Coeficiente de determinación R^2 (R Square) es el R².
- Observaciones (Observations) son las parejas de números, los cinco pedidos.
- Intercepción (Intercept) es la intersección, en la columna Coeficientes (Coefficients).
- km es el título que escribiste. Su coeficiente, 3, es la pendiente: minutos por kilómetro.

Es la misma regla que con las funciones: 10 + 3 × kilómetros.

## Comprueba

Te equivocaste en el último pedido: tardó 30 minutos, no 25. Corriges B6. Vas a la hoja del informe y sigue poniendo 3 en km. ¿Por qué? ¿Qué haces?

### Respuesta

El informe guarda los números de cuando lo pediste, y no tiene fórmulas que miren B6. Vuelve a la hoja de los pedidos y pide otra vez Regresión en Análisis de datos. En el informe nuevo, km vale 4.

## Error frecuente

Buscar Análisis de datos en la pestaña Datos, no verlo y pensar que tu Excel no lo tiene. Lo más probable es que falte activar el complemento. Repite los pasos 2 y 3. El comando aparece al final de la pestaña.

## Nota

En una Mac, el camino para activarlo es el menú Herramientas (Tools) y Complementos de Excel (Excel Add-ins).

## Para recordar

El informe trae mucho más de lo que necesitas. Decide antes qué números buscas y no te pierdas en el resto.

## Ejercicio

Una lavandería apunta cuántos kilos lava y cuántos minutos tarda. En la hoja de los pedidos, desde D1, escribe los títulos kilos y minutos y estas parejas: 1 y 10, 2 y 12, 3 y 16, 4 y 22. ¿Qué pones en los dos rangos? Pide el informe. Si el cuadro aún tiene los rangos del ejemplo, cámbialos. ¿Qué regla sale? ¿Cuánto tardarán 6 kilos?

Al acabar, borra las hojas nuevas, la de los datos y las de los informes: haz clic con el botón derecho en cada pestaña, elige eliminar (Delete) y confirma.

### Solución

En el rango Y, E1:E5, los minutos. En el rango X, D1:D5, los kilos. Marcas Rótulos, porque los rangos empiezan en los títulos.

El informe da 5 en Intercepción y 4 en kilos. La regla es 5 + 4 × kilos. Para 6 kilos: 5 + 4 × 6 = 29 minutos.
