# Alteryx

**Clave** `alteryx`

**Área** Análisis de datos (ubicación propuesta; no se ha confirmado el árbol de AllDoc para esta herramienta).

**Resumen** Preparación, combinación, transformación, análisis y automatización de datos mediante workflows visuales.

**Alcance** Fundamentos de Designer, herramientas de entrada/salida, preparación, expresiones, joins, agregación, parsing, ventanas, calidad de datos, métricas de negocio, macros, aplicaciones, In-DB, integraciones, reporting, estadística, modelos, IA, análisis espacial, rendimiento, Server, Alteryx One e ingeniería de datos aplicada. El catálogo cubre el temario profesional acordado por familias de conceptos; no es un diccionario de todos los parámetros, conectores históricos o funciones del producto.

**Entorno** Alteryx Designer Desktop para Windows, documentación oficial `current` consultada para esta entrega. Nombres de herramientas y funciones en inglés, explicaciones en español. Las fichas de Server, cloud, complementos, conectores, modelos y datos geográficos indican requisitos particulares. Algunas herramientas necesitan edición Full, AMP, Predictive Tools, Intelligence Suite u otros complementos. En un entorno distinto, verifica la disponibilidad y las opciones en la ayuda de la versión instalada.

Los ejemplos visuales son pasos de configuración, no código ejecutable en el editor SQLite de AllDoc. Las expresiones se escriben en el editor de la herramienta indicada. Los resultados son **esperados**: se han comprobado los cálculos básicos sobre los datos sintéticos fuera de Designer, pero no se han ejecutado los workflows en una instalación de Alteryx. No uses datos reales ni destinos de producción para estas prácticas.

## Datos compartidos

Crea un Text Input independiente por tabla copiando los campos y filas indicados, o guarda cada bloque en su propio CSV y usa Input Data. Los nombres de las tablas de este documento son etiquetas para identificar las ramas del canvas, no variables SQL. Usa Select después de cada entrada para asignar tipos. Para mantener el contexto de cada ficha, parte de estas fuentes originales salvo que la ficha indique un estado previo.

- Enteros: identificadores, quantity; Int32. Importes: amount, price, unit_price; Fixed Decimal 12.2 (o Double si una herramienta lo requiere). Texto: V_WString con longitud suficiente. Fechas ISO: Date. El marcador `__NULL__` representa un Null real: importa como texto y aplica Formula `IF [country] = "__NULL__" THEN Null() ELSE [country] ENDIF` al campo country; verifica con IsNull que Diego sea el único nulo.
- Relaciones: clientes.customer_id → pedidos.customer_id; pedidos.order_id → items.order_id; productos.product_id → items.product_id. Cada ID de la tabla principal es único; las relaciones son 1:N. Los importes de los pedidos coinciden con la suma de quantity × unit_price de sus líneas; los precios de catálogo no son necesariamente los precios de venta.
- Los resultados en tablas se presentan sin orden garantizado, salvo que se indique Sort. En ejemplos con campos generados por herramientas, puedes renombrarlos con Select según la etiqueta citada. Las salidas T/F, L/J/R y U/D se refieren a anchors de herramientas.

**clientes**

```csv
customer_id,name,country,signup_date
1,Ana,Mexico,2026-01-10
2,Luis,Mexico,2026-02-15
3,Marta,Spain,2026-02-20
4,John,USA,2026-03-01
5,Sofia,Spain,2026-04-12
6,Diego,__NULL__,2026-06-18
```

**pedidos**

```csv
order_id,customer_id,amount,order_date,status
101,1,100,2026-08-01,completed
102,1,200,2026-08-15,completed
103,2,300,2026-08-20,completed
104,2,250,2026-09-01,cancelled
105,3,150,2026-09-05,completed
106,4,400,2026-09-10,completed
107,5,50,2026-09-11,cancelled
108,4,350,2026-09-12,completed
```

**productos**

```csv
product_id,product_name,category,price
1,Desk,Furniture,100
2,Mouse,Electronics,50
3,Monitor,Electronics,100
```

**items**

```csv
item_id,order_id,product_id,quantity,unit_price
1,101,1,1,100
2,102,2,2,50
3,102,1,1,100
4,103,3,3,100
5,104,1,1,250
6,105,2,3,50
7,106,1,2,100
8,106,3,2,100
9,107,2,1,50
10,108,3,1,350
```

**leads**

```csv
lead_id,email,source
1,ana@example.com,ads
2," ANA@EXAMPLE.COM ",ads
3,ana@example.com,referral
4,luis@example.com,organic
5,marta@example.com,ads
6,marta@example.com,referral
```

Para leads, conserva los espacios extremos del email de la fila 2 (si el lector los recorta automáticamente, añádelos mediante Formula antes de practicar limpieza). La fila 2 tiene mayúsculas y espacios; las filas 5 y 6 comparten email pero no source.

**tiendas_geo** (Double para coordenadas; grados decimales WGS84, longitudes negativas al oeste)

```csv
store_id,longitude,latitude
A,-99.13,19.43
B,-99.13,19.53
```

**modelo_lineal** (x e y numéricos)

```csv
x,y
1,3
2,5
3,7
4,9
5,11
6,13
7,15
8,17
```

**modelo_clases**: crea con Generate Rows x entero desde 1 hasta 20 (inicio 1, condición `[x] <= 20`, incremento `[x]+1`). Formula: `id=[x]` (Int32), `clase=IF [x] <= 10 THEN "bajo" ELSE "alto" ENDIF` (V_String). Para los ejemplos con partición fija, reserva x=4,8,14,18 como prueba; usa las 16 filas restantes para entrenar. Para puntuar x=2 y x=19 en un ejemplo de predicción ilustrativa, crea una entrada nueva con x de esos valores; no se presentan como prueba independiente del modelo.

**serie_mensual**: Generate Rows con n desde 0 hasta 35 (Int32). Formula crea `mes` (Date) con `DateTimeAdd("2023-01-01", [n], "months")` y `ventas` (Double) con `100 + 2*[n] + IIF(Mod([n],12)=11,20,0)`. Conserva mes y ventas, ordena por mes. Es una serie sintética mensual de 36 filas con tendencia y un pico anual.

**ab_prueba**: tabla mínima para el cálculo descriptivo; no representa una muestra válida para inferencia causal.

```csv
grupo,periodo,ventas
control,pre,100
control,post,105
tratamiento,pre,100
tratamiento,post,120
```

Otros ejemplos indican sus registros y preparación local. Los modelos predictivos, integraciones y servicios externos pueden requerir muestras oficiales adicionales y configuración de entorno.

## Workflows y entorno

**Clave** `workflows-y-entorno`

### Definición

**Clave** `definicion`

**Definición** Designer construye procesos visuales conectando herramientas que reciben, transforman y entregan registros.

**Búsqueda** Workflows y entorno; qué es; cómo usar workflows y entorno

**Para recordar** Cada conexión transporta datos o señales según su tipo.

#### Construir un flujo mínimo

1. Arrastra Text Input, introduce la tabla clientes y conecta Browse. Pulsa Run.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Browse muestra los 6 clientes de la tabla compartida.

### Interfaz y anchors

**Clave** `interfaz-y-anchors`

**Definición** Canvas contiene las herramientas; Configuration define su comportamiento y Results muestra entradas, salidas y mensajes.

**Búsqueda** Workflows y entorno; Interfaz y anchors; Inspeccionar una rama

**Para recordar** Lee los datos de cada anchor, no solo el resultado final.

#### Inspeccionar una rama

1. Selecciona Text Input y luego su anchor de salida. Ejecuta el flujo.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Results permite revisar los 6 registros y sus campos.

### Archivos de Alteryx

**Clave** `archivos-de-alteryx`

**Definición** YXMD guarda workflows, YXMC macros, YXWZ aplicaciones analíticas, YXZP paquetes y YXDB datos.

**Búsqueda** Workflows y entorno; Archivos de Alteryx; Guardar un flujo

**Para recordar** Un workflow no es un archivo de datos.

#### Guardar un flujo

1. Guarda el flujo de clientes como clientes.yxmd. Con Output Data escribe clientes.yxdb en una carpeta de práctica.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Quedan dos archivos distintos: proceso y datos.

### ETL, ELT y data blending

**Clave** `etl-elt-y-data-blending`

**Definición** ETL transforma antes de cargar al destino; ELT carga primero y transforma allí. Data blending integra fuentes.

**Búsqueda** Workflows y entorno; ETL, ELT y data blending; Preparar ventas

**Para recordar** El lugar del procesamiento distingue ETL de ELT.

#### Preparar ventas

1. Conecta pedidos a Filter para completed y Summarize para sumar amount; después Output Data a un CSV.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** El CSV contiene una fila con 1500 de ventas completadas.

### Documentación y contenedores

**Clave** `documentacion-y-contenedores`

**Definición** Comment explica etapas; las anotaciones identifican herramientas y Tool Container agrupa partes del canvas.

**Búsqueda** Workflows y entorno; Documentación y contenedores; Documentar limpieza

**Para recordar** Agrupar visualmente no cambia las filas.

#### Documentar limpieza

1. Agrupa Text Input y Select en Tool Container llamado Preparación; añade Comment con su propósito.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** El flujo queda identificado y sigue produciendo los mismos registros.

## Entrada y salida

**Clave** `entrada-y-salida`

### Definición

**Clave** `definicion`

**Definición** Las herramientas de entrada leen archivos, tablas o registros manuales; las de salida escriben el resultado.

**Búsqueda** Entrada y salida; qué es; cómo usar entrada y salida

**Para recordar** Comprueba esquema y cantidad de filas al importar.

#### Leer clientes

1. Crea un archivo clientes.csv con los datos compartidos. Con Input Data selecciona el CSV y configura encabezados.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 6 filas, con customer_id, name, country y signup_date.

### Text Input

**Clave** `text-input`

**Definición** Introduce pequeñas tablas directamente en el workflow.

**Búsqueda** Entrada y salida; Text Input; Crear estados

**Para recordar** Útil para pruebas y catálogos pequeños.

#### Crear estados

1. Escribe status en la primera columna y dos filas: completed y cancelled.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Una tabla de 2 filas.

### Input Data

**Clave** `input-data`

**Definición** Lee un archivo o una fuente compatible mediante su configuración de conexión.

**Búsqueda** Entrada y salida; Input Data; Leer Excel

**Para recordar** El tipo inferido puede requerir corrección.

**Nota** Requiere crear el XLSX; CSV también funciona con su propio lector.

#### Leer Excel

1. Pega clientes en una hoja Clientes de un XLSX. Selecciona esa hoja en Input Data.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 6 filas con encabezados.

### Output Data

**Clave** `output-data`

**Definición** Escribe el flujo en un archivo o tabla.

**Búsqueda** Entrada y salida; Output Data; Exportar clientes

**Para recordar** Revisa si la opción sobrescribe, añade o actualiza.

#### Exportar clientes

1. Conecta clientes a Output Data, selecciona un CSV nuevo en una carpeta de pruebas y activa encabezados.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** El archivo contiene 6 filas de datos más encabezados.

### Browse y Results

**Clave** `browse-y-results`

**Definición** Permiten examinar datos, tipos y mensajes de ejecución; Browse ofrece inspección más completa según el tipo de dato.

**Búsqueda** Entrada y salida; Browse y Results; Revisar campos

**Para recordar** Inspecciona antes de exportar.

#### Revisar campos

1. Conecta Browse a pedidos y ejecuta.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Se ven 8 pedidos; amount es numérico si se aplicó Select según el esquema.

### Directory y archivos múltiples

**Clave** `directory-y-archivos-multiples`

**Definición** Directory lista archivos; un patrón puede restringir la extensión. No lee el contenido de los archivos.

**Búsqueda** Entrada y salida; Directory y archivos múltiples; Listar CSV

**Para recordar** Listar rutas no equivale a importar filas.

#### Listar CSV

1. Crea una carpeta con clientes.csv y pedidos.csv. Configura Directory con *.csv sin subdirectorios.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 2 rutas de archivos.

### Dynamic Input

**Clave** `dynamic-input`

**Definición** Lee archivos o fuentes cuya ubicación se determina con los registros de entrada y una plantilla.

**Búsqueda** Entrada y salida; Dynamic Input; Unir meses de ventas

**Para recordar** La plantilla debe ser compatible con los archivos.

#### Unir meses de ventas

1. Divide pedidos en agosto (3 filas) y septiembre (5 filas), guarda ambos CSV con igual esquema. Directory → Dynamic Input, plantilla agosto.csv, reemplaza la ruta por FullPath.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 8 filas de pedidos.

### Conexiones SQL y ODBC

**Clave** `conexiones-sql-y-odbc`

**Definición** Input Data puede usar una conexión a una base y leer una tabla o una consulta.

**Búsqueda** Entrada y salida; Conexiones SQL y ODBC; Consultar pedidos

**Para recordar** Configura driver, acceso y tipos antes de ejecutar.

**Nota** Requiere base y driver compatibles; no guardar contraseñas en el workflow.

#### Consultar pedidos

1. En una base de prueba crea pedidos con el esquema compartido. Conecta mediante un driver compatible y usa SELECT order_id, amount FROM pedidos.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 8 filas con dos columnas.

## Tipos de datos y Select

**Clave** `tipos-de-datos-y-select`

### Definición

**Clave** `definicion`

**Definición** Select conserva, descarta, reordena, renombra y cambia tipos de campos.

**Búsqueda** Tipos de datos y Select; qué es; cómo usar tipos de datos y select

**Para recordar** Un campo es una columna; el tipo determina las operaciones disponibles.

#### Seleccionar campos

1. En clientes, deja marcados customer_id y name.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 6 filas con esas dos columnas.

### Renombrar y reordenar

**Clave** `renombrar-y-reordenar`

**Definición** Select permite cambiar nombres y orden sin cambiar valores.

**Búsqueda** Tipos de datos y Select; Renombrar y reordenar; Preparar un catálogo

**Para recordar** Renombrar no crea una segunda columna.

#### Preparar un catálogo

1. En clientes renombra name a customer_name y coloca esa columna antes de customer_id.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 6 filas, encabezados customer_name y customer_id si dejas solo ambos campos.

### Tipos y tamaños

**Clave** `tipos-y-tamanos`

**Definición** Int16/32/64 representan enteros, Double números aproximados, Fixed Decimal decimales de precisión definida; String/V_String y WString/V_WString distinguen longitud y codificación.

**Búsqueda** Tipos de datos y Select; Tipos y tamaños; Convertir importes

**Para recordar** Un tamaño de texto insuficiente puede truncar valores.

**Nota** Para texto Unicode usa tipos W cuando corresponda.

#### Convertir importes

1. En pedidos asigna Int32 a order_id y Fixed Decimal con tamaño 12.2 a amount.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** El pedido 101 conserva 100.00 como decimal.

### Date, DateTime, Time y Bool

**Clave** `date-datetime-time-y-bool`

**Definición** Los tipos temporales y booleanos permiten interpretar fechas, horas y condiciones de manera consistente.

**Búsqueda** Tipos de datos y Select; Date, DateTime, Time y Bool; Tipar fechas

**Para recordar** Texto con apariencia de fecha no es necesariamente Date.

#### Tipar fechas

1. En Select convierte order_date ISO a Date y crea en Formula un Bool llamado completed_flag con [status] = "completed".
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Pedido 101: 2026-08-01 y True.

### Auto Field

**Clave** `auto-field`

**Definición** Estima tipos y tamaños apropiados a partir de los datos que recibe.

**Búsqueda** Tipos de datos y Select; Auto Field; Reducir tipos

**Para recordar** Un identificador con ceros iniciales debe permanecer como texto.

**Nota** No lo apliques sin revisar identificadores y datos futuros.

#### Reducir tipos

1. Text Input con texto code: 1,2,3; conecta Auto Field.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** El campo se convierte a un tipo numérico adecuado según los datos.

## Filter y lógica

**Clave** `filter-y-logica`

### Definición

**Clave** `definicion`

**Definición** Filter divide registros según una condición en salida T (verdadero) y F (no verdadero).

**Búsqueda** Filter y lógica; qué es; cómo usar filter y lógica

**Para recordar** Filtrar filas no elimina columnas.

#### Seleccionar ventas completadas

1. En pedidos usa Basic Filter: status = completed.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** T contiene 6 pedidos (101,102,103,105,106,108); F contiene 104 y 107.

### Operadores y condiciones

**Clave** `operadores-y-condiciones`

**Definición** Custom Filter permite comparar campos y valores mediante expresiones.

**Búsqueda** Filter y lógica; Operadores y condiciones; Filtrar importes

**Para recordar** Escribe texto entre comillas y nombres de campo entre corchetes.

#### Filtrar importes

1. Custom Filter: [amount] >= 200.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** T: 102,103,104,106,108.

### AND, OR y NOT

**Clave** `and-or-y-not`

**Definición** AND exige todas las condiciones, OR al menos una, NOT invierte una condición lógica.

**Búsqueda** Filter y lógica; AND, OR y NOT; Seleccionar pedidos relevantes

**Para recordar** Usa paréntesis para que la intención sea explícita.

#### Seleccionar pedidos relevantes

1. Custom Filter: [status] = "completed" AND ([amount] >= 200 OR [customer_id] = 3).
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** T: 102,103,105,106,108.

### Rangos y listas

**Clave** `rangos-y-listas`

**Definición** Combina comparaciones para un rango; IN compara con una lista de alternativas.

**Búsqueda** Filter y lógica; Rangos y listas; Filtrar un rango y varios clientes

**Para recordar** Los extremos incluidos requieren >= y <=.

#### Filtrar un rango y varios clientes

1. Custom Filter: [amount] >= 100 AND [amount] <= 300 AND [customer_id] IN (1, 2).
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** T: 101,102,103,104.

### Patrones de texto

**Clave** `patrones-de-texto`

**Definición** Contains, StartsWith, EndsWith y RegEx permiten filtrar texto según su estructura.

