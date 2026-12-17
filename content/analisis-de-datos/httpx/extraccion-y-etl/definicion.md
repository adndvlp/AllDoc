---
titulo: Extracción y ETL
orden: 10
busqueda:
  - ETL
  - automatización
  - datos
  - pipeline
plantilla: curso
---

## Explicación

ETL significa extraer, transformar y cargar datos. HTTPX se encarga principalmente de la extracción y del envío de resultados cuando la API lo requiere.

## Ejemplo [1] · Calcular importe de pedidos completados

```python probar
with demo() as c:
    d = c.get("/pedidos", params={"estado": "completed", "limit": 10}).raise_for_status().json()
    print(sum(x["importe"] for x in d["items"]))
```

Separa la lógica HTTP de la transformación.

### Resultado

`2200`.

## Para recordar

Separa la lógica HTTP de la transformación.
