---
titulo: Estandarización y z-score
orden: 40
busqueda:
  - Estandarización y z-score
  - estandarizar los importes.
plantilla: curso
---

## Explicación

Un z-score expresa cuántas desviaciones estándar separan un valor de la media.

## Ejemplo [1] · Estandarizar los importes

```python probar
z = (importes - importes.mean()) / importes.std()
print(z.round(3))
print(z.mean().round(8), z.std().round(8))
```

Usa el mismo ddof y parámetros de referencia cuando compares conjuntos; si std=0, el z-score no está definido.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[-1.352  0.169 -0.845  1.69   0.676 -0.338]
-0.0 1.0
```

## Para recordar

Usa el mismo ddof y parámetros de referencia cuando compares conjuntos; si std=0, el z-score no está definido.
