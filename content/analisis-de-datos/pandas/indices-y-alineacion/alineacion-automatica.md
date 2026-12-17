---
titulo: Alineación automática
orden: 40
busqueda:
  - alineación automática
  - sumar dos series por canal
  - pandas índices y alineación
plantilla: curso
---

## Explicación

Las operaciones entre Series emparejan etiquetas, no posiciones.

## Ejemplo [1] · Sumar dos series por canal

```python probar
a = pd.Series({'web':100,'tienda':50})
b = pd.Series({'tienda':20,'web':30})
a + b
```

Etiquetas sin pareja producen nulos.

### Resultado · Ver resultado en pandas 2.2.3

```text
tienda     70
web       130
```

## Para recordar

Etiquetas sin pareja producen nulos.
