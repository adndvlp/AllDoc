---
titulo: Texto
orden: 10
busqueda:
  - texto
  - qué es texto
  - cómo usar texto en pandas
plantilla: curso
---

## Explicación

El accesor str aplica operaciones de cadenas elemento por elemento.

## Ejemplo [1] · Limpiar espacios externos

```python probar
leads['nombre_raw'].str.strip()
```

strip no elimina espacios interiores.

### Resultado · Ver resultado en pandas 2.2.3

```text
0     Ana
1    LUIS
2     ana
3    None
4     Eva
```

## Para recordar

Usa métodos str sobre una Series, no sobre todo el DataFrame.
