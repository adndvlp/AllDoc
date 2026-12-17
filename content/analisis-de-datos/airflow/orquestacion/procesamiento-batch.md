---
titulo: Procesamiento batch
orden: 40
busqueda:
  - Procesamiento batch
  - Orquestación y DAGs
  - Procesar un día de pedidos
plantilla: curso
---

## Explicación

Procesa conjuntos delimitados de datos en ejecuciones independientes, en lugar de mantener un proceso de streaming continuo.

## Ejemplo [1] · Procesar un día de pedidos

```python
@task
def batch():
    with open("/tmp/alldoc_airflow/orders.csv") as f:
        return sum(r["order_date"] == "2026-09-01" for r in csv.DictReader(f))
batch()
```

La fecha delimita un lote.

### Resultado

El XCom de retorno vale 2.

## Para recordar

Una ejecución debe tener una unidad de trabajo finita.
