> Las fichas se editan en [content/analisis-de-datos/pandas](../content/analisis-de-datos/pandas). Este archivo conserva los datos y las fuentes de la versión 1.

# pandas

**Clave** `pandas`

**Área** Análisis de datos (ubicación propuesta en AllDoc).

**Resumen** Biblioteca de Python para importar, limpiar, transformar, combinar y analizar datos tabulares y series temporales.

**Alcance** Temario amplio para Data Analyst / Business Analyst Jr: fundamentos, entrada y salida, selección, limpieza, agregación, relaciones, transformación, fechas, estadística, ventanas, visualización, validación y rendimiento; incluye las extensiones acordadas, no toda la API de pandas.

**Entorno** Python 3, pandas 2.2.3 y NumPy 2.3.5 para los ejemplos comprobados. Se usa sintaxis compatible con pandas 2.2; se señalan cambios relevantes en pandas 3.0. Excel requiere `openpyxl`, Parquet `pyarrow` o `fastparquet`, gráficos `matplotlib`. SQLite usa `sqlite3` de la biblioteca estándar. Para ejecutar en un script, sustituye la expresión final por `print(...)` o usa `display(...)` en un notebook.

## Datos compartidos

Dataset ficticio de comercio electrónico y captación de clientes, propuesto para AllDoc. Ejecuta este bloque antes de cada ejemplo independiente. Las claves `cliente_id`, `pedido_id` y `producto_id` enlazan las tablas; `detalle` tiene una fila por línea de pedido, no por pedido. `leads` contiene duplicados y datos sucios intencionales. `serie` y `diario` sirven para ejemplos de índices y tiempo. Las fechas son de prueba. Los importes de pedidos coinciden con sus líneas. No se necesita conexión externa.

```python
import pandas as pd
import numpy as np
from io import StringIO
from pathlib import Path
from tempfile import TemporaryDirectory
import sqlite3

clientes = pd.DataFrame({
    'cliente_id': [1, 2, 3, 4, 5],
    'nombre': ['Ana', 'Luis', 'Marta', 'Pedro', 'Eva'],
    'pais': ['MX', 'MX', 'ES', None, 'ES'],
    'alta': pd.to_datetime(['2026-01-01', '2026-01-05', '2026-01-10', '2026-02-01', '2026-02-03'])
})
pedidos = pd.DataFrame({
    'pedido_id': [101, 102, 103, 104, 105, 106, 107],
    'cliente_id': [1, 2, 1, 3, 2, 3, 1],
    'fecha': pd.to_datetime(['2026-02-01', '2026-02-01', '2026-02-02', '2026-02-03', '2026-02-03', '2026-03-01', '2026-03-02']),
    'monto': [100, 200, 150, 200, 50, 300, 150],
    'estado': ['completado', 'completado', 'cancelado', 'completado', 'cancelado', 'completado', 'completado'],
    'canal': ['web', 'tienda', 'web', 'web', 'tienda', None, 'web']
})
productos = pd.DataFrame({
    'producto_id': [10, 20, 30, 40],
    'producto': ['Mouse', 'Teclado', 'Monitor', 'Silla'],
    'categoria': ['Tec', 'Tec', 'Tec', 'Hogar'],
    'precio': [25, 50, 200, 120]
})
detalle = pd.DataFrame({
    'pedido_id': [101, 101, 102, 103, 104, 105, 106, 106, 107],
    'producto_id': [10, 20, 30, 20, 30, 10, 30, 20, 20],
    'cantidad': [2, 1, 1, 3, 1, 2, 1, 2, 3],
    'precio_unitario': [25, 50, 200, 50, 200, 25, 200, 50, 50]
})
leads = pd.DataFrame({
    'lead_id': [1, 2, 3, 4, 5],
    'email': ['ana@ejemplo.com', 'luis@ejemplo.com', 'ana@ejemplo.com', None, 'eva@ejemplo.com'],
    'importe_texto': ['100', '200', 'error', None, '50'],
    'nombre_raw': [' Ana ', 'LUIS', 'ana ', None, 'Eva']
})
serie = pd.Series([100, np.nan, 200, 300], index=['a', 'b', 'c', 'd'], name='ventas')
diario = pd.Series([100, 200, 50, 150], index=pd.date_range('2026-02-01', periods=4, freq='D'), name='ventas')
```

