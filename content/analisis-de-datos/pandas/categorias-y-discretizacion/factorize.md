---
titulo: factorize
orden: 60
busqueda:
  - factorize
  - codificar países
  - pandas categorías y discretización
plantilla: curso
---

## Explicación

Asigna códigos enteros a valores distintos y devuelve etiquetas.

## Ejemplo [1] · Codificar países

```python probar
codigos, etiquetas = pd.factorize(clientes['pais'])
codigos.tolist(), etiquetas.tolist()
```

Por defecto -1 identifica ausentes; los códigos no representan magnitud.

### Resultado · Ver resultado en pandas 2.2.3

```text
([0, 0, 1, -1, 1], ['MX', 'ES'])
```

## Para recordar

Por defecto -1 identifica ausentes; los códigos no representan magnitud.
