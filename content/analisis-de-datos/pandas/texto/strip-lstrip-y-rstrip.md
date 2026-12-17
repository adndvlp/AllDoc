---
titulo: strip, lstrip y rstrip
orden: 20
busqueda:
  - strip
  - lstrip y rstrip
  - limpiar espacios externos
  - pandas texto
plantilla: curso
---

## Explicación

Eliminan caracteres en ambos extremos, izquierda o derecha.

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

strip no elimina espacios interiores.
