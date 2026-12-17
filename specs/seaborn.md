> Las fichas se editan en [content/analisis-de-datos/seaborn](../content/analisis-de-datos/seaborn). Este archivo conserva los datos y las fuentes de la versión 1.

# Seaborn

**Clave** `seaborn`

**Área** Análisis de datos (ubicación propuesta)

**Resumen** Visualización estadística de datos tabulares mediante gráficos relacionales, distribuciones, comparaciones, regresiones y cuadrículas.

**Alcance** Desde los fundamentos para Data Analyst / Business Analyst Jr hasta personalización, estimación estadística, facetas y la interfaz declarativa Objects; incluye preparación de datos con pandas e integración con Matplotlib. No es un inventario de todos los argumentos internos de la biblioteca.

**Entorno** Python 3.11+, Seaborn 0.13.2, pandas 2.x, NumPy 1.26–2.x, Matplotlib 3.8–3.10, SciPy y statsmodels para las funciones estadísticas que los requieren. Los ejemplos usan la API 0.13.2. En algunos entornos Matplotlib 3.10 produce errores de selección automática de color con Seaborn 0.13.2; se especifica `color` en los ejemplos afectados.

## Datos compartidos

Dataset sintético de práctica (no es un dataset publicado de AllDoc). Cada fila de `ventas` corresponde a una sucursal en una fecha, no a un pedido individual. Hay cuatro sucursales (una por combinación de región y canal), cuatro fechas y 16 registros. `ingresos` e `inversion` son montos en unidades monetarias, `pedidos` es el conteo diario, `satisfaccion` es un indicador de 0 a 5 y `meta` indica si se alcanzaron ingresos de 140. `diarias` es una tabla ancha de ingresos totales por fecha y canal; `matriz` resume ingresos por región y canal; `simulacion` contiene datos sintéticos para ejemplos con más observaciones.

Instalación en un entorno de Python:

```bash
python -m pip install "seaborn==0.13.2" "pandas>=2,<3" "numpy>=1.26,<3" "matplotlib>=3.8,<3.11" scipy statsmodels
```

Ejecuta esta preparación una vez. Cada ejemplo es independiente y parte de estos datos; si se ejecuta en un script, agrega `plt.show()` al final de los ejemplos gráficos que no lo incluyan. En un notebook suelen mostrarse automáticamente. Cierra figuras anteriores con `plt.close("all")` antes de otro ejemplo si utilizas una sesión persistente. Los ejemplos de tema pueden cambiar la configuración global; `sns.set_theme()` restaura el tema de trabajo. Los resultados se describen como esperados, no como capturas del entorno de AllDoc.

```python
import numpy as np
import pandas as pd
import seaborn as sns
import seaborn.objects as so
import matplotlib.pyplot as plt

sns.set_theme()

ventas = pd.DataFrame([
    # fecha, sucursal, region, canal, ingresos, inversion, pedidos, satisfaccion
    ("2026-09-01", "N1", "Norte", "Online", 100, 24, 11, 4.0),
    ("2026-09-01", "N2", "Norte", "Tienda", 80, 21, 8, 3.6),
    ("2026-09-01", "S1", "Sur", "Online", 120, 28, 12, 4.1),
    ("2026-09-01", "S2", "Sur", "Tienda", 100, 25, 10, 3.7),
    ("2026-09-02", "N1", "Norte", "Online", 120, 38, 11, 4.2),
    ("2026-09-02", "N2", "Norte", "Tienda", 100, 25, 10, 3.8),
    ("2026-09-02", "S1", "Sur", "Online", 140, 35, 15, 4.3),
    ("2026-09-02", "S2", "Sur", "Tienda", 120, 29, 11, 3.9),
    ("2026-09-03", "N1", "Norte", "Online", 140, 33, 13, 4.4),
    ("2026-09-03", "N2", "Norte", "Tienda", 120, 31, 13, 4.0),
    ("2026-09-03", "S1", "Sur", "Online", 160, 43, 15, 4.5),
    ("2026-09-03", "S2", "Sur", "Tienda", 140, 36, 15, 4.1),
    ("2026-09-04", "N1", "Norte", "Online", 160, 44, 17, 4.6),
    ("2026-09-04", "N2", "Norte", "Tienda", 140, 37, 13, 4.2),
    ("2026-09-04", "S1", "Sur", "Online", 180, 49, 18, 4.7),
    ("2026-09-04", "S2", "Sur", "Tienda", 160, 42, 16, 4.3),
], columns=["fecha", "sucursal", "region", "canal", "ingresos", "inversion", "pedidos", "satisfaccion"])
ventas["fecha"] = pd.to_datetime(ventas["fecha"])
ventas["meta"] = (ventas["ingresos"] >= 140).astype(int)

diarias = ventas.pivot_table(index="fecha", columns="canal", values="ingresos", aggfunc="sum")
matriz = ventas.pivot_table(index="region", columns="canal", values="ingresos", aggfunc="sum")
rng = np.random.default_rng(42)
simulacion = pd.DataFrame({
    "canal": np.repeat(["Online", "Tienda"], 400),
    "ingresos": np.concatenate([
        rng.lognormal(mean=4.8, sigma=.5, size=400),
        rng.lognormal(mean=4.6, sigma=.45, size=400)
    ])
})
```

**Resultado esperado** `ventas.shape` es `(16, 9)`; `diarias.shape` es `(4, 2)`; `matriz.shape` es `(2, 2)`; `simulacion.shape` es `(800, 2)`. Ingresos totales: 2080.

## Fuentes

Documentación de referencia de Seaborn 0.13.2 y bibliotecas relacionadas. Las fichas son explicaciones y ejemplos propios basados en las API indicadas; el dataset es sintético.

