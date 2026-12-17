---
titulo: URI y modos de apertura
orden: 60
busqueda:
  - uri
  - mode ro rw rwc memory
  - solo lectura
plantilla: curso
---

## Explicación

Con `uri=True`, SQLite interpreta rutas `file:` y parámetros como `mode`.

## Ejemplo [1] · Abrir una base en solo lectura

```python probar
from pathlib import Path
from tempfile import TemporaryDirectory
with TemporaryDirectory() as carpeta:
    ruta = Path(carpeta) / "ventas.db"
    with closing(sqlite3.connect(ruta)) as db:
        db.execute("CREATE TABLE ventas(id INTEGER)")
    with closing(sqlite3.connect(ruta.as_uri() + "?mode=ro", uri=True)) as db:
        print(db.execute("SELECT COUNT(*) FROM ventas").fetchone())
```

El modo ro protege contra escrituras accidentales.

### Resultado

`(0,)`; una escritura produciría OperationalError.

## Para recordar

ro exige lectura; rw exige archivo existente; rwc permite crearlo.
