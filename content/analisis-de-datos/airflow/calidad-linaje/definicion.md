---
titulo: Calidad de datos y linaje
orden: 10
busqueda:
  - Definición
  - Calidad de datos y linaje
  - Comprobar que el lote no esté vacío
plantilla: curso
---

## Explicación

Data quality verifica que los datos satisfagan reglas antes de que otros procesos los consuman.

## Ejemplo [1] · Comprobar que el lote no esté vacío

```python
@task
def validar():
    with open("/tmp/alldoc_airflow/orders.csv") as f:
        filas = list(csv.DictReader(f))
    if not filas:
        raise ValueError("Lote vacío")
    return len(filas)
validar()
```

La regla se evalúa antes de publicar.

### Resultado

Retorna 5; un CSV con solo encabezados provoca fallo.

## Para recordar

Falla explícitamente si una condición obligatoria no se cumple.
