> Las fichas se editan en [content/analisis-de-datos/numpy](../content/analisis-de-datos/numpy). Este archivo conserva los datos y las fuentes de la versión 1.

# NumPy

**Clave** `numpy`

**Área** Análisis de datos (propuesta de ubicación en AllDoc).

**Resumen** Biblioteca de Python para trabajar con arrays, cálculos vectorizados, estadística y operaciones numéricas reproducibles.

**Alcance** 31 grupos y 198 fichas. Fundamentos, manipulación, limpieza y análisis numérico para Data Analyst / Business Analyst Jr; ampliación en simulación, cálculo numérico, álgebra lineal, Fourier, polinomios y memoria. Los módulos especializados amplían el temario, no son requisitos universales de entrevistas junior. No pretende inventariar cada símbolo de la API de NumPy.

**Entorno** Python 3, NumPy 2.3.5. Instalación: `pip install numpy==2.3.5`. Las fichas de integración con pandas requieren además `pandas==2.2.3`. `np.strings`, `StringDType` y `np.trapezoid` requieren NumPy 2.x. Los ejemplos fueron ejecutados en esas versiones; el formato de impresión, algunos tipos por defecto, resultados aleatorios y pequeñas diferencias numéricas pueden depender del entorno. Los datos son ficticios.

## Datos compartidos

Ejecuta este bloque antes de probar una ficha. Cada ejemplo parte de estos datos recién inicializados, independientemente de las demás fichas. Los índices de arrays relacionados conservan la correspondencia entre observaciones. Las variables locales de cada ejemplo no requieren ejecutar ejemplos previos.

```python
import numpy as np

# Filas: sucursales Norte, Centro y Sur; columnas: T1, T2, T3 y T4.
sucursales = np.array(['Norte', 'Centro', 'Sur'])
ventas = np.array([[100, 150, 200, 250],
                   [150, 200, 250, 350],
                   [200, 200, 200, 150]], dtype=np.int64)

# Seis pedidos: la misma posición corresponde al mismo pedido en cada vector.
importes = np.array([100, 250, 150, 400, 300, 200], dtype=np.int64)
clientes = np.array([1, 2, 1, 3, 2, 3])
estados = np.array(['completed', 'cancelled', 'completed',
                    'completed', 'completed', 'cancelled'])
codigos = np.array([0, 1, 0, 2, 1, 2])  # 0=Norte, 1=Centro, 2=Sur
fechas = np.array(['2026-01-05', '2026-01-12', '2026-02-03',
                   '2026-02-10', '2026-03-02', '2026-03-09'], dtype='datetime64[D]')

# Tres productos: cantidades y precios unitarios alineados.
unidades = np.array([2, 5, 3])
precios = np.array([50, 20, 100])

# Seis meses consecutivos, de enero a junio.
serie = np.array([100, 120, 110, 160, 140, 200])

# Importes con datos faltantes e inválidos para ejemplos de limpieza.
faltantes = np.array([100., np.nan, 200., 300.])
invalidos = np.array([100., np.nan, np.inf, -np.inf, 300.])
```

Las matrices se muestran en el orden de sucursales y trimestres indicado; los vectores de pedidos están alineados por posición. Las salidas proceden de `print`, no de una representación de tabla de pandas salvo en su grupo específico.


## Fuentes

Documentación oficial para ampliar las fichas y consultar parámetros, versiones, excepciones y variantes de cada función. Las explicaciones y datos de ejemplo son propios.


- [Guía de usuario: fundamentos, creación, indexación, tipos y ufuncs](https://numpy.org/doc/2.3/user/index.html)

- [Referencia Python y catálogo completo de funciones por tema](https://numpy.org/doc/2.3/reference/routines.html)

- [ndarray: propiedades, métodos, shape, dtype y memoria](https://numpy.org/doc/2.3/reference/arrays.ndarray.html)

- [Indexación básica, avanzada y máscaras](https://numpy.org/doc/2.3/user/basics.indexing.html)

- [Tipos de datos y conversiones](https://numpy.org/doc/2.3/user/basics.types.html)

- [Promoción de tipos en NumPy 2](https://numpy.org/doc/2.3/reference/arrays.promotion.html)

- [Broadcasting: reglas de compatibilidad de formas](https://numpy.org/doc/2.3/user/basics.broadcasting.html)

- [Copias y vistas: slicing, reshape y selección avanzada](https://numpy.org/doc/2.3/user/basics.copies.html)

- [Manipulación de arrays, dimensiones y combinación](https://numpy.org/doc/2.3/reference/routines.array-manipulation.html)

- [Ufuncs: métodos, argumentos where y out](https://numpy.org/doc/2.3/reference/ufuncs.html)

- [Funciones matemáticas y acumulados](https://numpy.org/doc/2.3/reference/routines.math.html)

- [Estadística, cuantiles, dispersión, correlación y NaN](https://numpy.org/doc/2.3/reference/routines.statistics.html)

- [Ordenamiento, búsqueda y conteo](https://numpy.org/doc/2.3/reference/routines.sort.html)

- [Operaciones de conjuntos y valores únicos](https://numpy.org/doc/2.3/reference/routines.set.html)

- [Ventanas móviles: sliding_window_view](https://numpy.org/doc/2.3/reference/generated/numpy.lib.stride_tricks.sliding_window_view.html)

- [Fechas, duraciones, NaT y días hábiles](https://numpy.org/doc/2.3/reference/arrays.datetime.html)

- [Funciones de texto np.strings](https://numpy.org/doc/2.3/reference/routines.strings.html)

- [Dtypes de texto fijo y variable](https://numpy.org/doc/2.3/user/basics.strings.html)

- [Generator: semilla, muestreo y distribuciones](https://numpy.org/doc/2.3/reference/random/generator.html)

- [Errores flotantes y errstate](https://numpy.org/doc/2.3/reference/routines.err.html)

- [Álgebra lineal y descomposiciones](https://numpy.org/doc/2.3/reference/routines.linalg.html)

- [Transformada discreta de Fourier](https://numpy.org/doc/2.3/reference/routines.fft.html)

- [Polinomios](https://numpy.org/doc/2.3/reference/routines.polynomials.html)

- [Arrays estructurados](https://numpy.org/doc/2.3/user/basics.rec.html)

- [Arrays enmascarados](https://numpy.org/doc/2.3/reference/maskedarray.html)

- [Entrada y salida de archivos](https://numpy.org/doc/2.3/reference/routines.io.html)

- [Pruebas de arrays y tolerancias](https://numpy.org/doc/2.3/reference/routines.testing.html)

- [Pandas Series.to_numpy (2.2)](https://pandas.pydata.org/pandas-docs/version/2.2/reference/api/pandas.Series.to_numpy.html)

- [Pandas DataFrame.to_numpy (2.2)](https://pandas.pydata.org/pandas-docs/version/2.2/reference/api/pandas.DataFrame.to_numpy.html)
