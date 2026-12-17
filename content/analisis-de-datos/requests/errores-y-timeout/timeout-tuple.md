---
titulo: ConnectTimeout y ReadTimeout
orden: 30
busqueda:
  - connect timeout
  - read timeout
plantilla: curso
---

## Explicación

Una tupla (connect, read) configura ambos tiempos. ConnectTimeout indica fallo al conectar y ReadTimeout espera de datos agotada.

## Ejemplo [1] · Separar los límites

```python probar
try:
    requests.get(BASE + "/slow", timeout=(2, 0.05))
except requests.exceptions.ReadTimeout:
    print("Lectura lenta")
```

Durante streaming algunos fallos de lectura aparecen como ConnectionError.

### Resultado

Lectura lenta.

## Para recordar

Durante streaming algunos fallos de lectura aparecen como ConnectionError.
