---
titulo: Validar esquema, nulos y claves
orden: 20
busqueda:
  - Validar esquema, nulos y claves
  - Calidad de datos y linaje
  - Validar order_id
plantilla: curso
---

## Explicación

Comprueba columnas requeridas, presencia de valores y unicidad de identificadores.

## Ejemplo [1] · Validar order_id

```python
@task
def calidad():
    with open("/tmp/alldoc_airflow/orders.csv") as f:
        reader = csv.DictReader(f)
        if not {"order_id", "amount"}.issubset(reader.fieldnames or []):
            raise ValueError("Esquema inválido")
        ids = [r["order_id"] for r in reader]
    if any(not x for x in ids) or len(ids) != len(set(ids)):
        raise ValueError("Clave nula o repetida")
    return len(ids)
calidad()
```

Una fila sin ID o con ID repetido hace fallar la tarea.

### Resultado

Retorna 5 con los datos base.

## Para recordar

No confundas conteo de filas con validez de sus claves.