**Búsqueda** Filter y lógica; Patrones de texto; Buscar inicial

**Para recordar** Especifica si la comparación distingue mayúsculas.

#### Buscar inicial

1. Custom Filter: StartsWith([name], "A").
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** T: Ana.

## Formula y expresiones

**Clave** `formula-y-expresiones`

### Definición

**Clave** `definicion`

**Definición** Formula crea o actualiza campos evaluando expresiones por registro.

**Búsqueda** Formula y expresiones; qué es; cómo usar formula y expresiones

**Para recordar** Una Formula normal calcula por fila, no por todo el grupo.

#### Calcular ingresos por línea

1. En items crea revenue Fixed Decimal 12.2 con [quantity] * [unit_price].
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** La línea 1 tiene revenue 100.00.

### Condiciones IF e IIF

**Clave** `condiciones-if-e-iif`

**Definición** IF THEN ELSEIF ELSE ENDIF permite elegir resultados; IIF expresa una condición y dos alternativas.

**Búsqueda** Formula y expresiones; Condiciones IF e IIF; Clasificar un pedido

**Para recordar** Cada rama debe devolver un tipo compatible.

#### Clasificar un pedido

1. Formula, campo segment V_String: IF [amount] >= 300 THEN "High" ELSEIF [amount] >= 150 THEN "Medium" ELSE "Low" ENDIF.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 101 Low, 102 Medium, 103 High.

### Switch

**Clave** `switch`

**Definición** Switch compara una expresión con alternativas y devuelve un valor por defecto si no coincide.

**Búsqueda** Formula y expresiones; Switch; Traducir estados

**Para recordar** El segundo argumento es el resultado por defecto.

#### Traducir estados

1. Formula: Switch([status], "Otro", "completed", "Completado", "cancelled", "Cancelado").
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 101 Completado, 104 Cancelado.

### Matemáticas y redondeo

**Clave** `matematicas-y-redondeo`

**Definición** Abs, Ceil, Floor, Mod, Pow, Sqrt y Round transforman números.

**Búsqueda** Formula y expresiones; Matemáticas y redondeo; Redondear un ratio

**Para recordar** Round en Alteryx recibe el múltiplo de redondeo, no el número de decimales.

#### Redondear un ratio

1. Text Input con x=12.345. Formula: Round([x], 0.01).
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 12.35.

### División y ratios

**Clave** `division-y-ratios`

**Definición** Una división calcula una proporción; protege los denominadores cero con una condición.

**Búsqueda** Formula y expresiones; División y ratios; Evitar división por cero

**Para recordar** Una tasa necesita un denominador definido.

#### Evitar división por cero

1. Text Input con x=3 y n=0. Formula: IF [n] = 0 THEN Null() ELSE 100.0 * [x] / [n] ENDIF.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** El porcentaje queda Null.

### Conversiones

**Clave** `conversiones`

**Definición** ToNumber y ToString convierten expresiones; Select también modifica tipos. ToDate y ToDateTime interpretan entradas compatibles.

**Búsqueda** Formula y expresiones; Conversiones; Convertir importe de texto

**Para recordar** Revisa los valores inválidos antes de convertirlos.

#### Convertir importe de texto

1. Text Input con txt="125.50". Formula: ToNumber([txt]).
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 125.5 como número.

### Operadores matemáticos

**Clave** `operadores-matematicos`

**Definición** Formula admite suma, resta, multiplicación, división y funciones matemáticas sobre expresiones numéricas.

**Búsqueda** Formula y expresiones; Operadores matemáticos; Probar cálculos

**Para recordar** Usa paréntesis para expresar prioridad y conserva precisión suficiente.

#### Probar cálculos

1. Text Input x=-9, y=4; Formula crea campos con Abs([x]), Sqrt([y]), Pow([y],2), Mod([y],3), Ceil(2.1), Floor(2.9).
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 9,2,16,1,3,2, respectivamente.

### IIF

**Clave** `iif`

**Definición** IIF recibe condición, valor si es verdadera y valor si es falsa.

**Búsqueda** Formula y expresiones; IIF; Crear bandera numérica

**Para recordar** Úsala para alternativas sencillas.

#### Crear bandera numérica

1. En pedidos, Formula crea flag Int32: IIF([status]="completed",1,0).
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 101:1; 104:0; suma de las banderas=6.

## Funciones de texto

**Clave** `funciones-de-texto`

### Definición

**Clave** `definicion`

**Definición** Las funciones de texto permiten estandarizar etiquetas, extraer partes y formar cadenas.

**Búsqueda** Funciones de texto; qué es; cómo usar funciones de texto

**Para recordar** Mantén el dato original si la transformación puede perder información.

#### Limpiar etiquetas

1. Text Input con txt="  Mexico  ". Formula: Trim([txt]).
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Mexico sin espacios extremos.

### UpperCase y LowerCase

**Clave** `uppercase-y-lowercase`

**Definición** Normalizan la capitalización de una cadena.

**Búsqueda** Funciones de texto; UpperCase y LowerCase; Normalizar emails

**Para recordar** Facilitan comparar claves textuales.

#### Normalizar emails

1. En leads crea email_norm con LowerCase(Trim([email])).
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Los registros 1, 2 y 3 tienen ana@example.com.

### Left, Right y Substring

**Clave** `left-right-y-substring`

**Definición** Extraen partes de cadenas; Substring usa posición inicial desde cero.

**Búsqueda** Funciones de texto; Left, Right y Substring; Extraer prefijo

**Para recordar** El segundo argumento de Substring es el índice inicial.

#### Extraer prefijo

1. Formula sobre Text Input code="MX-123": Left([code], 2), Right([code], 3) y Substring([code], 3, 3) en campos separados.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** MX, 123 y 123.

### Replace y Length

**Clave** `replace-y-length`

**Definición** Replace sustituye texto literal; Length cuenta caracteres.

**Búsqueda** Funciones de texto; Replace y Length; Cambiar separador

**Para recordar** Replace no interpreta una expresión regular.

#### Cambiar separador

1. Formula sobre code="MX-123": Replace([code], "-", "_") y Length([code]).
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** MX_123 y 6.

### Concatenación

**Clave** `concatenacion`

**Definición** El operador + concatena cadenas; convierte números explícitamente si es necesario.

**Búsqueda** Funciones de texto; Concatenación; Crear etiqueta

**Para recordar** No confundas suma numérica con unión de texto.

#### Crear etiqueta

1. Formula en clientes: [name] + "-" + ToString([customer_id]).
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Ana-1 para customer_id 1.

### RegEx en expresiones

**Clave** `regex-en-expresiones`

**Definición** REGEX_Match comprueba un patrón, REGEX_Replace sustituye coincidencias y REGEX_CountMatches las cuenta.

**Búsqueda** Funciones de texto; RegEx en expresiones; Extraer dígitos

**Para recordar** Una expresión regular describe un patrón, no texto literal necesariamente.

#### Extraer dígitos

1. Text Input code="MX-123". Formula: REGEX_Replace([code], "[^0-9]", "").
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 123 como texto.

### Contains, StartsWith y EndsWith

**Clave** `contains-startswith-y-endswith`

**Definición** Estas funciones comprueban si el texto contiene, comienza o termina con una cadena.

**Búsqueda** Funciones de texto; Contains, StartsWith y EndsWith; Comprobar una clave

**Para recordar** La coincidencia puede depender de la opción de sensibilidad a mayúsculas.

#### Comprobar una clave

1. Text Input code=MX-123; Formula Bool con Contains([code],"-") y EndsWith([code],"123").
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** True y True.

### REGEX_Match y REGEX_CountMatches

**Clave** `regex-match-y-regex-countmatches`

**Definición** REGEX_Match valida una expresión y REGEX_CountMatches cuenta coincidencias del patrón.

**Búsqueda** Funciones de texto; REGEX_Match y REGEX_CountMatches; Validar código

**Para recordar** Usa anclas para exigir coincidencia del texto completo.

#### Validar código

1. Text Input code=MX-123; Formula con REGEX_Match([code],"^[A-Z]{2}-[0-9]{3}$") y REGEX_CountMatches([code],"[0-9]").
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** True y 3.

## Fechas y horas

**Clave** `fechas-y-horas`

### Definición

**Clave** `definicion`

**Definición** Las funciones DateTime interpretan, formatean y calculan con fechas.

**Búsqueda** Fechas y horas; qué es; cómo usar fechas y horas

**Para recordar** Separa fecha real de su presentación como cadena.

#### Convertir fecha local

1. Text Input txt="15/09/2026". Formula Date: DateTimeParse([txt], "%d/%m/%Y").
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 2026-09-15.

### DateTimeFormat

**Clave** `datetimeformat`

**Definición** Convierte una fecha a texto según un patrón.

**Búsqueda** Fechas y horas; DateTimeFormat; Crear año-mes

**Para recordar** %Y es año de cuatro cifras, %m mes y %d día.

#### Crear año-mes

1. Formula en pedidos: DateTimeFormat([order_date], "%Y-%m").
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 101: 2026-08; 104: 2026-09.

### DateTimeYear, Month y Day

**Clave** `datetimeyear-month-y-day`

**Definición** Extraen componentes de la fecha.

**Búsqueda** Fechas y horas; DateTimeYear, Month y Day; Extraer componentes

**Para recordar** Para agrupar por mes de varios años, conserva también el año.

#### Extraer componentes

1. En pedidos crea campos con DateTimeYear([order_date]), DateTimeMonth([order_date]) y DateTimeDay([order_date]).
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 101: 2026, 8, 1.

### DateTimeAdd

**Clave** `datetimeadd`

**Definición** Desplaza una fecha por un número de unidades.

**Búsqueda** Fechas y horas; DateTimeAdd; Vencimiento

**Para recordar** El signo negativo resta tiempo.

#### Vencimiento

1. Formula sobre order_date: DateTimeAdd([order_date], 7, "days").
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 101: 2026-08-08 (o con hora 00:00:00 según tipo).

### DateTimeDiff

**Clave** `datetimediff`

**Definición** Calcula la diferencia entre dos instantes en una unidad indicada.

**Búsqueda** Fechas y horas; DateTimeDiff; Calcular antigüedad

**Para recordar** El orden de argumentos afecta el signo.

#### Calcular antigüedad

1. Text Input start=2026-09-01 y end=2026-09-10 como Date. Formula: DateTimeDiff([end], [start], "days").
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 9.

### DateTime Now y DateTimeNow

**Clave** `datetime-now-y-datetimenow`

**Definición** La herramienta Date Time Now genera una fila temporal; la función DateTimeNow devuelve la fecha y hora actual en una expresión.

**Búsqueda** Fechas y horas; DateTime Now y DateTimeNow; Registrar ejecución

**Para recordar** El resultado depende de la ejecución y zona horaria.

#### Registrar ejecución

1. Añade una Formula con DateTimeNow() a clientes.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 6 filas con una marca temporal de ejecución; no hay fecha fija esperada.

## NULL y limpieza

**Clave** `null-y-limpieza`

### Definición

**Clave** `definicion`

**Definición** Null representa ausencia de valor; no es cero ni una cadena vacía.

**Búsqueda** NULL y limpieza; qué es; cómo usar null y limpieza

**Para recordar** Comprueba nulos de forma explícita.

#### Detectar datos faltantes

1. En clientes Filter con IsNull([country]).
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** T: Diego; F: los otros 5 clientes.

### IsEmpty e IsNull

**Clave** `isempty-e-isnull`

**Definición** IsNull comprueba ausencia; IsEmpty permite comprobar cadenas vacías o nulas.

**Búsqueda** NULL y limpieza; IsEmpty e IsNull; Distinguir casos

**Para recordar** Los espacios no son una cadena vacía hasta limpiarlos.

**Nota** Asegúrate de que Text Input o Formula construya realmente un vacío distinto de Null.

#### Distinguir casos

1. Text Input con tres valores: Null real, cadena vacía y texto " ". Formula IsNull([txt]) e IsEmpty([txt]).
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Null: True/True; vacío: False/True; espacio: False/False.

### Reemplazar nulos

**Clave** `reemplazar-nulos`

**Definición** IF IsNull permite asignar un valor alternativo conservando los demás.

**Búsqueda** NULL y limpieza; Reemplazar nulos; Completar país

**Para recordar** No reemplaces todos los nulos por cero si el dato es desconocido.

#### Completar país

1. Formula: IF IsNull([country]) THEN "Unknown" ELSE [country] ENDIF.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Diego pasa a Unknown; los demás no cambian.

### Data Cleansing y Data Cleanse Pro

**Clave** `data-cleansing-y-data-cleanse-pro`

**Definición** Aplican transformaciones de limpieza a campos seleccionados, como eliminar espacios y tratar valores ausentes.

**Búsqueda** NULL y limpieza; Data Cleansing y Data Cleanse Pro; Limpiar emails

**Para recordar** Revisa las opciones activadas, no todas las limpiezas son deseables.

**Nota** Las opciones y disponibilidad dependen de la versión y edición.

#### Limpiar emails

1. En leads selecciona email y activa limpieza de espacios extremos y cambio a minúsculas en la herramienta disponible.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Registro 2 pasa a ana@example.com.

### Imputation

**Clave** `imputation`

**Definición** Sustituye valores faltantes mediante una estrategia estadística o constante.

**Búsqueda** NULL y limpieza; Imputation; Imputar importe

**Para recordar** No confundas un valor imputado con una observación real.

#### Imputar importe

1. Text Input con x=10, Null, 30 como Double. Imputation con media para x.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 10,20,30 en el campo imputado.

## Sort, Sample y Record ID

**Clave** `sort-sample-y-record-id`

### Definición

**Clave** `definicion`

**Definición** Sort ordena filas; Sample reduce su cantidad; Record ID añade identificadores secuenciales.

**Búsqueda** Sort, Sample y Record ID; qué es; cómo usar sort, sample y record id

**Para recordar** Ordena antes de tomar primeros registros o calcular por posición.

#### Top 2 pedidos

1. Sort amount descendente y order_id ascendente; Sample First N Rows, N=2.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Pedidos 106 y 108.

### Sort por varios campos

**Clave** `sort-por-varios-campos`

**Definición** Ordena por el primer campo y usa los siguientes para desempatar.

**Búsqueda** Sort, Sample y Record ID; Sort por varios campos; Orden cronológico

**Para recordar** El segundo criterio no sustituye al primero.

#### Orden cronológico

1. Sort por order_date ASC y order_id ASC.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 101,102,103,104,105,106,107,108.

### Sample y Select Records

**Clave** `sample-y-select-records`

**Definición** Sample toma primeras, últimas o ciertas proporciones de filas; Select Records selecciona rangos por posición.

**Búsqueda** Sort, Sample y Record ID; Sample y Select Records; Extraer filas concretas

**Para recordar** La posición depende del orden previo.

#### Extraer filas concretas

1. Sort pedidos por order_id; Select Records con rango 2-4.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 102,103,104.

### Random % Sample

**Clave** `random-sample`

**Definición** Selecciona una muestra aleatoria según cantidad o porcentaje configurado.

**Búsqueda** Sort, Sample y Record ID; Random % Sample; Muestrear pedidos

**Para recordar** Fija semilla cuando esté disponible si necesitas reproducibilidad.

#### Muestrear pedidos

1. Configura la herramienta para seleccionar 3 registros de pedidos.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 3 registros; los IDs dependen de la muestra.

### Record ID

**Clave** `record-id`

**Definición** Añade un número secuencial a cada fila en el orden recibido.

**Búsqueda** Sort, Sample y Record ID; Record ID; Numerar clientes

**Para recordar** No es una clave de negocio estable si cambia el orden.

#### Numerar clientes

1. Sort customer_id ascendente; Record ID con inicio 1.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Ana tiene 1 y Diego 6 en el nuevo campo.

### Tile y Multi-Field Binning

**Clave** `tile-y-multi-field-binning`

**Definición** Tile divide filas en grupos; Multi-Field Binning crea intervalos para campos numéricos.

**Búsqueda** Sort, Sample y Record ID; Tile y Multi-Field Binning; Separar importes

**Para recordar** Un intervalo no es una categoría de negocio por sí solo.

#### Separar importes

1. Sort amount ascendente; Tile con método de igual número de registros y 2 tiles sobre los 8 pedidos.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Dos grupos de 4 filas, si no se agrupa por otro campo.

## Unique y duplicados

**Clave** `unique-y-duplicados`

### Definición

**Clave** `definicion`

**Definición** Unique divide la primera aparición de cada clave (U) y sus repeticiones (D).

**Búsqueda** Unique y duplicados; qué es; cómo usar unique y duplicados

**Para recordar** Define qué campos constituyen un duplicado y qué fila conservar.

#### Identificar emails repetidos

1. Normaliza email con LowerCase(Trim(...)), ordena por lead_id y aplica Unique por email_norm.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** U: 1,4,5; D: 2,3,6.

### Duplicados por varios campos

**Clave** `duplicados-por-varios-campos`

**Definición** La clave puede ser una combinación de columnas.

**Búsqueda** Unique y duplicados; Duplicados por varios campos; Deduplicar por canal

**Para recordar** Dos registros con el mismo email pueden ser eventos distintos si cambia source.

#### Deduplicar por canal

1. En leads normalizados ordena lead_id y aplica Unique por email_norm y source.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** U: 1,3,4,5,6; D: 2.

### Conservar el más reciente

**Clave** `conservar-el-mas-reciente`

**Definición** Sort antes de Unique controla cuál aparición se conserva.

**Búsqueda** Unique y duplicados; Conservar el más reciente; Último pedido por cliente

**Para recordar** Ordena con un desempate estable.

#### Último pedido por cliente

1. Sort order_date DESC, order_id DESC; Unique por customer_id.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** U contiene 102,104,105,107,108 (orden de salida no garantizado).

## Summarize y agregaciones

**Clave** `summarize-y-agregaciones`

