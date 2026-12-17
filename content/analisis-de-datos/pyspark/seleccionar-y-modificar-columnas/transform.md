---
titulo: transform
orden: 60
busqueda:
  - transform
  - reutilizar un filtro
  - seleccionar y modificar columnas
plantilla: curso
---

## Explicación

`transform()` encadena una función que recibe y devuelve un DataFrame.

## Ejemplo [1] · Reutilizar un filtro

```python
def completed(df):
    return df.filter(F.col("status") == "completed")
print(orders.transform(completed).count())
```

### Resultado

5\.

## Para recordar

Separa una transformación reutilizable de la consulta principal.
