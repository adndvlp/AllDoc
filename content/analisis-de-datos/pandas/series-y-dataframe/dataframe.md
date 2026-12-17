---
titulo: DataFrame
orden: 30
busqueda:
  - dataframe
  - crear una tabla de ventas
  - pandas series y dataframe
plantilla: curso
---

## Explicación

Construye una tabla desde un diccionario de columnas o una lista de registros.

## Ejemplo [1] · Crear una tabla de ventas

```python probar
pd.DataFrame({'canal': ['web', 'tienda'], 'ventas': [100, 200]})
```

Las columnas del diccionario deben tener longitudes compatibles.

### Resultado · Ver resultado en pandas 2.2.3

```text
    canal  ventas
0     web     100
1  tienda     200
```

## Para recordar

Las columnas del diccionario deben tener longitudes compatibles.
