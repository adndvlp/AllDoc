---
titulo: timeout
orden: 20
busqueda:
  - timeout
  - espera
plantilla: curso
---

## Explicación

Limita tiempos de conexión y de espera de datos. No es un límite total de duración y Requests no impone uno por defecto.

## Ejemplo [1] · Interrumpir una respuesta lenta

```python probar
try:
    requests.get(BASE + "/slow", timeout=0.05)
except requests.exceptions.Timeout:
    print("Tiempo agotado")
```

Especifica timeout en cada petición.

### Resultado

Tiempo agotado.

## Para recordar

Especifica timeout en cada petición.
