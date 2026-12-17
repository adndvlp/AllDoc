> Las fichas se editan en [content/analisis-de-datos/openpyxl](../content/analisis-de-datos/openpyxl). Este archivo conserva los datos y las fuentes de la versión 1.

# openpyxl

**Clave** `openpyxl`

**Área** Análisis de datos (ubicación propuesta en AllDoc; no confirmada en el catálogo).

**Resumen** Lee, modifica y genera libros de Excel desde Python, conservando el control de celdas, fórmulas, presentación y estructura del archivo.

**Alcance** Desde libros, hojas, celdas y rangos hasta automatización de reportes, formatos, fórmulas, calidad de datos, tablas, filtros, gráficos, validaciones, protección, impresión, rendimiento, integración y formatos avanzados. Las operaciones de análisis hechas con Python o pandas se distinguen de la API de openpyxl. No es una guía de toda la API interna ni una garantía de preguntas de entrevista.

**Entorno** Python 3.10+ y openpyxl 3.1.x (ejemplos preparados con 3.1.5). Excel o una aplicación compatible se requiere para visualizar el resultado gráfico, aplicar filtros o recalcular fórmulas. Los archivos `.xls` y `.xlsb` no son compatibles con openpyxl. Para imágenes se necesita Pillow; para integración con pandas o Matplotlib, instala esas bibliotecas aparte.

## Datos compartidos

Instala la biblioteca en tu entorno de Python:

```bash
python -m pip install openpyxl==3.1.5
```

Cada ejemplo Python parte de una copia nueva del siguiente estado inicial, salvo cuando declare un archivo externo o construya su propio libro. Ejecuta esta preparación antes de cada ejemplo; no ejecutes las fichas de manera acumulativa. Los nombres de archivos son relativos al directorio de trabajo; utiliza una carpeta de práctica. `wb` es el libro, `ws` la hoja Ventas, `resumen` la hoja Resumen. Las filas y columnas de Excel empiezan en 1. Los datos son ficticios.

```python
from datetime import date, datetime
from pathlib import Path
from openpyxl import Workbook, load_workbook

wb = Workbook()
ws = wb.active
ws.title = "Ventas"
for fila in [
    ("ID", "Producto", "Region", "Unidades", "Precio", "Fecha", "Estado"),
    (101, "Laptop", "Norte", 2, 800, date(2026, 8, 1), "Completado"),
    (102, "Mouse", "Sur", 5, 20, date(2026, 8, 2), "Completado"),
    (103, "Laptop", "Norte", 1, 800, date(2026, 8, 3), "Pendiente"),
    (104, "Teclado", None, 3, 50, date(2026, 8, 4), "Completado"),
    (105, "Mouse", "Sur", 2, 20, date(2026, 8, 5), "Cancelado"),
]:
    ws.append(fila)
resumen = wb.create_sheet("Resumen")
resumen.append(["Indicador", "Valor"])
resumen.append(["Meta", 2000])
wb.save("ventas_base.xlsx")
```

| ID | Producto | Region | Unidades | Precio | Fecha | Estado |
| --- | --- | --- | ---: | ---: | --- | --- |
| 101 | Laptop | Norte | 2 | 800 | 2026-08-01 | Completado |
| 102 | Mouse | Sur | 5 | 20 | 2026-08-02 | Completado |
| 103 | Laptop | Norte | 1 | 800 | 2026-08-03 | Pendiente |
| 104 | Teclado | (None) | 3 | 50 | 2026-08-04 | Completado |
| 105 | Mouse | Sur | 2 | 20 | 2026-08-05 | Cancelado |

Los importes por fila (`Unidades × Precio`) son 1600, 100, 800, 150 y 40; el total es 2690 y el total completado es 1850. Las hojas no tienen fórmulas ni gráficos al inicio. `None` es una celda vacía. Los ejemplos de modificación que no guardan un archivo actúan en memoria; para verlos en Excel añade `wb.save("prueba.xlsx")` y abre ese archivo. Un ejemplo que define su propio `wb` usa ese libro para guardar. Las salidas visuales se describen como esperadas, no como capturas verificadas.

## Fuentes

Documentación oficial de openpyxl 3.1 (los ejemplos se prepararon para 3.1.5):

