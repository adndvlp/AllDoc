---
titulo: value_counts
orden: 30
busqueda:
  - value_counts
  - contar pedidos por estado
  - pandas duplicados y valores únicos
plantilla: curso
---

## Explicación

Cuenta ocurrencias de cada valor; normalize devuelve proporciones.

## Ejemplo [1] · Contar pedidos por estado

```python probar
pedidos['estado'].value_counts()
```

dropna=False incluye el grupo de ausentes.

### Resultado · Ver resultado en pandas 2.2.3

```text
estado
completado    5
cancelado     2
```

## Para recordar

dropna=False incluye el grupo de ausentes.
