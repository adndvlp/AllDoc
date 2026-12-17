---
titulo: DataFrame.to_numpy
orden: 30
busqueda:
  - DataFrame.to_numpy
  - extraer columnas para cálculo numérico.
plantilla: curso
---

## Explicación

Convierte columnas seleccionadas a una matriz con un dtype común. Si hay texto y números, puede resultar object.

## Ejemplo [1] · Extraer columnas para cálculo numérico

```python probar
import pandas as pd
df = pd.DataFrame({'cliente': clientes, 'importe': importes, 'estado': estados.astype(object)})
print(df[['cliente', 'importe']].to_numpy())
print(df.to_numpy().dtype)
```

La selección de dos columnas produce una matriz numérica; incluir el estado textual produce dtype object en este ejemplo.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[  1 100]
 [  2 250]
 [  1 150]
 [  3 400]
 [  2 300]
 [  3 200]]
object
```

## Para recordar

Selecciona columnas numéricas antes de calcular; especifica dtype si es necesario.

## Nota

Requiere pandas 2.2.3; las opciones de copia y los dtypes pueden variar con el tipo de columna y versión.
