---
titulo: Boolean indexing
orden: 30
busqueda:
  - Boolean indexing
  - filtrar ventas superiores a 200.
plantilla: curso
---

## Explicación

a[mascara] devuelve los elementos que cumplen una condición.

## Ejemplo [1] · Filtrar ventas superiores a 200

```python probar
print(importes[importes > 200])
```

La comparación genera una máscara y los corchetes conservan únicamente los valores que la cumplen.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[250 400 300]
```

## Para recordar

El resultado de seleccionar por máscara es una copia.
