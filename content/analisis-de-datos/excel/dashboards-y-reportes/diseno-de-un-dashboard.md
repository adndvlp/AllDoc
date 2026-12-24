---
titulo: Diseño de un dashboard
orden: 35
busqueda: [dashboard layout, diseño, gridlines, mover gráfico, tamaño de letra]
ensena: diseno-de-dashboard
terminos: [diseño de un dashboard, líneas de cuadrícula, Líneas de cuadrícula]
requiere: [analisis-de-datos/excel/dashboards-y-reportes/tarjetas-kpi-y-metas, analisis-de-datos/excel/graficos/definicion]
referencia: https://learn.microsoft.com/es-es/power-bi/create-reports/service-dashboards-design-tips
---

## Qué aprenderás

A ordenar un dashboard para que se entienda en unos segundos.

## Para qué sirve

Tu hoja Tablero ya muestra cuatro cifras: 1200, 6, 200 y 700. Alguien la mira y pregunta: ¿se vendió 1200 o 700? Las dos son ciertas: una junta dos meses y la otra es solo de febrero. Pero están en la misma fila y son del mismo tamaño, así que hay que leer todos los letreros para saberlo.

## Idea intuitiva

En la portada de un periódico, la noticia más importante va arriba y con letras enormes. Debajo hay una foto que la acompaña. Los detalles están en las páginas de dentro.

```diagrama
tipo: contenedor
nodos:
  - {id: portada, rotulo: Portada}
  - {id: titular, rotulo: 'Arriba, enorme: el titular', dentro: portada}
  - {id: foto, rotulo: 'En medio: la foto', dentro: portada}
  - {id: avisos, rotulo: 'Abajo: «más en la página 4»', dentro: portada}
descripcion: La portada de un periódico, de arriba abajo. Primero el titular, enorme. En medio, la foto. Abajo, avisos que mandan a las páginas de dentro.
```

Quien solo la mira cinco segundos se lleva lo principal.

## Definición precisa

El **diseño de un dashboard** es decidir qué entra en la hoja, dónde va y de qué tamaño. Estas reglas sirven casi siempre:

- Todo cabe en una pantalla, sin tener que bajar.
- Lo más importante va arriba a la izquierda, por donde se empieza a leer. El detalle va debajo.
- Las cifras principales son pocas y van en grande.
- Todas las piezas cuentan el mismo periodo. Si una cuenta otro, su título lo dice.
- Cada título dice qué se cuenta.

## Ejemplo [1] · Ordenar la hoja Tablero

1. En tablero.xlsx, haz clic en la pestaña Tablero. Selecciona E4:E7, la tarjeta de febrero, y pulsa la tecla de suprimir (Supr). Las demás tarjetas juntan enero y febrero, y lo de cada mes lo va a contar un gráfico.
2. En A1 cambia el título por Ventas completadas. En A2 escribe el periodo: Enero y febrero de 2026.
3. Selecciona A5:C5, las tres cifras. En la pestaña Inicio (Home) de la cinta, al lado del nombre del tipo de letra, hay un campo con un número. Es Tamaño de fuente (Font Size); fuente es aquí el tipo de letra. Escribe 20 y pulsa Entrar. Si en una celda ves #### en lugar del número, no cabe. Arrastra hacia la derecha el borde derecho de la letra de su columna, arriba.
4. Abre la hoja de metas (Targets) y haz clic en A2. Inserta un gráfico de columnas como el de la ficha «Gráficos»: Insertar > Gráficos recomendados > Todos los gráficos > Columna > Columna agrupada > Aceptar. Ponle el título Meta y venta de cada mes.
5. El gráfico está en la hoja de metas y lo quieres en Tablero. Haz clic en su borde para elegirlo. En la cinta aparece una pestaña más, Diseño de gráfico (Chart Design). Ábrela y pulsa Mover gráfico (Move Chart), a la derecha del todo. Elige Objeto en (Object in), busca Tablero en la lista de al lado y pulsa Aceptar:

```interfaz
app: excel-mover-grafico
resaltar: [destino, hoja]
valores:
  destino: ['○ Hoja nueva', '◉ Objeto en']
  hoja: 'Tablero ▾'
descripcion: 'El cuadro Mover gráfico, con dos opciones: Hoja nueva y Objeto en. Está elegida Objeto en, y en su lista de hojas pone Tablero. Abajo, Aceptar y Cancelar.'
```