Las tablas tienen 5 clientes, 7 pedidos, 4 productos, 9 líneas y 5 leads. Pedro y Eva no tienen pedidos. Cada ejemplo parte del estado original, salvo que prepare explícitamente otro objeto. Los resultados de tabla se muestran como texto, con índice cuando es relevante. Los resultados comprobados se obtuvieron ejecutando los bloques en pandas 2.2.3; los ejemplos con requisitos externos no ejecutados se indican como esperados.


## Fuentes

Documentación oficial de pandas 2.2.3 (versión de comprobación), NumPy y notas de migración. Las explicaciones, datos y ejemplos son originales para AllDoc.


- [pandas 2.2.3 — Estructuras de datos](https://pandas.pydata.org/pandas-docs/version/2.2/user_guide/dsintro.html).

- [pandas 2.2.3 — Operaciones básicas, alineación y estadística](https://pandas.pydata.org/pandas-docs/version/2.2/user_guide/basics.html).

- [pandas 2.2.3 — Importación y exportación](https://pandas.pydata.org/pandas-docs/version/2.2/user_guide/io.html).

- [pandas 2.2.3 — Selección, filtros, asignación y duplicados](https://pandas.pydata.org/pandas-docs/version/2.2/user_guide/indexing.html).

- [pandas 2.2.3 — Marcadores y tratamiento de ausencias](https://pandas.pydata.org/pandas-docs/version/2.2/user_guide/missing_data.html).

- [pandas 2.2.3 — Métodos de texto y regex](https://pandas.pydata.org/pandas-docs/version/2.2/user_guide/text.html).

- [pandas 2.2.3 — Agregaciones, transformaciones y filtros por grupo](https://pandas.pydata.org/pandas-docs/version/2.2/user_guide/groupby.html).

- [pandas 2.2.3 — merge, join, concat y cardinalidad](https://pandas.pydata.org/pandas-docs/version/2.2/user_guide/merging.html).

- [pandas 2.2.3 — Pivot, melt, stack y explode](https://pandas.pydata.org/pandas-docs/version/2.2/user_guide/reshaping.html).

- [pandas 2.2.3 — Fechas, zonas horarias y remuestreo](https://pandas.pydata.org/pandas-docs/version/2.2/user_guide/timeseries.html).

- [pandas 2.2.3 — Ventanas móviles y acumuladas](https://pandas.pydata.org/pandas-docs/version/2.2/user_guide/window.html).

- [pandas 2.2.3 — Tipos categóricos](https://pandas.pydata.org/pandas-docs/version/2.2/user_guide/categorical.html).

- [pandas 2.2.3 — Gráficos](https://pandas.pydata.org/pandas-docs/version/2.2/user_guide/visualization.html).

- [pandas 2.2.3 — Comportamiento de copias en pandas 2.2](https://pandas.pydata.org/pandas-docs/version/2.2/user_guide/copy_on_write.html).

- [pandas 2.2.3 — Optimización de memoria y procesamiento por bloques](https://pandas.pydata.org/pandas-docs/version/2.2/user_guide/scale.html).

- [pandas 2.2.3 — MultiIndex y selección avanzada](https://pandas.pydata.org/pandas-docs/version/2.2/user_guide/advanced.html).

- [Referencia de DataFrame](https://pandas.pydata.org/pandas-docs/version/2.2/reference/frame.html): métodos, argumentos y tipos devueltos.

- [Referencia de Series](https://pandas.pydata.org/pandas-docs/version/2.2/reference/series.html): agregaciones, rankings, desplazamientos, cuantiles y funciones de texto.

- [Migración a Copy-on-Write en pandas 3.0](https://pandas.pydata.org/docs/user_guide/copy_on_write.html): aislamiento y asignaciones encadenadas.

- [NumPy — where](https://numpy.org/doc/stable/reference/generated/numpy.where.html) y [select](https://numpy.org/doc/stable/reference/generated/numpy.select.html): condiciones y selección por prioridad.

- [pandas — assert_frame_equal](https://pandas.pydata.org/pandas-docs/version/2.2/reference/api/pandas.testing.assert_frame_equal.html): validación de resultados.
