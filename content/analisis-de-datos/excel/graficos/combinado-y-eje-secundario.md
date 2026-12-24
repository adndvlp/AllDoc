---
titulo: Combinado y eje secundario
orden: 60
busqueda: [combo chart, secondary axis]
ensena: eje-secundario
terminos: [gráfico combinado, gráficos combinados, eje secundario, Combinado]
requiere: [analisis-de-datos/excel/graficos/definicion, analisis-de-datos/excel/graficos/barras-y-columnas, analisis-de-datos/excel/graficos/lineas, analisis-de-datos/excel/libro-hojas-y-celdas/fechas-y-porcentajes]
referencia: https://support.microsoft.com/es-es/office/crear-un-gr%C3%A1fico-combinado-cf2c969a-b11e-4a62-bb8f-da021177452f
---

## Qué aprenderás

A poner en un mismo gráfico dos números que se miden con reglas distintas.

## Para qué sirve

Quieres ver, mes a mes, cuánto se vendió y qué parte de la meta se alcanzó. Las ventas son cientos. El cumplimiento es un porcentaje, que por dentro es un número cercano a 1. Con una sola regla, uno de los dos no se ve.

## Idea intuitiva

En la página del tiempo, las columnas dicen cuánta lluvia cayó y la raya, la temperatura. A la izquierda hay una regla de litros. A la derecha, otra de grados.

```grafica
tipo: combinado
titulo: Lluvia y temperatura
categorias: [enero, febrero, marzo]
columnas: {lluvia: [60, 40, 20]}
linea: {temperatura: [8, 11, 15]}
secundario: true
ejes: {vertical: litros, secundario: grados}
descripcion: Tres columnas que bajan, 60, 40 y 20 litros, medidas a la izquierda. Una línea que sube, 8, 11 y 15 grados, medida a la derecha.
```

## Definición precisa

Un **gráfico combinado** (combo chart) mezcla dos tipos de dibujo, casi siempre columnas y una línea.

El **eje secundario** (secondary axis) es una segunda regla vertical, a la derecha. Tiene sus propias marcas. La serie que se mide con ella no usa la de la izquierda.

Hace falta cuando los números tienen tamaños muy distintos o miden cosas distintas, como dinero y porcentajes.

## Ejemplo [1] · Ventas y cumplimiento

1. Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. Escribe la tabla. En C2 y C3 van dos fórmulas: la venta de cada mes dividida entre su meta. Al pulsar Entrar verás el resultado, un número con muchos decimales.

```hoja
datos: [[mes, ventas, cumplimiento], [enero, 500, '=500/600'], [febrero, 700, '=700/650']]
pestana: Hoja1
mostrar: A1:C3
seleccionar: C2
descripcion: Una hoja con tres columnas desde A1, mes, ventas y cumplimiento. Enero tiene 500 y la fórmula =500/600. Febrero tiene 700 y la fórmula =700/650.
```

2. Selecciona C2:C3 y, en la pestaña Inicio (Home), pulsa el botón %:

```interfaz
app: excel-menu
resaltar: boton
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: '%'
elegir: {cinta: Inicio}
descripcion: La pestaña Inicio elegida en la cinta. Debajo, resaltado, el botón del porcentaje.
```

Ahora se ve 83% y 108%. Un 100 % es llegar justo a la meta.

3. Haz clic en A1. En la pestaña Insertar (Insert), pulsa Gráficos recomendados (Recommended Charts) y, en el cuadro, Todos los gráficos (All Charts).
4. A la izquierda elige Combinado (Combo), el último de la lista. Abajo sale un renglón por serie, con una lista ▾ para elegir su tipo y un cuadrito que dice Eje secundario (Secondary Axis). En ventas, elige Columna agrupada. En cumplimiento, elige Línea y marca el cuadrito:

```interfaz
app: excel-insertar-grafico
resaltar: series
valores:
  pestanas-del-cuadro: [Gráficos recomendados, Todos los gráficos]
  tipos: [Columna, Línea, Circular, Combinado]
  subtipo: Combinación personalizada
  series: ['ventas: Columna agrupada ▾, ☐ Eje secundario', 'cumplimiento: Línea ▾, ☑ Eje secundario']
  botones: [Aceptar, Cancelar]
elegir: {pestanas-del-cuadro: Todos los gráficos, tipos: Combinado, botones: Aceptar}
descripcion: El cuadro Insertar gráfico, con la lista de tipos recortada y Combinado elegido. La serie ventas es Columna agrupada, sin eje secundario. La serie cumplimiento es Línea y tiene marcado Eje secundario. Abajo está elegido Aceptar.
```

5. Pulsa Aceptar (OK).

### Resultado

```grafica
tipo: combinado
titulo: Título del gráfico
categorias: [enero, febrero]
columnas: {ventas: [500, 700]}
linea: {cumplimiento: [0.8333, 1.0769]}
secundario: true
porcentaje: true
partes: [eje-vertical, eje-secundario, leyenda]
descripcion: Dos columnas, 500 en enero y 700 en febrero, medidas a la izquierda. Una línea que va del 83 % al 108 %, medida en el eje de la derecha. Tres números señalan el eje vertical, el eje secundario y la leyenda.
```

- Las columnas se leen a la izquierda: 500 y 700.
- La línea se lee a la derecha: 83 % y 108 %. En enero no se llegó a la meta y en febrero se pasó.

## Comprueba

En el gráfico de la lluvia, la línea de marzo queda más alta que la columna de marzo. ¿Quiere decir que hubo más grados que litros?

### Respuesta

No. Fueron 15 grados y 20 litros. Cada cosa se mide con su regla, así que sus alturas no se comparan entre sí.

## Error frecuente

No marcar Eje secundario. Las dos series usan la regla de las ventas:

```grafica
tipo: combinado
titulo: Título del gráfico
categorias: [enero, febrero]
columnas: {ventas: [500, 700]}
linea: {cumplimiento: [0.8333, 1.0769]}
descripcion: Las mismas dos columnas. La línea de cumplimiento está pegada al cero, porque se mide con la regla de las ventas, que llega a 800.
```

La línea no está vacía. Vale 0.83 y 1.08, y en una regla que llega a 800 no se distinguen del cero.

## Para recordar

Basta cambiar dónde empieza o acaba una de las reglas para que las series parezcan juntarse o separarse. No saques conclusiones del punto donde se cruzan.

## Ejercicio

Una tienda por internet apunta sus visitas y qué parte de ellas compra. ¿Qué serie llevas al eje secundario? ¿En qué mes hubo más compras?

Para saber las compras de un mes, multiplica sus visitas por su porcentaje. En abril, el 5% de 1000 son 50.

Haz el gráfico en la hoja nueva: escribe la tabla desde E1, con el signo %, y haz clic en E1 antes de insertarlo.

```hoja
datos: [[mes, visitas, compra], [abril, 1000, '5%'], [mayo, 2000, '4%'], [junio, 3000, '2%']]
desde: E1
pestana: Hoja1
mostrar: E1:G4
seleccionar: E1
descripcion: Una hoja con tres columnas desde E1, mes, visitas y compra. Abril 1000 y 5%, mayo 2000 y 4%, junio 3000 y 2%.
```

Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma.

### Solución

La serie compra: sus números van de 0.02 a 0.05 y junto a las visitas serían una raya en el cero.

```grafica
tipo: combinado
titulo: Visitas y compra
categorias: [abril, mayo, junio]
columnas: {visitas: [1000, 2000, 3000]}
linea: {compra: [0.05, 0.04, 0.02]}
secundario: true
porcentaje: true
descripcion: Tres columnas de visitas que suben, 1000, 2000 y 3000. Una línea que baja del 5 % al 4 % y al 2 %, medida a la derecha.
```

En mayo: 50 en abril, 80 en mayo y 60 en junio. El gráfico no lo dice a simple vista. La columna más alta es la de junio y el punto más alto de la línea, el de abril.
