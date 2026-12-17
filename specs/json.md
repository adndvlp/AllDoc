> Las fichas se editan en [content/analisis-de-datos/json](../content/analisis-de-datos/json). Este archivo conserva los datos y las fuentes de la versión 1.

# json (Python)

**Clave** `json`

**Área** Análisis de datos (Python; ubicación propuesta en AllDoc).

**Resumen** Leer, escribir, validar y transformar datos JSON desde archivos, texto y APIs con Python.

**Alcance** Módulo estándar `json`, representación y tipos, lectura y escritura, parámetros de conversión, estructuras anidadas, errores, validación, precisión, JSONL, seguridad, extensibilidad e integración con APIs, CSV, Excel y pandas para análisis de datos. Las bibliotecas externas se distinguen del módulo estándar.

**Entorno** Python 3.11 o posterior. `json`, `pathlib`, `io`, `csv`, `datetime` y `decimal` pertenecen a la biblioteca estándar. Las fichas de integración indican dependencias externas: pandas 2.2+, requests 2.x, jsonschema 4.x y openpyxl 3.1+ (Excel). No se necesita internet salvo en las fichas de HTTP real. Los ejemplos de terminal requieren una consola.

## Datos compartidos

Ejecuta esta preparación en un directorio de práctica con permiso de escritura. Se crean archivos de ejemplo en `json_practica/`. Cada ejemplo Python parte de esta preparación limpia; si se modifican registros o archivos, vuelve a ejecutarla antes de otro ejemplo. `pedidos` tiene tres registros: id 101 y 102 completados, 103 cancelado; el cliente tiene un nombre y puede tener ciudad nula o ausente. Cada pedido contiene una lista de productos. `texto` es un documento JSON en memoria, no un diccionario. Los importes son ilustrativos.

```python
import json
from pathlib import Path

carpeta = Path("json_practica")
carpeta.mkdir(exist_ok=True)
pedidos = [
    {"id": 101, "cliente": {"nombre": "Ana", "ciudad": "México"},
     "monto": 120.5, "estado": "completed", "pagado": True,
     "items": [{"sku": "A1", "cantidad": 2}, {"sku": "B2", "cantidad": 1}]},
    {"id": 102, "cliente": {"nombre": "Luis", "ciudad": None},
     "monto": 80, "estado": "completed", "pagado": True,
     "items": [{"sku": "A1", "cantidad": 1}]},
    {"id": 103, "cliente": {"nombre": "Eva"},
     "monto": 50, "estado": "cancelled", "pagado": False,
     "items": []}
]
texto = json.dumps(pedidos, ensure_ascii=False)
ruta = carpeta / "pedidos.json"
ruta.write_text(texto, encoding="utf-8")
resumen = [{"id": p["id"], "monto": p["monto"]} for p in pedidos]
ruta_jsonl = carpeta / "pedidos.jsonl"
ruta_jsonl.write_text("".join(json.dumps(p) + "\n" for p in resumen), encoding="utf-8")
```

**Resultado esperado** `pedidos.json` contiene un arreglo de tres pedidos; `pedidos.jsonl` contiene tres líneas con un objeto cada una. Las variables quedan disponibles para las fichas.

## Fuentes

- [Python 3.11 — json](https://docs.python.org/3.11/library/json.html): funciones, clases, parámetros, excepciones, CLI y comportamiento del decodificador.
- [Python — open](https://docs.python.org/3/library/functions.html#open): modos de apertura y codificación.
- [Python — tipos integrados](https://docs.python.org/3/library/stdtypes.html): diccionarios, listas y operaciones de acceso.
- [Python — csv](https://docs.python.org/3/library/csv.html): DictReader y DictWriter.
- [Python — decimal](https://docs.python.org/3/library/decimal.html): precisión decimal.
- [Python — datetime](https://docs.python.org/3/library/datetime.html): fechas ISO.
- [RFC 8259 — JSON](https://www.rfc-editor.org/rfc/rfc8259): sintaxis, interoperabilidad, codificación y números.
- [JSON Lines](https://jsonlines.org/): UTF-8, valor por línea y terminador de línea.
- [jsonschema — validación](https://python-jsonschema.readthedocs.io/en/stable/validate/): validate y ValidationError.
- [Requests — Quickstart](https://requests.readthedocs.io/en/latest/user/quickstart/): GET, params, JSON, códigos HTTP y timeout.
- [pandas — read_json](https://pandas.pydata.org/docs/reference/api/pandas.read_json.html): orientaciones, líneas y bloques.
- [pandas — json_normalize](https://pandas.pydata.org/docs/reference/api/pandas.json_normalize.html): campos anidados, record_path y meta.
- [pandas — DataFrame.to_json](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_json.html): exportación, fechas, orientaciones y JSONL.
- [pandas — read_excel](https://pandas.pydata.org/docs/reference/api/pandas.read_excel.html) y [DataFrame.to_excel](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_excel.html): conversión de hojas de cálculo.
