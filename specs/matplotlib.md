> Las fichas se editan en [content/analisis-de-datos/matplotlib](../content/analisis-de-datos/matplotlib). Este archivo conserva los datos y las fuentes de la versión 1.

# Matplotlib

**Clave** `matplotlib`

**Área** Análisis de datos (ubicación propuesta para AllDoc)

**Resumen** Biblioteca de Python para crear, personalizar, combinar e interpretar visualizaciones de datos.

**Alcance** Fundamentos, tipos de gráfica, personalización, ejes y escalas, composición, anotaciones, fechas, integración con NumPy y pandas, exportación, objetos y configuración, transformaciones, mapas de calor, proyecciones, interactividad y criterios de visualización analítica. Los grupos avanzados amplían el alcance de un perfil Data Analyst / Business Analyst Jr; no constituyen un inventario exhaustivo de la API.

**Entorno** Python 3.11 o posterior; Matplotlib 3.10.8, NumPy 2.3.5 y pandas 2.2.3 como entorno de referencia. `ecdf()` requiere Matplotlib 3.8 o posterior. Para animaciones GIF se utiliza Pillow. La interacción requiere un backend compatible con eventos (por ejemplo, QtAgg con sus dependencias o ipympl en Jupyter); el backend Agg permite exportar sin pantalla.

## Datos compartidos

Instala las dependencias en tu entorno de Python: `python -m pip install matplotlib numpy pandas pillow`.

Los ejemplos son independientes: ejecuta la preparación compartida una vez por sesión y después el bloque de la ficha que quieras probar. Cada ejemplo de dibujo crea su propia figura. En un script, añade `plt.show()` al final si quieres verla en una ventana; en Jupyter se puede mostrar automáticamente según el backend. Para repetir ejemplos en una misma sesión, cierra las figuras anteriores con `plt.close('all')`. Los ejemplos de exportación escriben únicamente en `salidas_matplotlib/` dentro del directorio de trabajo. Los datos son sintéticos y no proceden de un dataset existente de AllDoc.

- `df`: seis meses del primer semestre de 2026, con ventas, meta y publicidad en miles de MXN, número de pedidos y conversión como proporción de 0 a 1.
- `transacciones`: seis importes por región, en miles de MXN. Es una muestra independiente de las ventas mensuales; los totales regionales coinciden con `ventas_region`.
- `importes`: nueve importes individuales en unidades monetarias; muestra independiente para distribuciones.
- `matriz`: ventas por región (filas Norte, Centro, Sur) y mes (columnas Ene, Feb, Mar), muestra independiente para mapas de calor.
- `g`, `X`, `Y`, `Z`: rejilla y superficie numéricas de ejemplo para gráficas especializadas.

```python
import matplotlib as mpl
import matplotlib.pyplot as plt
import matplotlib.dates as mdates
import matplotlib.ticker as ticker
import matplotlib.colors as colors
from matplotlib import font_manager
from matplotlib.patches import Rectangle, Circle, Polygon
from matplotlib.widgets import Slider, Button
from matplotlib.animation import FuncAnimation
from cycler import cycler
import numpy as np
import pandas as pd
from pathlib import Path

meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun']
fechas = pd.date_range('2026-01-01', periods=6, freq='MS')
ventas = np.array([120, 150, 130, 180, 160, 210])
metas = np.array([130, 140, 150, 170, 180, 190])
publicidad = np.array([10, 15, 12, 20, 18, 25])
pedidos = np.array([24, 30, 26, 36, 32, 42])
conversion = np.array([.10, .12, .11, .14, .13, .16])
regiones = ['Norte', 'Centro', 'Sur']
ventas_region = np.array([240, 180, 120])
meta_region = np.array([220, 200, 150])
online = np.array([140, 100, 60])
tienda = np.array([100, 80, 60])
importes = np.array([20, 30, 40, 50, 60, 70, 90, 100, 120])
matriz = np.array([[80, 90, 70], [50, 60, 70], [30, 40, 50]])
g = np.linspace(-2, 2, 25)
X, Y = np.meshgrid(g, g)
Z = X**2 + Y**2

df = pd.DataFrame({'mes': meses, 'fecha': fechas, 'ventas': ventas,
                   'meta': metas, 'publicidad': publicidad,
                   'pedidos': pedidos, 'conversion': conversion})
transacciones = pd.DataFrame({
    'region': ['Norte', 'Centro', 'Sur', 'Norte', 'Centro', 'Sur'],
    'importe': [140, 100, 60, 100, 80, 60]})

salida = Path('salidas_matplotlib')
salida.mkdir(exist_ok=True)
```

