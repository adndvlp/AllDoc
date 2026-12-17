---
titulo: Concurrencia
orden: 10
busqueda:
  - síncrono
  - async
  - threads
plantilla: curso
---

## Explicación

Requests es síncrono y bloquea el hilo que realiza la petición. Para solicitudes independientes pueden usarse hilos, con límites de concurrencia.

## Ejemplo [1] · Consultar registros secuencialmente

```python probar
for i in (101, 103):
    r = requests.get(f"{BASE}/orders/{i}", timeout=5)
    r.raise_for_status()
    print(r.json()["amount"])
```

No confundas concurrencia con ausencia de límites de la API.

### Resultado

800 y 1200.

## Para recordar

No confundas concurrencia con ausencia de límites de la API.
