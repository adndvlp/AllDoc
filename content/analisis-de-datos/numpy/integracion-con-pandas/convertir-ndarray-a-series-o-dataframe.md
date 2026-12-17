---
titulo: Convertir ndarray a Series o DataFrame
orden: 40
busqueda:
  - Convertir ndarray a Series o DataFrame
  - crear un reporte con sucursales y trimestres.
plantilla: curso
---

## Explicación

Los constructores de pandas aceptan arrays y permiten recuperar etiquetas explícitas.

## Ejemplo [1] · Crear un reporte con sucursales y trimestres

```python probar
import pandas as pd
df = pd.DataFrame(ventas, index=sucursales, columns=['T1', 'T2', 'T3', 'T4'])
print(df)
```

Asigna nombres coherentes con el significado de cada eje.

### Resultado · Ver resultado en NumPy 2.3.5

```text
T1   T2   T3   T4
Norte   100  150  200  250
Centro  150  200  250  350
Sur     200  200  200  150
```

## Para recordar

Asigna nombres coherentes con el significado de cada eje.

## Nota

Requiere pandas 2.2.3; las opciones de copia y los dtypes pueden variar con el tipo de columna y versión.
