---
titulo: Máscaras de filas
orden: 50
busqueda:
  - Máscaras de filas
  - filtrar sucursales por primer trimestre.
plantilla: curso
---

## Explicación

Una máscara unidimensional aplicada a una matriz selecciona filas enteras.

## Ejemplo [1] · Filtrar sucursales por primer trimestre

```python probar
print(ventas[ventas[:, 0] >= 150])
```

Construye la condición con una columna si quieres mantener las demás.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[150 200 250 350]
 [200 200 200 150]]
```

## Para recordar

Construye la condición con una columna si quieres mantener las demás.
