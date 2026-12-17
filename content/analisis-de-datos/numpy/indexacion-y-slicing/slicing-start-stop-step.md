---
titulo: Slicing start:stop:step
orden: 30
busqueda:
  - Slicing start:stop:step
  - seleccionar meses y saltar posiciones.
plantilla: curso
---

## Explicación

Un slice selecciona desde start hasta antes de stop, con el paso indicado.

## Ejemplo [1] · Seleccionar meses y saltar posiciones

```python probar
print(importes[1:4])
print(importes[::2])
print(importes[::-1])
```

El extremo stop queda excluido; omitirlo llega al final.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[250 150 400]
[100 150 300]
[200 300 400 150 250 100]
```

## Para recordar

El extremo stop queda excluido; omitirlo llega al final.
