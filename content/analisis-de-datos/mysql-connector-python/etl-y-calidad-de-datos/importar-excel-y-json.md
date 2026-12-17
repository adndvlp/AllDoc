---
titulo: Importar Excel y JSON
orden: 30
busqueda:
  - read_excel
  - openpyxl
  - json.loads
plantilla: curso
---

## Explicación

Extrae filas de formatos externos y adapta los valores antes de pasarlos a executemany.

## Ejemplo [1] · Cargar registros JSON

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    import json
    rows = json.loads('[ {"id": 1, "name": "Ana"}, {"id": 2, "name": "Luis"} ]')
    cur.execute("CREATE TEMPORARY TABLE lab_load (id INT PRIMARY KEY, name VARCHAR(80))")
    cur.executemany("INSERT INTO lab_load VALUES (%s,%s)", [(r["id"],r["name"]) for r in rows])
    cnx.commit()
    cur.execute("SELECT COUNT(*) FROM lab_load")
    print(cur.fetchone())
```

### Resultado

(2,).

## Para recordar

Convierte NaN a None cuando corresponda y respeta tipos de datos.

## Nota

Para Excel, lee con pd.read_excel y convierte sus filas a tuplas validadas antes de aplicar el mismo patrón.
