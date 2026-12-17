---
titulo: Tipos nullable
orden: 50
busqueda:
  - tipos nullable
  - conservar enteros faltantes
  - pandas conversión de tipos
plantilla: curso
---

## Explicación

Int64, boolean y string permiten representar ausencias sin perder su tipo lógico.

## Ejemplo [1] · Conservar enteros faltantes

```python probar
pd.Series([1,None,3], dtype='Int64')
```

Int64 con I mayúscula admite pd.NA.

### Resultado · Ver resultado en pandas 2.2.3

```text
0       1
1    <NA>
2       3
```

## Para recordar

Int64 con I mayúscula admite pd.NA.
