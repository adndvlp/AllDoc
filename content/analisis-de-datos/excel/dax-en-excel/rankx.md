---
titulo: RANKX
orden: 110
busqueda: [ranking DAX, dense, skip, puesto en una tabla dinámica, clasificación con empates]
ensena: rankx
terminos: [RANKX]
requiere: [analisis-de-datos/excel/dax-en-excel/all-y-removefilters]
referencia: https://learn.microsoft.com/es-es/dax/rankx-function-dax
---

## Qué aprenderás

A mostrar en el resumen qué puesto ocupa cada fila según una medida.

## Para qué sirve

Con dos canales se ve enseguida cuál vende más. Con veinte vendedores en orden alfabético, no. Podrías ordenar la tabla por ventas, pero entonces cuesta encontrar a cada uno. Quieres las dos cosas: la lista como está y, al lado, el puesto.

## Idea intuitiva

RANKX compara a cada uno con todos sus rivales y dice qué puesto le toca.

Para saber tu puesto en un concurso no hace falta ordenar a nadie. Cuentas cuántos tienen más puntos que tú y sumas uno.

```datos
tablas:
  - nombre: 'concurso'
    columnas: ['quién', 'puntos', 'más que yo', 'puesto']
    filas: [['Inés', 9, 0, 1], ['Omar', 5, 2, 3], ['Raúl', 7, 1, 2]]
    resaltar: {columnas: [puesto]}
descripcion: Inés tiene 9 puntos, nadie la supera y es la 1. Omar tiene 5, le superan dos y es el 3. Raúl tiene 7, le supera uno y es el 2. La columna puesto está resaltada.
```

## Definición precisa

**RANKX** calcula una medida para cada rival de una tabla y da el puesto que ocupa entre ellos la fila del resumen:

```dax
RANKX(rivales, [medida], , orden, empates)
```

- rivales: la tabla con todos los que compiten. Suele ser `ALL(tabla[columna])`, que aquí no es un filtro: da una lista con todos los valores de esa columna, sin repetir. Sin ALL, en cada celda solo quedaría uno.
- [medida]: lo que se compara.
- El tercer argumento casi nunca se usa. Se deja vacío, y por eso hay dos comas seguidas.
- orden: qué valor es el primero.
- empates: qué puesto viene después de dos iguales.

```datos
tablas:
  - nombre: 'orden'
    columnas: ['escribes', 'es el primero']
    filas: [['DESC', 'el mayor'], ['ASC', 'el menor']]
  - nombre: 'empates'
    columnas: ['escribes', 'después de un empate']
    filas: [['Dense', 'el número siguiente'], ['Skip', 'salta los empatados']]
descripcion: El orden. Con DESC el primero es el mayor. Con ASC, el menor. Los empates. Con Dense, después de un empate va el número siguiente. Con Skip se saltan los empatados.
```

Así quedan los puestos después de un empate:

```datos
tablas:
  - nombre: 'después de un empate'
    columnas: ['quién', 'puntos', 'Dense', 'Skip']
    filas: [['Inés', 9, 1, 1], ['Raúl', 7, 2, 2], ['Sara', 7, 2, 2], ['Omar', 5, 3, 4]]
    resaltar: {filas: [4]}
descripcion: Inés, 9 puntos, puesto 1 en los dos. Raúl y Sara, 7 puntos, puesto 2 en los dos. Omar, 5 puntos, puesto 3 con Dense y 4 con Skip. La fila de Omar está resaltada.
```

Skip cuenta a todos los que van por delante y suma uno. Dense cuenta a los empatados como si fueran uno solo.

Si no escribes ni el orden ni los empates, Excel usa DESC y Skip. Un rival sin datos cuenta como 0.

## Ejemplo [1] · Puesto de cada canal

Un ranking es una clasificación por puestos.

1. En modelo.xlsx, crea esta medida en la tabla tSales (ventas), como en la ficha «Medida de DAX»:

```dax
Ranking canal := RANKX(ALL(tSales[channel]), [Ventas], , DESC, Dense)
```

- `ALL(tSales[channel])` son los rivales: todos los canales, Online y Store.
- [Ventas] es lo que se compara. DESC pone primero al que más vende.

2. En la hoja Canales, haz clic en la tabla dinámica. En el panel, deja marcadas channel (canal), Ventas y Ranking canal. Quita la marca de Participación canal:

