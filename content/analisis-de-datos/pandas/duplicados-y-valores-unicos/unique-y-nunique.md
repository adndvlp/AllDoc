---
titulo: unique y nunique
orden: 20
busqueda:
  - unique y nunique
  - contar países distintos
  - pandas duplicados y valores únicos
plantilla: curso
---

## Explicación

unique devuelve valores distintos; nunique cuenta distintos y excluye nulos por defecto.

## Ejemplo [1] · Contar países distintos

```python probar
clientes['pais'].unique().tolist(), clientes['pais'].nunique(), clientes['pais'].nunique(dropna=False)
```

Usa dropna=False si la ausencia debe contarse como categoría.

### Resultado · Ver resultado en pandas 2.2.3

```text
(['MX', 'ES', None], 2, 3)
```

## Para recordar

Usa dropna=False si la ausencia debe contarse como categoría.
