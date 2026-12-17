---
titulo: nextset
orden: 90
busqueda:
  - nextset
  - Leer dos SELECT sin parámetros
  - Recuperación de resultados
plantilla: curso
---

## Explicación

Cambia al siguiente conjunto de resultados, si existe, de una ejecución con varias respuestas.

## Ejemplo [1] · Leer dos SELECT sin parámetros

```python
cur.execute("SELECT 1; SELECT 2")
print(cur.fetchone())
print(cur.nextset())
print(cur.fetchone())
print(cur.nextset())
```

No confundir varias filas con varios conjuntos de resultados.

### Resultado

`(1,)`, `True`, `(2,)`, `None`.

## Para recordar

No confundir varias filas con varios conjuntos de resultados.

## Nota

Con parámetros vinculados en servidor no se admiten varias sentencias en una sola ejecución de esta forma.
