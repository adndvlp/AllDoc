---
titulo: Ingeniería de pipelines
orden: 10
busqueda:
  - Definición
  - Ingeniería de pipelines
  - Calcular ventas con lógica independiente
plantilla: curso
---

## Explicación

Un pipeline de datos fiable procesa lotes definidos, valida sus entradas y persiste resultados que pueden reproducirse.

## Ejemplo [1] · Calcular ventas con lógica independiente

```python
def ventas_completadas(filas):
    return sum(int(r["amount"]) for r in filas if r["status"] == "completed")
@task
def calcular():
    with open("/tmp/alldoc_airflow/orders.csv") as f:
        return ventas_completadas(csv.DictReader(f))
calcular()
```

La función de cálculo puede probarse sin Airflow.

### Resultado

Retorna 3000.

## Para recordar

Separa la lógica de negocio de la orquestación.
