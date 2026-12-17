---
titulo: Filas y columnas
orden: 40
busqueda:
  - Filas y columnas
  - ver una sucursal y un trimestre.
plantilla: curso
---

## Explicación

En dos dimensiones, el primer índice selecciona filas y el segundo columnas.

## Ejemplo [1] · Ver una sucursal y un trimestre

```python probar
print(ventas[1, :])
print(ventas[:, 2])
print(ventas[0, 1])
```

Los dos puntos conservan todo el eje correspondiente.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[150 200 250 350]
[200 250 200]
150
```

## Para recordar

Los dos puntos conservan todo el eje correspondiente.
