---
titulo: Tabla cruzada
orden: 20
busqueda:
  - contingency.crosstab
  - conteos
plantilla: curso
---

## Explicación

Cuenta cada combinación de valores de dos o más variables categóricas.

## Ejemplo [1] · Construir tabla de resultados de campaña

```python probar
r = stats.contingency.crosstab(['A','A','B','B','B'], ['si','no','si','si','no'])
print(r.elements)
print(r.count)
```

Las filas y columnas se ordenan por sus niveles.

### Resultado

```text
(array(['A', 'B'], dtype='<U1'), array(['no', 'si'], dtype='<U2'))
[[1 1]
 [1 2]]
```

## Para recordar

Las etiquetas indican qué representa cada posición.
