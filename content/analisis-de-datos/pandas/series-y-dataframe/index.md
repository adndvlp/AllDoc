---
titulo: Index
orden: 40
busqueda:
  - index
  - consultar etiquetas de clientes
  - pandas series y dataframe
plantilla: curso
---

## Explicación

El Index contiene las etiquetas de un eje, no los valores de las filas.

## Ejemplo [1] · Consultar etiquetas de clientes

```python probar
clientes.index.tolist()
```

Las etiquetas no tienen por qué ser únicas ni consecutivas.

### Resultado · Ver resultado en pandas 2.2.3

```text
[0, 1, 2, 3, 4]
```

## Para recordar

Las etiquetas no tienen por qué ser únicas ni consecutivas.
