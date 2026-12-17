---
titulo: Ellipsis
orden: 60
busqueda:
  - Ellipsis
  - consultar el último trimestre.
plantilla: curso
---

## Explicación

Los tres puntos sustituyen los ejes intermedios no indicados.

## Ejemplo [1] · Consultar el último trimestre

```python probar
print(ventas[..., -1])
```

a[..., -1] elige el último elemento del último eje.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[250 350 150]
```

## Para recordar

a[..., -1] elige el último elemento del último eje.
