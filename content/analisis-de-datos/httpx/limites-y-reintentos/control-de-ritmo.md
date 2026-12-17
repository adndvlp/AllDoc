---
titulo: Control de ritmo
orden: 60
busqueda:
  - rate limiter
  - requests por segundo
  - sleep
plantilla: curso
---

## Explicación

Limita la frecuencia de inicio de peticiones según el contrato de la API, incluso si las conexiones son rápidas.

## Ejemplo [1] · Separar consultas en el tiempo

```python probar
import time
with demo() as c:
    for i in (1, 3):
        print(c.get(f"/pedidos/{i}").status_code)
        time.sleep(0.01)
```

En código concurrente usa un limitador compartido.

### Resultado

`200` y `200`; el intervalo es ilustrativo, no un límite de una API real.

## Para recordar

En código concurrente usa un limitador compartido.