- [Introducción](https://seaborn.pydata.org/tutorial/introduction.html) y [visión general de funciones](https://seaborn.pydata.org/tutorial/function_overview.html): arquitectura, Figure/Axes e interfaces.
- [Estructuras de datos](https://seaborn.pydata.org/tutorial/data_structure.html): formatos largo y ancho, asignación de variables.
- [Relaciones estadísticas](https://seaborn.pydata.org/tutorial/relational.html): scatterplot, lineplot, relplot y semánticas.
- [Estimación y barras de error](https://seaborn.pydata.org/tutorial/error_bars.html): estimadores, SD, SE, intervalos percentiles, IC y bootstrap.
- [Distribuciones](https://seaborn.pydata.org/tutorial/distributions.html): histogramas, KDE, ECDF y facetas.
- [Datos categóricos](https://seaborn.pydata.org/tutorial/categorical.html): conteos, estimaciones, cajas, violines y puntos.
- [Regresión](https://seaborn.pydata.org/tutorial/regression.html): ajustes y exploración de residuos.
- [Estilos](https://seaborn.pydata.org/tutorial/aesthetics.html) y [paletas](https://seaborn.pydata.org/tutorial/color_palettes.html): temas, escalas de color y accesibilidad.
- [Cuadrículas](https://seaborn.pydata.org/tutorial/axis_grids.html): FacetGrid, PairGrid, JointGrid.
- [Objects](https://seaborn.pydata.org/tutorial/objects_interface.html) y [referencia de propiedades](https://seaborn.pydata.org/tutorial/properties.html): capas, marcas, transformaciones y escalas.
- [Referencia completa](https://seaborn.pydata.org/api.html): firmas y opciones admitidas por cada función.
- [Cambios en 0.12](https://seaborn.pydata.org/whatsnew/v0.12.0.html), [0.13](https://seaborn.pydata.org/whatsnew/v0.13.0.html) y [0.13.2](https://seaborn.pydata.org/whatsnew/v0.13.2.html): cambios de API, categorías y ponderaciones.
- [pandas: reshape](https://pandas.pydata.org/docs/user_guide/reshaping.html) y [groupby](https://pandas.pydata.org/docs/user_guide/groupby.html): preparación y métricas de datos.
- [Matplotlib: tutorial inicial](https://matplotlib.org/stable/users/explain/quick_start.html): Figure, Axes, etiquetas y exportación.
- [SciPy: gaussian_kde](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.gaussian_kde.html) y [statsmodels](https://www.statsmodels.org/stable/index.html): fundamentos de estimación y modelos utilizados por las opciones estadísticas.

Referencias de funciones: [scatterplot](https://seaborn.pydata.org/generated/seaborn.scatterplot.html) · [lineplot](https://seaborn.pydata.org/generated/seaborn.lineplot.html) · [relplot](https://seaborn.pydata.org/generated/seaborn.relplot.html) · [barplot](https://seaborn.pydata.org/generated/seaborn.barplot.html) · [pointplot](https://seaborn.pydata.org/generated/seaborn.pointplot.html) · [countplot](https://seaborn.pydata.org/generated/seaborn.countplot.html) · [histplot](https://seaborn.pydata.org/generated/seaborn.histplot.html) · [kdeplot](https://seaborn.pydata.org/generated/seaborn.kdeplot.html) · [ecdfplot](https://seaborn.pydata.org/generated/seaborn.ecdfplot.html) · [rugplot](https://seaborn.pydata.org/generated/seaborn.rugplot.html) · [displot](https://seaborn.pydata.org/generated/seaborn.displot.html) · [boxplot](https://seaborn.pydata.org/generated/seaborn.boxplot.html) · [violinplot](https://seaborn.pydata.org/generated/seaborn.violinplot.html) · [stripplot](https://seaborn.pydata.org/generated/seaborn.stripplot.html) · [swarmplot](https://seaborn.pydata.org/generated/seaborn.swarmplot.html) · [boxenplot](https://seaborn.pydata.org/generated/seaborn.boxenplot.html) · [catplot](https://seaborn.pydata.org/generated/seaborn.catplot.html) · [heatmap](https://seaborn.pydata.org/generated/seaborn.heatmap.html) · [clustermap](https://seaborn.pydata.org/generated/seaborn.clustermap.html) · [pairplot](https://seaborn.pydata.org/generated/seaborn.pairplot.html) · [jointplot](https://seaborn.pydata.org/generated/seaborn.jointplot.html) · [regplot](https://seaborn.pydata.org/generated/seaborn.regplot.html) · [lmplot](https://seaborn.pydata.org/generated/seaborn.lmplot.html) · [residplot](https://seaborn.pydata.org/generated/seaborn.residplot.html) · [FacetGrid](https://seaborn.pydata.org/generated/seaborn.FacetGrid.html) · [PairGrid](https://seaborn.pydata.org/generated/seaborn.PairGrid.html) · [JointGrid](https://seaborn.pydata.org/generated/seaborn.JointGrid.html) · [set_theme](https://seaborn.pydata.org/generated/seaborn.set_theme.html) · [color_palette](https://seaborn.pydata.org/generated/seaborn.color_palette.html) · [move_legend](https://seaborn.pydata.org/generated/seaborn.move_legend.html) · [objects.Plot](https://seaborn.pydata.org/generated/seaborn.objects.Plot.html) · [objects.Perc](https://seaborn.pydata.org/generated/seaborn.objects.Perc.html) · [objects.Norm](https://seaborn.pydata.org/generated/seaborn.objects.Norm.html) · [objects.Est](https://seaborn.pydata.org/generated/seaborn.objects.Est.html) · [objects.Count](https://seaborn.pydata.org/generated/seaborn.objects.Count.html).
