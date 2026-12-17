---
titulo: Custom row factories
orden: 90
busqueda:
  - Custom row factories
  - Convertir cada fila en una etiqueta
  - Row factories
plantilla: curso
---

## Explicación

Una fábrica personalizada recibe el cursor y retorna una función que transforma los valores de una fila.

## Ejemplo [1] · Convertir cada fila en una etiqueta

```python
def etiquetas(cursor):
    return lambda values: f"{values[0]} - {values[1]}"
with conn.cursor(row_factory=etiquetas) as c:
    print(c.execute("SELECT id, nombre FROM clientes WHERE id=1").fetchone())
```

La fábrica puede usar description para conocer las columnas.

### Resultado

`1 - Ana`.

## Para recordar

La fábrica puede usar description para conocer las columnas.