### Definición

**Clave** `definicion`

**Definición** Summarize reduce registros a resultados agregados; Group By define los grupos.

**Búsqueda** Summarize y agregaciones; qué es; cómo usar summarize y agregaciones

**Para recordar** Sin Group By se obtiene un agregado del flujo completo.

#### Ventas completadas

1. Filter status completed → Summarize: amount, Sum.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Una fila con 1500.

### Count y Count Records

**Clave** `count-y-count-records`

**Definición** Count cuenta registros en Summarize; Count Records devuelve el tamaño del flujo, incluso cuando no contiene filas.

**Búsqueda** Summarize y agregaciones; Count y Count Records; Contar pedidos

**Para recordar** Para contar pedidos después de un join, controla la granularidad.

#### Contar pedidos

1. Filter completed → Count Records.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 6.

### Count Distinct y Count Non Null

**Clave** `count-distinct-y-count-non-null`

**Definición** Count Distinct cuenta valores distintos; Count Non Null ignora nulos. Para contar valores distintos sin nulos usa Count Distinct Non Null cuando esté disponible.

**Búsqueda** Summarize y agregaciones; Count Distinct y Count Non Null; Contar clientes activos

**Para recordar** Una fila repetida no equivale a un cliente nuevo.

#### Contar clientes activos

1. Filter completed → Summarize customer_id, Count Distinct.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 4 clientes distintos.

### Sum, Average, Min y Max

**Clave** `sum-average-min-y-max`

**Definición** Calculan suma, media y extremos de un campo numérico dentro de cada grupo.

**Búsqueda** Summarize y agregaciones; Sum, Average, Min y Max; Describir importes

**Para recordar** Selecciona el campo y añade una acción por cálculo.

#### Describir importes

1. Filter completed → Summarize amount con Sum, Average, Min y Max.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 1500, 250, 100, 400.

### Median, Percentile y Mode

**Clave** `median-percentile-y-mode`

**Definición** Mediana y percentiles describen posiciones de la distribución; moda es el valor más frecuente.

**Búsqueda** Summarize y agregaciones; Median, Percentile y Mode; Calcular mediana

**Para recordar** La media no siempre representa el centro de los datos.

#### Calcular mediana

1. Text Input x=10,20,30,100; Summarize x, Median.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 25.

### Varianza y desviación estándar

**Clave** `varianza-y-desviacion-estandar`

**Definición** Miden dispersión; el cálculo puede usar una fórmula muestral o poblacional según la herramienta.

**Búsqueda** Summarize y agregaciones; Varianza y desviación estándar; Examinar dispersión

**Para recordar** Comprueba la convención antes de comparar con otro sistema.

#### Examinar dispersión

1. Text Input x=5,5,5; Summarize con Variance y Standard Deviation.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Ambos resultados son 0.

### Concatenate

**Clave** `concatenate`

**Definición** Summarize combina texto de varias filas usando separador configurable.

**Búsqueda** Summarize y agregaciones; Concatenate; Listar estados

**Para recordar** Ordena antes si necesitas una secuencia concreta; revisa comportamiento del motor.

**Nota** Concatenate Distinct requiere AMP en las versiones que ofrecen esa acción.

#### Listar estados

1. Text Input status=completed,cancelled; Summarize Concatenate con separador coma.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** completed,cancelled, si se conserva ese orden.

### Group By y varios campos

**Clave** `group-by-y-varios-campos`

**Definición** Cada combinación distinta de campos agrupados produce una fila.

**Búsqueda** Summarize y agregaciones; Group By y varios campos; Ventas por cliente

**Para recordar** La granularidad final la definen los campos Group By.

#### Ventas por cliente

1. Filter completed → Summarize customer_id Group By y amount Sum.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 1:300; 2:300; 3:150; 4:750.

### Filtrar agregados

**Clave** `filtrar-agregados`

**Definición** Filter después de Summarize equivale a la lógica de HAVING en SQL.

**Búsqueda** Summarize y agregaciones; Filtrar agregados; Clientes con al menos 2 pedidos completados

**Para recordar** Antes de agregar filtras pedidos; después filtras grupos.

#### Clientes con al menos 2 pedidos completados

1. Filter completed → Summarize customer_id Group By y Count → Filter Count >= 2.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Clientes 1 y 4, ambos con 2 pedidos.

### Weighted Average

**Clave** `weighted-average`

**Definición** Calcula una media que da peso distinto a cada registro.

**Búsqueda** Summarize y agregaciones; Weighted Average; Precio ponderado

**Para recordar** Una media de precios por producto no pondera las unidades vendidas automáticamente.

#### Precio ponderado

1. Text Input price,qty: 10,2 y 20,3. Weighted Average, price como valor y qty como peso.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 16.

## Join y relaciones

**Clave** `join-y-relaciones`

### Definición

**Clave** `definicion`

**Definición** Join combina registros de dos entradas usando campos o posiciones; produce L (solo izquierda), J (coincidencias) y R (solo derecha).

**Búsqueda** Join y relaciones; qué es; cómo usar join y relaciones

**Para recordar** J es la salida de coincidencias; L y R conservan únicamente no emparejados.

#### Unir clientes y pedidos

1. clientes a L y pedidos a R, Join por customer_id.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** J:8 registros; L:Diego; R:0.

### Join por varios campos

**Clave** `join-por-varios-campos`

**Definición** Cada par de campos configurado forma parte de la clave de coincidencia.

**Búsqueda** Join y relaciones; Join por varios campos; Cruzar metas

**Para recordar** Comprueba tipos compatibles, normalización y unicidad.

#### Cruzar metas

1. Text Input A: country=Mexico, month=8, sales=600; B: Mexico,8,500 y Mexico,9,700. Join country y month.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** J: una fila con sales 600 y meta 500.

### LEFT, RIGHT y FULL OUTER JOIN

**Clave** `left-right-y-full-outer-join`

**Definición** Se reconstruyen con Union de los anchors correspondientes, alineando campos por nombre.

**Búsqueda** Join y relaciones; LEFT, RIGHT y FULL OUTER JOIN; Conservar todos los clientes

**Para recordar** LEFT usa J+L; RIGHT usa J+R; FULL usa J+L+R.

**Nota** Alinea los campos de L/J y evita columnas duplicadas antes de Union.

#### Conservar todos los clientes

1. Join clientes/pedidos por customer_id; prepara nombres comunes de salida con Select y conecta L y J a Union por nombre.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 9 filas: 8 pedidos y Diego con order_id nulo.

### Anti-join

**Clave** `anti-join`

**Definición** Las salidas L y R identifican registros sin coincidencia.

**Búsqueda** Join y relaciones; Anti-join; Detectar clientes sin pedidos

**Para recordar** No es necesario buscar Null en una columna que admite nulos.

#### Detectar clientes sin pedidos

1. Usa anchor L de Join clientes/pedidos.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Diego.

### Cardinalidad y multiplicación de filas

**Clave** `cardinalidad-y-multiplicacion-de-filas`

**Definición** Un join uno-a-muchos repite la fila del lado uno; muchos-a-muchos multiplica coincidencias.

**Búsqueda** Join y relaciones; Cardinalidad y multiplicación de filas; Detectar doble conteo

**Para recordar** No sumes un total de pedido repetido por sus líneas.

#### Detectar doble conteo

1. Join pedidos e items por order_id. Compara Count Records antes y después.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 8 pedidos frente a 10 líneas; los pedidos 102 y 106 aparecen dos veces.

### Self join

**Clave** `self-join`

**Definición** Conecta dos copias de la misma fuente para relacionar filas consigo mismas.

**Búsqueda** Join y relaciones; Self join; Buscar pedidos del mismo cliente

**Para recordar** Identifica el significado de cada copia.

#### Buscar pedidos del mismo cliente

1. Duplica pedidos y Join por customer_id; Filter para left order_id menor que right order_id.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Pares 101/102, 103/104, 106/108.

### Join Multiple

**Clave** `join-multiple`

**Definición** Relaciona tres o más entradas mediante campos comunes.

**Búsqueda** Join y relaciones; Join Multiple; Cruzar tres fuentes

**Para recordar** Normaliza claves y revisa si conserva no coincidencias o solo coincidencias, según configuración.

#### Cruzar tres fuentes

1. Text Input A: id=1, name=Ana; B: id=1, ventas=300; C: id=1, meta=250. Join Multiple por id y conserva coincidencias de todas las entradas.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Una fila con Ana, ventas 300, meta 250.

## Union y otras combinaciones

**Clave** `union-y-otras-combinaciones`

### Definición

**Clave** `definicion`

**Definición** Union apila registros de varias entradas; no une por claves como Join.

**Búsqueda** Union y otras combinaciones; qué es; cómo usar union y otras combinaciones

**Para recordar** Alinea las columnas por nombre o posición de forma intencional.

#### Combinar meses

1. Filter pedidos por order_date anterior a 2026-09-01 y conecta T y F a Union por nombre.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 8 filas.

### Union por nombre y posición

**Clave** `union-por-nombre-y-posicion`

**Definición** Por nombre alinea campos iguales; por posición alinea según su orden.

**Búsqueda** Union y otras combinaciones; Union por nombre y posición; Combinar esquemas

**Para recordar** El mismo orden visual no garantiza el mismo significado.

#### Combinar esquemas

1. Text Input A: id,amount=1,100; B: amount,id=200,2. Union por nombre.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** id=1 amount=100; id=2 amount=200.

### Append Fields

**Clave** `append-fields`

**Definición** Agrega todas las combinaciones entre registros Target y Source (producto cartesiano).

**Búsqueda** Union y otras combinaciones; Append Fields; Agregar tipo de cambio

**Para recordar** N por M registros producen N×M combinaciones.

#### Agregar tipo de cambio

1. Conecta pedidos a T y Text Input exchange_rate=20 a S.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 8 filas con exchange_rate=20.

### Find Replace

**Clave** `find-replace`

**Definición** Busca valores de una entrada en una tabla de referencia para sustituir texto o anexar campos.

**Búsqueda** Union y otras combinaciones; Find Replace; Traducir países

**Para recordar** Las claves de referencia deben ser inequívocas.

#### Traducir países

1. Referencia country=Mexico, label=MX; Spain,ES; USA,US. Find Replace con coincidencia de campo completo y Append label.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Ana obtiene MX, Marta ES, John US; Diego no obtiene etiqueta.

### Fuzzy Match

**Clave** `fuzzy-match`

**Definición** Detecta coincidencias textuales aproximadas con reglas y umbrales configurables.

**Búsqueda** Union y otras combinaciones; Fuzzy Match; Revisar nombres similares

**Para recordar** Una coincidencia sugerida requiere validación, no es identidad probada.

#### Revisar nombres similares

1. Text Input id/name: 1,Ana Garcia; 2,Ana García; 3,Luis Perez. Fuzzy Match en modo purge, ID id, campo name y estilo de nombres; revisa pares.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** El par 1/2 es candidato a revisar según umbral y normalización; no se garantiza una puntuación exacta.

### Make Group

**Clave** `make-group`

**Definición** Agrupa IDs conectados por relaciones de pares, por ejemplo resultados de Fuzzy Match.

**Búsqueda** Union y otras combinaciones; Make Group; Agrupar posibles duplicados

**Para recordar** Una cadena de coincidencias puede formar un grupo transitivo.

#### Agrupar posibles duplicados

1. Text Input pares 1/2 y 2/3; Make Group con esos dos campos.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Los IDs 1,2,3 pertenecen al mismo grupo.

## Parse y estructuras anidadas

**Clave** `parse-y-estructuras-anidadas`

### Definición

**Clave** `definicion`

**Definición** Las herramientas Parse convierten texto o estructuras serializadas en campos utilizables.

**Búsqueda** Parse y estructuras anidadas; qué es; cómo usar parse y estructuras anidadas

**Para recordar** Define el formato de origen antes de dividir o convertir.

#### Separar una clave

1. Text Input code=MX-123; Text To Columns, delimitador -, 2 columnas.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** MX y 123.

### Text To Columns

**Clave** `text-to-columns`

**Definición** Divide texto por delimitadores en columnas o en filas.

**Búsqueda** Parse y estructuras anidadas; Text To Columns; Expandir productos

**Para recordar** En modo filas aumenta la cantidad de registros.

#### Expandir productos

1. Text Input tags=Mouse,Laptop; Text To Columns con coma y Split to Rows.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 2 filas: Mouse y Laptop.

### RegEx Tool

**Clave** `regex-tool`

**Definición** Permite analizar, reemplazar, validar o tokenizar patrones.

**Búsqueda** Parse y estructuras anidadas; RegEx Tool; Separar código

**Para recordar** Los grupos entre paréntesis permiten extraer partes.

#### Separar código

1. Text Input code=MX-123; RegEx modo Parse con ^([A-Z]+)-([0-9]+)$ y dos campos de salida.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** MX y 123.

### DateTime Tool

**Clave** `datetime-tool`

**Definición** Convierte texto a fecha/hora o fecha/hora a texto según formato seleccionado.

**Búsqueda** Parse y estructuras anidadas; DateTime Tool; Leer fecha regional

**Para recordar** El patrón debe coincidir con la entrada.

#### Leer fecha regional

1. Text Input txt=15/09/2026; DateTime, String to Date/Time, formato dd/MM/yyyy según selector.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Fecha 2026-09-15 (con hora si corresponde).

### JSON Parse y JSON Build

**Clave** `json-parse-y-json-build`

**Definición** JSON Parse descompone texto JSON; JSON Build reconstruye estructuras desde nombres/rutas y valores compatibles.

**Búsqueda** Parse y estructuras anidadas; JSON Parse y JSON Build; Leer respuesta

**Para recordar** Distingue ruta, valor y tipo; JSON Build puede estar en Laboratory.

#### Leer respuesta

1. Text Input payload con {"order_id":101,"amount":100}; JSON Parse sobre payload.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Rutas order_id y amount con valores 101 y 100 en las columnas de valor correspondientes.

### XML Parse

**Clave** `xml-parse`

**Definición** Extrae elementos y atributos del XML configurado.

**Búsqueda** Parse y estructuras anidadas; XML Parse; Leer XML sencillo

**Para recordar** Selecciona el nodo que representa cada registro.

**Nota** Comprueba opciones de elementos hijos según la versión.

#### Leer XML sencillo

1. Text Input xml con <order><id>101</id><amount>100</amount></order>; XML Parse, nodo order y salida de campos hijos.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Campos hijos id=101 y amount=100.

## Transformación de forma

**Clave** `transformacion-de-forma`

### Definición

**Clave** `definicion`

**Definición** Cross Tab y Transpose modifican la forma de una tabla sin representar por sí mismos nuevos hechos.

**Búsqueda** Transformación de forma; qué es; cómo usar transformación de forma

**Para recordar** Define el identificador y el significado de cada fila de salida.

#### Pasar de largo a ancho

1. Text Input id,metric,value: 1,ventas,100; 1,costos,60. Cross Tab por id, encabezados metric, valores value, Sum.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** id=1, ventas=100, costos=60.

### Transpose

**Clave** `transpose`

**Definición** Conserva campos clave y convierte columnas de datos en pares Name/Value.

**Búsqueda** Transformación de forma; Transpose; Normalizar indicadores

**Para recordar** Una fila con dos medidas se convierte en dos registros.

#### Normalizar indicadores

1. Text Input id=1, ventas=100, costos=60. Transpose: Key=id, Data=ventas,costos.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 1/ventas/100 y 1/costos/60.

### Cross Tab

**Clave** `cross-tab`

**Definición** Crea columnas a partir de los valores distintos de un campo.

**Búsqueda** Transformación de forma; Cross Tab; Comparar países por estado

**Para recordar** Si hay varias filas para una celda, configura una agregación apropiada.

#### Comparar países por estado

1. Join clientes/pedidos, Cross Tab Group By country, encabezados status, valores amount, Sum.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Mexico completed=600 y cancelled=250; Spain completed=150 y cancelled=50; USA completed=750 (sin cancelación).

### Arrange y Make Columns

**Clave** `arrange-y-make-columns`

**Definición** Arrange reorganiza conjuntos de campos repetidos; Make Columns distribuye filas en varias columnas.

**Búsqueda** Transformación de forma; Arrange y Make Columns; Distribuir una lista

**Para recordar** Úsalos para adaptar layouts, no para inventar relaciones.

#### Distribuir una lista

1. Text Input item=A,B,C,D; Make Columns con 2 columnas y orden horizontal.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Dos filas de dos elementos: A/B y C/D, según orientación elegida.

## Cálculos entre filas y ventanas

**Clave** `calculos-entre-filas-y-ventanas`

### Definición

**Clave** `definicion`

**Definición** Multi-Row Formula, Running Total y Rank permiten cálculos que dependen de otras filas sin perder el detalle.

**Búsqueda** Cálculos entre filas y ventanas; qué es; cómo usar cálculos entre filas y ventanas

**Para recordar** Ordena y define grupos antes de aplicar cálculos secuenciales.

#### Acumular ventas

1. Filter completed → Sort order_date,order_id ASC → Running Total sobre amount.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Acumulados 100,300,600,750,1150,1500.

### Multi-Row Formula y LAG

**Clave** `multi-row-formula-y-lag`

**Definición** Las referencias [Row-1:campo] y [Row+1:campo] acceden a filas vecinas.

**Búsqueda** Cálculos entre filas y ventanas; Multi-Row Formula y LAG; Venta anterior

**Para recordar** Configura el valor para filas inexistentes; no cruces grupos accidentalmente.

#### Venta anterior

1. Filter completed → Sort order_date,order_id → Multi-Row Formula crea previous_amount Double con [Row-1:amount]; filas inexistentes Null.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 101 Null; 102 100; 103 200; 105 300; 106 150; 108 400.

### Grupos y numeración

**Clave** `grupos-y-numeracion`

**Definición** Group By en Multi-Row Formula o Running Total reinicia cálculos por grupo; Record ID numera globalmente.

