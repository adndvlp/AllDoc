---
titulo: Timeouts
orden: 10
busqueda:
  - timeout
  - espera
  - bloqueo
plantilla: curso
---

## Explicación

Un timeout limita cuánto se espera en una fase de la comunicación. HTTPX usa por defecto cinco segundos de inactividad de red, no un plazo total de ejecución.

## Ejemplo [1] · Establecer tiempo de espera

```python probar
with demo(timeout=10) as c:
    print(c.timeout.read)
```

Configura tiempos explícitos para extracciones.

### Resultado

`10`.

## Para recordar

Configura tiempos explícitos para extracciones.
