---
titulo: Imputación
orden: 70
busqueda:
  - Imputación
  - rellenar nan con la media disponible.
plantilla: curso
---

## Explicación

Imputar consiste en reemplazar datos ausentes por una estimación razonada.

## Ejemplo [1] · Rellenar NaN con la media disponible

```python probar
a = faltantes.copy()
m = np.isnan(a)
a[m] = np.nanmean(a)
print(a, m)
```

Conserva una máscara para distinguir los datos estimados de los observados.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[100. 200. 200. 300.] [False  True False False]
```

## Para recordar

Conserva una máscara para distinguir los datos estimados de los observados.
