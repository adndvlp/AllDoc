---
titulo: JSON
orden: 60
busqueda:
  - json.dumps
  - json.loads
  - JSON
plantilla: curso
---

## Explicación

Serializa estructuras Python antes de enviarlas y deserializa texto JSON al recibirlo.

## Ejemplo [1] · Guardar y recuperar un documento

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    import json
    cur.execute("CREATE TEMPORARY TABLE lab_json (v JSON)")
    cur.execute("INSERT INTO lab_json VALUES (%s)", (json.dumps({"channel":"web"}),))
    cur.execute("SELECT v FROM lab_json")
    print(json.loads(cur.fetchone()[0])["channel"])
```

### Resultado

web.

## Para recordar

Un dict de parámetros no equivale a una columna JSON.
