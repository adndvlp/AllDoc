---
titulo: Normas
orden: 50
busqueda:
  - Normas
  - medir distancia entre dos perfiles.
plantilla: curso
---

## Explicación

linalg.norm mide longitud de vectores o magnitudes matriciales según ord y axis.

## Ejemplo [1] · Medir distancia entre dos perfiles

```python probar
print(np.linalg.norm([3, 4]))
print(np.linalg.norm([[3, 4], [0, 2]], axis=1))
```

La norma euclidiana de un vector es la raíz de la suma de cuadrados.

### Resultado · Ver resultado en NumPy 2.3.5

```text
5.0
[5. 2.]
```

## Para recordar

La norma euclidiana de un vector es la raíz de la suma de cuadrados.
