---
titulo: Cascada
orden: 80
busqueda: [waterfall, bridge]
ensena: grafico-de-cascada
terminos: [gráfico de cascada, gráficos de cascada, Establecer como total]
requiere: [analisis-de-datos/excel/graficos/definicion, analisis-de-datos/excel/graficos/barras-y-columnas]
referencia: https://support.microsoft.com/es-es/office/crear-un-gr%C3%A1fico-de-cascada-8de1ece4-ff21-4d37-acd7-546f5527f185
---

## Qué aprenderás

A explicar paso a paso cómo un número se convirtió en otro.

## Para qué sirve

En enero vendiste 500 y en febrero, 700. Te preguntan de dónde salen los 200 de más. La verdad tiene dos partes: internet subió mucho y la tienda bajó. Dos columnas, una por mes, no lo cuentan.

## Idea intuitiva

Una hucha empieza con 10 monedas. Metes 5 y sacas 3. Al abrirla hay 12. Cada movimiento sale desde donde te dejó el anterior, como los peldaños de una escalera.

```grafica
tipo: cascada
titulo: Monedas de la hucha
pasos: [[Al empezar, 10, total], [Metes, 5], [Sacas, -3], [Al acabar, 12, total]]
etiquetas: true
descripcion: Cuatro columnas. La primera va de 0 a 10. La segunda flota de 10 a 15. La tercera baja de 15 a 12. La cuarta va de 0 a 12.
```

## Definición precisa

Un **gráfico de cascada** (waterfall chart) tiene dos clases de columnas:

- Las de los totales, que salen del cero: el número del principio y el del final.
- Las de los cambios, que flotan. Cada una empieza a la altura donde acabó la anterior. Sube si el cambio es positivo y baja si es negativo.

Excel les da colores distintos: uno para lo que sube, otro para lo que baja y otro para los totales.

## Ejemplo [1] · De enero a febrero

1. Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva, escribe esta tabla. Sale de los pedidos completados de la hoja de ventas (Sales): en febrero, internet vendió 400 más que en enero y la tienda, 200 menos.

```hoja
datos: [[paso, importe], [Enero, 500], [Internet, 400], [Tienda, -200], [Febrero, 700]]
pestana: Hoja1
mostrar: A1:B5
seleccionar: A1
descripcion: Una hoja con dos columnas desde A1, paso e importe. Enero 500, Internet 400, Tienda −200 y Febrero 700.
```

2. Haz clic en A1. En la pestaña Insertar (Insert), pulsa Gráficos recomendados (Recommended Charts) y, en el cuadro, Todos los gráficos (All Charts). A la izquierda elige Cascada (Waterfall) y pulsa Aceptar (OK).

```interfaz
app: excel-insertar-grafico
resaltar: [tipos, subtipo]
valores:
  pestanas-del-cuadro: [Gráficos recomendados, Todos los gráficos]
  tipos: [Columna, Línea, Histograma, Cajas y bigotes, Cascada]
  subtipo: Cascada
  botones: [Aceptar, Cancelar]
elegir: {pestanas-del-cuadro: Todos los gráficos, tipos: Cascada, botones: Aceptar}
descripcion: El cuadro Insertar gráfico, con la lista de tipos recortada. Está elegido Cascada, también como subtipo. Abajo está elegido Aceptar.
```

3. Excel no sabe qué filas son totales. En el gráfico, haz clic en la columna Febrero: se seleccionan las cuatro. Vuelve a hacer clic en ella y queda seleccionada sola.
4. Haz clic en ella con el botón derecho y elige Establecer como total (Set as Total):

```interfaz
app: excel-menu-contextual
resaltar: menu
valores:
  elemento: la columna Febrero
  menu: [Agregar etiquetas de datos, Establecer como total, Dar formato a punto de datos…]
elegir: {menu: Establecer como total}
descripcion: El menú que se abre con el botón derecho en la columna Febrero, recortado. Está elegido Establecer como total.
```

5. Haz lo mismo con la columna Enero, para que tenga el color de los totales. Antes de elegir la opción, comprueba que solo está seleccionada ella.

### Resultado

```grafica
tipo: cascada
titulo: Título del gráfico
pasos: [[Enero, 500, total], [Internet, 400], [Tienda, -200], [Febrero, 700, total]]
etiquetas: true
descripcion: Cuatro columnas. Enero va de 0 a 500. Internet flota de 500 a 900. Tienda baja de 900 a 700. Febrero va de 0 a 700.
```

- Internet sube desde 500 hasta 900.
- Tienda baja desde 900 hasta 700.
- Febrero sale del cero y llega a 700, el número que escribiste. Queda a la misma altura que el último peldaño, así que la tabla está bien: 500 + 400 − 200 = 700.

## Comprueba

Una cascada empieza en 80. Después tiene un cambio de −30 y otro de +10. ¿Entre qué alturas flota la columna de +10? ¿Qué total debe salir?

### Respuesta

Entre 50 y 60. El primer cambio baja de 80 a 50, y el segundo empieza ahí y sube 10. El total es 60.

## Error frecuente

No marcar la última fila como total. Excel la trata como otro cambio y la suma encima:

```grafica
tipo: cascada
titulo: Título del gráfico
pasos: [[Enero, 500, total], [Internet, 400], [Tienda, -200], [Febrero, 700]]
etiquetas: true
descripcion: Las tres primeras columnas son iguales. Febrero ahora flota de 700 a 1400, como si se hubieran vendido 700 más.
```

Febrero flota desde 700 y acaba en 1400, el doble de lo que se vendió. Si la última columna no toca el cero, falta Establecer como total.

## Para recordar

Este dibujo explica una diferencia. Si no hay un antes y un después, no lo necesitas.

## Ejercicio

Tenías 300 en la cuenta. Entraron 900 de sueldo, pagaste 400 de alquiler y 250 de comida. ¿Qué filas y qué números escribes para hacer la cascada? ¿Cuáles marcas como total?

Pruébalo en la hoja nueva: escribe la tabla desde D1 y haz clic en D1 antes de insertar el gráfico.

Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma.

### Solución

Cinco filas: Inicio 300, Sueldo 900, Alquiler −400, Comida −250 y Final 550. El final se calcula: 300 + 900 − 400 − 250 = 550. Se marcan como total Inicio y Final.

```grafica
tipo: cascada
titulo: La cuenta este mes
pasos: [[Inicio, 300, total], [Sueldo, 900], [Alquiler, -400], [Comida, -250], [Final, 550, total]]
etiquetas: true
descripcion: Cinco columnas. Inicio va de 0 a 300. Sueldo sube hasta 1200. Alquiler baja a 800. Comida baja a 550. Final va de 0 a 550.
```
