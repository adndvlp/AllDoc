---
titulo: Batch processing y deduplicación
orden: 40
busqueda:
  - lotes
  - upsert
  - duplicados
plantilla: curso
---

## Explicación

Procesar por lotes acota el tamaño de cada operación. Una clave estable permite detectar o actualizar registros repetidos.

## Ejemplo [1] · Procesar un lote repetido

```python probar
r = requests.get(BASE + "/orders", params={"limit": 2}, timeout=5)
r.raise_for_status()
batch = r.json()["data"]
store = {}
for rows in (batch, batch):
    store.update({x["id"]: x for x in rows})
print(len(store))
```

Deduplicar por ID requiere decidir qué versión conservar.

### Resultado

2 registros aunque el lote se procese dos veces; almacenamiento simulado en memoria.

## Para recordar

Deduplicar por ID requiere decidir qué versión conservar.
