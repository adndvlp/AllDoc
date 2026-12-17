---
titulo: Datos de APIs
orden: 40
busqueda:
  - requests
  - httpx
  - API
  - JSON
plantilla: curso
---

## Explicación

Una API externa proporciona datos que debes validar y transformar antes de cargarlos.

## Ejemplo [1] · Simular una respuesta de una API sin red

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    respuesta = {"items":[{"id":1,"name":"Ana"}]}
    cur.execute("CREATE TEMPORARY TABLE lab_api (id INT PRIMARY KEY, name VARCHAR(80))")
    cur.executemany("INSERT INTO lab_api VALUES (%s,%s)", [(int(r["id"]),r["name"]) for r in respuesta["items"]])
    cnx.commit()
    cur.execute("SELECT * FROM lab_api")
    print(cur.fetchall())
```

### Resultado

[(1, 'Ana')].

## Para recordar

Comprueba HTTP, esquema, paginación y duplicados; una respuesta JSON no garantiza datos válidos.

## Nota

En una API real usa timeout y raise_for_status() antes de leer response.json(); esta ficha simula la respuesta.