**Búsqueda** Cálculos entre filas y ventanas; Grupos y numeración; Numerar pedidos por cliente

**Para recordar** Equivale al concepto de PARTITION BY, no a Summarize.

#### Numerar pedidos por cliente

1. Sort customer_id,order_date,order_id; Multi-Row Formula crea seq Int32, Group By customer_id, fila inexistente Null, expresión IF IsNull([Row-1:seq]) THEN 1 ELSE [Row-1:seq]+1 ENDIF.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Cliente 1: 101=1,102=2; cliente 4:106=1,108=2.

### Running Total

**Clave** `running-total`

**Definición** Suma progresivamente valores en el orden de entrada.

**Búsqueda** Cálculos entre filas y ventanas; Running Total; Acumular por cliente

**Para recordar** Usa agrupación cuando quieras un acumulado independiente por cliente.

#### Acumular por cliente

1. Filter completed → Sort customer_id,order_date,order_id → Running Total amount agrupado por customer_id.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Cliente 1:100,300; cliente 4:400,750.

### Rank y Dense Rank

**Clave** `rank-y-dense-rank`

**Definición** Rank permite puestos con saltos por empate; Dense Ranking enumera niveles sin saltos. Ordinal Ranking asigna posiciones individuales.

**Búsqueda** Cálculos entre filas y ventanas; Rank y Dense Rank; Comparar empates

**Para recordar** La regla de empate debe responder al objetivo del ranking.

**Nota** Rank apareció en Designer 2024.2 y requiere AMP; revisa edición.

#### Comparar empates

1. Filter completed → Summarize total por customer_id → Rank descendente por total, genera Standard/Competition Ranking y Dense Ranking según etiquetas disponibles.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 750:1/1; 300:2/2 (dos clientes); 150:4/3.

### Promedio móvil y LEAD

**Clave** `promedio-movil-y-lead`

**Definición** Multi-Row Formula puede usar varias filas vecinas, por ejemplo para promedios móviles o el valor siguiente.

**Búsqueda** Cálculos entre filas y ventanas; Promedio móvil y LEAD; Promedio de dos pedidos

**Para recordar** Decide qué hacer con los bordes de la ventana.

#### Promedio de dos pedidos

1. Filter completed → Sort cronológico → Multi-Row Formula con 1 fila vecina, Null fuera del grupo, expresión IF IsNull([Row-1:amount]) THEN [amount] ELSE ([amount]+[Row-1:amount])/2 ENDIF.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Primer promedio 100; segundo 150; tercero 250.

### Multi-Field Formula

**Clave** `multi-field-formula`

**Definición** Aplica una expresión a varios campos seleccionados usando [_CurrentField_].

**Búsqueda** Cálculos entre filas y ventanas; Multi-Field Formula; Redondear columnas

**Para recordar** No equivale a Multi-Row Formula: recorre columnas, no filas vecinas.

#### Redondear columnas

1. Text Input a=1.234,b=2.345 como Double. Multi-Field Formula selecciona ambos, expresión Round([_CurrentField_],0.01).
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 1.23 y 2.35.

### Generate Rows

**Clave** `generate-rows`

**Definición** Crea una secuencia aplicando inicialización, condición y actualización.

**Búsqueda** Cálculos entre filas y ventanas; Generate Rows; Crear calendario de días

**Para recordar** La condición debe terminar en un número finito de iteraciones.

#### Crear calendario de días

1. Generate Rows crea day Int32: inicialización 1, condición [day]<=3, incremento [day]+1.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 1,2,3.

### LEAD y comparación futura

**Clave** `lead-y-comparacion-futura`

**Definición** Multi-Row Formula accede a la fila siguiente mediante Row+1.

**Búsqueda** Cálculos entre filas y ventanas; LEAD y comparación futura; Traer importe siguiente

**Para recordar** Ordena por el criterio que define qué fila es siguiente.

#### Traer importe siguiente

1. Filter completed → Sort order_date,order_id → Multi-Row Formula crea next_amount Double con [Row+1:amount] y Null para fila inexistente.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 101:200; 108:Null.

## Calidad de datos y pruebas

**Clave** `calidad-de-datos-y-pruebas`

### Definición

**Clave** `definicion`

**Definición** Valida valores, esquema, unicidad, integridad y conciliación antes de entregar datos.

**Búsqueda** Calidad de datos y pruebas; qué es; cómo usar calidad de datos y pruebas

**Para recordar** Una ejecución sin errores no garantiza datos correctos.

#### Verificar totales

1. Filter completed → Summarize amount Sum. Compara con el total conocido 1500 mediante Test o revisión en Browse.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** La prueba pasa si el total es 1500.

### Field Info y esquema

**Clave** `field-info-y-esquema`

**Definición** Field Info devuelve metadatos como nombre, tipo y tamaño de campos.

**Búsqueda** Calidad de datos y pruebas; Field Info y esquema; Auditar esquema

**Para recordar** Un cambio de tipo puede romper un workflow sin cambiar nombres.

#### Auditar esquema

1. Conecta Field Info después de Select de pedidos.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Una fila por cada uno de los 5 campos definidos en pedidos.

### Basic Data Profile y Field Summary

**Clave** `basic-data-profile-y-field-summary`

**Definición** Describen distribución, valores faltantes y características de los campos.

**Búsqueda** Calidad de datos y pruebas; Basic Data Profile y Field Summary; Perfilar clientes

**Para recordar** Utiliza el perfil para detectar problemas, no para corregirlos automáticamente.

**Nota** Field Summary puede requerir Predictive Tools.

#### Perfilar clientes

1. Conecta Basic Data Profile o Field Summary según disponibilidad.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** country contiene un valor nulo entre 6 filas; revisa métricas de la herramienta.

### Validación y registros rechazados

**Clave** `validacion-y-registros-rechazados`

**Definición** Filter separa filas válidas e inválidas usando reglas explícitas.

**Búsqueda** Calidad de datos y pruebas; Validación y registros rechazados; Validar montos

**Para recordar** Conserva motivos de rechazo para corregir el origen.

#### Validar montos

1. Text Input amount=100,-10,Null. Filter NOT IsNull([amount]) AND [amount]>=0.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** T:100; F:-10 y Null.

### Test, Message y Expect Equals

**Clave** `test-message-y-expect-equals`

**Definición** Test comprueba condiciones, Message emite avisos/errores y Expect Equals compara valores o resultados de prueba según configuración.

**Búsqueda** Calidad de datos y pruebas; Test, Message y Expect Equals; Comprobar cantidad de registros

**Para recordar** Haz fallar el flujo ante una discrepancia crítica.

**Nota** Configura Message como error si el proceso debe detenerse; Expect Equals depende de disponibilidad.

#### Comprobar cantidad de registros

1. clientes → Count Records → Test: la única fila debe tener Count=6. Cambia condición a 7 para probar fallo.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Primera ejecución pasa; segunda informa una prueba fallida.

### Conciliación y outliers

**Clave** `conciliacion-y-outliers`

**Definición** Conciliar compara totales o claves entre fuentes; un outlier es una observación fuera de un criterio definido.

**Búsqueda** Calidad de datos y pruebas; Conciliación y outliers; Validar totales de líneas

**Para recordar** No borres un outlier sin una regla de negocio.

#### Validar totales de líneas

1. Formula revenue en items; Summarize por order_id; Join con pedidos y Filter total_lineas distinto de amount.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 0 diferencias con los datos compartidos.

## Métricas de negocio

**Clave** `metricas-de-negocio`

### Definición

**Clave** `definicion`

**Definición** Una métrica combina reglas de negocio, granularidad, filtros y cálculos para responder una pregunta.

**Búsqueda** Métricas de negocio; qué es; cómo usar métricas de negocio

**Para recordar** Define numerador, denominador, periodo y población.

#### Calcular ticket promedio

1. Filter completed → Summarize Average de amount.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 250 por pedido completado.

### Tasas y porcentajes

**Clave** `tasas-y-porcentajes`

**Definición** Un porcentaje divide un subconjunto por una población comparable.

**Búsqueda** Métricas de negocio; Tasas y porcentajes; Tasa de finalización

**Para recordar** No filtres el denominador antes de contar si quieres una tasa global.

#### Tasa de finalización

1. Formula flag=IIF([status]="completed",1,0); Summarize Sum flag y Count; Formula 100.0*[Sum_flag]/[Count] usando nombres reales de salida.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 75%.

### Segmentación y top N

**Clave** `segmentacion-y-top-n`

**Definición** Clasifica entidades según agregados y selecciona los mejores según un criterio.

**Búsqueda** Métricas de negocio; Segmentación y top N; Top de clientes

**Para recordar** Clasifica al nivel cliente después de agregar pedidos.

#### Top de clientes

1. Filter completed → Summarize por cliente, Sum amount → Sort total DESC, customer_id ASC → Sample First 2.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Cliente 4 (750) y cliente 1 (300).

### Comparación temporal

**Clave** `comparacion-temporal`

**Definición** Agrupa por periodo y compara con el periodo anterior usando Multi-Row Formula.

**Búsqueda** Métricas de negocio; Comparación temporal; Variación mensual

**Para recordar** Ordena por periodo y completa los periodos faltantes si son relevantes.

#### Variación mensual

1. Filter completed → Formula year_month → Summarize por year_month Sum amount → Sort year_month → Multi-Row Formula resta [Row-1:total] del total actual.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Agosto 600; septiembre 900; diferencia septiembre +300.

### Cohortes y retención

**Clave** `cohortes-y-retencion`

**Definición** Una cohorte agrupa entidades por fecha de inicio; retención mide cuántas regresan en un periodo posterior.

**Búsqueda** Métricas de negocio; Cohortes y retención; Retención de compradores

**Para recordar** Cuenta clientes distintos, no transacciones.

#### Retención de compradores

1. Filter completed → agrupa por cliente y mes, conserva una fila por combinación; identifica primer mes con Summarize Min y Join; cuenta clientes de agosto que aparecen en septiembre.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Cohorte agosto: clientes 1 y 2; ninguno compra en septiembre; retención 0/2=0%.

### Churn y funnel

**Clave** `churn-y-funnel`

**Definición** Churn mide pérdida bajo una definición de inactividad; funnel mide avance entre etapas con población y periodo coherentes.

**Búsqueda** Métricas de negocio; Churn y funnel; Conversión de registros

**Para recordar** No confundas ausencia de pedidos con abandono confirmado.

#### Conversión de registros

1. clientes → Join pedidos completados → Summarize Count Distinct customer_id; divide entre Count Records de clientes.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 4/6 = 66.67% de clientes con compra completada.

### Inventario y conciliación financiera

**Clave** `inventario-y-conciliacion-financiera`

**Definición** Analiza movimientos, existencias y diferencias entre fuentes a una granularidad definida.

**Búsqueda** Métricas de negocio; Inventario y conciliación financiera; Unidades vendidas

**Para recordar** El precio del catálogo no siempre es el precio de la transacción.

#### Unidades vendidas

1. Join items y pedidos; Filter completed; Summarize por product_id, Sum quantity.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Producto 1: 4; producto 2: 5; producto 3: 6, según las líneas compartidas.

### Fecha de primera compra y antigüedad

**Clave** `fecha-de-primera-compra-y-antiguedad`

**Definición** La primera compra por cliente se calcula con Min de la fecha; DateTimeDiff calcula días respecto al alta.

**Búsqueda** Métricas de negocio; Fecha de primera compra y antigüedad; Medir activación

**Para recordar** Une a la dimensión cliente después de agregar si solo necesitas sus atributos.

#### Medir activación

1. Filter completed → Summarize customer_id Group By, order_date Min → Join clientes → Formula DateTimeDiff([Min_order_date],[signup_date],"days").
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Ana tiene 203 días entre 2026-01-10 y 2026-08-01.

## Procesamiento dinámico

**Clave** `procesamiento-dinamico`

### Definición

**Clave** `definicion`

**Definición** Las herramientas dinámicas adaptan el proceso al contenido o metadatos de entrada.

**Búsqueda** Procesamiento dinámico; qué es; cómo usar procesamiento dinámico

**Para recordar** Controla qué variaciones son válidas para evitar cambios silenciosos.

#### Seleccionar importes dinámicamente

1. Text Input id=1, amount=100, tax=16. Dynamic Select por tipo numérico tras convertir los tres campos a Int32.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Se conservan los 3 campos numéricos.

### Dynamic Rename

**Clave** `dynamic-rename`

**Definición** Cambia nombres de campos usando fórmulas, primeras filas o una referencia, según modo.

**Búsqueda** Procesamiento dinámico; Dynamic Rename; Renombrar a minúsculas

**Para recordar** Valida que los nombres resultantes sean únicos.

**Nota** Usa la variable de nombre de campo que ofrece el editor de tu versión.

#### Renombrar a minúsculas

1. Text Input con encabezados ID y AMOUNT. Dynamic Rename en modo Formula con LowerCase([_CurrentField_]) si el editor muestra esa variable.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Encabezados id y amount.

### Dynamic Select

**Clave** `dynamic-select`

**Definición** Selecciona campos según tipo o condición sobre metadatos.

**Búsqueda** Procesamiento dinámico; Dynamic Select; Conservar números

**Para recordar** Útil cuando el esquema incorpora columnas nuevas de la misma clase.

#### Conservar números

1. clientes con customer_id Int32, name y country V_WString, signup_date Date; Dynamic Select por tipo Int32.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Solo customer_id.

### Dynamic Replace

**Clave** `dynamic-replace`

**Definición** Evalúa reglas de reemplazo recibidas desde otra entrada para actualizar campos dinámicamente.

**Búsqueda** Procesamiento dinámico; Dynamic Replace; Reclasificar código

**Para recordar** Las reglas deben incluir campo objetivo, condición y valor/expresión de reemplazo según configuración.

#### Reclasificar código

1. Text Input status=old; tabla de reglas con destino status, condición [status]="old", reemplazo "new". Mapea campos en Dynamic Replace.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** status pasa a new si la regla está configurada correctamente.

## Control de ejecución y depuración

**Clave** `control-de-ejecucion-y-depuracion`

### Definición

**Clave** `definicion`

**Definición** Los mecanismos de control organizan cuándo o si se ejecutan ramas del workflow.

**Búsqueda** Control de ejecución y depuración; qué es; cómo usar control de ejecución y depuración

**Para recordar** El dibujo de izquierda a derecha no garantiza un orden temporal entre ramas independientes.

#### Evitar colisión de archivos

1. Crea dos ramas que escriben archivos distintos; inspecciona mensajes de ambas al ejecutar.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Ambas salidas se generan; no presupongas cuál termina primero.

### Block Until Done

**Clave** `block-until-done`

**Definición** Entrega datos por sus anchors numerados en secuencia para controlar etapas posteriores dentro de sus límites.

**Búsqueda** Control de ejecución y depuración; Block Until Done; Escribir y luego leer

**Para recordar** No es un orquestador universal de ramas independientes.

**Nota** Consulta restricciones con AMP y herramientas downstream.

#### Escribir y luego leer

1. Conecta un flujo pequeño a Block Until Done; salida 1 a Output Data de prueba y salida 2 a una etapa que depende de esa escritura; valida en mensajes.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** La primera salida se procesa antes de la segunda según el comportamiento documentado del motor.

### Control Container

**Clave** `control-container`

**Definición** Controla ejecución de grupos de herramientas mediante conexiones de control y señales de finalización.

**Búsqueda** Control de ejecución y depuración; Control Container; Encadenar dos etapas

**Para recordar** No confundir con Tool Container, que organiza visualmente.

**Nota** Requiere AMP y versión compatible.

#### Encadenar dos etapas

1. En AMP coloca exportación de clientes en un Control Container; conecta su salida de control al contenedor de validación.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** La segunda etapa se habilita tras la señal de la primera.

### Detour y Detour End

**Clave** `detour-y-detour-end`

**Definición** Permiten elegir entre rutas alternativas y reunir la ruta activa.

**Búsqueda** Control de ejecución y depuración; Detour y Detour End; Elegir ruta de prueba

**Para recordar** No son equivalentes a Filter, que divide registros.

#### Elegir ruta de prueba

1. Text Input x=1 → Detour; rama A Formula x=[x]+1 y rama B x=[x]+10; Detour End.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Salida 2 o 11 según ruta configurada.

### Throttle y Runner

**Clave** `throttle-y-runner`

**Definición** Throttle limita flujo de registros; Runner invoca otro workflow cuando está disponible.

**Búsqueda** Control de ejecución y depuración; Throttle y Runner; Limitar un lote

**Para recordar** Limitar velocidad no asegura éxito de un servicio externo.

#### Limitar un lote

1. Text Input con 20 filas; Throttle a 5 registros/segundo; Browse.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Las 20 filas pasan con velocidad limitada; tiempo exacto variable.

### Workflow Configuration, Constants y Events

**Clave** `workflow-configuration-constants-y-events`

**Definición** Runtime configura motor y recursos; constants permiten reutilizar valores; events reaccionan a momentos de ejecución.

**Búsqueda** Control de ejecución y depuración; Workflow Configuration, Constants y Events; Usar una constante

**Para recordar** Las constantes son parámetros, no columnas del flujo.

**Nota** Usa sintaxis insertada por el editor; eventos dependen de permisos y entorno.

#### Usar una constante

1. Crea User.Region con valor Mexico; en Formula usa el selector de constantes para asignarla a una columna de clientes.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** La nueva columna contiene Mexico en 6 filas.

## Macros

**Clave** `macros`

### Definición

**Clave** `definicion`

**Definición** Una macro empaqueta un workflow como herramienta reutilizable, almacenada en YXMC.

**Búsqueda** Macros; qué es; cómo usar macros

**Para recordar** Define entradas, salidas y parámetros como contrato.

#### Reutilizar limpieza

