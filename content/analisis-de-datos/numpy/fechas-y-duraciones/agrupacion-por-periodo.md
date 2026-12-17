---
titulo: Agrupación por periodo
orden: 50
busqueda:
  - Agrupación por periodo
  - contar pedidos por mes.
plantilla: curso
---

## Explicación

Convertir a datetime64[M] o datetime64[Y] permite identificar meses o años de observación.

## Ejemplo [1] · Contar pedidos por mes

```python probar
print(np.unique(fechas.astype('datetime64[M]'), return_counts=True))
```

La conversión conserva año y mes, evitando mezclar enero de distintos años.

### Resultado · Ver resultado en NumPy 2.3.5

```text
(array(['2026-01', '2026-02', '2026-03'], dtype='datetime64[M]'), array([2, 2, 2]))
```

## Para recordar

La conversión conserva año y mes, evitando mezclar enero de distintos años.
