---
titulo: Duplicados y valores únicos
orden: 10
busqueda:
  - duplicados y valores únicos
  - qué es duplicados y valores únicos
  - cómo usar duplicados y valores únicos en pandas
plantilla: curso
---

## Explicación

Identifica valores repetidos según una o varias columnas y decide qué registro conservar.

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

Define primero qué hace único un registro.
