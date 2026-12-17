---
titulo: Sufijos y columnas homónimas
orden: 120
busqueda:
  - sufijos y columnas homónimas
  - comparar precios históricos y actuales
  - pandas merge y relaciones
plantilla: curso
---

## Explicación

suffixes distingue columnas no clave que tienen el mismo nombre.

## Ejemplo [1] · Comparar precios históricos y actuales

```python probar
a = pd.DataFrame({'id':[1,2],'precio':[10,20]})
b = pd.DataFrame({'id':[1,2],'precio':[12,18]})
a.merge(b,on='id',suffixes=('_anterior','_actual'))
```

Elige nombres que identifiquen su fuente.

### Resultado · Ver resultado en pandas 2.2.3

```text
   id  precio_anterior  precio_actual
0   1               10             12
1   2               20             18
```

## Para recordar

Elige nombres que identifiquen su fuente.
