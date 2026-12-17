---
titulo: backup()
orden: 20
busqueda:
  - backup
  - pages
  - progress
  - name
  - sleep
plantilla: curso
---

## Explicación

Copia una base SQLite a otra conexión, incluso si existen accesos concurrentes compatibles.

## Ejemplo [1] · Crear un respaldo en disco

```python probar
from tempfile import TemporaryDirectory
from pathlib import Path
with TemporaryDirectory() as carpeta:
    ruta = Path(carpeta) / "respaldo.db"
    with closing(sqlite3.connect(ruta)) as destino:
        con.backup(destino, pages=2)
    with closing(sqlite3.connect(ruta)) as verificacion:
        print(verificacion.execute("SELECT COUNT(*) FROM clientes").fetchone())
```

pages define el tamaño de cada paso de copia; progress puede observar el avance.

### Resultado

`(4,)`.

## Para recordar

La conexión de destino recibe la copia.

## Nota

No uses como origen una conexión con una escritura pendiente que impida completar el respaldo.
