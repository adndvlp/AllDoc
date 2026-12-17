---
titulo: CSV y JSON
orden: 120
busqueda:
  - CSV y JSON
  - Integraciones y providers
  - Convertir pedidos a JSON local
plantilla: curso
---

## Explicación

Los formatos CSV y JSON pueden ser entradas o salidas de tareas de Python.

## Ejemplo [1] · Convertir pedidos a JSON local

```python
@task
def convertir():
    import json
    with open("/tmp/alldoc_airflow/orders.csv") as f:
        filas = list(csv.DictReader(f))
    p = Path("/tmp/alldoc_airflow/orders.json")
    p.write_text(json.dumps(filas))
    return str(p)
convertir()
```

Solo se retorna la ruta del archivo.

### Resultado

El JSON contiene cinco objetos con los campos del CSV.

## Para recordar

Valida formato y no envíes archivos completos por XCom.