```interfaz
app: excel-campos-de-tabla-dinamica
resaltar: [filas, valores]
valores:
  pestanas-del-panel: ['Activo', 'Todos']
  campos: ['▸ tCalendar', '▸ tCustomers', '▸ tProducts', '▾ tSales', '☑ channel', '☑ fx Ventas', '☐ fx Participación canal', '☑ fx Ranking canal']
  filas: 'channel'
  valores: ['Ventas', 'Ranking canal']
elegir: {pestanas-del-panel: 'Todos'}
descripcion: El panel Campos de tabla dinámica. En tSales están marcados channel, Ventas y Ranking canal. Participación canal no está marcada. Abajo, Filas tiene channel y Valores, Ventas y Ranking canal.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: modelo.xlsx - Excel
  barra-de-formulas: '1'
  pestanas: ['Canales', 'Países', 'Sales', 'Calendar', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Etiquetas de fila', 'Ventas', 'Ranking canal']
    - ['Online', '800', '1']
    - ['Store', '400', '2']
    - ['Total general', '1200', '1']
  desde: A3
  pestana: Canales
  mostrar: A3:C6
  seleccionar: C4
  dinamica: A3:C6
descripcion: La hoja Canales. Online, 800 y puesto 1. Store, 400 y puesto 2. Total general, 1200 y 1.
```

- En la celda de Online compara 800 con los dos canales, 800 y 400. Nadie lo supera: puesto 1.
- En la de Store compara 400 con los mismos dos. Uno lo supera: puesto 2.
- En el total sale 1, pero no significa nada. El total no compite: compara 1200 con cada canal y nadie lo supera.

Guarda el libro.

## Comprueba

Imagina, sin tocar el libro, que pones name (nombre), de tCustomers, en Filas y escribes esta medida:

```dax
Ranking cliente := RANKX(ALL(tCustomers[name]), [Importe total], , DESC, Skip)
```

```datos
tablas:
  - nombre: 'Importe total'
    columnas: ['name', 'suma']
    filas: [['Ana', 1000], ['Eva', null], ['Leo', 300], ['Luis', 400], ['Marta', 400]]
descripcion: Ana suma 1000. Eva no tiene pedidos. Leo suma 300. Luis, 400. Marta, 400.
```

¿Qué puesto sale para cada cliente? ¿Qué cambiaría con Dense?

### Respuesta

Ana, 1. Luis y Marta, 2. Leo, 4, porque hay tres por delante. Eva, 5: sin pedidos cuenta como 0 y queda la última.

Con Dense, Leo pasa a 3 y Eva a 4. Los demás siguen igual.

## Error frecuente

Usar la medida en un resumen que no tiene a esos rivales en Filas. Pones la medida Ranking canal en el resumen por país:

```datos
tablas:
  - nombre: 'por país'
    columnas: ['país', 'Ventas', 'puesto']
    filas: [['Mexico', 800, 1], ['Spain', 400, 1], ['(en blanco)', null, 1]]
    resaltar: {columnas: [puesto]}
descripcion: Mexico, 800 y puesto 1. Spain, 400 y puesto 1. En blanco, sin ventas y puesto 1. La columna puesto está resaltada.
```

Todos salen primeros. Los rivales siguen siendo los canales: en Mexico, la medida compara 800 con lo que Mexico compró en cada canal, 400 y 400. Nadie lo supera. Para un puesto por país, los rivales tienen que ser los países:

```dax
Ranking país := RANKX(ALL(tCustomers[country]), [Ventas], , DESC, Dense)
```

## Para recordar

Si todos salen primeros, mira quiénes son los rivales.

## Ejercicio

Una panadería tiene la medida Vendidos y pone producto en Filas:

```datos
tablas:
  - nombre: 'ventas del día'
    columnas: ['producto', 'Vendidos']
    filas: [['bollo', 40], ['empanada', 25], ['pan', 90], ['rosca', 40]]
descripcion: Bollo, 40. Empanada, 25. Pan, 90. Rosca, 40.
```

La columna es tVentas[producto]. Quieres esta medida:

```datos
tablas:
  - nombre: 'la medida que quieres'
    columnas: ['nombre', 'qué da']
    filas: [['Puesto', '1 para el más vendido']]
descripcion: La medida se llama Puesto y da 1 para el producto más vendido.
```

1. Escríbela con Skip.
2. ¿Qué puesto sale en cada producto?
3. ¿Y con Dense?
4. ¿Qué cambias para que el puesto 1 sea el menos vendido?

### Solución

1. La medida:

```dax
Puesto := RANKX(ALL(tVentas[producto]), [Vendidos], , DESC, Skip)
```

2. pan, 1. bollo y rosca, 2. empanada, 4.
3. Solo cambia empanada, que pasa a 3.
4. DESC por ASC. empanada pasa a ser el 1.