1. Crea Macro Input con muestra de leads, Formula email_norm, Macro Output; configura Standard Macro y guarda. Inserta en un nuevo flujo con leads.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 6 registros con email_norm.

### Macro Input y Macro Output

**Clave** `macro-input-y-macro-output`

**Definición** Definen los anchors de datos de una macro.

**Búsqueda** Macros; Macro Input y Macro Output; Crear un puerto de entrada

**Para recordar** Usa esquema de ejemplo representativo y conserva los campos necesarios.

#### Crear un puerto de entrada

1. Construye una macro de una entrada y una salida que selecciona customer_id y name; inserta en flujo de clientes.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 6 filas, 2 columnas.

### Control Parameter y Action

**Clave** `control-parameter-y-action`

**Definición** Control Parameter proporciona el valor para cada ejecución de una Batch Macro; Action actualiza una configuración interna.

**Búsqueda** Macros; Control Parameter y Action; Cambiar filtro por lote

**Para recordar** El parámetro modifica la configuración, no se convierte automáticamente en columna.

**Nota** Revisa salida de esquema y opción de combinación.

#### Cambiar filtro por lote

1. Crea una Batch Macro con clientes de entrada, Filter por country, Control Parameter y Action que reemplaza el valor literal del filtro; alimenta Mexico y USA.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Dos ejecuciones: Mexico 2 filas, USA 1 fila.

### Batch Macro

**Clave** `batch-macro`

**Definición** Repite un proceso para cada registro de control y reúne salidas de las ejecuciones.

**Búsqueda** Macros; Batch Macro; Procesar países

**Para recordar** El conjunto de datos de control determina cuántas veces corre.

#### Procesar países

1. Usa la macro parametrizada de la ficha anterior con control Mexico,Spain,USA.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 3 ejecuciones con 5 clientes no nulos en total.

### Iterative Macro

**Clave** `iterative-macro`

**Definición** Realimenta una salida como entrada hasta cumplir la condición de parada o el límite de iteraciones.

**Búsqueda** Macros; Iterative Macro; Incrementar hasta tres

**Para recordar** Define salida final, realimentación y límite máximo.

**Nota** Requiere configurar anchors de iteración y límite superior a 3.

#### Incrementar hasta tres

1. Macro Input n=0; Formula n=[n]+1; Filter n<3; T a Macro Output de iteración, F a Macro Output final; configura iteración en Interface Designer.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Salida final n=3.

## Analytic Apps e interfaz

**Clave** `analytic-apps-e-interfaz`

### Definición

**Clave** `definicion`

**Definición** Una Analytic App permite ejecutar un flujo con parámetros elegidos por el usuario sin editar el canvas.

**Búsqueda** Analytic Apps e interfaz; qué es; cómo usar analytic apps e interfaz

**Para recordar** Guarda como YXWZ y prueba la interfaz antes de compartir.

#### Filtrar por país

1. Crea app con clientes → Filter → Output Data; Text Box y Action que cambian el valor del filtro. Ejecuta app con Mexico.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Archivo de salida con Ana y Luis.

### Drop Down y List Box

**Clave** `drop-down-y-list-box`

**Definición** Drop Down selecciona un valor; List Box permite seleccionar varios.

**Búsqueda** Analytic Apps e interfaz; Drop Down y List Box; Elegir región

**Para recordar** Convierte las selecciones a una condición compatible sin concatenar entradas inseguras.

#### Elegir región

1. Drop Down con Mexico, Spain, USA y Action sobre Filter. Ejecuta eligiendo Spain.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Marta y Sofia.

### Text Box, Numeric Up Down y Date

**Clave** `text-box-numeric-up-down-y-date`

**Definición** Recogen texto, números y fechas para parametrizar herramientas.

**Búsqueda** Analytic Apps e interfaz; Text Box, Numeric Up Down y Date; Elegir monto mínimo

**Para recordar** Valida tipos y límites de parámetros.

#### Elegir monto mínimo

1. Numeric Up Down con mínimo 0; Action actualiza umbral de Filter amount>=200; ejecuta con 300.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Pedidos 103,106,108.

### File Browse y Folder Browse

**Clave** `file-browse-y-folder-browse`

**Definición** Permiten elegir un archivo o una carpeta desde la interfaz.

**Búsqueda** Analytic Apps e interfaz; File Browse y Folder Browse; Elegir un CSV

**Para recordar** Las rutas deben ser accesibles al usuario o worker que ejecuta.

#### Elegir un CSV

1. File Browse conectado por Action a Input Data; selecciona clientes.csv en la app.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 6 clientes leídos.

### Condition y Error Message

**Clave** `condition-y-error-message`

**Definición** Condition evalúa preguntas de interfaz y Error Message puede impedir la ejecución ante parámetros inválidos.

**Búsqueda** Analytic Apps e interfaz; Condition y Error Message; Rechazar umbral

**Para recordar** Valida entradas antes de iniciar cálculos.

#### Rechazar umbral

1. Crea Text Box para monto y condición de interfaz que detecta entrada vacía; conecta Error Message con texto Monto requerido.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Una entrada vacía impide ejecutar la app.

### Interface Designer

**Clave** `interface-designer`

**Definición** Configura presentación, propiedades, pruebas y opciones de salida de apps y macros.

**Búsqueda** Analytic Apps e interfaz; Interface Designer; Probar interfaz

**Para recordar** Prueba valores válidos e inválidos con Debug/Test.

#### Probar interfaz

1. Abre Interface Designer de la app por país, ejecuta prueba con USA y revisa salida.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** John aparece en el resultado.

### Check Box, Radio Button y Tree

**Clave** `check-box-radio-button-y-tree`

**Definición** Recogen selecciones booleanas, exclusivas o jerárquicas según el control.

**Búsqueda** Analytic Apps e interfaz; Check Box, Radio Button y Tree; Elegir incluir cancelados

**Para recordar** Conecta preguntas y acciones explícitamente a la configuración que modifican.

#### Elegir incluir cancelados

1. Crea una app con Check Box y Action que actualiza una condición de Filter para permitir todos los estados o solo completed.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Marcado para incluir todos: 8 pedidos; desmarcado: 6.

## Bases de datos e In-Database

**Clave** `bases-de-datos-e-in-database`

### Definición

**Clave** `definicion`

**Definición** Las herramientas In-DB construyen operaciones que se ejecutan en una base compatible en vez de extraer todos los datos a Designer.

**Búsqueda** Bases de datos e In-Database; qué es; cómo usar bases de datos e in-database

**Para recordar** Data Stream Out marca el paso hacia procesamiento local.

**Nota** Requiere driver, permisos y motor compatible; el SQL generado depende del dialecto.

#### Agregar en origen

1. Carga pedidos en una base de prueba. Connect In-DB → Summarize In-DB sumando amount → Data Stream Out.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Una fila con 1800.

### Connect In-DB y Browse In-DB

**Clave** `connect-in-db-y-browse-in-db`

**Definición** Connect In-DB establece conexión y selecciona tabla o consulta; Browse In-DB permite examinar una muestra.

**Búsqueda** Bases de datos e In-Database; Connect In-DB y Browse In-DB; Inspeccionar pedidos remotos

**Para recordar** Comprueba permisos y tamaño de muestra.

#### Inspeccionar pedidos remotos

1. Conecta a la tabla pedidos compartida en una base compatible y configura Browse In-DB para al menos 8 filas.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Se pueden inspeccionar los 8 pedidos.

### Filter, Select y Formula In-DB

**Clave** `filter-select-y-formula-in-db`

**Definición** Filtran, proyectan o calculan campos mediante expresiones compatibles con el motor remoto.

**Búsqueda** Bases de datos e In-Database; Filter, Select y Formula In-DB; Calcular impuesto

**Para recordar** La sintaxis SQL del motor no es la sintaxis de Formula local.

#### Calcular impuesto

1. Connect In-DB a pedidos → Filter In-DB status='completed' → Formula In-DB crea tax con amount*0.16 → Select In-DB order_id,tax.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 101:16; 6 filas.

### Join, Union y Summarize In-DB

**Clave** `join-union-y-summarize-in-db`

**Definición** Realizan combinación y agregación dentro de la base.

**Búsqueda** Bases de datos e In-Database; Join, Union y Summarize In-DB; Ventas por país

**Para recordar** Las entradas deben pertenecer a un entorno compatible; evita transferencias innecesarias.

#### Ventas por país

1. Conecta clientes y pedidos del mismo origen → Join In-DB por customer_id → Filter In-DB completed → Summarize In-DB por country y suma amount.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Mexico 600, Spain 150, USA 750.

### Data Stream In y Out

**Clave** `data-stream-in-y-out`

**Definición** Stream In introduce datos locales en una conexión In-DB; Stream Out trae resultados al flujo local.

**Búsqueda** Bases de datos e In-Database; Data Stream In y Out; Cruzar tabla local

**Para recordar** Controla permisos, tamaño y vida de las tablas de trabajo.

**Nota** Requiere permisos de creación según configuración.

#### Cruzar tabla local

1. Text Input customer_id=1 → Data Stream In usando conexión de prueba → Join In-DB con pedidos → Data Stream Out.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 2 pedidos (101 y 102).

### Write Data In-DB

**Clave** `write-data-in-db`

**Definición** Escribe resultados en una tabla del motor remoto.

**Búsqueda** Bases de datos e In-Database; Write Data In-DB; Guardar agregado

**Para recordar** Selecciona estrategia de escritura y evita sobrescribir producción.

#### Guardar agregado

1. Summarize In-DB por status y Count → Write Data In-DB a una tabla nueva resumen_prueba.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 2 filas: completed 6, cancelled 2.

### Dynamic Input y Output In-DB

**Clave** `dynamic-input-y-output-in-db`

**Definición** Dynamic Input In-DB crea flujo a partir de información de conexión/consulta; Dynamic Output In-DB devuelve datos de conexión o SQL asociado.

**Búsqueda** Bases de datos e In-Database; Dynamic Input y Output In-DB; Inspeccionar SQL generado

**Para recordar** Dynamic Output In-DB no es un escritor de tablas.

**Nota** No expongas cadenas de conexión sensibles.

#### Inspeccionar SQL generado

1. Connect In-DB pedidos → Filter In-DB completed → Dynamic Output In-DB, elige campo de consulta SQL.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Se devuelve texto de la consulta construida, que incorpora el filtro.

### DCM y credenciales

**Clave** `dcm-y-credenciales`

**Definición** Data Connection Manager separa fuentes, credenciales y conexiones reutilizables.

**Búsqueda** Bases de datos e In-Database; DCM y credenciales; Crear conexión reutilizable

**Para recordar** No incluyas secretos en fórmulas o comentarios.

**Nota** Requiere permisos y driver.

#### Crear conexión reutilizable

1. En DCM crea fuente de base de prueba, vincula credencial autorizada, selecciona la conexión desde Input Data.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** La consulta de pedidos funciona sin contraseña escrita en el canvas.

## Integraciones y desarrollo

**Clave** `integraciones-y-desarrollo`

### Definición

**Clave** `definicion`

**Definición** Los conectores, herramientas de código y APIs amplían las fuentes y operaciones de un workflow.

**Búsqueda** Integraciones y desarrollo; qué es; cómo usar integraciones y desarrollo

**Para recordar** Instala solo conectores compatibles y utiliza credenciales gestionadas.

**Nota** Requiere Python Tool disponible.

#### Extender un cálculo

1. Conecta pedidos a Python Tool y agrega una columna con el doble de amount mediante pandas; devuelve la tabla.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 8 filas; pedido 101 tiene doble=200.

### Download y APIs HTTP

**Clave** `download-y-apis-http`

**Definición** Download realiza peticiones HTTP usando URLs de entrada y devuelve respuesta y metadatos.

**Búsqueda** Integraciones y desarrollo; Download y APIs HTTP; Leer JSON de prueba

**Para recordar** Comprueba el código HTTP antes de analizar el cuerpo; protege tokens.

**Nota** Requiere red; la respuesta externa puede cambiar.

#### Leer JSON de prueba

1. Text Input url=https://httpbin.org/json; Download GET; revisa encabezados y aplica JSON Parse a DownloadData si hay respuesta válida.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** HTTP 200 y campos del JSON de ejemplo si el servicio está disponible.

### Python Tool

**Clave** `python-tool`

**Definición** Ejecuta Python en el entorno de Designer y permite leer y escribir anchors con Alteryx.read y Alteryx.write.

**Búsqueda** Integraciones y desarrollo; Python Tool; Filtrar con pandas

**Para recordar** El número de salida de Alteryx.write identifica el anchor.

**Nota** Usa el entorno Python de Designer y las dependencias instaladas.

#### Filtrar con pandas

1. Conecta pedidos al primer anchor de Python y ejecuta `from ayx import Alteryx; df = Alteryx.read("#1"); Alteryx.write(df[df["status"] == "completed"], 1)`.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 6 filas en salida 1.

### R Tool

**Clave** `r-tool`

**Definición** Ejecuta R sobre datos entrantes y devuelve resultados al flujo.

**Búsqueda** Integraciones y desarrollo; R Tool; Contar pedidos

**Para recordar** Usa los puentes de entrada y salida de Alteryx, no archivos intermedios innecesarios.

**Nota** Requiere R Tool y entorno R compatible.

#### Contar pedidos

1. Conecta pedidos al R Tool y ejecuta `d <- read.Alteryx("#1"); write.Alteryx(data.frame(n=nrow(d)), 1)`.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Una fila n=8.

### Run Command

**Clave** `run-command`

**Definición** Invoca un proceso externo con parámetros configurados.

**Búsqueda** Integraciones y desarrollo; Run Command; Crear archivo de prueba

**Para recordar** Controla rutas, códigos de salida y permisos; no ejecutes texto no confiable.

**Nota** Requiere ejecutable local autorizado.

#### Crear archivo de prueba

1. Crea un script local autorizado que escriba ok.txt con texto OK; configura Run Command para ejecutarlo y revisa el código de salida.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** ok.txt contiene OK si el proceso termina correctamente.

### Blob Input, Output, Convert y Base64

**Clave** `blob-input-output-convert-y-base64`

**Definición** Manipulan archivos binarios y sus representaciones codificadas.

**Búsqueda** Integraciones y desarrollo; Blob Input, Output, Convert y Base64; Codificar un texto

**Para recordar** Base64 es codificación, no cifrado.

**Nota** Blob Input/Output sirven para leer y escribir bytes; comprueba el modo de conversión.

#### Codificar un texto

1. Text Input txt=ABC → Base64 Encoder con campo txt.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** QUJD.

### JSON Schema

**Clave** `json-schema`

**Definición** Valida estructuras JSON contra un esquema definido.

**Búsqueda** Integraciones y desarrollo; JSON Schema; Validar campo obligatorio

**Para recordar** Distingue JSON válido sintácticamente de JSON que cumple el contrato.

**Nota** Disponibilidad según versión.

#### Validar campo obligatorio

1. Prepara dos payloads {"id":1} y {}; usa esquema {"type":"object","required":["id"],"properties":{"id":{"type":"integer"}}} en JSON Schema.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Primer payload válido, segundo inválido según el esquema.

### SDK, XML y versionado

**Clave** `sdk-xml-y-versionado`

**Definición** SDK permite crear herramientas personalizadas; XML View muestra configuración de workflows, útil para inspección y control de versiones.

**Búsqueda** Integraciones y desarrollo; SDK, XML y versionado; Comparar cambios

**Para recordar** No edites XML manualmente sin prueba de compatibilidad.

**Nota** Las herramientas GitHub Commit y GitHub Get Last Commit requieren conexión autorizada; SDK requiere entorno de desarrollo.

#### Comparar cambios

1. Guarda dos versiones de un workflow Filter cambiando umbral de 200 a 300; habilita XML View o compara YXMD en un diff local.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Se identifica el cambio de configuración del filtro.

### API Output y Server API Tool

**Clave** `api-output-y-server-api-tool`

**Definición** API Output entrega datos al consumidor de una ejecución mediante API compatible; Server API Tool facilita llamadas a Server.

**Búsqueda** Integraciones y desarrollo; API Output y Server API Tool; Consultar recursos

**Para recordar** El formato de integración depende del servicio y de la autenticación.

**Nota** Requiere Server; no supone que API Output esté disponible en todos los contextos de ejecución.

#### Consultar recursos

1. En Server de pruebas, configura Server API Tool con credencial autorizada y una operación de lectura de colecciones.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Devuelve las colecciones accesibles según permisos.

### Jupyter Flow y Apache Spark Code

**Clave** `jupyter-flow-y-apache-spark-code`

**Definición** Permiten extender procesos con notebooks o Spark en entornos que ofrecen esas herramientas.

**Búsqueda** Integraciones y desarrollo; Jupyter Flow y Apache Spark Code; Comprobar ejecución de código

**Para recordar** No son sustitutos universales de Python Tool ni In-DB.

**Nota** Disponibilidad y configuración dependen del motor, versión y componentes instalados.

#### Comprobar ejecución de código

1. En entorno compatible usa una entrada de prueba de 8 pedidos, ejecuta un conteo en el notebook o motor Spark autorizado y devuelve el conteo.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 8 si los registros se cargaron correctamente.

## Conectores empresariales

**Clave** `conectores-empresariales`

### Definición

**Clave** `definicion`

**Definición** Los conectores específicos leen o publican datos en servicios externos con mecanismos de autenticación propios.

**Búsqueda** Conectores empresariales; qué es; cómo usar conectores empresariales

**Para recordar** El catálogo no garantiza que un conector esté instalado, licenciado o autorizado.

#### Verificar una conexión

1. Instala o habilita el conector compatible con un servicio de prueba y usa una cuenta con acceso de lectura.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Se puede listar una fuente autorizada sin modificarla.

### Almacenamiento cloud

**Clave** `almacenamiento-cloud`

**Definición** Amazon S3, Azure Data Lake, Google Drive, Google Sheets, Box, Dropbox, OneDrive y SharePoint Files ofrecen conectores de archivos o tablas según servicio.

