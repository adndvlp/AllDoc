---
titulo: Full load e incremental load
orden: 20
busqueda:
  - Full load e incremental load
  - Ingeniería de pipelines
  - Extraer un lote por rango semiabierto
plantilla: curso
---

## Explicación

Una carga completa reemplaza o reconstruye el conjunto; una incremental procesa solo las filas nuevas o modificadas.

## Ejemplo [1] · Extraer un lote por rango semiabierto

```python
@task
def extraer():
    with open("/tmp/alldoc_airflow/orders.csv") as f:
        return [r["order_id"] for r in csv.DictReader(f) if "2026-09-01" <= r["order_date"] < "2026-09-02"]
extraer()
```

En producción usa el intervalo del run y un filtro eficiente en la fuente.

### Resultado

Devuelve ["101", "102"].

## Para recordar

Define de qué manera se reconocen cambios y qué ocurre al reejecutar.
