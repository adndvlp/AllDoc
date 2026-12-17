---
titulo: Carga incremental y reprocesamiento
orden: 20
busqueda:
  - Carga incremental y reprocesamiento
  - Pipeline de ventas de extremo a extremo
  - Reprocesar un lote específico
plantilla: curso
---

## Explicación

Combina intervalos de datos, persistencia y validaciones para que un lote pueda repetirse sin duplicar resultados.

## Ejemplo [1] · Reprocesar un lote específico

```python
@task
def cargar_dia(dia):
    with open("/tmp/alldoc_airflow/orders.csv") as f:
        total = sum(int(r["amount"]) for r in csv.DictReader(f) if r["order_date"] == dia and r["status"] == "completed")
    Path(f"/tmp/alldoc_airflow/ventas-{dia}.txt").write_text(str(total))
    return total
cargar_dia("2026-09-02")
```

El día es un parámetro fijo para reproducir la práctica; en un run temporal derívalo de su intervalo.

### Resultado

Retorna 1200; repetir deja el mismo archivo con 1200.

## Para recordar

El mismo intervalo debe identificar el mismo conjunto lógico de datos.