**Búsqueda** Conectores empresariales; Almacenamiento cloud; Leer un CSV remoto

**Para recordar** Asegura acceso tanto en Designer como en el worker.

**Nota** Requiere cuenta, permisos y conector.

#### Leer un CSV remoto

1. Sube clientes.csv a una carpeta de pruebas de un servicio compatible; configura su conector Input y selecciona el archivo.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 6 filas de clientes.

### CRM y gestión empresarial

**Clave** `crm-y-gestion-empresarial`

**Definición** Salesforce, Dynamics CRM, Dataverse, ServiceNow, Anaplan y SharePoint List permiten acceder a entidades compatibles.

**Búsqueda** Conectores empresariales; CRM y gestión empresarial; Leer catálogo de prueba

**Para recordar** Consulta campos y paginación; verifica reglas de escritura.

#### Leer catálogo de prueba

1. En un CRM de pruebas crea dos registros de clientes con ID único; usa su conector Input y selecciona ID y nombre.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 2 registros si el acceso y filtro son correctos.

### Marketing y analítica digital

**Clave** `marketing-y-analitica-digital`

**Definición** Google Analytics 4, Adobe Analytics y Marketo ofrecen datos de actividad, campañas o leads.

**Búsqueda** Conectores empresariales; Marketing y analítica digital; Extraer campaña

**Para recordar** Dimensiones y métricas compatibles dependen de cada API.

#### Extraer campaña

1. En propiedad de pruebas con eventos conocidos configura GA4 Input para un rango fijo y una métrica de sesiones compatible.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Tabla con dimensiones y métricas solicitadas; los conteos dependen de la propiedad.

### BI y almacenes de datos

**Clave** `bi-y-almacenes-de-datos`

**Definición** Power BI Output, Tableau Output/Publish to Tableau Server, BigQuery Input/Output y MongoDB Input/Output integran destinos o fuentes concretas.

**Búsqueda** Conectores empresariales; BI y almacenes de datos; Publicar resumen

**Para recordar** No confundas publicar una tabla con crear un dashboard completo.

#### Publicar resumen

1. Summarize pedidos por status y Count; publica en destino BI de pruebas compatible.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Dataset con dos filas (completed 6, cancelled 2) si publicación exitosa.

### Automatización externa

**Clave** `automatizacion-externa`

**Definición** Power Automate y Automation Anywhere 360 integran procesos autorizados en sus plataformas.

**Búsqueda** Conectores empresariales; Automatización externa; Enviar evento de prueba

**Para recordar** Valida permisos y evita desencadenar acciones de producción durante pruebas.

#### Enviar evento de prueba

1. Configura un flujo externo que registre un identificador sin realizar otras acciones; conecta herramienta compatible y envía id=1.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** El registro de prueba externo recibe 1 si la integración está autorizada.

## Reporting

**Clave** `reporting`

### Definición

**Clave** `definicion`

**Definición** Las herramientas Reporting generan fragmentos de informe que se combinan y exportan con Render.

**Búsqueda** Reporting; qué es; cómo usar reporting

**Para recordar** Una tabla de datos y un fragmento de informe son tipos de salida distintos.

#### Crear informe de ventas

1. Filter completed → Summarize por status y Sum amount → Table → Render a PDF local de prueba.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Informe con completed y 1500.

### Table y Report Text

**Clave** `table-y-report-text`

**Definición** Table transforma datos en una tabla de reporte; Report Text genera texto y puede incorporar campos.

**Búsqueda** Reporting; Table y Report Text; Agregar título

**Para recordar** Conserva el campo de reporte para Layout o Render.

#### Agregar título

1. Resume pedidos por status; Table; agrega Report Text con título Ventas por estado y combina mediante Layout.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Informe con título y tabla de 2 estados.

### Interactive Chart

**Clave** `interactive-chart`

**Definición** Construye gráficos sobre datos seleccionados.

**Búsqueda** Reporting; Interactive Chart; Comparar ventas

**Para recordar** Agrega previamente si el gráfico necesita una fila por categoría.

#### Comparar ventas

1. Summarize pedidos completed por customer_id con Sum amount; Interactive Chart, barras con cliente en X y suma en Y.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Barras 300,300,150,750 para IDs 1–4.

### Layout, Header, Footer e Image

**Clave** `layout-header-footer-e-image`

**Definición** Layout reúne fragmentos; Header/Footer e Image añaden elementos de presentación.

**Búsqueda** Reporting; Layout, Header, Footer e Image; Organizar informe

**Para recordar** Configura orientación y orden de fragmentos.

#### Organizar informe

1. Conecta fragmentos de título y tabla de ventas a Layout vertical; añade encabezado/pie si disponibles; Render.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** El título precede a la tabla en el archivo.

### Render y Email

**Clave** `render-y-email`

**Definición** Render convierte fragmentos en archivos; Email envía mensajes e informes mediante configuración autorizada.

**Búsqueda** Reporting; Render y Email; Exportar sin enviar correo

**Para recordar** Prueba Render localmente antes de enviar; verifica destinatarios y restricciones.

**Nota** Email requiere infraestructura y permisos de envío; evita destinatarios reales en pruebas.

#### Exportar sin enviar correo

1. Conecta Layout a Render y elige PDF en carpeta de prueba.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Se crea un PDF; no se envía ningún correo.

### Report Map

**Clave** `report-map`

**Definición** Genera mapas para reportes usando objetos espaciales y capas.

**Búsqueda** Reporting; Report Map; Representar tiendas

**Para recordar** Primero construye geometrías válidas.

#### Representar tiendas

1. Crea dos puntos con coordenadas compartidas; Report Map con capa de puntos; Render.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Mapa con dos marcadores en el área de ejemplo.

### Overlay y leyendas

**Clave** `overlay-y-leyendas`

**Definición** Overlay combina capas de presentación; Map Legend Builder y Map Legend Splitter construyen o separan leyendas de mapas.

**Búsqueda** Reporting; Overlay y leyendas; Presentar símbolos

**Para recordar** No alteran por sí mismos los datos de origen.

#### Presentar símbolos

1. Usa Report Map de tiendas_geo con símbolos por tienda; construye o ajusta la leyenda compatible y Render.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Mapa con leyenda que identifica los símbolos configurados.

## Estadística y exploración

**Clave** `estadistica-y-exploracion`

### Definición

**Clave** `definicion`

**Definición** Data Investigation resume patrones, relaciones y distribuciones antes de ajustar modelos.

**Búsqueda** Estadística y exploración; qué es; cómo usar estadística y exploración

**Para recordar** La correlación no establece causalidad.

**Nota** Herramientas predictivas clásicas pueden requerir instalación adicional y licencia.

#### Explorar importes

1. Usa Histogram o Distribution Analysis sobre amount de pedidos.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Representación de los 8 importes entre 50 y 400.

### Distribuciones y gráficos

**Clave** `distribuciones-y-graficos`

**Definición** Frequency Table, Histogram, Box/Violin Plot según herramientas disponibles y Field Summary ayudan a identificar dispersión.

**Búsqueda** Estadística y exploración; Distribuciones y gráficos; Frecuencia de estados

**Para recordar** El gráfico depende de intervalos y configuración.

#### Frecuencia de estados

1. Frequency Table sobre status.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** completed 6 (75%) y cancelled 2 (25%).

### Association Analysis y correlación

**Clave** `association-analysis-y-correlacion`

**Definición** Pearson mide asociación lineal, Spearman asociación por rangos; Association Analysis explora relaciones.

**Búsqueda** Estadística y exploración; Association Analysis y correlación; Correlación perfecta

**Para recordar** El signo indica dirección, no causalidad.

#### Correlación perfecta

1. Text Input x,y: 1,2;2,4;3,6;4,8. Pearson Correlation entre x e y.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Correlación +1.

### Contingency Table y Test of Means

**Clave** `contingency-table-y-test-of-means`

**Definición** Las tablas de contingencia cruzan categorías y las pruebas de medias comparan grupos con supuestos estadísticos.

**Búsqueda** Estadística y exploración; Contingency Table y Test of Means; Cruzar estado por país

**Para recordar** Una muestra pequeña no justifica inferencia robusta.

#### Cruzar estado por país

1. Join clientes/pedidos; Contingency Table country y status.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Mexico 3 completed/1 cancelled; Spain 1/1; USA 2/0.

## Modelos predictivos

**Clave** `modelos-predictivos`

### Definición

**Clave** `definicion`

**Definición** Un modelo aprende una relación entre variables de entrada y objetivo para estimar resultados nuevos.

**Búsqueda** Modelos predictivos; qué es; cómo usar modelos predictivos

**Para recordar** Separa entrenamiento y evaluación para evitar fuga de información.

**Nota** Requiere herramientas Predictive y R compatibles; los datos son didácticos, no evaluación real.

#### Entrenar un modelo lineal sencillo

1. Usa modelo_lineal del anexo; Linear Regression con target y y predictor x; Score sobre x=5.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Predicción aproximadamente 11 para una relación lineal exacta.

### Regresión lineal y logística

**Clave** `regresion-lineal-y-logistica`

**Definición** Linear Regression predice una magnitud; Logistic Regression estima probabilidades de clases.

**Búsqueda** Modelos predictivos; Regresión lineal y logística; Estimar demanda

**Para recordar** El objetivo determina el tipo de modelo.

#### Estimar demanda

1. Entrena Linear Regression con modelo_lineal y aplica Score a x=6.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Predicción aproximadamente 13.

### Decision Tree, Forest Model y Boosted Model

**Clave** `decision-tree-forest-model-y-boosted-model`

**Definición** Árboles dividen datos según variables; bosques y boosting combinan varios árboles de formas distintas.

**Búsqueda** Modelos predictivos; Decision Tree, Forest Model y Boosted Model; Clasificar riesgo

**Para recordar** Compara desempeño fuera de entrenamiento.

#### Clasificar riesgo

1. Usa modelo_clases del anexo, target clase y predictor x; Decision Tree o Forest Model, Score sobre x=2 y x=19.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Se generan clases/probabilidades; el patrón esperado es bajo para x pequeño y alto para x grande, sin garantizar clasificación exacta.

### Naive Bayes, SVM y Neural Network

**Clave** `naive-bayes-svm-y-neural-network`

**Definición** Son familias de clasificadores con supuestos y mecanismos diferentes.

**Búsqueda** Modelos predictivos; Naive Bayes, SVM y Neural Network; Comparar clasificadores

**Para recordar** Ajusta parámetros y preprocesamiento de acuerdo con el algoritmo.

#### Comparar clasificadores

1. En modelo_clases usa partición de entrenamiento/prueba del anexo; ajusta Naive Bayes y SVM cuando admitan el esquema; Score en prueba.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Dos conjuntos de predicciones comparables; no se presupone exactitud.

### Score y Model Comparison

**Clave** `score-y-model-comparison`

**Definición** Score aplica un modelo entrenado a nuevos registros; Model Comparison compara métricas sobre evaluación común.

**Búsqueda** Modelos predictivos; Score y Model Comparison; Puntuar y comparar

**Para recordar** No evalúes solo sobre los registros usados para ajustar.

#### Puntuar y comparar

1. Entrena dos modelos con modelo_clases, reserva filas indicadas para prueba y usa Score/Model Comparison según compatibilidad.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Predicciones y métricas de comparación, variables según modelo.

### Create Samples y Cross-Validation

**Clave** `create-samples-y-cross-validation`

**Definición** Create Samples divide registros; Cross-Validation estima desempeño usando varios subconjuntos.

**Búsqueda** Modelos predictivos; Create Samples y Cross-Validation; Separar entrenamiento

**Para recordar** La semilla y la estrategia de partición importan; no mezcles periodos futuros con pasado.

#### Separar entrenamiento

1. Con modelo_clases de 20 filas, Create Samples con 80% entrenamiento y 20% validación si permite cantidades exactas.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Aproximadamente 16 y 4 filas; IDs dependen de asignación.

### Oversample Field

**Clave** `oversample-field`

**Definición** Rebalancea clases minoritarias mediante muestreo.

**Búsqueda** Modelos predictivos; Oversample Field; Rebalancear clases

**Para recordar** Aplícalo solamente al entrenamiento para no contaminar evaluación.

#### Rebalancear clases

1. Text Input con 8 registros clase A y 2 B; Oversample Field sobre clase con objetivo de equilibrio según opciones.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** La distribución de entrenamiento queda más equilibrada; el conteo depende de configuración.

## Clustering y análisis prescriptivo

**Clave** `clustering-y-analisis-prescriptivo`

### Definición

**Clave** `definicion`

**Definición** Clustering agrupa observaciones sin etiqueta objetivo; análisis prescriptivo busca decisiones óptimas bajo restricciones.

**Búsqueda** Clustering y análisis prescriptivo; qué es; cómo usar clustering y análisis prescriptivo

**Para recordar** Un cluster es una agrupación estadística, no una categoría verdadera.

**Nota** Requiere Predictive Tools.

#### Agrupar dos patrones

1. Text Input x,y: 1,1;1,2;2,1;9,9;9,10;10,9. K-Centroids Cluster Analysis, k=2; Append Cluster.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Se esperan dos grupos cercanos a cada nube; los IDs pueden intercambiarse.

### K-Centroids Diagnostics y Find Nearest Neighbors

**Clave** `k-centroids-diagnostics-y-find-nearest-neighbors`

**Definición** Diagnostics ayuda a comparar k; Nearest Neighbors encuentra observaciones cercanas en variables seleccionadas.

**Búsqueda** Clustering y análisis prescriptivo; K-Centroids Diagnostics y Find Nearest Neighbors; Buscar vecino

**Para recordar** Escala las variables si sus unidades son diferentes.

#### Buscar vecino

1. Text Input referencias id/x: A/1,B/5,C/10 y consulta x=6; Find Nearest Neighbors con distancia euclidiana y k=1.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** B es el más cercano si se usa x sin otras variables.

### Market basket y reglas

**Clave** `market-basket-y-reglas`

**Definición** MB Affinity, MB Rules y MB Inspect exploran coocurrencias de productos y reglas de asociación.

**Búsqueda** Clustering y análisis prescriptivo; Market basket y reglas; Buscar productos conjuntos

**Para recordar** Soporte, confianza y lift describen asociación, no causalidad.

#### Buscar productos conjuntos

1. Text Input cestas: T1:A,B; T2:A,B; T3:A; T4:C, una fila por artículo; configura MB Rules con soporte mínimo 0.25 y confianza 0.5.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** A→B tiene soporte 0.5 y confianza 2/3 si usa esas definiciones y todas las cestas.

### Principal Components

**Clave** `principal-components`

**Definición** Reduce dimensionalidad mediante combinaciones lineales de variables.

**Búsqueda** Clustering y análisis prescriptivo; Principal Components; Reducir variables redundantes

**Para recordar** La escala y correlación determinan los componentes.

#### Reducir variables redundantes

1. Text Input x,y: 1,2;2,4;3,6;4,8; Principal Components sobre x e y.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Un componente explica prácticamente toda la variación.

### Optimization

**Clave** `optimization`

**Definición** Busca valores de decisión que optimizan un objetivo con restricciones.

**Búsqueda** Clustering y análisis prescriptivo; Optimization; Optimizar presupuesto

**Para recordar** Define objetivo, coeficientes, restricciones y tipo de variables.

**Nota** Requiere instalar herramientas prescriptivas; consulta el formato de entrada en la ayuda de la herramienta.

#### Optimizar presupuesto

1. Configura problema lineal de prueba maximizar 3x+2y sujeto a x+y<=4, x<=2, x,y>=0; usa formato de entrada de Optimization.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Óptimo x=2,y=2, objetivo 10 si el solver encuentra solución.

### Simulation Sampling, Scoring y Summary

**Clave** `simulation-sampling-scoring-y-summary`

**Definición** Generan muestras de incertidumbre, calculan resultados y resumen distribuciones simuladas.

**Búsqueda** Clustering y análisis prescriptivo; Simulation Sampling, Scoring y Summary; Simular demanda

**Para recordar** Fija semilla si quieres repetir escenarios; no interpretes simulación como observación.

**Nota** Selecciona una distribución admitida por tu versión.

#### Simular demanda

1. Configura una variable de demanda con distribución discreta constante 100 o una distribución compatible de baja variación; usa 1000 muestras, evalúa ingresos con precio 10.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Si la demanda es constante, ingresos 1000 en cada escenario; con variación, distribución de ingresos.

## Series temporales y experimentación

**Clave** `series-temporales-y-experimentacion`

### Definición

**Clave** `definicion`

**Definición** Las series temporales modelan observaciones ordenadas; A/B Testing compara tratamientos con controles.

**Búsqueda** Series temporales y experimentación; qué es; cómo usar series temporales y experimentación

**Para recordar** La unidad temporal y el diseño de comparación deben ser coherentes.

#### Preparar serie mensual

1. Usa serie_mensual del anexo; Sort por mes y TS Plot con frecuencia mensual.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Serie de 36 observaciones de enero 2023 a diciembre 2025.

### ARIMA, ETS y TS Forecast

**Clave** `arima-ets-y-ts-forecast`

**Definición** ARIMA modela dependencias temporales; ETS usa suavizamiento de componentes; TS Forecast genera predicciones desde un modelo compatible.

**Búsqueda** Series temporales y experimentación; ARIMA, ETS y TS Forecast; Pronosticar próximos meses

**Para recordar** No confundas ajuste histórico con pronóstico validado.

**Nota** Requiere herramientas Time Series.

#### Pronosticar próximos meses

1. Entrena ETS o ARIMA con serie_mensual, frecuencia mensual, después TS Forecast con horizonte 3.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Tres periodos futuros enero-marzo 2026 con pronósticos; valores dependen del modelo.

### TS Filler y TS Compare

**Clave** `ts-filler-y-ts-compare`

