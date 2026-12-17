---
titulo: Archivos SQL
orden: 40
busqueda:
  - pathlib
  - archivo .sql
  - delimiters
plantilla: curso
---

## Explicación

Lee un archivo de confianza y ejecútalo como script, en lugar de separar manualmente por punto y coma.

## Ejemplo [1] · Ejecutar un archivo de laboratorio

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    from pathlib import Path
    from tempfile import TemporaryDirectory
    with TemporaryDirectory() as tmp:
        ruta = Path(tmp) / "consulta.sql"
        ruta.write_text("SELECT 7; SELECT 8;", encoding="utf-8")
        cur.execute(ruta.read_text(encoding="utf-8"))
        for _, filas in cur.fetchsets():
            print(filas)
```

### Resultado

[(7,)] y [(8,)].

## Para recordar

No ejecutes archivos de usuarios sin validación; el SQL puede modificar datos.