## Fuentes

- [Quick start guide](https://matplotlib.org/stable/users/explain/quick_start.html) — Figure, Axes, Axis, interfaces pyplot y orientada a objetos.
- [Plot types](https://matplotlib.org/stable/plot_types/index.html) y [galería de ejemplos](https://matplotlib.org/stable/gallery/index.html) — tipos de gráfica, variantes y ejemplos especializados.
- [API de Axes](https://matplotlib.org/stable/api/axes_api.html) — funciones de dibujo, límites, ejes, etiquetas, anotaciones y escalas.
- [API de pyplot](https://matplotlib.org/stable/api/pyplot_summary.html) — gestión de figuras, estados, imágenes y métodos de dibujo.
- [API de Figure](https://matplotlib.org/stable/api/figure_api.html) — tamaño, composición, subfiguras, exportación y colorbar.
- [API de ecdf](https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.ecdf.html) — distribución acumulada empírica y disponibilidad de la función.
- [API de ticker](https://matplotlib.org/stable/api/ticker_api.html) — locators y formatters numéricos.
- [API de dates](https://matplotlib.org/stable/api/dates_api.html) — representación temporal, localizadores y formatos.
- [Normalización de mapas de colores](https://matplotlib.org/stable/users/explain/colors/colormapnorms.html) y [API de colors](https://matplotlib.org/stable/api/colors_api.html) — Normalize, LogNorm, BoundaryNorm y mapas personalizados.
- [Elección de mapas de colores](https://matplotlib.org/stable/users/explain/colors/colormaps.html) — criterios perceptuales, escalas secuenciales, divergentes y cualitativas.
- [Composición de Axes](https://matplotlib.org/stable/users/explain/axes/arranging_axes.html), [subplot_mosaic](https://matplotlib.org/stable/users/explain/axes/mosaic.html) y [constrained layout](https://matplotlib.org/stable/users/explain/axes/constrainedlayout_guide.html) — distribución de paneles y espaciado.
- [Transformaciones](https://matplotlib.org/stable/users/explain/artists/transforms_tutorial.html) y [Artist API](https://matplotlib.org/stable/api/artist_api.html) — sistemas de coordenadas y objetos gráficos.
- [Personalización con estilos y rcParams](https://matplotlib.org/stable/users/explain/customizing.html) — temas, archivos mplstyle y configuración.
- [API de font_manager](https://matplotlib.org/stable/api/font_manager_api.html) y [MathText](https://matplotlib.org/stable/users/explain/text/mathtext.html) — fuentes y notación matemática.
- [Figure.savefig](https://matplotlib.org/stable/api/_as_gen/matplotlib.figure.Figure.savefig.html) — exportación, DPI, formatos, recorte y transparencia.
- [Visualización con pandas](https://pandas.pydata.org/docs/user_guide/visualization.html) — métodos plot de Series y DataFrame.
- [Backends](https://matplotlib.org/stable/users/explain/figure/backends.html), [eventos](https://matplotlib.org/stable/users/explain/figure/event_handling.html), [widgets](https://matplotlib.org/stable/api/widgets_api.html) y [animaciones](https://matplotlib.org/stable/api/animation_api.html) — renderizado, callbacks, controles y FuncAnimation.
- [mplot3d](https://matplotlib.org/stable/users/explain/toolkits/mplot3d.html) y [proyección polar](https://matplotlib.org/stable/api/projections/polar.html) — coordenadas tridimensionales y polares.
- [Documentación de la versión 3.10.8](https://matplotlib.org/3.10.8/) — entorno de referencia para reproducir las fichas.