- [Tutorial](https://openpyxl.readthedocs.io/en/stable/tutorial.html): libros, hojas, lectura, escritura y parámetros de carga; límites de conservación.
- [API Worksheet](https://openpyxl.readthedocs.io/en/stable/api/openpyxl.worksheet.worksheet.html): celdas, iteración, dimensiones, hojas, gráficos y validación.
- [Edición de hojas](https://openpyxl.readthedocs.io/en/stable/editing_worksheets.html): inserción, eliminación, desplazamiento y combinación; dependencias no gestionadas automáticamente.
- [Utilidades de celdas](https://openpyxl.readthedocs.io/en/stable/api/openpyxl.utils.cell.html) y [CellRange](https://openpyxl.readthedocs.io/en/stable/api/openpyxl.worksheet.cell_range.html): referencias, rangos, conversiones y coordenadas.
- [Estilos](https://openpyxl.readthedocs.io/en/stable/styles.html): objetos de estilo, colores, inmutabilidad y NamedStyle.
- [Propiedades de hoja](https://openpyxl.readthedocs.io/en/stable/worksheet_properties.html): vista, agrupación, pestañas y opciones de página.
- [Uso simple](https://openpyxl.readthedocs.io/en/stable/usage.html): fórmulas, imágenes y lectura de resultados almacenados.
- [Fórmulas](https://openpyxl.readthedocs.io/en/stable/formula.html) y [fórmulas especiales](https://openpyxl.readthedocs.io/en/stable/simple_formulae.html): Translator, Tokenizer, ArrayFormula y DataTableFormula.
- [CalcProperties](https://openpyxl.readthedocs.io/en/stable/api/openpyxl.workbook.properties.html): configuración de recálculo.
- [Nombres definidos](https://openpyxl.readthedocs.io/en/stable/defined_names.html): nombres globales, locales y referencias dinámicas.
- [Fechas y horas](https://openpyxl.readthedocs.io/en/stable/datetime.html): seriales, ISO 8601, calendarios y zonas horarias.
- [Tablas](https://openpyxl.readthedocs.io/en/stable/worksheet_tables.html): creación y acceso a tablas estructuradas.
- [Filtros y ordenación](https://openpyxl.readthedocs.io/en/stable/filters.html): índices relativos, filtros avanzados y aplicación por Excel.
- [Formato condicional](https://openpyxl.readthedocs.io/en/stable/formatting.html): reglas, escalas, barras e iconos.
- [Validación de datos](https://openpyxl.readthedocs.io/en/stable/validation.html): reglas, rangos, mensajes y listas desplegables.
- [Gráficos](https://openpyxl.readthedocs.io/en/stable/charts/introduction.html): tipos, referencias, series y anclajes; [eje secundario](https://openpyxl.readthedocs.io/en/stable/charts/secondary.html): combinación y ejes.
- [Imágenes](https://openpyxl.readthedocs.io/en/stable/images.html), [comentarios](https://openpyxl.readthedocs.io/en/stable/comments.html) y [texto enriquecido](https://openpyxl.readthedocs.io/en/stable/rich_text.html): inserción y conservación.
- [Protección](https://openpyxl.readthedocs.io/en/stable/protection.html): limitaciones y configuración de hojas y libros.
- [Impresión](https://openpyxl.readthedocs.io/en/stable/print_settings.html): orientación, papel, márgenes, áreas, títulos y encabezados.
- [Modos optimizados](https://openpyxl.readthedocs.io/en/stable/optimized.html): read_only, write_only, reset_dimensions y restricciones.
- [Excepciones](https://openpyxl.readthedocs.io/en/stable/api/openpyxl.utils.exceptions.html): errores específicos de la biblioteca.
- [Propiedades personalizadas](https://openpyxl.readthedocs.io/en/stable/workbook_custom_doc_props.html): metadatos tipados.
- [Tablas dinámicas](https://openpyxl.readthedocs.io/en/stable/pivot.html): preservación y modificación limitada.
- [Pandas y NumPy](https://openpyxl.readthedocs.io/en/stable/pandas.html): interoperabilidad y dataframe_to_rows.
- [API completa](https://openpyxl.readthedocs.io/en/stable/api/openpyxl.html): referencia para propiedades y métodos específicos.
- [Python: biblioteca estándar](https://docs.python.org/3/library/): pathlib, csv, sqlite3, collections, datetime, io y zipfile.
- [pandas: ExcelWriter](https://pandas.pydata.org/docs/reference/api/pandas.ExcelWriter.html) y [read_excel](https://pandas.pydata.org/docs/reference/api/pandas.read_excel.html): integración con openpyxl.
- [Matplotlib: savefig](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.savefig.html): exportación de imágenes.
