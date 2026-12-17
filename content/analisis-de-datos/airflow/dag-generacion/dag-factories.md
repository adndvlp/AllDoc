---
titulo: DAG factories
orden: 20
busqueda:
  - DAG factories
  - Dynamic DAG Generation
  - Crear dos flujos independientes
plantilla: curso
---

## Explicación

Una fábrica genera DAGs con una estructura reutilizable y parámetros propios.

## Ejemplo [1] · Crear dos flujos independientes

```python
def fabrica(pais):
    with DAG(f"ventas_{pais.lower()}", schedule=None, start_date=pendulum.datetime(2026,9,1,tz="UTC"), catchup=False) as d:
        EmptyOperator(task_id="procesar")
    return d
for pais in ["MX", "ES"]:
    globals()[f"ventas_{pais.lower()}"] = fabrica(pais)
```

Código de nivel superior, fuera del encabezado with; no hay lecturas externas.

### Resultado

Se registran ventas_mx y ventas_es.

## Para recordar

Registra IDs únicos y genera la misma estructura para la misma configuración.
