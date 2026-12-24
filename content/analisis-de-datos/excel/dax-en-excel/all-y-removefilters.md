---
titulo: ALL y REMOVEFILTERS
orden: 100
busqueda: [all, removefilters, participación, porcentaje del total en DAX, quitar un filtro]
ensena: all
terminos: [ALL, REMOVEFILTERS]
requiere: [analisis-de-datos/excel/dax-en-excel/calculate, analisis-de-datos/excel/dax-en-excel/divide]
referencia: https://learn.microsoft.com/en-us/dax/all-function-dax
---

## Qué aprenderás

A escribir una medida que dice qué parte del total aporta cada fila.

## Para qué sirve

Online vendió 800 y la tienda, 400. ¿Qué parte de las ventas es cada una? Para Online hay que dividir 800 entre 1200. Pero en la celda de Online la medida solo ve los pedidos de Online: el 1200 no está ahí.

## Idea intuitiva

ALL le dice a una cuenta que olvide un filtro.

En la cocina de una fiesta hay 3 personas. Para decir «aquí está el 27 % de la gente» no basta con mirar la cocina: también hay que contar a los de toda la casa.

```datos
tablas:
  - nombre: 'la fiesta'
    columnas: ['dónde', 'aquí', 'en total', 'parte']
    filas: [['cocina', 3, 11, '27 %'], ['jardín', 8, 11, '73 %']]
    resaltar: {columnas: ['en total']}
descripcion: En la cocina hay 3 de 11 personas, el 27 %. En el jardín, 8 de 11, el 73 %. La columna en total está resaltada y vale 11 en los dos sitios.
```

## Definición precisa

**ALL**, como filtro de CALCULATE, quita los filtros de una columna:

```dax
CALCULATE([medida], ALL(tabla[columna]))
```

- Quita solo los de esa columna. Los demás filtros de la celda siguen puestos.
- Si le das una tabla entera, `ALL(tabla)`, quita todos los filtros que llegan a esa tabla, también los que vienen de las tablas relacionadas.

**REMOVEFILTERS** hace lo mismo como filtro de CALCULATE, y su nombre lo dice más claro: quitar filtros. En Excel solo está en las versiones recientes. ALL funciona en todas, y por eso es el que usarás aquí.

## Ejemplo [1] · Participación de canal

La participación es la parte del total que le toca a cada uno.

1. En modelo.xlsx, crea esta medida en la tabla tSales (ventas), como en la ficha «Medida de DAX». channel es el canal:

```dax
Participación canal := DIVIDE([Ventas], CALCULATE([Ventas], ALL(tSales[channel])))
```

- Arriba va [Ventas], con los filtros de la celda.
- Abajo va [Ventas] sin el filtro de canal.

2. En la hoja Canales, haz clic en la tabla dinámica. En el panel, deja marcadas channel, Ventas y Participación canal. Quita la marca de Ventas grandes:

```interfaz
app: excel-campos-de-tabla-dinamica
resaltar: [filas, valores]
valores:
  pestanas-del-panel: ['Activo', 'Todos']
  campos: ['▸ tCalendar', '▸ tCustomers', '▸ tProducts', '▾ tSales', '☑ channel', '☑ fx Ventas', '☐ fx Ventas grandes', '☑ fx Participación canal']
  filas: 'channel'
  valores: ['Ventas', 'Participación canal']
elegir: {pestanas-del-panel: 'Todos'}
descripcion: El panel Campos de tabla dinámica. En tSales están marcados channel, Ventas y Participación canal. Ventas grandes no está marcada. Abajo, Filas tiene channel y Valores, Ventas y Participación canal.
```

