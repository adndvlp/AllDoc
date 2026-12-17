---
titulo: annot y fmt
orden: 30
busqueda:
  - annot y fmt
  - Anotar los totales sin decimales
plantilla: curso
---

## Explicación

`annot` muestra valores dentro de las celdas; `fmt` determina su formato.

## Ejemplo [1] · Anotar los totales sin decimales

```python probar
sns.heatmap(matriz, annot=True, fmt=".0f")
```

Cada celda muestra el total sin decimales.

### Resultado

Matriz 2 × 2 con números enteros visibles.

## Para recordar

El formato cambia la presentación, no los valores originales.