**Definición** TS Filler completa intervalos temporales ausentes; TS Compare compara modelos de series compatibles.

**Búsqueda** Series temporales y experimentación; TS Filler y TS Compare; Detectar hueco

**Para recordar** Un periodo ausente no implica ventas cero automáticamente.

#### Detectar hueco

1. Quita marzo 2024 de serie_mensual; usa TS Filler para frecuencia mensual y revisa estrategia de imputación.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Se restaura la secuencia de 36 meses; el valor imputado depende de configuración.

### AB Controls, AB Treatments y AB Analysis

**Clave** `ab-controls-ab-treatments-y-ab-analysis`

**Definición** Herramientas A/B apoyan diseño de controles y estimación de efectos con métricas comparables.

**Búsqueda** Series temporales y experimentación; AB Controls, AB Treatments y AB Analysis; Comparar intervención

**Para recordar** Un efecto descriptivo no basta para afirmar significancia.

**Nota** El ejemplo es mínimo conceptual; para inferencia y configuración completa usa muestra oficial de la herramienta.

#### Comparar intervención

1. Usa ab_prueba del anexo; configura grupos, fecha de intervención y ventas; AB Analysis según formato y controles requeridos.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Diferencia descriptiva de cambios: (120-100)-(105-100)=15.

### TS Model Factory y TS Forecast Factory

**Clave** `ts-model-factory-y-ts-forecast-factory`

**Definición** Automatizan creación y pronóstico de modelos por grupos en formatos compatibles.

**Búsqueda** Series temporales y experimentación; TS Model Factory y TS Forecast Factory; Pronosticar dos segmentos

**Para recordar** Cada grupo necesita una serie suficiente y una frecuencia coherente.

#### Pronosticar dos segmentos

1. Duplica serie_mensual con campo grupo A/B, usa TS Model Factory por grupo y TS Forecast Factory con horizonte 3.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Tres pronósticos por cada grupo que se ajuste correctamente.

## Intelligence Suite y ML asistido

**Clave** `intelligence-suite-y-ml-asistido`

### Definición

**Clave** `definicion`

**Definición** Intelligence Suite añade herramientas de ML, minería de texto y visión; requiere habilitación e instalación compatible.

**Búsqueda** Intelligence Suite y ML asistido; qué es; cómo usar intelligence suite y ml asistido

**Para recordar** No está garantizado que se incluya en Designer base.

#### Comprobar disponibilidad

1. Abre Tool Palette y localiza Machine Learning, Text Mining y Computer Vision.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Las herramientas habilitadas aparecen utilizables; las no licenciadas pueden aparecer bloqueadas.

### Data Health, Feature Types y Build Features

**Clave** `data-health-feature-types-y-build-features`

**Definición** Inspeccionan calidad, asignan semántica de variables y construyen características.

**Búsqueda** Intelligence Suite y ML asistido; Data Health, Feature Types y Build Features; Preparar variables

**Para recordar** No incluyas IDs o información posterior al evento como predictores sin justificación.

#### Preparar variables

1. Usa modelo_clases; revisa Data Health, marca x como numérico y clase como objetivo según herramienta; excluye id.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Se conservan las variables pertinentes para el modelado.

### Assisted Modeling, Fit y Predict

**Clave** `assisted-modeling-fit-y-predict`

**Definición** Assisted Modeling guía elección de modelos; Fit ajusta un modelo y Predict lo aplica a nuevos datos compatibles.

**Búsqueda** Intelligence Suite y ML asistido; Assisted Modeling, Fit y Predict; Clasificar nuevas filas

**Para recordar** Conserva el mismo preprocesamiento y esquema al predecir.

#### Clasificar nuevas filas

1. Configura Assisted Modeling para modelo_clases, objetivo clase; separa prueba; Fit y Predict sobre x=2 y x=19 según la interfaz.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Salida con predicción para cada fila; clase esperada acorde al patrón de entrenamiento, no garantía exacta.

### Selección y evaluación de modelos

**Clave** `seleccion-y-evaluacion-de-modelos`

**Definición** Feature selection, ajuste de hiperparámetros y validación reducen errores de generalización.

**Búsqueda** Intelligence Suite y ML asistido; Selección y evaluación de modelos; Comparar dos configuraciones

**Para recordar** El test final no se usa para elegir parámetros.

#### Comparar dos configuraciones

1. Con modelo_clases, entrena dos modelos sobre la misma partición y compara métrica de clasificación en prueba.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Dos métricas comparables; no se afirma un ganador sin ejecutar.

## Texto, documentos e IA

**Clave** `texto-documentos-e-ia`

### Definición

**Clave** `definicion`

**Definición** Las herramientas especializadas extraen información de texto, PDF e imágenes o incorporan modelos de IA.

**Búsqueda** Texto, documentos e IA; qué es; cómo usar texto, documentos e ia

**Para recordar** Revisa datos sensibles, idioma soportado y exactitud de las extracciones.

**Nota** Requiere Intelligence Suite.

#### Extraer texto de PDF

1. Crea un PDF de texto seleccionable con la línea Factura 101, total 100. Image Input → PDF to Text en lectura de contenido textual.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Texto que incluye Factura 101 y total 100 si el PDF está correctamente codificado.

### Sentiment Analysis y Text Classification

**Clave** `sentiment-analysis-y-text-classification`

**Definición** Estiman sentimiento o categoría de documentos mediante un modelo compatible.

**Búsqueda** Texto, documentos e IA; Sentiment Analysis y Text Classification; Clasificar comentarios

**Para recordar** Los resultados son predicciones, no etiquetas verificadas.

#### Clasificar comentarios

1. Text Input con comentarios en inglés: Great service; Terrible service. Sentiment Analysis con configuración compatible.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Se esperan señales de sentimiento opuestas; puntuaciones dependen del modelo.

### Named Entity Recognition y Part-of-Speech

**Clave** `named-entity-recognition-y-part-of-speech`

**Definición** Detectan entidades nombradas y categorías gramaticales.

**Búsqueda** Texto, documentos e IA; Named Entity Recognition y Part-of-Speech; Extraer entidades

**Para recordar** El idioma y el modelo afectan resultados.

#### Extraer entidades

1. Text Input texto en inglés: Ana works in Mexico City. Named Entity Recognition con modelo inglés.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Candidatos como Ana y Mexico City, sin garantizar etiquetas exactas.

### Topic Modeling y Text Summary

**Clave** `topic-modeling-y-text-summary`

**Definición** Agrupan temas latentes o resumen texto mediante herramientas compatibles.

**Búsqueda** Texto, documentos e IA; Topic Modeling y Text Summary; Explorar temas

**Para recordar** Un corpus pequeño puede producir temas inestables.

#### Explorar temas

1. Text Input con 4 comentarios sobre envío y 4 sobre facturación; configura Topic Modeling con dos temas si disponible.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Dos grupos/temas candidatos; interpretación requiere revisar palabras y documentos.

### Image Input, Image to Text y Barcode

**Clave** `image-input-image-to-text-y-barcode`

**Definición** Leen imágenes y extraen texto mediante OCR o códigos según herramientas instaladas.

**Búsqueda** Texto, documentos e IA; Image Input, Image to Text y Barcode; Leer un importe

**Para recordar** OCR puede confundir caracteres; valida contra original.

#### Leer un importe

1. Crea PNG con texto claro TOTAL 100; Image Input → Image to Text con idioma compatible.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Texto que idealmente contiene TOTAL 100; no se garantiza coincidencia exacta.

### Extracción de documentos y JSON

**Clave** `extraccion-de-documentos-y-json`

**Definición** Key-Value Pair Extraction y herramientas de extracción de facturas, cuando disponibles, estructuran campos; JSON Schema valida contratos.

**Búsqueda** Texto, documentos e IA; Extracción de documentos y JSON; Extraer un par

**Para recordar** La disponibilidad y exactitud dependen de producto, licencia y versión.

**Nota** Key-Value Pair Extraction figura en Laboratory en el catálogo consultado; no presupongas Invoice Extractor universal.

#### Extraer un par

1. Usa un documento de prueba con Total: 100, configura herramienta de extracción disponible y valida el resultado numérico.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Campo Total candidato con 100; si falta o es inválido, deriva a revisión.

### IA generativa y Ask Alteryx

**Clave** `ia-generativa-y-ask-alteryx`

**Definición** Ask Alteryx y capacidades de prompting pueden ayudar a construir o transformar workflows donde estén habilitadas.

**Búsqueda** Texto, documentos e IA; IA generativa y Ask Alteryx; Solicitar sugerencia de flujo

**Para recordar** Verifica el resultado; no envíes información sensible sin autorización.

**Nota** Prompt, LLM Override, Synthetic Input, Schema Fit o Precision Match dependen del producto/versión; no se tratan como herramientas base intercambiables.

#### Solicitar sugerencia de flujo

1. Con datos sintéticos, pide sugerir cómo contar pedidos completed por cliente; revisa herramientas propuestas y ejecuta con Browse.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Un flujo correcto produce 1:2,2:1,3:1,4:2; la sugerencia concreta puede variar.

## Datos espaciales y geográficos

**Clave** `datos-espaciales-y-geograficos`

### Definición

**Clave** `definicion`

**Definición** Las herramientas espaciales trabajan con puntos, líneas y polígonos, además de atributos tabulares.

**Búsqueda** Datos espaciales y geográficos; qué es; cómo usar datos espaciales y geográficos

**Para recordar** Latitud y longitud son distintas; define sistema de coordenadas y unidades.

#### Crear puntos de tiendas

1. Con tiendas_geo del anexo, Create Points con longitude como X y latitude como Y.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 2 registros con objetos espaciales de punto.

### Distance y Spatial Info

**Clave** `distance-y-spatial-info`

**Definición** Distance calcula distancia entre geometrías; Spatial Info extrae propiedades como centro, área o coordenadas.

**Búsqueda** Datos espaciales y geográficos; Distance y Spatial Info; Medir separación

**Para recordar** No mezcles distancias en millas con kilómetros.

#### Medir separación

1. Crea puntos de tiendas_geo; Append Fields de las dos tiendas separadas; Distance en kilómetros entre sus campos espaciales.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Aproximadamente 11 km entre las dos ubicaciones.

### Buffer y Trade Area

**Clave** `buffer-y-trade-area`

**Definición** Buffer amplía una geometría por distancia; Trade Area puede construir áreas alrededor de ubicaciones según métodos y datos disponibles.

**Búsqueda** Datos espaciales y geográficos; Buffer y Trade Area; Crear zona de servicio

**Para recordar** Un radio geométrico no equivale a tiempo de conducción.

**Nota** Trade Area y tiempos de conducción pueden requerir paquetes de datos.

#### Crear zona de servicio

1. Create Points tienda A → Buffer de 5 km.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Polígono alrededor de A; B queda fuera de esa zona.

### Spatial Match y Find Nearest

**Clave** `spatial-match-y-find-nearest`

**Definición** Spatial Match relaciona geometrías por predicados espaciales; Find Nearest busca cercanía.

**Búsqueda** Datos espaciales y geográficos; Spatial Match y Find Nearest; Encontrar tiendas en área

**Para recordar** Comprueba el predicado y las unidades; distancia mínima puede no ser accesibilidad real.

#### Encontrar tiendas en área

1. Crea buffer de 5 km alrededor de A; Spatial Match entre puntos de tiendas y polígono, relación punto dentro de polígono.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** A coincide; B no.

### Poly-Build, Poly-Split, Generalize y Smooth

**Clave** `poly-build-poly-split-generalize-y-smooth`

**Definición** Crean o separan geometrías y simplifican o suavizan sus vértices.

**Búsqueda** Datos espaciales y geográficos; Poly-Build, Poly-Split, Generalize y Smooth; Construir polígono

**Para recordar** Simplificar cambia la precisión geométrica.

#### Construir polígono

1. Text Input cuatro vértices ordenados de cuadrado, Create Points, Poly-Build por id de polígono en modo Polygon.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Un polígono cuadrado; Poly-Split en puntos devuelve sus vértices según configuración.

### Spatial Process, Make Grid y Heat Map

**Clave** `spatial-process-make-grid-y-heat-map`

**Definición** Spatial Process combina o intersecta geometrías; Make Grid genera mallas; Heat Map representa concentración espacial.

**Búsqueda** Datos espaciales y geográficos; Spatial Process, Make Grid y Heat Map; Generar una cuadrícula

**Para recordar** El tamaño de celda o radio cambia la interpretación.

#### Generar una cuadrícula

1. Crea buffer de tienda A; Make Grid con tamaño de celda definido y geometría de entrada.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Celdas que cubren el área conforme a configuración; cantidad depende del método.

### Geocoding y paquetes de datos

**Clave** `geocoding-y-paquetes-de-datos`

**Definición** Parse Address separa componentes de direcciones; Street Geocoder y Reverse Geocoder convierten direcciones y coordenadas según cobertura.

**Búsqueda** Datos espaciales y geográficos; Geocoding y paquetes de datos; Geocodificar dirección de prueba

**Para recordar** Una dirección incompleta puede producir un resultado aproximado.

**Nota** Requiere paquetes/servicios compatibles; no se garantiza cobertura en México.

#### Geocodificar dirección de prueba

1. Usa dirección pública conocida de una zona cubierta y selecciona geocoder compatible; inspecciona campo de calidad.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Coordenadas y nivel de precisión si hay coincidencia.

### Allocate, demografía y Calgary

**Clave** `allocate-demografia-y-calgary`

**Definición** Allocate consulta atributos demográficos según paquetes; Calgary Loader/Input/Join/Cross Count trabajan con almacenes Calgary indexados.

**Búsqueda** Datos espaciales y geográficos; Allocate, demografía y Calgary; Consultar índice Calgary

**Para recordar** Son funcionalidades especializadas y dependientes de datos/licencia.

**Nota** Demografía requiere paquete geográfico; Non Overlap Drivetime requiere datos de red compatibles.

#### Consultar índice Calgary

1. Crea un conjunto de prueba id=1,2,3 con categoría A,A,B; Calgary Loader con índice de categoría; Calgary Input filtrando A.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 2 registros si el formato y el índice están correctamente configurados.

## Rendimiento y dependencias

**Clave** `rendimiento-y-dependencias`

### Definición

**Clave** `definicion`

**Definición** Optimizar un workflow consiste en reducir trabajo innecesario sin alterar el resultado definido.

**Búsqueda** Rendimiento y dependencias; qué es; cómo usar rendimiento y dependencias

**Para recordar** Mide antes y después sobre los mismos datos.

#### Reducir columnas temprano

1. Compara pedidos → Select order_id,amount → Summarize frente a flujo que conserva 5 columnas hasta el final.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** La suma de amount es 1800 en ambos; tiempo y memoria dependen de los datos.

### AMP y Original Engine

**Clave** `amp-y-original-engine`

**Definición** AMP usa procesamiento multihilo; Original Engine es el motor tradicional. Algunas herramientas y ordenamientos difieren.

**Búsqueda** Rendimiento y dependencias; AMP y Original Engine; Comparar motores

**Para recordar** No presupongas que el orden de un resultado de Join es estable.

**Nota** Rank y Control Container requieren AMP; usa Engine Compatibility Mode cuando proceda.

#### Comparar motores

1. Ejecuta clientes/pedidos Join con cada motor disponible; añade Sort por order_id al resultado J.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 8 filas en ambos y orden explícito 101–108 tras Sort.

### Performance Profiling y memoria

**Clave** `performance-profiling-y-memoria`

**Definición** El perfil identifica herramientas costosas; Runtime permite configurar recursos según entorno.

**Búsqueda** Rendimiento y dependencias; Performance Profiling y memoria; Medir un flujo

**Para recordar** El mayor tiempo de una herramienta no siempre es el cuello de botella global.

#### Medir un flujo

1. En Workflow Configuration activa Performance Profiling si está disponible; ejecuta un Join y revisa mensajes.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Se muestran tiempos por herramienta según motor/configuración.

### Cache and Run Workflow

**Clave** `cache-and-run-workflow`

**Definición** Guarda resultados intermedios compatibles para acelerar iteraciones de desarrollo.

**Búsqueda** Rendimiento y dependencias; Cache and Run Workflow; Reutilizar entrada

**Para recordar** Invalida caché si cambia origen o lógica previa.

#### Reutilizar entrada

1. En un flujo clientes → Select → Filter, usa Cache and Run Workflow en Select cuando esté habilitado; cambia Filter.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Puedes probar el filtro sin releer la etapa cacheada mientras siga válida.

### Rutas y Workflow Dependencies

**Clave** `rutas-y-workflow-dependencies`

**Definición** Las dependencias incluyen archivos, macros, conexiones y otros recursos; rutas relativas facilitan portabilidad.

**Búsqueda** Rendimiento y dependencias; Rutas y Workflow Dependencies; Mover un proyecto

**Para recordar** Una ruta local de usuario puede no existir en Server.

#### Mover un proyecto

1. Guarda clientes.csv junto a clientes.yxmd, configura ruta relativa y copia ambos a otra carpeta; abre y ejecuta.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** El flujo lee 6 filas desde la nueva carpeta.

### Packaging y plantillas

**Clave** `packaging-y-plantillas`

**Definición** YXZP empaqueta un workflow con dependencias elegidas; las plantillas reutilizan estructuras iniciales.

**Búsqueda** Rendimiento y dependencias; Packaging y plantillas; Compartir proceso

**Para recordar** Empaquetar no garantiza incluir conexiones ni credenciales.

#### Compartir proceso

1. Exporta un flujo de clientes como YXZP incluyendo clientes.csv; importa en carpeta de prueba.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** El proceso y archivo incluido pueden abrirse y ejecutarse si no faltan dependencias.

## Alteryx Server y automatización

**Clave** `alteryx-server-y-automatizacion`

### Definición

**Clave** `definicion`

**Definición** Server permite publicar, compartir, programar y ejecutar workflows en infraestructura administrada.

