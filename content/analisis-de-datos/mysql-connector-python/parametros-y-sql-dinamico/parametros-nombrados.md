---
titulo: Parámetros nombrados
orden: 30
busqueda:
  - pyformat
  - dict
  - parámetros nombrados
plantilla: curso
---

## Explicación

%(nombre)s permite asociar valores mediante un diccionario en cursores normales.

## Ejemplo [1] · Buscar por país

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT name FROM customers WHERE country=%(pais)s ORDER BY customer_id", {"pais":"Mexico"})
    print(cur.fetchall())
```

### Resultado

[('Ana',), ('Luis',)].

## Para recordar

La clave del diccionario coincide con el marcador.
