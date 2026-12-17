---
titulo: Extracción de datos y ETL
orden: 10
busqueda:
  - ETL
  - API ingestion
  - automatización
plantilla: curso
---

## Explicación

ETL extrae registros de una fuente, los transforma y los carga en un destino. Requests cubre principalmente la extracción HTTP.

## Ejemplo [1] · Calcular ingresos completados

```python probar
r = requests.get(BASE + "/orders", params={"limit": 10, "status": "completed"}, timeout=5)
r.raise_for_status()
print(sum(x["amount"] for x in r.json()["data"]))
```

Una petición exitosa no garantiza una extracción completa.

### Resultado

2450; tres pedidos completados.

## Para recordar

Una petición exitosa no garantiza una extracción completa.