6. Excel te lleva a la hoja Tablero. Arrastra el gráfico hasta dejarlo debajo de las tarjetas, a partir de la fila 9. Si no cabe entero en la pantalla, hazlo más pequeño: arrastra una de sus esquinas hacia dentro.
7. Haz clic en una celda vacía, para que el gráfico deje de estar elegido. Abre la pestaña Vista (View) de la cinta. En el grupo Mostrar (Show), quita la marca del cuadrito Líneas de cuadrícula (Gridlines). Son las rayas grises entre las celdas. Si la ventana es estrecha, los cuadritos están dentro de un botón, Mostrar:

```interfaz
app: excel-menu
resaltar: lista
valores:
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Vista']
  boton: 'Mostrar ▾'
  lista: ['☑ Regla', '☐ Líneas de cuadrícula', '☑ Barra de fórmulas', '☑ Encabezados']
elegir: {cinta: 'Vista', lista: '☐ Líneas de cuadrícula'}
descripcion: 'La pestaña Vista elegida en la cinta. Debajo, el botón Mostrar y sus cuatro cuadritos: Regla, Barra de fórmulas y Encabezados tienen marca. Líneas de cuadrícula, elegida, ya no la tiene.'
```

Las celdas siguen ahí, aunque no veas sus bordes.

### Resultado

```interfaz
app: excel-tablero
resaltar: tarjeta-1
valores:
  titulo: 'Ventas completadas'
  fecha: 'Enero y febrero de 2026'
  tarjeta-1: ['Vendido', '1200', 'Meta: 1250', '-4%']
  tarjeta-2: ['Pedidos', '6']
  tarjeta-3: ['Ticket promedio', '200']
grafica:
  tipo: columnas
  titulo: Meta y venta de cada mes
  categorias: ['2026-01-01', '2026-02-01']
  series: {target: [600, 650], actual: [500, 700]}
  descripcion: Dos grupos de dos columnas. En enero, la meta (target) llega a 600 y la venta (actual) a 500. En febrero, la meta llega a 650 y la venta a 700.
descripcion: 'La hoja Tablero ya ordenada y sin rayas. Arriba, el título Ventas completadas y el periodo, enero y febrero de 2026. Debajo, tres tarjetas en grande: Vendido 1200, con Meta: 1250 y -4%, Pedidos 6 y Ticket promedio 200. Al final, el gráfico de la meta y la venta de cada mes.'
```

Arriba está la respuesta corta, en grande. Debajo, el gráfico, para quien quiera saber más. En él, target es la meta y actual, lo que se vendió. La cuadrícula ya no distrae.

## Comprueba

A los dos meses juntos les faltó un 4 % para la meta. ¿Qué mes lo explica? ¿En qué pieza del tablero lo ves?

### Respuesta

Enero. En el gráfico, su columna de venta llega a 500 y la de su meta, a 600: faltaron 100. Febrero se pasó por 50, y no alcanzó para taparlo.

## Error frecuente

Llenar la hoja «por si acaso». Añades otro gráfico, una tabla y tres cifras más. Ahora hay que bajar para verlo todo, y quien mira no sabe por dónde empezar.

La causa no es que falte espacio: es que nadie eligió. Deja lo que responde la pregunta y pasa lo demás a otra hoja, que será tu reporte.

## Para recordar

Enséñalo cinco segundos a alguien, tápalo y pregúntale qué vio.

Un gráfico en 3D parece más vistoso, pero cuesta más leer la altura de sus columnas.

## Ejercicio

Una librería quiere responder esta pregunta: ¿cómo van las ventas de marzo? Este es su tablero:

```interfaz
app: excel-tablero
resaltar: titulo
valores:
  titulo: 'Datos'
  tarjeta-1: ['Clientes', '40']
  tarjeta-2: ['Libros', '90']
  tarjeta-3: ['Vendido', '1800']
grafica:
  tipo: columnas
  titulo: 'Total'
  categorias: ['enero', 'febrero']
  series: {total: [1500, 1700]}
  descripcion: Dos columnas. Enero llega a 1500 y febrero, a 1700.
descripcion: 'El tablero de la librería. El título dice Datos. Hay tres tarjetas, en este orden: Clientes 40, Libros 90 y Vendido 1800. Debajo, un gráfico con el título Total y dos columnas, enero 1500 y febrero 1700.'
```

Busca al menos tres problemas y di cómo arreglarías cada uno.

### Solución

- El título, «Datos», no dice qué se cuenta ni de cuándo. Mejor «Ventas de marzo».
- Vendido, que es lo que se pregunta, está en último lugar. Tiene que ser la primera tarjeta, a la izquierda.
- El gráfico no dice de qué es el total y no llega a marzo. Mejor «Vendido cada mes», con enero, febrero y marzo.

Quizá has visto uno más: falta la meta, así que no se sabe si 1800 es mucho o poco.
