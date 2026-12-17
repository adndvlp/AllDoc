---
titulo: Asignación por índices y máscaras
orden: 50
busqueda:
  - Asignación por índices y máscaras
  - corregir importes bajos en una copia.
plantilla: curso
---

## Explicación

La asignación a a[índices] o a[máscara] modifica los elementos seleccionados.

## Ejemplo [1] · Corregir importes bajos en una copia

```python probar
a = importes.copy()
a[a < 150] = 150
print(a)
```

Crea una copia si no quieres cambiar la fuente.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[150 250 150 400 300 200]
```

## Para recordar

Crea una copia si no quieres cambiar la fuente.
