---
titulo: Excepciones de timeout
orden: 40
busqueda:
  - ConnectTimeout
  - ReadTimeout
  - WriteTimeout
  - PoolTimeout
plantilla: curso
---

## Explicación

ConnectTimeout, ReadTimeout, WriteTimeout y PoolTimeout heredan de TimeoutException.

## Ejemplo [1] · Capturar un timeout simulado

```python probar
with demo() as c:
    try:
        c.get("/timeout")
    except httpx.TimeoutException as e:
        print(type(e).__name__)
```

Atrapa la clase general si no necesitas distinguir fases.

### Resultado

`ReadTimeout`.

## Para recordar

Atrapa la clase general si no necesitas distinguir fases.
