---
titulo: Query attributes
orden: 40
busqueda:
  - add_attribute
  - get_attributes
  - clear_attributes
plantilla: curso
---

## Explicación

Los atributos de consulta transmiten metadatos asociados a una instrucción en servidores compatibles.

## Ejemplo [1] · Etiquetar una consulta

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.add_attribute("report", "monthly")
    print(cur.get_attributes())
    cur.execute("SELECT 1")
    print(cur.fetchall())
    cur.clear_attributes()
```

### Resultado

La colección incluye report=monthly y el SELECT devuelve [(1,)].

## Para recordar

No son parámetros SQL y no deben contener secretos.

## Nota

Requiere soporte de atributos en la versión del conector y del servidor.
