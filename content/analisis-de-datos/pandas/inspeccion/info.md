---
titulo: info
orden: 60
busqueda:
  - info
  - examinar calidad inicial
  - pandas inspección
plantilla: curso
---

## Explicación

Imprime el esquema, conteos no nulos y memoria aproximada.

## Ejemplo [1] · Examinar calidad inicial

```python probar
clientes.info(memory_usage=False)
```

info() imprime y devuelve None.

### Resultado · Ver resultado en pandas 2.2.3

```text
<class 'pandas.core.frame.DataFrame'>
RangeIndex: 5 entries, 0 to 4
Data columns (total 4 columns):
 #   Column      Non-Null Count  Dtype         
---  ------      --------------  -----         
 0   cliente_id  5 non-null      int64         
 1   nombre      5 non-null      object        
 2   pais        4 non-null      object        
 3   alta        5 non-null      datetime64[ns]
dtypes: datetime64[ns](1), int64(1), object(2)
```

## Para recordar

info() imprime y devuelve None.
