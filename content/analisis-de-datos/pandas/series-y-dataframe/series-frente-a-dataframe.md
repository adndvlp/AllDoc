---
titulo: Series frente a DataFrame
orden: 50
busqueda:
  - series frente a dataframe
  - comparar las dimensiones
  - pandas series y dataframe
plantilla: curso
---

## Explicación

Seleccionar una columna con un nombre devuelve Series; con una lista devuelve DataFrame.

## Ejemplo [1] · Comparar las dimensiones

```python probar
type(clientes['nombre']).__name__, type(clientes[['nombre']]).__name__
```

Un corchete con texto devuelve una Series; una lista conserva la tabla.

### Resultado · Ver resultado en pandas 2.2.3

```text
('Series', 'DataFrame')
```

## Para recordar

Un corchete con texto devuelve una Series; una lista conserva la tabla.
