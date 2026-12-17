---
titulo: Lectura selectiva
orden: 60
busqueda:
  - lectura selectiva
  - cargar únicamente el importe
  - pandas rendimiento
plantilla: curso
---

## Explicación

Lee solo columnas necesarias y define tipos cuando el esquema se conoce.

## Ejemplo [1] · Cargar únicamente el importe

```python probar
pd.read_csv(StringIO('id,monto,canal\n1,100,web\n2,200,tienda'),usecols=['monto'],dtype={'monto':'int32'}).dtypes.astype(str)
```

usecols reduce datos cargados; dtype evita inferencias inadecuadas.

### Resultado · Ver resultado en pandas 2.2.3

```text
monto    int32
```

## Para recordar

usecols reduce datos cargados; dtype evita inferencias inadecuadas.
