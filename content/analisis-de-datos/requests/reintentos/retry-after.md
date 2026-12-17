---
titulo: Retry-After y sleep
orden: 20
busqueda:
  - "429"
  - sleep
  - HTTP date
plantilla: curso
---

## Explicación

Retry-After expresa una espera en segundos o una fecha HTTP. time.sleep permite pausar antes de repetir.

## Ejemplo [1] · Interpretar la espera de la demo

```python probar
import time
r = requests.get(BASE + "/status/429", timeout=5)
wait = int(r.headers["Retry-After"])
time.sleep(wait)
print(wait)
```

Si la espera excede el presupuesto, detén o pospón la tarea.

### Resultado

0 segundos; el ejemplo no repite el endpoint que siempre devuelve 429.

## Para recordar

Si la espera excede el presupuesto, detén o pospón la tarea.

## Nota

En producción contempla fechas HTTP con email.utils.parsedate_to_datetime.
