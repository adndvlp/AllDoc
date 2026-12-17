---
titulo: Perfilado y tiempos
orden: 60
busqueda:
  - Perfilado y tiempos
  - Cronometrar una consulta
plantilla: curso
---

## Explicación

before_cursor_execute y after_cursor_execute permiten medir ejecución en el driver; el tiempo total puede incluir carga y transformación.

## Ejemplo [1] · Cronometrar una consulta

```python probar
from time import perf_counter
t=perf_counter()
with engine.connect() as c:
    c.execute(select(pedidos)).all()
print(perf_counter()-t>=0)
```

No confundas tiempo de ejecución con tiempo de recuperar todas las filas.

### Resultado · Ver resultado

True

## Para recordar

No confundas tiempo de ejecución con tiempo de recuperar todas las filas.
