---
titulo: Pipeline de ventas de extremo a extremo
orden: 10
busqueda:
  - Definición
  - Pipeline de ventas de extremo a extremo
  - Generar un resumen de ventas reproducible
plantilla: curso
---

## Explicación

Un pipeline completo conecta extracción, transformación, validación y publicación con dependencias explícitas.

## Ejemplo [1] · Generar un resumen de ventas reproducible

```python
@task
def extraer():
    with open("/tmp/alldoc_airflow/orders.csv") as f:
        return list(csv.DictReader(f))
@task
def transformar(filas):
    completados = [r for r in filas if r["status"] == "completed"]
    return {"pedidos":len(completados), "ventas":sum(int(r["amount"]) for r in completados)}
@task
def publicar(resumen):
    if resumen["pedidos"] == 0:
        raise ValueError("Sin pedidos")
    import json
    Path("/tmp/alldoc_airflow/resumen.json").write_text(json.dumps(resumen))
publicar(transformar(extraer()))
```

Se usa XCom para cinco filas de demostración; en producción pasa una URI y procesa el archivo externamente.

### Resultado

resumen.json contiene pedidos=4 y ventas=3000.

## Para recordar

Primero valida los datos, después permite su consumo.
