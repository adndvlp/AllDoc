---
titulo: Límites y elección de cliente
orden: 30
busqueda:
  - asyncio
  - HTTPX
  - aiohttp
  - rate limit
plantilla: curso
---

## Explicación

El número de trabajadores controla concurrencia, no peticiones por segundo. Para asyncio nativo se puede usar HTTPX o aiohttp en lugar de Requests.

## Ejemplo [1] · Separar concurrencia de cuota

```python probar
max_workers = 2
requests_per_minute = 60
print(max_workers, requests_per_minute)
```

Define los límites de la API independientemente del tamaño del pool.

### Resultado

2 60; son límites de configuración, no un limitador implementado.

## Para recordar

Define los límites de la API independientemente del tamaño del pool.
