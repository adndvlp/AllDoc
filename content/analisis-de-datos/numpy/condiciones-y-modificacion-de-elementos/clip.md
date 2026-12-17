---
titulo: clip
orden: 40
busqueda:
  - clip
  - limitar descuentos permitidos.
plantilla: curso
---

## Explicación

Limita valores a un mínimo y máximo.

## Ejemplo [1] · Limitar descuentos permitidos

```python probar
print(np.clip([-5, 10, 45, 80], 0, 50))
```

clip no elimina filas; sustituye los valores fuera de límites.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[ 0 10 45 50]
```

## Para recordar

clip no elimina filas; sustituye los valores fuera de límites.
