> Las fichas se editan en [content/analisis-de-datos/scipy](../content/analisis-de-datos/scipy). Este archivo conserva los datos y las fuentes de la versión 1.

# SciPy

**Clave** `scipy`

**Área** Análisis de datos (ubicación propuesta para AllDoc).

**Resumen** Biblioteca de Python para estadística, inferencia, experimentación, optimización y cálculo científico sobre arreglos numéricos.

**Alcance** Temario acordado: estadística descriptiva y robusta, distribuciones, pruebas de hipótesis, normalidad, correlación, regresión, experimentos, remuestreo, datos categóricos y módulos complementarios de cálculo científico. Se prioriza el uso analítico; los últimos grupos son complementarios o especializados y no representan requisitos universales de entrevistas junior.

**Entorno** Python 3.11 o superior, SciPy 1.17.0 y NumPy 2.3.5 como entorno de referencia de los ejemplos. `python -m pip install scipy==1.17.0 numpy==2.3.5`. Para los ejemplos gráficos opcionales, instalar `matplotlib`. Los ejemplos se pueden ejecutar en Python o Jupyter; requieren un runtime que tenga SciPy instalado. Los cálculos con azar reinician su generador en cada ejemplo. Los valores numéricos se muestran redondeados cuando conviene.

## Datos compartidos

Datos sintéticos de negocio, no registros reales ni datasets de AllDoc. Ejecuta esta preparación antes de cualquier ejemplo. Cada ficha parte de estos datos originales; sus variables auxiliares se crean en su propio bloque. Las importaciones de otros módulos aparecen cuando se necesitan.

```python
import numpy as np
from scipy import stats

ventas = np.array([100, 120, 120, 140, 220], dtype=float)
ventas_nan = np.array([100, 120, np.nan, 140, 220])
canal_a = np.array([98, 105, 110, 115, 120, 125, 130, 135])
canal_b = np.array([110, 118, 121, 130, 135, 142, 148, 155])
antes = np.array([42, 45, 48, 50, 54, 58, 60, 63])
despues = np.array([40, 42, 47, 46, 50, 53, 57, 58])
canal_c = np.array([120, 130, 140, 150, 160, 170, 180, 190])
publicidad = np.array([1, 2, 3, 4, 5])
ingresos = np.array([3, 5, 7, 8, 12])
matriz = np.array([[10, 20, 30], [40, 50, 60]])
# Filas A y B; columnas conversion y no conversion
conversiones = np.array([[40, 160], [60, 140]])
```

- `ventas`: importes de cinco pedidos; `ventas_nan` incluye un importe ausente.
- `canal_a`, `canal_b`, `canal_c`: importes de grupos independientes de clientes, uno por observación.
- `antes`, `despues`: tiempos del mismo conjunto de ocho empleados, emparejados por posición.
- `publicidad`, `ingresos`: inversión e ingresos de cinco periodos, en miles de unidades monetarias.
- `matriz`: dos filas (sucursales), tres columnas (periodos).
- `conversiones`: resultados de dos grupos independientes A y B; columnas conversión y no conversión.

## Fuentes

Documentación oficial de la versión de referencia (SciPy 1.17.0):

- [stats.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/stats.html) — Funciones estadísticas, distribuciones, pruebas, remuestreo y asociación.
- [generated/scipy.stats.anderson.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/generated/scipy.stats.anderson.html) — Transición de la API de Anderson-Darling.
- [generated/scipy.stats.f_oneway.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/generated/scipy.stats.f_oneway.html) — ANOVA clásica y de Welch.
- [generated/scipy.stats.tukey_hsd.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/generated/scipy.stats.tukey_hsd.html) — Comparaciones múltiples y Games-Howell.
- [generated/scipy.stats.power.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/generated/scipy.stats.power.html) — Simulación de potencia.
- [generated/scipy.stats.quantile_test.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/generated/scipy.stats.quantile_test.html) — Contraste de cuantiles.
- [optimize.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/optimize.html) — Optimización y ajuste de curvas.
- [interpolate.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/interpolate.html) — Interpolación.
- [linalg.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/linalg.html) — Álgebra lineal.
- [spatial.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/spatial.html) — Búsqueda espacial y distancias.
- [cluster.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/cluster.html) — Clustering.
- [sparse.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/sparse.html) — Formatos de matrices dispersas.
- [signal.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/signal.html) — Filtros y picos.
- [fft.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/fft.html) — Transformadas de Fourier.
- [integrate.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/integrate.html) — Integración y ecuaciones diferenciales.
- [ndimage.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/ndimage.html) — Procesamiento multidimensional.
- [io.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/io.html) — Archivos científicos.
- [special.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/special.html) — Funciones especiales.
- [constants.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/constants.html) — Constantes y conversiones.
- [odr.html](https://docs.scipy.org/doc/scipy-1.17.0/reference/odr.html) — Regresión por distancia ortogonal y estado de deprecación.
- [NumPy 2.3: referencia](https://numpy.org/doc/2.3/reference/) — arreglos, operaciones básicas y generadores aleatorios.
