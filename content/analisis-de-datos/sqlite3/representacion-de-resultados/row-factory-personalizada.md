---
titulo: row_factory personalizada
orden: 30
busqueda:
  - row factory
  - diccionarios
plantilla: curso
---

## Explicación

Una función recibe el cursor y la tupla de valores y devuelve la representación elegida.

## Ejemplo [1] · Devolver diccionarios

```python probar
def como_dict(cur, fila):
    return {c[0]: v for c, v in zip(cur.description, fila)}
con.row_factory = como_dict
print(con.execute("SELECT id, nombre FROM clientes WHERE id = 2").fetchone())
```

La función se aplica por fila.

### Resultado

`{'id': 2, 'nombre': 'Luis'}`.

## Para recordar

Obtén los nombres desde description.
