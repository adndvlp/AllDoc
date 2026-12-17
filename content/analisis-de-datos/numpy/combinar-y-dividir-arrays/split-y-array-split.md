---
titulo: split y array_split
orden: 50
busqueda:
  - split y array_split
  - separar semestres y lotes de tamaños distintos.
plantilla: curso
---

## Explicación

split divide en secciones iguales o por índices; array_split permite tamaños desiguales.

## Ejemplo [1] · Separar semestres y lotes de tamaños distintos

```python probar
print([a.tolist() for a in np.split(ventas, 2, axis=1)])
print([a.tolist() for a in np.array_split(importes, 4)])
```

split falla si pides un número de partes iguales que no divide el eje.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[[100, 150], [150, 200], [200, 200]], [[200, 250], [250, 350], [200, 150]]]
[[100, 250], [150, 400], [300], [200]]
```

## Para recordar

split falla si pides un número de partes iguales que no divide el eje.