3. En la columna nueva saldrán números con muchos decimales, como 0.6667. Haz clic con el botón derecho en C4, elige Formato de número (Number Format), después Porcentaje (Percentage), con 2 decimales, y confirma (Aceptar, OK). El formato vale solo para esta tabla dinámica.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: modelo.xlsx - Excel
  barra-de-formulas: '0.666666666666667'
  pestanas: ['Canales', 'Países', 'Sales', 'Calendar', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Etiquetas de fila', 'Ventas', 'Participación canal']
    - ['Online', '800', '66.67%']
    - ['Store', '400', '33.33%']
    - ['Total general', '1200', '100.00%']
  desde: A3
  pestana: Canales
  mostrar: A3:C6
  seleccionar: C4
  dinamica: A3:C6
descripcion: La hoja Canales. Online, 800 y 66.67 %. Store, 400 y 33.33 %. Total general, 1200 y 100 %.
```

```datos
tablas:
  - nombre: 'cada división'
    columnas: ['canal', 'arriba', 'abajo', 'parte']
    filas: [['Online', 800, 1200, '66.67 %'], ['Store', 400, 1200, '33.33 %'], ['total', 1200, 1200, '100 %']]
    resaltar: {columnas: [abajo]}
descripcion: Online, 800 entre 1200, 66.67 %. Store, 400 entre 1200, 33.33 %. Total, 1200 entre 1200, 100 %. La columna abajo está resaltada.
```

- Arriba cambia en cada fila, como siempre.
- Abajo es 1200 en todas, porque ALL ha quitado el filtro del canal. No es 2100, porque el filtro del estado está escrito dentro de la medida Ventas y se pone siempre.

Mostrar valores como, en la tabla dinámica, da los mismos porcentajes. La medida tiene dos ventajas: eliges qué filtro se quita y puedes usarla dentro de otra.

Guarda el libro.

## Comprueba

Imagina, sin tocar la hoja, que pones las medidas Ventas y Participación canal en el resumen por country (país). ¿Qué porcentaje sale en Mexico y en Spain?

```datos
tablas:
  - nombre: 'por país'
    columnas: ['país', 'Ventas']
    filas: [['Mexico', 800], ['Spain', 400], ['total', 1200]]
descripcion: Mexico vende 800, Spain 400 y el total es 1200.
```

### Respuesta

100 % en los dos. En la celda de Mexico no hay ningún filtro de canal que quitar, y el del país sigue puesto. Divide 800 entre 800. Para repartir por país hace falta otra medida, que quite el filtro del país:

```dax
Participación país := DIVIDE([Ventas], CALCULATE([Ventas], ALL(tCustomers[country])))
```

## Error frecuente

Usar `ALL(tSales)` cuando solo querías quitar el canal. Mientras no hay más filtros, sale lo mismo. Con el resumen filtrado en enero, ya no. En la figura, «quita canal» usa `ALL(tSales[channel])` y «quita todo», `ALL(tSales)`:

```datos
tablas:
  - nombre: 'solo enero'
    columnas: ['canal', 'quita canal', 'quita todo']
    filas: [['Online', '40.00 %', '16.67 %'], ['Store', '60.00 %', '25.00 %'], ['total', '100.00 %', '41.67 %']]
    resaltar: {columnas: ['quita todo']}
descripcion: Con el resumen filtrado en enero. Quitando solo el canal, Online da 40 %, Store 60 % y el total 100 %. Quitando todos los filtros de tSales, Online da 16.67 %, Store 25 % y el total 41.67 %. Esta última columna está resaltada.
```

En enero se vendieron 200 en Online y 300 en la tienda. La primera columna divide entre 500, lo de enero. La segunda ha quitado también el filtro del mes y divide entre 1200, las ventas completadas de todo el año. Si el total no llega a 100 %, has quitado un filtro de más.

## Para recordar

Para saber qué parte eres, alguien tiene que mirar el conjunto. Quita justo el filtro que te lo tapa.

## Ejercicio

Dos granjas apuntan sus huevos en la tabla tHuevos de un modelo. La medida Huevos suma la columna cantidad.

```datos
tablas:
  - nombre: 'tHuevos'
    columnas: ['granja', 'mes', 'cantidad']
    filas: [['Norte', 'mayo', 30], ['Sur', 'mayo', 10], ['Norte', 'junio', 20], ['Sur', 'junio', 40]]
  - nombre: 'medidas'
    columnas: ['nombre', 'qué da']
    filas: [['Huevos', 'la suma de cantidad'], ['Parte', 'la parte de cada granja']]
descripcion: Cuatro anotaciones. Norte en mayo, 30. Sur en mayo, 10. Norte en junio, 20. Sur en junio, 40. La medida Huevos da la suma de cantidad y la medida Parte, la parte de cada granja.
```

1. Escribe Parte, con la parte que aporta cada granja.
2. Pones granja en Filas. ¿Qué da en cada una?
3. Filtras el resumen en mayo. ¿Qué da ahora?
4. ¿Qué daría en mayo con `ALL(tHuevos)`?

### Solución

1. `Parte := DIVIDE([Huevos], CALCULATE([Huevos], ALL(tHuevos[granja])))`
2. Norte, 50 %: 50 de 100. Sur, 50 %.
3. Norte, 75 %: 30 de 40. Sur, 25 %: 10 de 40. El filtro de mayo sigue puesto.
4. Norte, 30 %, y Sur, 10 %. Dividiría entre los 100 huevos de los dos meses.
