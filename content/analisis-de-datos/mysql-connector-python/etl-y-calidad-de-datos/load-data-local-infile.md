---
titulo: LOAD DATA LOCAL INFILE
orden: 90
busqueda:
  - load data local infile
  - allow_local_infile
plantilla: curso
---

## Explicación

Carga un archivo local mediante el protocolo MySQL; requiere habilitación del cliente y del servidor.

## Ejemplo [1] · Importar un archivo CSV local de laboratorio

```python
from pathlib import Path
from tempfile import TemporaryDirectory
with TemporaryDirectory() as tmp:
    path = Path(tmp)/"load.csv"
    path.write_text("1,Ana\n2,Luis\n", encoding="utf-8")
    with abrir(allow_local_infile=False, allow_local_infile_in_path=tmp) as cnx, cnx.cursor() as cur:
        cur.execute("CREATE TEMPORARY TABLE lab_local (id INT PRIMARY KEY, name VARCHAR(80))")
        cur.execute("LOAD DATA LOCAL INFILE %s INTO TABLE lab_local FIELDS TERMINATED BY %s LINES TERMINATED BY %s", (str(path),",","\n"))
        cnx.commit()
        cur.execute("SELECT COUNT(*) FROM lab_local")
        print(cur.fetchall())
```

### Resultado

[(2,)] si el servidor tiene local_infile habilitado y la cuenta puede cargar datos.

## Para recordar

Habilita LOCAL solo para servidores de confianza y restringe rutas cuando sea posible.

## Nota

No actives LOCAL globalmente solo para practicar; el ejemplo restringe el directorio. Si la política del servidor lo impide, usa executemany.