**Búsqueda** Alteryx Server y automatización; qué es; cómo usar alteryx server y automatización

**Para recordar** El usuario que diseña no necesariamente es la identidad que ejecuta.

#### Publicar flujo de prueba

1. En un Server autorizado, guarda un flujo Text Input clientes → Summarize Count y ejecútalo desde Server UI.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Job exitoso con 6 si licencia, recursos y permisos son correctos.

### Controller, Worker y Job Queue

**Clave** `controller-worker-y-job-queue`

**Definición** Controller coordina trabajos y cola; Worker ejecuta trabajos con recursos y configuración asignados.

**Búsqueda** Alteryx Server y automatización; Controller, Worker y Job Queue; Observar ejecución

**Para recordar** Un trabajo en cola aún no está ejecutándose.

#### Observar ejecución

1. En ambiente de pruebas envía un workflow corto y consulta su estado en la interfaz administrativa autorizada.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Se observa transición de cola/ejecución a estado final si el sistema está operativo.

### Scheduling y zonas horarias

**Clave** `scheduling-y-zonas-horarias`

**Definición** Los schedules lanzan workflows en fechas y frecuencias configuradas.

**Búsqueda** Alteryx Server y automatización; Scheduling y zonas horarias; Programar conteo

**Para recordar** Define zona horaria, dependencias y política de solapamiento.

**Nota** No se crea ningún schedule desde estos apuntes.

#### Programar conteo

1. Publica un flujo de prueba que cuenta clientes; crea schedule de una ejecución futura en entorno autorizado.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Se registra ejecución programada; al correr exitosamente genera 6.

### Collections, roles y permisos

**Clave** `collections-roles-y-permisos`

**Definición** Collections agrupan recursos para compartir; roles y permisos controlan operaciones y acceso.

**Búsqueda** Alteryx Server y automatización; Collections, roles y permisos; Compartir solo lectura

**Para recordar** Compartir workflow no garantiza acceso a las conexiones subyacentes.

#### Compartir solo lectura

1. En Server de pruebas crea colección, agrega workflow de conteo y concede a cuenta de prueba permiso mínimo para verlo/ejecutarlo según política.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** La cuenta puede acceder a las funciones permitidas, no a las restringidas.

### Credenciales y Run As

**Clave** `credenciales-y-run-as`

**Definición** Las credenciales de ejecución controlan identidad y acceso a archivos/servicios; DCM gestiona conexiones y secretos.

**Búsqueda** Alteryx Server y automatización; Credenciales y Run As; Validar ruta compartida

**Para recordar** Prueba con la identidad real del worker, no solo con tu cuenta local.

#### Validar ruta compartida

1. Configura un workflow de prueba con un archivo accesible por identidad de ejecución autorizada; ejecútalo en Server.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Lee el archivo si permisos y ruta son correctos; de otro modo registra error de acceso.

### Server API, monitoreo y logs

**Clave** `server-api-monitoreo-y-logs`

**Definición** La API permite consultar recursos y trabajos; logs registran resultados técnicos para diagnóstico.

**Búsqueda** Alteryx Server y automatización; Server API, monitoreo y logs; Listar colecciones

**Para recordar** Usa endpoints y autenticación de la versión instalada.

**Nota** No incluyas secretos ni asumas una URL de instalación.

#### Listar colecciones

1. Con credencial de prueba y API v3 autorizada, realiza GET /v3/collections a la URL de Server documentada.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** JSON de colecciones accesibles o respuesta de autorización; no se fija cantidad.

### Gobernanza, despliegue y recuperación

**Clave** `gobernanza-despliegue-y-recuperacion`

**Definición** Define responsables, ambientes, aprobaciones, versiones y procedimientos de respaldo/recuperación.

**Búsqueda** Alteryx Server y automatización; Gobernanza, despliegue y recuperación; Promover un cambio

**Para recordar** Publica en pruebas antes de promover; conserva rollback verificable.

#### Promover un cambio

1. Versiona workflow de conteo, prueba resultado 6, publica versión aprobada a entorno de prueba y registra versión anterior.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Existe evidencia del resultado, versión desplegada y versión de retorno.

## Alteryx One y cloud

**Clave** `alteryx-one-y-cloud`

### Definición

**Clave** `definicion`

**Definición** Alteryx One agrupa experiencias de análisis, automatización y capacidades cloud; la disponibilidad depende de edición y workspace.

**Búsqueda** Alteryx One y cloud; qué es; cómo usar alteryx one y cloud

**Para recordar** Designer Desktop, Designer Cloud y Workspace Execution no son la misma experiencia.

#### Identificar entorno

1. En un workspace autorizado consulta capacidades habilitadas y abre la experiencia de Designer disponible.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Se identifica qué herramientas pueden utilizarse en ese workspace.

### Designer Cloud y Live Query

**Clave** `designer-cloud-y-live-query`

**Definición** Designer Cloud permite crear flujos en navegador; Live Query delega operaciones compatibles al origen remoto.

**Búsqueda** Alteryx One y cloud; Designer Cloud y Live Query; Filtrar ventas cloud

**Para recordar** Las herramientas y funciones pueden diferir de Desktop.

**Nota** Live Query requiere origen compatible y conexión autorizada.

#### Filtrar ventas cloud

1. Sube pedidos.csv a una conexión de pruebas compatible; abre workflow cloud, filtra completed y revisa salida.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 6 filas, si la experiencia y fuente admiten las operaciones.

### Workspace Execution

**Clave** `workspace-execution`

**Definición** Ejecuta y programa workflows Desktop compatibles en infraestructura cloud vinculada mediante DCM.

**Búsqueda** Alteryx One y cloud; Workspace Execution; Ejecutar flujo portátil

**Para recordar** Revisa conectores, drivers y archivos antes de publicar.

#### Ejecutar flujo portátil

1. Vincula Designer al workspace de prueba; guarda flujo Text Input clientes → Count Records en Library y ejecuta mediante Workspace Execution.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Job completado con 6 si la configuración lo permite.

### App Builder

**Clave** `app-builder`

**Definición** Construye aplicaciones cloud que presentan interfaces y pueden usar workflows compatibles.

**Búsqueda** Alteryx One y cloud; App Builder; Crear una interfaz

**Para recordar** No confundas app cloud con archivo YXWZ de Desktop.

#### Crear una interfaz

1. En App Builder de pruebas conecta un workflow cloud que filtra clientes por país; configura parámetro y tabla de resultados.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Seleccionar Mexico debería mostrar Ana y Luis si la app está correctamente conectada.

### Auto Insights

**Clave** `auto-insights`

**Definición** Facilita explorar métricas y cambios a partir de datasets cargados.

**Búsqueda** Alteryx One y cloud; Auto Insights; Explorar ventas por país

**Para recordar** Define medidas y dimensiones; una explicación sugerida no prueba causa.

#### Explorar ventas por país

1. Carga resultado de ventas completadas por país en dataset autorizado, configura medida amount y dimensión country.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Se pueden comparar Mexico 600, Spain 150 y USA 750 si la configuración es correcta.

### Machine Learning cloud y colaboración

**Clave** `machine-learning-cloud-y-colaboracion`

**Definición** Las experiencias de ML cloud gestionan preparación, entrenamiento y evaluación; Library y permisos organizan activos compartidos.

**Búsqueda** Alteryx One y cloud; Machine Learning cloud y colaboración; Publicar dataset de prueba

**Para recordar** No presupongas equivalencia directa con Fit/Predict Desktop.

**Nota** Requiere capacidad ML habilitada.

#### Publicar dataset de prueba

1. Sube modelo_clases a workspace autorizado, configura objetivo y partición de evaluación en experiencia ML disponible.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Un proyecto de modelo con métricas generadas; valores dependen de entrenamiento.

## Ingeniería de datos aplicada

**Clave** `ingenieria-de-datos-aplicada`

### Definición

**Clave** `definicion`

**Definición** Un pipeline fiable conserva esquema, granularidad, trazabilidad y resultados reproducibles entre ejecuciones.

**Búsqueda** Ingeniería de datos aplicada; qué es; cómo usar ingeniería de datos aplicada

**Para recordar** Estas son prácticas de ingeniería aplicadas a Alteryx, no herramientas individuales.

#### Diseñar un pipeline pequeño

1. Text Input pedidos → Select tipos → Filter válidos → Summarize por status → Output Data a tabla/archivo de prueba.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 2 filas de resumen con conteos 6 y 2.

### Full refresh, incremental y CDC

**Clave** `full-refresh-incremental-y-cdc`

**Definición** Full refresh reconstruye destino; incremental procesa cambios; CDC captura inserciones, modificaciones y bajas si la fuente lo permite.

**Búsqueda** Ingeniería de datos aplicada; Full refresh, incremental y CDC; Cargar nuevos pedidos

**Para recordar** Una marca temporal por sí sola no detecta necesariamente borrados.

**Nota** Para cambios tardíos o borrados usa clave y estrategia CDC compatible, no solo fecha de pedido.

#### Cargar nuevos pedidos

1. Destino inicial con agosto; fuente con todos los pedidos; Filter order_date >= 2026-09-01 y Union por nombre.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 8 filas tras incorporar 5 nuevas, si destino inicial tiene 3.

### Idempotencia y upsert

**Clave** `idempotencia-y-upsert`

**Definición** Una ejecución idempotente puede repetirse sin duplicar efectos; upsert inserta o actualiza por clave.

**Búsqueda** Ingeniería de datos aplicada; Idempotencia y upsert; Reprocesar un lote

**Para recordar** Repetir append sin deduplicación no es idempotente.

**Nota** Si hay cambios de valor, define versión ganadora y utiliza estrategia de escritura compatible.

#### Reprocesar un lote

1. Union de pedidos completos y el mismo lote; Sort por order_id y Unique por order_id en un caso de duplicados idénticos.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 8 filas únicas en vez de 16.

### Schema drift y data contracts

**Clave** `schema-drift-y-data-contracts`

**Definición** Schema drift es cambio de estructura; un contrato define campos, tipos y restricciones esperados.

**Búsqueda** Ingeniería de datos aplicada; Schema drift y data contracts; Detectar columna perdida

**Para recordar** Detecta y reporta incompatibilidades antes de cargar.

#### Detectar columna perdida

1. Field Info de pedidos y Field Info de una copia sin status; Join por nombre de campo, inspecciona L del esquema esperado.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** status aparece como campo faltante.

### Modelo dimensional y SCD

**Clave** `modelo-dimensional-y-scd`

**Definición** Hechos almacenan eventos; dimensiones describen entidades; SCD gestiona cambios de atributos con o sin historial.

**Búsqueda** Ingeniería de datos aplicada; Modelo dimensional y SCD; Conservar historial de región

**Para recordar** Tipo 1 sobrescribe; tipo 2 conserva versiones con vigencia.

**Nota** Ejemplo conceptual reproducible con Formula y Union; un destino real requiere estrategia transaccional.

#### Conservar historial de región

1. Text Input dimensión id=1,country=Mexico,from=2026-01-01,to=Null; cambio a Spain efectivo 2026-10-01. Cierra vigencia anterior al 2026-10-01 y añade nueva fila con fecha inicial 2026-10-01.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** 2 versiones con intervalos sin solapamiento usando fin exclusivo.

### Lineage, auditoría y checkpoints

**Clave** `lineage-auditoria-y-checkpoints`

**Definición** Lineage describe origen y transformaciones; auditoría registra ejecución; checkpoints permiten recuperar etapas.

**Búsqueda** Ingeniería de datos aplicada; Lineage, auditoría y checkpoints; Crear control de ejecución

**Para recordar** Registra conteos y versión sin exponer información sensible.

#### Crear control de ejecución

1. Count Records de pedidos, Formula añade run_id fijo de prueba y nombre de fuente, Output Data a log local.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Una fila de auditoría con count=8 y run_id elegido.

### Reintentos, orquestación y CI/CD

**Clave** `reintentos-orquestacion-y-ci-cd`

**Definición** Orquestar coordina tareas; retry reintenta errores transitorios; CI/CD automatiza validación y despliegue autorizado.

**Búsqueda** Ingeniería de datos aplicada; Reintentos, orquestación y CI/CD; Probar recuperación

**Para recordar** No reintentes indefinidamente ni repitas efectos no idempotentes.

#### Probar recuperación

1. En ambiente de prueba configura una etapa que falla cuando no existe un archivo, registra el error, restaura el archivo y reejecuta desde el checkpoint autorizado.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

**Resultado esperado** Primera ejecución falla; segunda lee el archivo y produce resultado sin duplicados si el diseño es idempotente.

## Fuentes

Documentación oficial utilizada como referencia del comportamiento de Designer, diferencias de entorno y disponibilidad. Los datos y escenarios de práctica son sintéticos, redactados para estas fichas; los cálculos deterministas se derivan de esos datos.

- [Designer Tools List](https://help.alteryx.com/designer/current/en/tools/designer-tools-list.html) — inventario oficial, categorías, nombres XML, disponibilidad Basic/Full y herramientas que requieren complementos. Incluye conectores, herramientas Laboratory, geográficas, predictivas y de desarrollo.
- [Tools](https://help.alteryx.com/designer/current/en/tools.html) — herramientas y conexiones del canvas.
- [Functions](https://help.alteryx.com/designer/current/en/functions.html) y [Functions: Quick Reference](https://help.alteryx.com/designer/current/en/functions/functions--quick-reference.html) — sintaxis de expresiones, operadores, conversiones, funciones de texto, fechas y nulos.
- [Conditional Functions](https://help.alteryx.com/designer/current/en/functions/conditional-functions.html) — IF, IIF y Switch.
- [DateTime Functions](https://help.alteryx.com/current/en/designer/functions/datetime-functions.html) — formatos y operaciones de fecha.
- [Preparation](https://help.alteryx.com/designer/current/en/tools/preparation.html) — herramientas de selección, filtros, muestreo, preparación y ranking.
- [Join Tool](https://help.alteryx.com/current/designer/join-tool) — coincidencias, anchors, tipos y configuración.
- [Summarize Tool](https://help.alteryx.com/designer/current/en/tools/transform/summarize-tool.html) y [Summary Processes](https://help.alteryx.com/designer/current/en/tools/transform/summarize-tool/summary-processes.html) — agrupaciones, conteos, estadística y concatenación.
- [Transform](https://help.alteryx.com/designer/current/en/tools/transform.html) — Cross Tab, Transpose, Count Records y demás transformaciones.
- [Multi-Row Formula](https://help.alteryx.com/current/en/designer/tools/preparation/multi-row-formula-tool.html) — filas vecinas, creación de campos y agrupación.
- [Rank Tool](https://help.alteryx.com/designer/current/en/tools/preparation/rank-tool.html) — reglas de ranking y requisito de AMP.
- [Developer](https://help.alteryx.com/designer/current/en/tools/developer.html) y [Dynamic Rename](https://help.alteryx.com/designer/current/en/tools/developer/dynamic-rename-tool.html) — herramientas dinámicas, pruebas, código e integraciones.
- [Workflow Configuration](https://help.alteryx.com/designer/current/en/workflows/workflow-configuration.html) — configuración de runtime, tipos de workflow y parámetros.
- [Macros](https://help.alteryx.com/designer/current/en/apps-and-macros/macros.html), [Batch Macro](https://help.alteryx.com/designer/current/en/apps-and-macros/macros/batch-macro.html) e [Iterative Macro](https://help.alteryx.com/current/en/designer/apps-and-macros/macros/iterative-macro.html) — contratos, repetición por lotes e iteración.
- [Analytic Apps](https://help.alteryx.com/designer/current/en/apps-and-macros/analytic-apps.html) e [Interface Designer](https://help.alteryx.com/designer/current/en/apps-and-macros/interface-designer-window.html) — interfaz, pruebas y parámetros.
- [Alteryx Engine and AMP: Main Differences](https://help.alteryx.com/designer/current/en/workflows/alteryx-amp-engine/alteryx-engine-and-amp--main-differences.html) y [Tool Use with AMP](https://help.alteryx.com/designer/current/en/workflows/alteryx-amp-engine/tool-use-with-amp.html) — orden de registros, herramientas disponibles, compatibilidad y rendimiento.
- [DCM – Designer](https://help.alteryx.com/designer/current/en/tools/dcm---designer.html) y [Get Started with DCM](https://help.alteryx.com/dcm/en/get-started-with-dcm.html) — conexiones y credenciales.
- [Intelligence Suite](https://help.alteryx.com/designer/current/en/tools/alteryx-intelligence-suite.html), [Computer Vision](https://help.alteryx.com/designer/current/en/tools/alteryx-intelligence-suite/computer-vision.html), [Text Mining](https://help.alteryx.com/current/en/designer/tools/alteryx-intelligence-suite/text-mining.html) y [PDF to Text](https://help.alteryx.com/current/en/designer/tools/alteryx-intelligence-suite/computer-vision/pdf-to-text.html) — capacidades, instalación y limitaciones.
- [Server](https://help.alteryx.com/server/current/en/server.html), [Configure Controller and Workers](https://help.alteryx.com/server/current/en/configure/configure-controller-and-workers.html), [Schedule Workflows](https://help.alteryx.com/designer/current/en/workflows/schedule-workflows.html) y [Server API Overview](https://help.alteryx.com/developer-help/en/apis/server-api-overview.html) — publicación, ejecución, arquitectura, programación y API.
- [Alteryx One Capability Reference](https://help.alteryx.com/platform/en/alteryx-editions/capability-reference.html), [Workspace Execution](https://help.alteryx.com/platform/en/getting-started-with-alteryx-one/workspace-execution.html), [App Builder](https://help.alteryx.com/app-builder/es/app-builder.html) y [Ask Alteryx Supported Tool Recommendations](https://help.alteryx.com/ask-alteryx/en/ask-alteryx-in-designer/ask-alteryx-supported-tool-recommendations.html) — experiencias cloud, licencias y alcance de recomendaciones.
