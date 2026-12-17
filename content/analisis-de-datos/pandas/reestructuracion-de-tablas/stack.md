---
titulo: stack
orden: 90
busqueda:
  - stack
  - pasar una matriz a una serie con dos niveles
  - pandas reestructuración de tablas
plantilla: curso
---

## Explicación

Mueve un nivel de columnas al índice de filas.

## Ejemplo [1] · Pasar una matriz a una serie con dos niveles

```python probar
t = pd.DataFrame({'web':[10,20],'tienda':[30,40]},index=['feb','mar'])
t.stack(future_stack=True)
```

future_stack=True en pandas 2.2 usa la implementación nueva, predeterminada en pandas 3.0.

### Resultado · Ver resultado en pandas 2.2.3

```text
feb  web       10
     tienda    30
mar  web       20
     tienda    40
```

## Para recordar

future_stack=True en pandas 2.2 usa la implementación nueva, predeterminada en pandas 3.0.
