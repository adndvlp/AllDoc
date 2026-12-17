---
titulo: get_dummies
orden: 50
busqueda:
  - get_dummies
  - codificar estados
  - pandas categorías y discretización
plantilla: curso
---

## Explicación

Crea una columna indicadora para cada categoría.

## Ejemplo [1] · Codificar estados

```python probar
pd.get_dummies(pedidos['estado'],prefix='estado',dtype=int).head(3)
```

dummy_na=True hace explícita una categoría de ausencia.

### Resultado · Ver resultado en pandas 2.2.3

```text
   estado_cancelado  estado_completado
0                 0                  1
1                 0                  1
2                 1                  0
```

## Para recordar

dummy_na=True hace explícita una categoría de ausencia.
